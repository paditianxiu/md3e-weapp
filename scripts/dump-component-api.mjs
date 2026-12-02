// 机械提取组件 API（props / withDefaults / emits / slots / CSS 变量 / page-container 依赖），
// 输出 Markdown 与 JSON，供编写或核对 docs/ai/components/*.md 时使用。它是辅助：最终以源码为准。
//
//   node scripts/dump-component-api.mjs [outMd] [outJson]
//
// 默认输出到 .tmp/api-dump.md 与 .tmp/api-dump.json（已被 .gitignore 忽略）。

import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

const root = resolve('.')
const srcRoot = join(root, 'src')
const [outMd = '.tmp/api-dump.md', outJson = '.tmp/api-dump.json'] = process.argv.slice(2)
mkdirSync(dirname(outMd), { recursive: true })

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}

/** 从 start（指向 `{`）开始做花括号匹配，返回块文本与结束下标 */
function matchBlock(text, start) {
  let depth = 0
  for (let i = start; i < text.length; i++) {
    const ch = text[i]
    if (ch === '{') depth++
    else if (ch === '}') {
      depth--
      if (depth === 0) return { block: text.slice(start, i + 1), end: i }
    }
  }
  return null
}

function stripBlockComments(s) {
  return s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*$/gm, '')
}

/** 提取 <script> 顶层模板（无属性的 <template> 到其配对的 </template>） */
function extractTopTemplate(raw) {
  const open = raw.match(/\n<template>\s*\n/)
  if (!open) return ''
  const start = open.index + open[0].length
  const styleIdx = raw.indexOf('\n<style', start)
  const end = raw.lastIndexOf('\n</template>', styleIdx > 0 ? styleIdx : undefined)
  return end > start ? raw.slice(start, end) : ''
}

/** 在给定文本中查找 interface / type 别名的定义块 */
function findTypeDefinition(text, name) {
  const re = new RegExp(`(?:export\\s+)?(?:interface|type)\\s+${name}\\b[^{]*\\{`)
  const m = text.match(re)
  if (!m) return null
  const b = matchBlock(text, m.index + m[0].length - 1)
  return b ? b.block : null
}

function extractGenericsCall(code, fnName, file) {
  const key = `${fnName}<`
  const idx = code.indexOf(key)
  if (idx < 0) return null
  const close = code.indexOf('>()', idx)
  if (close < 0) return null
  const genericArg = code.slice(idx + key.length, close).trim()
  const result = { alias: null, from: null, start: idx, end: close + 3 }
  // 形如 Alias & { ... }：别名与内联对象的交叉类型
  const cross = genericArg.match(/^([A-Z]\w*)\s*&\s*(\{[\s\S]*\})$/)
  let inline = null
  if (cross) { result.alias = cross[1]; inline = cross[2] }
  else if (genericArg.startsWith('{')) inline = genericArg
  else if (/^[A-Z]\w*$/.test(genericArg)) result.alias = genericArg
  else { result.block = `// [脚本未能自动展开该交叉类型，请直接阅读源码]\n` + genericArg; return result }
  let aliasDef = null
  if (result.alias) {
    // 按名称在该文件内查找，否则沿 import 语句解析来源模块
    aliasDef = findTypeDefinition(code, result.alias)
    if (aliasDef) result.from = '同文件'
    else {
      const importRe = /import\s+type\s+\{([^}]*)\}\s+from\s+['"]([^'"]+)['"]/g
      for (const m of code.matchAll(importRe)) {
        if (!m[1].split(',').map((x) => x.trim().split(/\s+as\s+/)[0]).includes(result.alias)) continue
        const base = m[2].startsWith('.') ? join(dirname(file), m[2]) : m[2]
        for (const candidate of [base, base + '.ts', join(base, 'index.ts')]) {
          try {
            const def = findTypeDefinition(readFileSync(candidate, 'utf8'), result.alias)
            if (def) { aliasDef = def; result.from = relative(dirname(file), candidate); break }
          } catch {}
        }
        if (aliasDef) break
      }
    }
  }
  const parts = []
  if (aliasDef) parts.push(aliasDef)
  if (inline) parts.push(inline)
  if (!parts.length) return null
  result.block = parts.join('\n&\n')
  return result
}

