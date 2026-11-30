import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import ts from 'typescript'

// Maintenance only: node scripts/generate-progress.mjs ../m3exp-web [python]
// Uses the same fonttools + brotli toolchain as the other vector fonts.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const reference = path.resolve(process.argv[2] ?? path.join(root, '../m3exp-web'))
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'md3e-progress-'))
const output = path.join(root, 'src/pages/components/progress')

function compileDirectory(source, destination) {
  fs.mkdirSync(destination, { recursive: true })
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      compileDirectory(path.join(source, entry.name), path.join(destination, entry.name))
    }
    else if (entry.name.endsWith('.ts') && !entry.name.includes('.test.') && !entry.name.endsWith('.d.ts')) {
      const compiled = ts.transpileModule(fs.readFileSync(path.join(source, entry.name), 'utf8'), {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
      }).outputText
      fs.writeFileSync(path.join(destination, entry.name.replace(/\.ts$/, '.js')), compiled)
    }
  }
}

try {
  compileDirectory(path.join(reference, 'packages/m3e-shapes/src'), path.join(temporary, 'shapes'))
  const require = createRequire(pathToFileURL(path.join(temporary, 'entry.cjs')))
  const { PathMeasure } = require('./shapes/path-measure.js')
  const { CircularWavyPathCache } = require('./shapes/progress-indicator.js')
  const glyphs = []
  const circularPoints = []
  const circularLengths = []
  const linearOffsets = []
  const cache = new CircularWavyPathCache()
  const round = value => Math.round(value * 1e6) / 1e6
  for (const wavelength of [40, 20]) {
    const measure = new PathMeasure([
      ['M', 0, 0],
      ['Q', wavelength / 4, 6, wavelength / 2, 0],
      ['Q', wavelength * 3 / 4, -6, wavelength, 0],
    ])
    const offsets = []
    for (let index = 0; index <= 256; index++) {
      const distance = measure.length * index / 256
      offsets.push(round(measure.getSegment(distance, distance)[0][1] / wavelength))
    }
    linearOffsets.push(offsets)
  }
  for (let amplitude = 0; amplitude <= 20; amplitude++) {
    // Both default (48/4) and thick (52/8) have a 44px drawing diameter,
    // and therefore nine waves at the reference's 15px wavelength.
    const path = cache.paths({
      size: 100,
      wavelength: Math.PI * 100 / 9,
      start: 0,
      end: 1,
      amplitude: amplitude / 20,
      waveOffset: 0,
      motion: false,
      gap: 0,
      stroke: 0,
      trackStroke: 0,
    }, amplitude > 0 && amplitude < 20).progress
    const measure = new PathMeasure(path, true)
    const points = []
    for (let index = 0; index <= 256; index++) {
      const distance = measure.length * index / 256
      const point = measure.getSegment(distance, distance)[0]
      points.push([round((point[1] - 50) / 100), round((point[2] - 50) / 100)])
    }
    circularPoints.push(points)
    circularLengths.push(round(measure.length / 100))
    for (const [thick, size, stroke] of [[false, 48, 4], [true, 52, 8]]) {
      const samples = []
      for (let index = 0; index < 1536; index++) {
        const distance = measure.length * index / 1536
        const point = measure.getSegment(distance, distance)[0]
        samples.push([size / 2 + (point[1] - 50) * 44 / 100, size / 2 + (point[2] - 50) * 44 / 100])
      }
      glyphs.push({ codepoint: 0xE000 + (thick ? 21 : 0) + amplitude, width: size, height: size, stroke, closed: true, points: samples })
    }
    for (const [thick, height, stroke] of [[false, 10, 4], [true, 14, 8]]) {
      for (const [indeterminate, wavelength] of [[false, 40], [true, 20]]) {
        const points = []
        for (let index = 0; index <= 256; index++) {
          const x = index / 256 * wavelength
          const half = x < wavelength / 2
          const t = (x / wavelength * 2) % 1
          const y = height / 2 + (half ? 1 : -1) * 2 * t * (1 - t) * (height - stroke) * amplitude / 20
          points.push([x, y])
        }
        glyphs.push({ codepoint: 0xE100 + (thick ? 42 : 0) + (indeterminate ? 21 : 0) + amplitude, width: wavelength, height, stroke, closed: false, points })
      }
    }
  }
  fs.mkdirSync(output, { recursive: true })
  const input = path.join(temporary, 'glyphs.json')
  fs.writeFileSync(input, JSON.stringify(glyphs))
  const python = spawnSync(process.argv[3] ?? 'python', [path.join(root, 'scripts/progress-font.py'), input, output], { stdio: 'inherit' })
  if (python.error || python.status !== 0) {
    throw python.error ?? new Error(`Font generation exited with ${python.status}`)
  }
  const header = '// Generated by scripts/generate-progress.mjs from m3exp-web.\n'
    + '// AndroidX / Kyra Labs, Apache-2.0; see NOTICE and LICENSE.\n'
  const table = value => JSON.stringify(value).replace(/,/g, ', ')
  const packedPoints = circularPoints.map((points) => {
    let packed = ''
    for (const point of points) {
      packed += String.fromCharCode(Math.round(point[0] * 10000) + 32768, Math.round(point[1] * 10000) + 32768)
    }
    return packed
  })
  const pointSource = packedPoints.map(value => `'${value}'`).join(', ')
  const frameSource = `${header}export const circularLengths = ${table(circularLengths)}\n`
    + '// Packed x/y coordinates: charCode = coordinate * 10000 + 32768.\n'
    + `export const circularPoints = [${pointSource}]\n`
    + `export const linearOffsets = ${table(linearOffsets)}\n`
  fs.writeFileSync(path.join(output, 'frames.ts'), frameSource)
  fs.copyFileSync(path.join(reference, 'LICENSE'), path.join(output, 'LICENSE'))
  console.log(`Generated ${glyphs.length} vector glyphs and 21 circular arc-length tables`)
}
finally {
  fs.rmSync(temporary, { recursive: true, force: true })
}
