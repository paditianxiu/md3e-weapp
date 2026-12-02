import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { argv } from 'node:process'
import { pathToFileURL } from 'node:url'

// Capture README screenshots of every demo page with the project's own
// screenshot contract: `wv screenshot` drives the real mini-program runtime in
// WeChat DevTools (never a generic browser screenshot).
//
//   node scripts/capture-docs-screenshots.mjs [--skip-build] [--port <n>] [--only <family>[,<family>...]]
//
// --port   automator port of THIS project's DevTools window. `wv screenshot`
//          defaults to 9420; when another project window is open, the IDE gives
//          this project a different port and the default connects to the wrong
//          window, where every command times out after 30s. Without --port the
//          script probes the DevTools listening ports and picks the one whose
//          entry page matches dist/app.json.
//
// Requirements (see AGENTS.md "WeChat DevTools"):
//   - WeChat DevTools is logged in, its service port is enabled, and this
//     project is open in it (`pnpm open`)
//   - run `pnpm build` first (done automatically unless --skip-build); the IDE
//     reads dist/, and launching the simulator while dist/ is being rewritten
//     leaves it in a broken state
//
// Each page is captured in two steps: `wv screenshot --page` navigates and takes
// the shot immediately, before a subpackage page has rendered, so the result is
// a blank frame. The script then waits and captures the current page again,
// repeating until the file is larger than a blank frame.

const args = argv.slice(2)
const skipBuild = args.includes('--skip-build')
const onlyIndex = args.indexOf('--only')
const only = onlyIndex >= 0 ? new Set(args[onlyIndex + 1].split(',').map((name) => name.trim())) : null
const portIndex = args.indexOf('--port')
const port = portIndex >= 0 ? args[portIndex + 1] : null
const root = resolve('.')
const excludedPageDirs = new Set(['components', 'layouts'])
const outputDir = join(root, 'docs/images/pages') // 整页截图（供 crop-component-shots.mjs 裁特写）
const cli = join(root, 'node_modules/.bin/wv')
const attempts = 2
const captureTries = 6
const blankFrameBytes = 20000
const settleMs = 1500
const retryMs = 1000

function run(label, command, commandArgs) {
  const result = spawnSync(command, commandArgs, { cwd: root, encoding: 'utf8' })
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`.replace(/\u001b\[[0-9;]*[A-Za-z]/g, '')
  if (result.status !== 0) throw new Error(`${label} 退出码 ${result.status}:\n${output.split('\n').filter((line) => /ERROR|error|Timeout/.test(line)).slice(0, 5).join('\n')}`)
  return output
}

function assertCli() {
  if (!existsSync(cli)) throw new Error(`找不到 ${cli}，请先执行 pnpm install`)
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function within(promise, ms) {
  return Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))])
}

/** Ports DevTools listens on for external connections (bound to all interfaces). */
function devtoolsPorts() {
  const result = spawnSync('lsof', ['-a', '-c', 'wechatweb', '-iTCP', '-sTCP:LISTEN', '-P', '-n', '-Fpn'], { encoding: 'utf8' })
  const ports = []
  for (const line of result.stdout.split('\n')) {
    const match = line.match(/^n\*:(\d+)$/)
    if (match && !ports.includes(match[1])) ports.push(match[1])
  }
  return ports.sort((a, b) => Number(a) - Number(b))
}

/** The automator client ships inside weapp-vite; locate it for both hoisted and pnpm layouts. */
async function loadAutomator() {
  try {
    return await import('@weapp-vite/miniprogram-automator')
  } catch {}
  const store = join(root, 'node_modules/.pnpm')
  if (!existsSync(store)) return null
  const dir = readdirSync(store).find((name) => name.startsWith('@weapp-vite+miniprogram-automator@'))
  if (!dir) return null
  const entry = join(store, dir, 'node_modules/@weapp-vite/miniprogram-automator/dist/index.mjs')
  return existsSync(entry) ? import(pathToFileURL(entry).href) : null
}

/** Find the automator port whose window runs this project. */
async function detectPort(entryPage) {
  const automator = await loadAutomator()
  if (!automator) return null
  for (const candidate of devtoolsPorts()) {
    let miniProgram
    try {
      miniProgram = await within(new automator.Automator().connect({ wsEndpoint: `ws://127.0.0.1:${candidate}` }), 3000)
      // A window of another project accepts the socket but never answers.
      await within(miniProgram.systemInfo(), 3000)
      const entry = await within(miniProgram.evaluate(() => __wxConfig.entryPagePath), 3000)
      if (entry === `${entryPage}.html`) return candidate
    }
    catch {}
    finally {
      miniProgram?.disconnect().catch(() => {})
    }
  }
  return null
}

assertCli()
if (!skipBuild) {
  console.log('构建小程序产物（pnpm build）…')
  run('pnpm build', 'pnpm', ['build'])
}

const targets = readdirSync(join(root, 'src/pages'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !excludedPageDirs.has(entry.name))
  .map((entry) => entry.name)
  .filter((family) => !only || only.has(family))
  .sort()
  .map((family) => ({ family, page: `pages/${family}/index`, output: join(outputDir, `${family}.png`) }))
if (!only || only.has('home')) targets.unshift({ family: 'home', page: 'home/index', output: join(root, 'docs/images/home.png') })

const portArgs = []
if (port) {
  portArgs.push('--port', port)
  console.log(`使用指定的 automator 端口 ${port}`)
}
else {
  const entryPage = JSON.parse(readFileSync(join(root, 'dist/app.json'), 'utf8')).pages[0]
  const detected = await detectPort(entryPage)
  if (detected) {
    portArgs.push('--port', detected)
    console.log(`检测到本项目窗口的 automator 端口 ${detected}`)
  }
  else console.warn('WARN  未能识别本项目窗口的 automator 端口，回退到 wv 默认端口；若截图超时，请先执行 pnpm open，或用 --port 指定。')
}

mkdirSync(outputDir, { recursive: true })
const failed = []
for (const target of targets) {
  let done = false
  for (let attempt = 1; attempt <= attempts && !done; attempt++) {
    try {
      run(`wv screenshot ${target.page}`, cli, ['screenshot', '-p', root, '--page', target.page, '-o', target.output, '--json', ...portArgs])
      await sleep(settleMs)
      let tries = 1
      // Re-capture the settled page until it is no longer a blank frame.
      while (statSync(target.output).size < blankFrameBytes && tries < captureTries) {
        await sleep(retryMs)
        run(`wv screenshot ${target.page}`, cli, ['screenshot', '-p', root, '-o', target.output, '--json', ...portArgs])
        tries++
      }
      if (statSync(target.output).size < blankFrameBytes) throw new Error(`连续 ${tries} 次截图均为空白`)
      done = true
      console.log(`OK    ${target.page} -> ${target.output.replace(`${root}/`, '')}（${Math.round(statSync(target.output).size / 1024)} KB，第 ${tries} 次截图）`)
    }
    catch (error) {
      rmSync(target.output, { force: true })
      const message = String(error.message).split('\n')[0]
      if (attempt === attempts) failed.push(`${target.page}（${message}）`)
      else console.log(`RETRY ${target.page}（第 ${attempt} 次失败：${message}）`)
    }
  }
}

if (failed.length) {
  console.error(`FAIL  ${failed.length} 个页面截图失败：${failed.join('；')}。请确认微信开发者工具已登录、已开启服务端口、已打开本项目（pnpm open），且没有其他会话正在切换它的页面。`)
  process.exit(1)
}
console.log(`PASS 已生成 ${targets.length} 张截图 -> docs/images/`)