function analyze(file) {
  const raw = readFileSync(file, 'utf8')
  const scriptMatch = raw.match(/<script[^>]*>([\s\S]*?)<\/script>/)
  const script = scriptMatch ? scriptMatch[1] : ''
  const template = extractTopTemplate(raw)
  const name = (script.match(/defineOptions\(\{\s*name:\s*'([^']+)'/) || [])[1] || null
  const props = extractGenericsCall(script, 'defineProps', file)
  let defaults = null
  if (props) {
    const dm = script.slice(props.end).match(/^\s*,\s*\{/)
    if (dm) defaults = matchBlock(script, props.end + dm[0].length - 1)?.block ?? null
  }
  const emits = extractGenericsCall(script, 'defineEmits', file)
  const slots = [...template.matchAll(/<slot\b([^>]*)>/g)].map((m) => {
    const n = m[1].match(/name=["']([^"']+)["']/)
    return n ? n[1] : 'default'
  })
  const cssVars = new Set([...raw.matchAll(/--md3e-[a-z0-9-]+/g)].map((m) => m[0]))
  for (const s of [...raw.matchAll(/<style[^>]*src=["']([^"']+)["']/g)].map((m) => m[1])) {
    try {
      const css = readFileSync(join(dirname(file), s), 'utf8')
      for (const m of css.matchAll(/--md3e-[a-z0-9-]+/g)) cssVars.add(m[0])
    } catch {}
  }
  return {
    file: relative(root, file),
    name,
    props: props ? stripBlockComments(props.block) : null,
    propsAlias: props?.alias ?? null,
    propsAliasFrom: props?.from ?? null,
    defaults: defaults ? stripBlockComments(defaults).replace(/\s+/g, ' ') : null,
    emits: emits ? stripBlockComments(emits.block) : null,
    emitsAlias: emits?.alias ?? null,
    slots: [...new Set(slots)],
    slotTags: [...template.matchAll(/<slot\b[^>]*>/g)].map((m) => m[0].replace(/\s+/g, ' ')),
    cssVars: [...cssVars].sort(),
    hasPageContainer: /<page-container\b/.test(template),
  }
}

const componentDirs = [join(srcRoot, 'md3e'), join(srcRoot, 'pages', 'components')]
const files = componentDirs.flatMap((d) => walk(d)).filter((f) => f.endsWith('.vue')).sort()
const results = files.map(analyze)

let md = `# 组件 API 事实清单（由脚本从源码机械提取，仅供核对，不进入仓库）\n\n`
md += `共 ${results.length} 个 .vue 组件文件。props/emits 块为源码原文（已去掉注释）。\n\n`
for (const r of results) {
  md += `---\n\n## ${r.name ?? '(未命名)'}  \`${r.file}\`\n\n`
  if (r.props) {
    md += `### props${r.propsAlias ? `（引用类型 \`${r.propsAlias}\`，定义于 ${r.propsAliasFrom}）` : ''}\n\`\`\`ts\n${r.props.trim()}\n\`\`\`\n\n`
  }
  if (r.defaults) md += `withDefaults：\`${r.defaults.replace(/\s+/g, ' ')}\`\n\n`
  if (r.emits) md += `### emits${r.emitsAlias ? `（引用类型 \`${r.emitsAlias}\`）` : ''}\n\`\`\`ts\n${r.emits.trim()}\n\`\`\`\n\n`
  md += `### slots\n${r.slotTags.length ? r.slotTags.map((s) => `- ${s}`).join('\n') : '- (模板中无 <slot>)'}\n\n`
  if (r.cssVars.length) md += `### css 变量\n${r.cssVars.map((s) => `- \`${s}\``).join('\n')}\n\n`
  if (r.hasPageContainer) md += `### 平台依赖\n- 使用 \`<page-container>\`（微信原生弹层宿主）\n\n`
}
writeFileSync(outMd, md)
writeFileSync(outJson, JSON.stringify(results, null, 2))
console.log(`已写出 ${results.length} 个组件 → ${outMd}`)
