// 从微信开发者工具的整页截图中裁出单个组件的特写图。
//
//   node scripts/crop-component-shots.mjs --inspect            # 打印每页的区块与控件簇结构
//   node scripts/crop-component-shots.mjs [--family button]    # 按配置裁剪并覆盖 docs/images/components/<family>.png
//
// 原理：示例页由 `.component-demo__hero`（页面头）与若干 `.component-demo__section`（卡片）纵向排布；
// 卡片背景与页面背景色不同、卡片之间有固定间距，因此可以按行扫描定位每张卡片；
// 卡片内部再按「与卡片背景色的差异」定位控件簇：第一簇是标题文字，其后是控件本体。
// 裁剪时去掉标题，只保留控件区域。配置写在下面 SHOT_PLAN。

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { argv, exit } from 'node:process'
import { decodePng, encodePng, pixelAt, colorDistance } from './png.mjs'

const root = resolve('.')
const sourceDir = join(root, "docs/images/pages") // 整页截图（capture 脚本的输出）
const componentsDir = join(root, "docs/images/components") // 控件特写（本脚本的输出）

/** 每个组件族的裁剪计划：数字 = 用第几张卡片（1 起，不含页面头，缺省自动选内容最多的卡片）；
 *  对象 = { card, clusters }（按原始簇序号裁）、{ rect: [x, y, w, h] }（按原图坐标裁，适用于
 *  卡片模型不适用的页面），false = 跳过该文件。 */
const SHOT_PLAN = {
  // 首页画廊本身就是组件展示，保留整页截图
  // home 的整页截图在 docs/images/home.png，不经此脚本
  home: false,
  // top-app-bar 的应用栏是通栏色块，整页融为一个区块；直接裁 medium-flexible 变体（文件夹）
  'top-app-bar': { rect: [56, 596, 668, 300] },
  // 用「外观」卡（五种外观一行）作为缩略图，而不是「尺寸」卡
  button: 1,
  // checkbox 的状态列表是等高多行，尾注规则会误删最后一行；显式保留标题后的全部行
  checkbox: { card: 1, clusters: [2, 3, 4, 5] },
  // slider 的细长手柄在逐行扫描中会碎裂；直接裁「连续调整」卡的标签与滑块（不含说明文字）
  slider: { rect: [56, 440, 656, 240] },
  // navigation-rail 的说明文字与卡片边缘间隙过小被并入同一簇；显式裁开关行 + 轨道容器
  'navigation-rail': { rect: [24, 440, 732, 920] },
  // date-picker 的「已选日期」说明行紧贴日历卡片；显式裁日历卡片本体
  'date-picker': { rect: [40, 396, 700, 1004] },
  // fab-menu 的说明文字与演示容器间隙过小；显式裁开关行 + 容器（含内部 FAB）
  'fab-menu': { rect: [24, 420, 732, 640] },
  // navigation-bar 的「最近操作」状态行在容器内部；裁到状态行上方，保住导航栏本体
  'navigation-bar': { rect: [24, 448, 732, 370] },
  // card 的「外观」三连卡（填充 / 阴影 / 描边）
  card: { rect: [32, 390, 716, 460] },
}

const SAMPLE_STEP = 4
const BAND_BG_DISTANCE = 10
const BAND_MIN_SAMPLES = 6
const BAND_CLOSE_GAP = 16
const CLUSTER_BG_DISTANCE = 12
const CLUSTER_MIN_SAMPLES = 4
const CLUSTER_CLOSE_GAP = 14
const ARTIFACT_MAX_HEIGHT = 20
const HEADING_MAX_HEIGHT = 48
const HEADING_MAX_OFFSET = 140
const PAD_X = 20
const PAD_Y = 14

function analyze(image) {
  const bg = pixelAt(image, 3, 3)
  const rowSamples = []
  for (let y = 0; y < image.height; y++) {
    let count = 0
    for (let x = 0; x < image.width; x += SAMPLE_STEP) {
      if (colorDistance(pixelAt(image, x, y), bg) > BAND_BG_DISTANCE) count++
    }
    rowSamples.push(count)
  }
  const bands = []
  let start = null
  let gap = 0
  for (let y = 0; y <= image.height; y++) {
    const has = y < image.height && rowSamples[y] > BAND_MIN_SAMPLES
    if (has) {
      if (start === null) start = y
      gap = 0
    }
    else if (start !== null) {
      gap++
      // 内容延伸到截图底部时（长页面被视口截断），在图像末尾闭合最后一个区块
      if (gap > BAND_CLOSE_GAP || y === image.height) {
        const band = { top: start, bottom: y - gap }
        band.minX = extentX(image, band.top, band.bottom, bg).minX
        band.maxX = extentX(image, band.top, band.bottom, bg).maxX
        bands.push(band)
        start = null
        gap = 0
      }
    }
  }
  return { bg, bands }
}

