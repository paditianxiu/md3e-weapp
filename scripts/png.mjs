// 纯 Node 的 24 位 RGB PNG 编解码（无第三方依赖，用内置 zlib）。
// 只支持本项目截图的格式：8-bit depth、color type 2（RGB）、非隔行。

import { deflateSync, inflateSync } from 'node:zlib'

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

const CRC_TABLE = (() => {
  const table = new Int32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[n] = c
  }
  return table
})()

function crc32(buffer) {
  let c = 0xffffffff
  for (let i = 0; i < buffer.length; i++) c = CRC_TABLE[(c ^ buffer[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([length, body, crc])
}

function paeth(a, b, c) {
  const p = a + b - c
  const pa = Math.abs(p - a)
  const pb = Math.abs(p - b)
  const pc = Math.abs(p - c)
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c
}

/** 解码 8-bit RGB 非隔行 PNG → { width, height, data(每像素 3 字节) } */
export function decodePng(buffer) {
  if (!buffer.subarray(0, 8).equals(PNG_SIGNATURE)) throw new Error('不是 PNG 文件')
  let position = 8
  let width = 0
  let height = 0
  const idat = []
  while (position < buffer.length) {
    const length = buffer.readUInt32BE(position)
    const type = buffer.subarray(position + 4, position + 8).toString('ascii')
    const data = buffer.subarray(position + 8, position + 8 + length)
    if (type === 'IHDR') {
      width = data.readUInt32BE(0)
      height = data.readUInt32BE(4)
      const bitDepth = data[8]
      const colorType = data[9]
      const interlace = data[12]
      if (bitDepth !== 8 || colorType !== 2 || interlace !== 0) throw new Error(`不支持的 PNG 格式：depth=${bitDepth} color=${colorType} interlace=${interlace}`)
    }
    else if (type === 'IDAT') idat.push(data)
    else if (type === 'IEND') break
    position += 12 + length
  }
  const raw = inflateSync(Buffer.concat(idat))
  const stride = width * 3
  const out = Buffer.alloc(width * height * 3)
  let previous = Buffer.alloc(stride)
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)]
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1))
    const current = Buffer.from(line)
    for (let x = 0; x < stride; x++) {
      const a = x >= 3 ? current[x - 3] : 0
      const b = previous[x]
      const c = x >= 3 ? previous[x - 3] : 0
      if (filter === 1) current[x] = (current[x] + a) & 0xff
      else if (filter === 2) current[x] = (current[x] + b) & 0xff
      else if (filter === 3) current[x] = (current[x] + ((a + b) >> 1)) & 0xff
      else if (filter === 4) current[x] = (current[x] + paeth(a, b, c)) & 0xff
    }
    current.copy(out, y * stride)
    previous = current
  }
  return { width, height, data: out }
}

/** 把 { width, height, data } 编码为 PNG（每行 filter 0）。 */
export function encodePng(image) {
  const stride = image.width * 3
  const raw = Buffer.alloc((stride + 1) * image.height)
  for (let y = 0; y < image.height; y++) {
    raw[y * (stride + 1)] = 0
    image.data.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(image.width, 0)
  ihdr.writeUInt32BE(image.height, 4)
  ihdr[8] = 8
  ihdr[9] = 2
  return Buffer.concat([
    PNG_SIGNATURE,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

/** 从解码后的图像取像素 [r, g, b]。 */
export function pixelAt(image, x, y) {
  const offset = (y * image.width + x) * 3
  return [image.data[offset], image.data[offset + 1], image.data[offset + 2]]
}

export function colorDistance(a, b) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2])
}
