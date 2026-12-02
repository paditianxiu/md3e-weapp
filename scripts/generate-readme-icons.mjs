// 生成 README 使用的 Material 3 Expressive 风格 SVG：头图、胶囊按钮、章节标题的形状图标。
// 配色取自 src/md3e/theme.css 的浅色 / 深色 token，形状轮廓来自 scripts/readme-shapes.mjs。
//
//   node scripts/generate-readme-icons.mjs
//
// 输出到 docs/images/icons/。修改头图文案、按钮或 theme.css 配色后重新运行。
// 标题内的形状图标使用浅色与深色主色的中间值，以便在 GitHub 的两种主题下都可读，
// 因此不需要为每个标题准备明暗两份文件。

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SHAPES } from './readme-shapes.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'docs/images/icons')
const FONT = '\'Google Sans\',\'Product Sans\',\'HarmonyOS Sans SC\',\'MiSans\',\'PingFang SC\',\'Noto Sans SC\',\'Microsoft YaHei\',system-ui,sans-serif'

/** README 各章节标题与分类使用的形状，键为标题文字。README 中引用的文件名为 `shape-<形状名>.svg`。 */
export const SECTION_ICONS = {
  简介: 'SoftBurst',
  特性: 'Cookie7Sided',
  组件总览: 'Cookie12Sided',
  快速开始: 'Arrow',
  组件用法: 'Cookie9Sided',
  项目结构: 'Slanted',
  开发: 'Clover8Leaf',
  文档: 'Gem',
  相关链接: 'PuffyDiamond',
  致谢与许可: 'Heart',
  操作: 'Clover4Leaf',
  图标与标识: 'Sunny',
  容器与布局: 'Cookie4Sided',
  选择与输入: 'Flower',
  反馈: 'Burst',
  导航: 'Pentagon',
}

/** 头图与胶囊按钮使用的形状。 */
const HEADER_SHAPE = 'Cookie7Sided'
const HEADER_INNER_SHAPE = 'Cookie12Sided'
const BUTTONS = [
  { key: 'quick-start', label: '快速开始', labelEn: 'Quick Start', icon: 'Arrow', kind: 'primary' },
  { key: 'docs', label: '组件文档', labelEn: 'Component Docs', icon: 'Gem', kind: 'tonal' },
]

/** 头图文案：中文为默认变体（header-*.svg），英文为 header-en-*.svg。 */
const HEADERS = {
  zh: { subtitle: '面向微信小程序的 Material 3 Expressive 组件库', width: 760, subtitleSize: 20 },
  en: { subtitle: 'Material 3 Expressive components for WeChat mini-programs', width: 860, subtitleSize: 18 },
}