/** 在一段行范围内，与参考色不同的像素的水平范围。 */
function extentX(image, top, bottom, reference) {
  let minX = image.width
  let maxX = 0
  for (let y = top; y <= bottom; y++) {
    for (let x = 0; x < image.width; x += 2) {
      if (colorDistance(pixelAt(image, x, y), reference) > BAND_BG_DISTANCE) {
        if (x < minX) minX = x
        break
      }
    }
    for (let x = image.width - 1; x >= 0; x -= 2) {
      if (colorDistance(pixelAt(image, x, y), reference) > BAND_BG_DISTANCE) {
        if (x > maxX) maxX = x
        break
      }
    }
  }
  return { minX, maxX }
}

/** 找出卡片的主背景色（卡片顶部行中出现最多的颜色）。 */
function cardBackground(image, band) {
  const counts = new Map()
  const y = band.top + 10
  for (let x = 0; x < image.width; x += SAMPLE_STEP) {
    const key = pixelAt(image, x, y).join(',')
    counts.set(key, (counts.get(key) || 0) + 1)
  }
  let best = null
  let bestCount = 0
  for (const [key, count] of counts) {
    if (count > bestCount) {
      best = key.split(',').map(Number)
      bestCount = count
    }
  }
  return best
}

/** 在卡片内找控件簇：与卡片背景色不同的连续行段。只在卡片的水平范围内采样。 */
function clusters(image, band, cardBg) {
  const found = []
  let start = null
  let gap = 0
  for (let y = band.top; y <= band.bottom + 1; y++) {
    let count = 0
    const inside = y < band.bottom
    if (inside) {
      for (let x = band.minX + 6; x <= band.maxX - 6; x += SAMPLE_STEP) {
        if (colorDistance(pixelAt(image, x, y), cardBg) > CLUSTER_BG_DISTANCE) count++
      }
    }
    const has = inside && count > CLUSTER_MIN_SAMPLES
    if (has) {
      if (start === null) start = y
      gap = 0
    }
    else if (start !== null) {
      gap++
      if (gap > CLUSTER_CLOSE_GAP || !inside) {
        found.push({ top: start, bottom: y - gap })
        start = null
        gap = 0
      }
    }
  }
  return found
}

function clusterExtentX(image, band, cardBg, top, bottom) {
  let minX = image.width
  let maxX = 0
  for (let y = top; y <= bottom; y++) {
    for (let x = band.minX + 2; x <= band.maxX - 2; x += 2) {
      if (colorDistance(pixelAt(image, x, y), cardBg) > CLUSTER_BG_DISTANCE) {
        if (x < minX) minX = x
        break
      }
    }
    for (let x = band.maxX - 2; x >= band.minX + 2; x -= 2) {
      if (colorDistance(pixelAt(image, x, y), cardBg) > CLUSTER_BG_DISTANCE) {
        if (x > maxX) maxX = x
        break
      }
    }
  }
  return { minX, maxX }
}

function inspectFamily(family) {
  const file = join(sourceDir, `${family}.png`)
  if (!existsSync(file)) return console.log(`${family}: 截图不存在`)
  const image = decodePng(readFileSync(file))
  const { bands } = analyze(image)
  const lines = [`${family}: ${image.width}x${image.height}，${bands.length} 个区块`]
  bands.forEach((band, index) => {
    const kind = index === 0 ? '页面头' : `卡片${index}`
    const cardBg = cardBackground(image, band)
    const list = clusters(image, band, cardBg)
    const parts = list.map((c) => {
      const role = index > 0 && c === list[0] && c.top - band.top < HEADING_MAX_OFFSET && c.bottom - c.top < HEADING_MAX_HEIGHT ? '标题' : ''
      return `y${c.top}-${c.bottom}(h${c.bottom - c.top})${role}`
    })
    lines.push(`  ${kind} y${band.top}-${band.bottom}: ${parts.join('  ') || '无簇'}`)
  })
  console.log(lines.join('\n'))
}

