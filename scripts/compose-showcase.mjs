// 把 4 张组件特写拼成 README 头部使用的展示横幅 docs/images/showcase.png。
// 网格底色与页面背景一致（#fdf7ff），缩放后逐像素最近邻采样，无需第三方图像库。
//
//   node scripts/compose-showcase.mjs
//
// 调整成员或布局时修改 SHOTS / CELL_WIDTH / GUTTER 后重新运行。

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { decodePng, encodePng } from './png.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sourceDir = join(root, 'docs/images/components')
const outputPath = join(root, 'docs/images/showcase.png')
const BACKGROUND = [253, 247, 255] // 页面背景 --md3e-color-surface
const CELL_WIDTH = 720
const GUTTER = 24
const ROWS = [
  ['navigation-bar', 'button-group'],
  ['side-sheet', 'carousel'],
]

/** 最近邻缩放：只用于 2 倍图的小幅缩放，不会产生明显锯齿。 */
function scale(image, targetWidth) {
  const scaleRatio = targetWidth / image.width
  const targetHeight = Math.round(image.height * scaleRatio)
  const data = Buffer.alloc(targetWidth * targetHeight * 3)
  for (let y = 0; y < targetHeight; y++) {
    const sourceY = Math.min(image.height - 1, Math.floor(y / scaleRatio))
    for (let x = 0; x < targetWidth; x++) {
      const sourceX = Math.min(image.width - 1, Math.floor(x / scaleRatio))
      const source = (sourceY * image.width + sourceX) * 3
      const target = (y * targetWidth + x) * 3
      data[target] = image.data[source]
      data[target + 1] = image.data[source + 1]
      data[target + 2] = image.data[source + 2]
    }
  }
  return { width: targetWidth, height: targetHeight, data }
}

function paste(canvas, canvasWidth, image, offsetX, offsetY) {
  for (let y = 0; y < image.height; y++) {
    const source = y * image.width * 3
    const target = ((offsetY + y) * canvasWidth + offsetX) * 3
    image.data.copy(canvas.data, target, source, source + image.width * 3)
  }
}

const rows = ROWS.map((row) => row.map((family) => scale(decodePng(readFileSync(join(sourceDir, `${family}.png`))), CELL_WIDTH)))
const width = CELL_WIDTH * rows[0].length + GUTTER * (rows[0].length + 1)
const height = GUTTER * (rows.length + 1) + rows.reduce((sum, row) => sum + Math.max(...row.map((image) => image.height)), 0)
const canvas = { width, height, data: Buffer.alloc(width * height * 3) }
for (let i = 0; i < canvas.data.length; i += 3) canvas.data.set(BACKGROUND, i)

let offsetY = GUTTER
rows.forEach((row) => {
  const rowHeight = Math.max(...row.map((image) => image.height))
  row.forEach((image, index) => {
    paste(canvas, width, image, GUTTER + index * (CELL_WIDTH + GUTTER), offsetY + Math.round((rowHeight - image.height) / 2))
  })
  offsetY += rowHeight + GUTTER
})

mkdirSync(dirname(outputPath), { recursive: true })
writeFileSync(outputPath, encodePng(canvas))
console.log(`已生成 ${outputPath.replace(`${root}/`, '')}（${width}x${height}）`)
