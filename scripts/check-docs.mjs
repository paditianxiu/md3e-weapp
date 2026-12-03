import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { argv } from 'node:process'

// Verify that docs/ai/components/*.md covers every export of src/md3e/index.ts,
// that referenced sources, demo pages and screenshots exist, and that each doc
// keeps the headings required by docs/ai/_TEMPLATE.md.
//
//   node scripts/check-docs.mjs [--strict] [--index]
//
// --strict  also fail on missing screenshots
// --index   print the inventory table for docs/ai/README.md

const args = argv.slice(2)
const strict = args.includes('--strict')
const printIndex = args.includes('--index')
const root = resolve('.')
const barrelPath = join(root, 'src/md3e/index.ts')
const docsDir = join(root, 'docs/ai/components')
const pagesDir = join(root, 'src/pages')
const excludedPageDirs = new Set(['components', 'layouts'])
const requiredHeadings = ['## 用途', '## 导入', '## API', '## 行为与约束', '## 示例（摘自示例页）']

const barrel = readFileSync(barrelPath, 'utf8')
const componentExports = [...barrel.matchAll(/^export \{ default as (\w+) \} from/gm)].map((match) => match[1])
const families = readdirSync(pagesDir, { withFileTypes: true })
  .filter(entry => entry.isDirectory()
    && !excludedPageDirs.has(entry.name)
    && existsSync(join(pagesDir, entry.name, 'index.vue')))
  .map((entry) => entry.name)
  .sort()

function parseFrontMatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/)
  assert.ok(match, 'document must start with YAML front matter')
  const meta = { components: [] }
  let current = null
  for (const line of match[1].split('\n')) {
    const item = line.match(/^ {2}- name: (.+)$/)
    const field = line.match(/^ {4}(\w+): (.+)$/)
    const top = line.match(/^(\w+): ?(.*)$/)
    if (item) {
      current = { name: item[1].trim() }
      meta.components.push(current)
    }
    else if (field && current) {
      current[field[1]] = field[2].trim()
    }
    else if (top) {
      current = null
      if (top[1] !== 'components') meta[top[1]] = top[2].trim()
    }
  }
  return meta
}

const docs = readdirSync(docsDir).filter((name) => name.endsWith('.md')).sort().map((name) => {
  const file = join(docsDir, name)
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  return { name, file, text, meta: parseFrontMatter(text) }
})

const errors = []
const warnings = []
const owner = new Map()
for (const doc of docs) {
  const label = `docs/ai/components/${doc.name}`
  const { meta } = doc
  if (!meta.family) errors.push(`${label}: front matter 缺少 family`)
  if (!meta.title) errors.push(`${label}: front matter 缺少 title`)
  if (meta.family !== doc.name.replace(/\.md$/, '')) errors.push(`${label}: 文件名应与 family 一致`)
  if (!meta.components.length) errors.push(`${label}: front matter 未声明任何组件`)
  for (const component of meta.components) {
    if (owner.has(component.name)) errors.push(`${component.name} 同时出现在 ${owner.get(component.name)} 与 ${label}`)
    owner.set(component.name, label)
    if (!component.source) errors.push(`${label}: ${component.name} 缺少 source`)
    else if (!existsSync(join(root, component.source))) errors.push(`${label}: ${component.name} 的 source 不存在：${component.source}`)
  }
  if (!meta.demo) errors.push(`${label}: front matter 缺少 demo`)
  else if (!existsSync(join(root, meta.demo))) errors.push(`${label}: demo 不存在：${meta.demo}`)
  const screenshot = meta.screenshot ?? `docs/images/components/${meta.family}.png`
  if (!existsSync(join(root, screenshot))) {
    const message = `${label}: 截图不存在：${screenshot}（运行 node scripts/capture-docs-screenshots.mjs 生成）`
    if (strict) errors.push(message)
    else warnings.push(message)
  }
  for (const heading of requiredHeadings) {
    if (!doc.text.includes(`\n${heading}\n`)) errors.push(`${label}: 缺少章节「${heading}」`)
  }
}

for (const name of componentExports) {
  if (!owner.has(name)) errors.push(`桶文件导出的组件没有对应文档：${name}`)
}
for (const family of families) {
  if (!docs.some((doc) => doc.meta.family === family)) errors.push(`示例页 src/pages/${family} 没有对应文档 docs/ai/components/${family}.md`)
}
for (const doc of docs) {
  if (!families.includes(doc.meta.family)) errors.push(`docs/ai/components/${doc.name}: 没有对应的示例页 src/pages/${doc.meta.family}`)
}

for (const warning of warnings) console.warn(`WARN  ${warning}`)
if (printIndex) {
  console.log('| 组件族 | 公开组件 | 说明 | 弹层 | 文档 |')
  console.log('| --- | --- | --- | --- | --- |')
  for (const doc of docs) {
    const names = doc.meta.components.filter((component) => component.internal !== 'true').map((component) => `\`${component.name}\``)
    const summary = (doc.text.match(/^> (.+)$/m) || [])[1] ?? ''
    const pageContainer = doc.meta.pageContainer === 'true' ? '是' : '否'
    console.log(`| ${doc.meta.title} | ${names.join('、')} | ${summary} | ${pageContainer} | [${doc.meta.family}](./components/${doc.name}) |`)
  }
}
for (const error of errors) console.error(`FAIL  ${error}`)
if (errors.length) process.exit(1)
console.log(`PASS docs: ${docs.length} 个组件族文档覆盖桶文件的全部 ${componentExports.length} 个组件导出${warnings.length ? `（${warnings.length} 个截图缺失）` : ''}`)