function cropFamily(family, plan) {
  const source = join(sourceDir, `${family}.png`)
  const output = join(componentsDir, `${family}.png`)
  const image = decodePng(readFileSync(source))
  // 显式矩形：直接按原图坐标裁
  if (plan && typeof plan === 'object' && Array.isArray(plan.rect)) {
    const [x, y, width, height] = plan.rect
    const data = Buffer.alloc(width * height * 3)
    for (let row = 0; row < height; row++) {
      const from = ((y + row) * image.width + x) * 3
      image.data.copy(data, row * width * 3, from, from + width * 3)
    }
    mkdirSync(componentsDir, { recursive: true })
    writeFileSync(output, encodePng({ width, height, data }))
    return console.log(`OK  ${family} <- 计划矩形 ${width}x${height}`)
  }
  const { bands } = analyze(image)
  const sections = bands.slice(1)
  // 显式计划 { card, clusters }：把指定区块内的指定簇（原始簇序号，0 起）当作卡片
  if (plan && typeof plan === 'object') {
    const band = plan.card === 'all' ? bands[0] : bands[plan.card]
    if (!band) return console.log(`${family}: 计划中的区块不存在`)
    const cardBg = cardBackground(image, band)
    const raw = clusters(image, band, cardBg)
    const list = plan.clusters.map((index) => raw[index]).filter(Boolean)
    if (!list.length) return console.log(`${family}: 计划中的簇不存在`)
    return writeCrop(image, band, cardBg, list, output, family, `计划 簇${plan.clusters.join('/')}`)
  }
  // 未显式指定卡片时，选择「可保留内容最高」的卡片
  const sectionIndex = typeof plan === 'number'
    ? plan
    : sections.map((_, index) => index).reduce((best, index) => {
      const contentHeight = keptClusters(image, sections[index]).reduce((sum, c) => sum + (c.bottom - c.top), 0)
      const bestHeight = keptClusters(image, sections[best]).reduce((sum, c) => sum + (c.bottom - c.top), 0)
      return contentHeight > bestHeight ? index : best
    }, 0) + 1
  const band = sections[sectionIndex - 1]
  if (!band) return console.log(`${family}: 没有第 ${sectionIndex} 张卡片（共 ${sections.length} 张）`)
  const list = keptClusters(image, band)
  if (!list.length) return console.log(`${family}: 卡片 ${sectionIndex} 内没有可裁的控件簇`)
  const cardBg = cardBackground(image, band)
  return writeCrop(image, band, cardBg, list, output, family, `卡片${sectionIndex} 簇${list.length}`)
}

function writeCrop(image, band, cardBg, list, output, family, label) {
  const top = Math.max(band.top, list[0].top - PAD_Y)
  const bottom = Math.min(band.bottom, list[list.length - 1].bottom + PAD_Y)
  let minX = band.maxX
  let maxX = band.minX
  for (const c of list) {
    const extent = clusterExtentX(image, band, cardBg, Math.max(c.top, band.top), Math.min(c.bottom, band.bottom))
    if (extent.minX < minX) minX = extent.minX
    if (extent.maxX > maxX) maxX = extent.maxX
  }
  minX = Math.max(0, minX - PAD_X)
  maxX = Math.min(image.width - 1, maxX + PAD_X)
  const width = maxX - minX + 1
  const height = bottom - top + 1
  const data = Buffer.alloc(width * height * 3)
  for (let y = 0; y < height; y++) {
    const source = ((top + y) * image.width + minX) * 3
    image.data.copy(data, y * width * 3, source, source + width * 3)
  }
  mkdirSync(componentsDir, { recursive: true })
  writeFileSync(output, encodePng({ width, height, data }))
  console.log(`OK  ${family} <- ${label}  ${width}x${height}  (原 ${image.width}x${image.height})`)
}

/** 卡片内经过清理（去边缘伪影 / 标题 / 尾注）后保留的控件簇。
 *  尾注规则：最后一簇若不足 56px 高（说明文字），剔除——不露出控件下方的说明文字。
 *  等高多行的控件页（如 checkbox 的状态列表）会被误伤，用 SHOT_PLAN 显式保留。 */
function keptClusters(image, band) {
  const cardBg = cardBackground(image, band)
  let list = clusters(image, band, cardBg)
  list = list.filter((c) => c.bottom - c.top >= ARTIFACT_MAX_HEIGHT || (c.top > band.top + 20 && c.bottom < band.bottom - 20))
  if (list.length && list[0].top - band.top < HEADING_MAX_OFFSET && list[0].bottom - list[0].top < HEADING_MAX_HEIGHT) list = list.slice(1)
  if (list.length > 1) {
    while (list.length > 1) {
      const last = list[list.length - 1]
      if (last.bottom - last.top >= 56) break
      list = list.slice(0, -1)
    }
  }
  return list
}

const args = argv.slice(2)
const families = existsSync(sourceDir)
  ? readdirSync(sourceDir).filter((name) => name.endsWith('.png')).map((name) => name.replace(/\.png$/, ''))
  : []

if (args.includes('--inspect')) {
  const only = args[args.indexOf('--family') + 1]
  for (const family of only ? [only] : families) inspectFamily(family)
  exit(0)
}

if (!existsSync(join(root, 'docs/ai'))) console.warn('WARN  仅应在仓库根目录运行')
for (const family of families) {
  const plan = SHOT_PLAN[family] ?? null
  if (plan === false) continue
  cropFamily(family, plan)
}
