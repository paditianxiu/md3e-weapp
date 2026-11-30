/* AndroidX / Kyra Labs, Apache-2.0. Adapted; see NOTICE and LICENSE. */
import type { ProgressShape } from './types'
import { circularLengths, circularPoints } from './frames'
import { circularProgressFrame } from './progress'

function wavePoint(amplitude: number, fraction: number) {
  const points = circularPoints[amplitude]!
  const offset = ((fraction % 1) + 1) % 1 * 256
  const index = Math.floor(offset)
  const time = offset - index
  const x = points.charCodeAt(index * 2)
  const y = points.charCodeAt(index * 2 + 1)
  return {
    x: (x + (points.charCodeAt(index * 2 + 2) - x) * time - 32768) / 10000,
    y: (y + (points.charCodeAt(index * 2 + 3) - y) * time - 32768) / 10000,
  }
}

function pointAngle(point: { x: number, y: number }, fraction: number) {
  const angle = Math.atan2(point.x, -point.y) * 180 / Math.PI
  return angle + Math.round((fraction * 360 - angle) / 360) * 360
}

function rotatePoint(point: { x: number, y: number }, angle: number, diameter: number, size: number) {
  const radians = angle * Math.PI / 180
  return {
    left: `${50 + (point.x * Math.cos(radians) - point.y * Math.sin(radians)) * diameter / size * 100}%`,
    top: `${50 + (point.x * Math.sin(radians) + point.y * Math.cos(radians)) * diameter / size * 100}%`,
  }
}

function circlePoint(angle: number, diameter: number, size: number) {
  return rotatePoint({ x: 0, y: -0.5 }, angle, diameter, size)
}

function arc(start: number, sweep: number, rotation: number) {
  const sectors = []
  for (let index = 0; index < 2; index++) {
    const extent = Math.min(180, sweep - index * 180)
    if (extent > 0) {
      const angle = start + index * 180
      sectors.push({
        sector: { transform: `rotate(${angle}deg)` },
        cut: { transform: `rotate(${extent - 180}deg)` },
        ink: { transform: `rotate(${180 - extent - angle + rotation}deg)` },
      })
    }
  }
  return { full: sweep >= 359.9999, sectors, ink: { transform: `rotate(${rotation}deg)` } }
}

export function circularProgressLayers(value: number | null, elapsed: number, shape: ProgressShape, thick: boolean, amplitude: number, phase: number) {
  const wavy = shape === 'wavy'
  const size = thick ? 52 : wavy ? 48 : 40
  const stroke = thick ? 8 : 4
  const diameter = size - stroke
  const frame = circularProgressFrame(elapsed)
  const progress = value ?? frame.sweep
  const layers = []
  const rotation = value === null ? frame.rotation + 90 : 0
  const length = progress * (wavy ? circularLengths[amplitude]! : Math.PI) * diameter
  const spacing = wavy
    ? Math.min(length, stroke / 2) * 2 + Math.min(length, 4)
    : Math.min(length, (4 + stroke) * diameter / size)
  const gapAngle = spacing / (Math.PI * diameter) * 360
  const trackSweep = 360 - progress * 360 - 2 * gapAngle
  if ((value !== null || wavy) && trackSweep > 0) {
    const start = progress * 360 + gapAngle
    layers.push({
      kind: 'track',
      glyph: '',
      ...arc(start, trackSweep, 0),
      caps: trackSweep < 359.9999 ? [circlePoint(start, diameter, size), circlePoint(360 - gapAngle, diameter, size)] : [],
    })
  }
  if (progress > 0) {
    const offset = wavy && amplitude > 0 ? phase : 0
    const first = wavePoint(amplitude, offset)
    const last = wavePoint(amplitude, offset + progress)
    const start = wavy ? pointAngle(first, offset) - offset * 360 : 0
    const end = wavy ? pointAngle(last, offset + progress) - offset * 360 : progress * 360
    layers.push({
      kind: 'indicator',
      glyph: wavy ? String.fromCharCode(0xE000 + (thick ? 21 : 0) + amplitude) : '',
      ...arc(start, end - start, -offset * 360),
      caps: progress < 1
        ? wavy
          ? [rotatePoint(first, -offset * 360, diameter, size), rotatePoint(last, -offset * 360, diameter, size)]
          : [circlePoint(0, diameter, size), circlePoint(progress * 360, diameter, size)]
        : [],
    })
  }
  return { size, stroke, layers, rotation: { transform: `rotate(${rotation}deg)` } }
}
