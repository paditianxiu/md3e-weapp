import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, join, posix } from 'node:path'
import { fileURLToPath } from 'node:url'
import { categories, repository } from '../.vitepress/site/catalog.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = fileURLToPath(new URL('../../../', import.meta.url))
const componentDirectory = 'docs/ai/components'
const componentFiles = (await readdir(join(source, componentDirectory)))
  .filter(file => file.endsWith('.md'))
const expected = categories.flatMap(category => category.families)

if (new Set(expected).size !== expected.length || componentFiles.length !== expected.length
  || expected.some(id => !componentFiles.includes(`${id}.md`))) {
  throw new Error('组件分类与 docs/ai/components 不一致。请更新 apps/site/.vitepress/site/catalog.mjs。')
}

const catalog = await Promise.all(expected.map(async (id) => {
  const upstreamFile = `${componentDirectory}/${id}.md`
  const raw = (await readFile(join(source, upstreamFile), 'utf8')).replace(/\r\n/g, '\n')
  const frontmatter = raw.match(/^---\n([\s\S]*?)\n---\n/)
  if (!frontmatter) throw new Error(`缺少文档元数据 ${upstreamFile}`)
  const field = name => frontmatter[1].match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1]
  const title = field('title')
  const demo = field('demo')
  const screenshot = field('screenshot')
  const names = [...frontmatter[1].matchAll(/^  - name: (\w+)$/gm)].map(match => match[1])
  if (field('family') !== id || !title || !demo || !screenshot || !names.length) {
    throw new Error(`不完整的组件资料 ${upstreamFile}`)
  }

  let body = raw.slice(frontmatter[0].length).trim()
  const introduction = body.match(/^> (.+)$/m)
  if (!introduction) throw new Error(`缺少组件简介 ${upstreamFile}`)
  const asset = `/previews/${id}.png`
  const description = introduction[1].replaceAll('`', '')
  body = body.replace(/\]\((\.{1,2}\/[^\s)]+)\)/g, (match, url) => {
    const target = posix.normalize(posix.join(posix.dirname(upstreamFile), url))
    if (target.startsWith(`${componentDirectory}/`)) {
      return `](${target.slice(componentDirectory.length + 1)})`
    }
    return `](${repository}/blob/main/${target})`
  })
  body = body.replace(/^```vue\n[\s\S]*?^```/gm, (example) => {
    // Examples that rely on private modules still need the source tree.
    if (example.includes("from '../../md3e/")) return example
    return example.replaceAll("from '../../md3e'", "from '@md3e/ui'")
  })
  body = body.replace(/^> .+$/m, (quote) => `${quote}\n\n![${title}在微信开发者工具中的实际渲染](${asset})\n\n[示例源码](${repository}/blob/main/${demo}) · [原始文档](${repository}/blob/main/${upstreamFile})\n\n[安装与配置 \`@md3e/ui\`](../guide/getting-started.md)`)
  return { id, title, description, asset, names, screenshot, body }
}))

await mkdir(join(root, 'public/previews'), { recursive: true })
await mkdir(join(root, 'components'), { recursive: true })
await Promise.all(catalog.flatMap(({ id, description, screenshot, body }) => [
  copyFile(join(source, screenshot), join(root, 'public/previews', `${id}.png`)),
  writeFile(join(root, 'components', `${id}.md`), `---\ndescription: ${JSON.stringify(description)}\n---\n\n<!-- 由 pnpm docs:sync 生成 -->\n\n${body}\n`),
]))

const themePath = '.vitepress/site/md3e-theme.css'
const theme = (await readFile(join(source, 'src/md3e/theme.css'), 'utf8')).replace(/\r\n/g, '\n')
await writeFile(join(root, themePath), theme)

const metadata = catalog.map(({ id, title, description, asset, names }) => ({ id, title, description, asset, names }))
const catalogPath = '.vitepress/site/components.json'
await mkdir(dirname(join(root, catalogPath)), { recursive: true })
await writeFile(join(root, catalogPath), `${JSON.stringify(metadata, null, 2)}\n`)
console.log(`已同步 ${catalog.length} 个组件族的文档、截图及主题。`)
