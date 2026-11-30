/*
 * Copyright 2022 The Android Open Source Project
 * Portions ported to TypeScript by Kyra Labs, Copyright 2026 Kyra Labs.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 * Adapted to native views and offline vector glyphs for the mini-program.
 */
import type { ProgressShape } from './types'
import { linearOffsets } from './frames'

export function unitProgress(value: number) {
  return value >= 0 ? Math.min(1, value) : 0
}

export function positiveProgressNumber(value: number | null | undefined, fallback: number) {
  return value && value > 0 && value < Infinity ? value : fallback
}

export function progressEasing(fraction: number, a: number, b: number, c: number, d: number) {
  if (!(fraction > 0 && fraction < 1)) {
    return fraction
  }
  const bezier = (p: number, q: number, t: number) => 3 * (1 - t) * (1 - t) * t * p + 3 * (1 - t) * t * t * q + t * t * t
  let low = 0
  let high = 1
  for (let index = 0; index < 24; index++) {
    const mid = (low + high) / 2
    if (bezier(a, c, mid) < fraction) {
      low = mid
    }
    else { high = mid }
  }
  return bezier(b, d, (low + high) / 2)
}

export function linearProgressFractions(elapsed: number) {
  const time = Math.max(0, elapsed) % 1750
  const line = (delay: number, duration: number) => progressEasing(unitProgress((time - delay) / duration), 0.3, 0, 0.8, 0.15)
  return [line(250, 1000), line(0, 1000), line(900, 850), line(650, 850)]
}

export function circularProgressFrame(elapsed: number) {
  const time = Math.max(0, elapsed) % 6000
  const index = Math.floor(time / 1500)
  const additional = 90 * index + 90 * Math.min(1, (time - index * 1500) / 300)
  const sweep = time <= 3000
    ? 0.1 + 0.77 * time / 3000
    : 0.87 - 0.77 * progressEasing((time - 3000) / 3000, 0.2, 0, 0, 1)
  return { rotation: 1080 * time / 6000 + additional, sweep }
}

export interface LinearProgressPart {
  kind: 'track' | 'indicator'
  start: number
  end: number
}

export function linearProgressParts(width: number, stroke: number, value: number | null, elapsed: number, shape: ProgressShape) {
  const cap = Math.min(width / 2, stroke / 2)
  const fit = (position: number) => Math.max(cap, Math.min(width - cap, position))
  const parts: LinearProgressPart[] = []
  const add = (kind: LinearProgressPart['kind'], start: number, end: number, visible: boolean) => {
    if (visible) {
      parts.push({ kind, start: fit(Math.min(start, end)), end: fit(Math.max(start, end)) })
    }
  }
  if (value !== null && shape === 'flat') {
    const head = value * width
    const start = head + Math.min(head, 4 + stroke)
    add('track', start, width, start < width)
    add('indicator', 0, head, value > 0)
  }
  else if (shape === 'flat') {
    const [tail1 = 0, head1 = 0, tail2 = 0, head2 = 0] = linearProgressFractions(elapsed).map(value => value * width)
    const gap = 4 + stroke
    add('track', head1 > 0 ? head1 + gap : 0, width, head1 < width - gap)
    add('indicator', tail1, head1, head1 > tail1)
    add('track', head2 > 0 ? head2 + gap : 0, tail1 < width ? tail1 - gap : width, tail1 > gap)
    add('indicator', tail2, head2, head2 > tail2)
    add('track', 0, tail2 < width ? tail2 - gap : width, tail2 > gap)
  }
  else {
    const fractions = value === null ? linearProgressFractions(elapsed) : [0, value]
    const head = (fractions[1] ?? 0) * width
    const adjustedGap = head < cap ? 0 : Math.min(head - cap, 4)
    const spacing = head >= cap ? adjustedGap + cap * 2 : adjustedGap
    let nextEnd = width - cap
    for (let index = 0; index < fractions.length; index += 2) {
      const tail = (fractions[index] ?? 0) * width
      const head = (fractions[index + 1] ?? 0) * width
      const start = fit(tail)
      const end = fit(head)
      add('track', end + spacing, nextEnd, nextEnd > end + spacing)
      if (head > tail) {
        add('indicator', start, end, true)
        nextEnd = Math.max(cap, start - spacing)
      }
    }
    add('track', cap, nextEnd, nextEnd > cap)
  }
  return parts
}

export function linearWaveY(x: number, wavelength: number, height: number, stroke: number, amplitude: number) {
  const fraction = ((x / wavelength) % 1 + 1) % 1
  const half = fraction < 0.5
  const time = (fraction * 2) % 1
  return height / 2 + (half ? 1 : -1) * 2 * time * (1 - time) * (height - stroke) * amplitude
}

export function linearWaveX(x: number, wavelength: number, phase: number, amplitude: number) {
  if (amplitude === 0) {
    return x
  }
  const shifted = x / wavelength + phase
  const index = Math.floor(shifted)
  const position = (shifted - index) * 256
  const low = Math.floor(position)
  const offsets = linearOffsets[wavelength === 40 ? 0 : 1]!
  const a = offsets[low]!
  const b = offsets[Math.min(256, low + 1)]!
  return (index + a + (b - a) * (position - low) - phase) * wavelength
}

export function repeatedProgressGlyph(codepoint: number, count: number) {
  const glyph = String.fromCharCode(codepoint)
  let result = ''
  for (let index = 0; index < count; index++) {
    result += glyph
  }
  return result
}