function readTheme() {
  const css = readFileSync(join(root, 'src/md3e/theme.css'), 'utf8')
  const block = (selector) => {
    const start = css.indexOf(`${selector} {`)
    if (start < 0) throw new Error(`theme.css 中找不到 ${selector}`)
    const body = css.slice(start, css.indexOf('}', start))
    const colors = {}
    for (const match of body.matchAll(/--md3e-color-([a-z-]+):\s*(#[0-9a-fA-F]{3,8})/g)) {
      colors[match[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = match[2].toLowerCase()
    }
    return colors
  }
  return { light: block('.md3e-theme--light'), dark: block('.md3e-theme--dark') }
}

function hexToRgb(hex) {
  const value = hex.replace('#', '')
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value
  return [0, 2, 4].map((index) => Number.parseInt(full.slice(index, index + 2), 16))
}

/** 两个颜色的 sRGB 中间值，用于需要同时适配明暗背景的图标。 */
function mix(a, b) {
  const ca = hexToRgb(a)
  const cb = hexToRgb(b)
  return `#${ca.map((channel, index) => Math.round((channel + cb[index]) / 2).toString(16).padStart(2, '0')).join('')}`
}

/** 估算文字宽度：CJK 字符按字号计，其余按 0.56 倍字号计。 */
function textWidth(text, size) {
  return [...text].reduce((width, char) => width + ([...char].every((code) => code.charCodeAt(0) > 0x2E80) ? size : size * 0.56), 0)
}

function shape(name, x, y, size, fill, rotate = 0) {
  if (!SHAPES[name]) throw new Error(`未知形状：${name}`)
  const scale = size / 100
  const cx = x + size / 2
  const cy = y + size / 2
  const rotation = rotate ? `rotate(${rotate} ${cx.toFixed(1)} ${cy.toFixed(1)}) ` : ''
  return `<path transform="${rotation}translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(4)})" d="${SHAPES[name]}" fill="${fill}"/>`
}

function text(x, y, content, size, fill, weight = 400, anchor = 'start') {
  return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${content}</text>`
}

function svg(width, height, body, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width.toFixed(0)}" height="${height.toFixed(0)}" viewBox="0 0 ${width.toFixed(0)} ${height.toFixed(0)}" role="img" aria-label="${label}">\n<title>${label}</title>\n${body}\n</svg>\n`
}

function header(colors, mode, lang = 'zh') {
  const { subtitle, width, subtitleSize } = HEADERS[lang]
  const height = 196
  // 装饰形状贴右侧；英文头图更宽，随宽度右移
  const decoX = width - 120
  const deco2X = width - 88
  const body = [
    `<defs><clipPath id="frame"><rect width="${width}" height="${height}" rx="40"/></clipPath></defs>`,
    `<g clip-path="url(#frame)">`,
    `<rect width="${width}" height="${height}" fill="${colors.surfaceContainer}"/>`,
    shape('SoftBurst', decoX, 150, 150, colors.primaryContainer),
    shape('Cookie12Sided', deco2X, -24, 72, colors.primaryContainer),
    `</g>`,
    shape(HEADER_SHAPE, 48, 42, 112, colors.primary),
    shape(HEADER_INNER_SHAPE, 84, 78, 40, colors.onPrimary),
    text(200, 92, 'md3e-weapp', 52, colors.onSurface, 700),
    text(202, 134, subtitle, subtitleSize, colors.onSurfaceVariant),
  ].join('\n')
  return svg(width, height, body, lang === 'en' ? 'md3e-weapp: Material 3 Expressive components for WeChat mini-programs' : 'md3e-weapp')
}

function button(colors, { label, icon, kind }) {
  const height = 60
  const size = 24
  const width = 14 + 36 + 14 + textWidth(label, size) + 30
  const body = [
    `<rect width="${width.toFixed(0)}" height="${height}" rx="${height / 2}" fill="${colors[`${kind}Bg`]}"/>`,
    shape(icon, 14, (height - 36) / 2, 36, colors[`${kind}Icon`]),
    text(64, height / 2 + size * 0.36, label, size, colors[`${kind}Text`], 700),
  ].join('\n')
  return svg(width, height, body, label)
}

function shapeIcon(name, fill) {
  return svg(100, 100, shape(name, 0, 0, 100, fill), `Material 3 Expressive 形状 ${name}`)
}

/** 把主题 token 映射为头图与按钮使用的角色。浅色与深色的映射规则相同，只是取自各自的主题块。 */
function palette(colors) {
  return {
    ...colors,
    primaryBg: colors.primary,
    primaryText: colors.onPrimary,
    primaryIcon: colors.primaryContainer,
    tonalBg: colors.secondaryContainer,
    tonalText: colors.onSecondaryContainer,
    tonalIcon: colors.primary,
  }
}

function main() {
  const theme = readTheme()
  const iconFill = mix(theme.light.primary, theme.dark.primary)
  mkdirSync(outDir, { recursive: true })

  const files = {}
  for (const mode of ['light', 'dark']) {
    const colors = palette(theme[mode])
    files[`header-${mode}.svg`] = header(colors, mode)
    files[`header-en-${mode}.svg`] = header(colors, mode, 'en')
    for (const spec of BUTTONS) {
      files[`button-${spec.key}-${mode}.svg`] = button(colors, spec)
      files[`button-${spec.key}-en-${mode}.svg`] = button(colors, { ...spec, label: spec.labelEn })
    }
  }
  for (const name of new Set(Object.values(SECTION_ICONS))) files[`shape-${name}.svg`] = shapeIcon(name, iconFill)

  for (const [name, content] of Object.entries(files)) writeFileSync(join(outDir, name), content, 'utf8')
  console.log(`已生成 ${Object.keys(files).length} 个文件 -> docs/images/icons/（标题图标颜色 ${iconFill}）`)
  for (const [title, name] of Object.entries(SECTION_ICONS)) console.log(`  ${title.padEnd(8, '　')} shape-${name}.svg`)
}

// 仅在直接运行时生成；被 import 以读取 SECTION_ICONS 时不产生副作用。
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
