/*
 * Copyright 2022 The Android Open Source Project
 * Portions ported to TypeScript by Kyra Labs, Copyright 2026 Kyra Labs.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 * Modified for mini-program scale normalization and responsive view geometry.
 */
import type { SliderSize } from './types'

// Geometry follows m3exp-web's m3e-motion/slider.ts and slider-defaults.css:
// Compose Material3 @19991f2c. Use percentage + pixel offsets instead of CSS
// container units and round(), so the track can resize in the mini-program.
export const sliderSizes = {
  xs: { track: 16, thumb: 44, corner: 8, icon: 0, padding: 0 },
  s: { track: 24, thumb: 44, corner: 8, icon: 0, padding: 0 },
  m: { track: 40, thumb: 44, corner: 12, icon: 24, padding: 6 },
  l: { track: 56, thumb: 68, corner: 16, icon: 24, padding: 6 },
  xl: { track: 96, thumb: 108, corner: 28, icon: 32, padding: 8 },
} satisfies Record<SliderSize, { track: number, thumb: number, corner: number, icon: number, padding: number }>

export interface SliderScale {
  min: number
  max: number
  divisions: number
}

export function finiteSliderNumber(value: number | null | undefined, fallback: number) {
  return typeof value === 'number' && value > -Infinity && value < Infinity ? value : fallback
}

export function sliderScale(min: number, max: number, step: number): SliderScale {
  const start = finiteSliderNumber(min, 0)
  const end = Math.max(start, finiteSliderNumber(max, 1))
  const extent = finiteSliderNumber(end - start, 0)
  const divisions = step > 0 && step < Infinity && extent > 0 ? Math.round(extent / step) : 0
  return {
    min: start,
    max: extent > 0 ? end : start,
    // A single interval has no internal stops, as in the reference's steps=0.
    divisions: divisions > 1 && divisions < Infinity ? divisions : 0,
  }
}

export function sliderValue(value: number, scale: SliderScale) {
  const { min, max, divisions } = scale
  const clamped = value >= min ? Math.min(max, value) : min
  if (!divisions || min === max) {
    return clamped
  }
  const position = (clamped - min) / (max - min) * divisions
  const lower = Math.floor(position)
  // Compose picks the earlier stop when the two distances are equal.
  const lowerValue = min + (max - min) * (lower / divisions)
  const upperValue = min + (max - min) * (Math.min(divisions, lower + 1) / divisions)
  return Math.abs(upperValue - clamped) < Math.abs(lowerValue - clamped) ? upperValue : lowerValue
}

export function sliderFraction(value: number, scale: SliderScale) {
  return scale.max > scale.min ? (value - scale.min) / (scale.max - scale.min) : 0
}

interface Point {
  fraction: number
  offset: number
}

function point(fraction: number, offset = 0): Point {
  return { fraction, offset }
}

function shift(from: Point, offset: number): Point {
  return point(from.fraction, from.offset + offset)
}

function subtract(end: Point, start: Point): Point {
  return point(end.fraction - start.fraction, end.offset - start.offset)
}

export function sliderPosition(at: Point) {
  const percentage = Math.round(at.fraction * 1e8) / 1e6
  const offset = Math.round(Math.abs(at.offset) * 1e4) / 1e4
  return offset ? `calc(${percentage}% ${at.offset < 0 ? '-' : '+'} ${offset}px)` : `${percentage}%`
}

export function sliderLayout(length: number, fraction: number, divisions: number, size: SliderSize, centered: boolean, withIcon: boolean) {
  const metrics = sliderSizes[size]
  const corner = Math.min(metrics.corner, length / 2)
  const at = (value: Point) => value.fraction * length + value.offset
  const position = point(fraction, divisions && fraction > 0 && fraction < 1 ? corner * (1 - 2 * fraction) : 0)
  const centre = point(0.5)
  const before = fraction < 0.5
  const after = fraction > 0.5
  const low = centered && !before ? centre : position
  const high = centered && before ? centre : position
  const startGap = centered ? (after ? 6 : 8) : 0
  const endGap = centered && before ? 6 : 8
  const threshold = divisions > 0 || (!centered && size === 'xs')
  const activeStart = centered ? shift(low, before ? startGap : 0) : point(0)
  const activeEnd = shift(high, centered && !after ? 0 : -endGap)
  const parts: { kind: string, start: Point, extent: Point, startRadius: number, endRadius: number }[] = []
  const stops: Point[] = []
  const add = (kind: string, start: Point, end: Point, startRadius: number, endRadius: number, minimum: number) => {
    if (at(end) - at(start) > minimum) {
      parts.push({ kind, start, extent: subtract(end, start), startRadius, endRadius })
      return true
    }
    return false
  }

  if (centered && add('inactive-start', point(0), shift(low, -startGap), corner, 2, threshold ? corner : 0) && !withIcon) {
    stops.push(point(0, corner))
  }
  if (add('inactive-end', shift(centered ? high : position, endGap), point(1), 2, corner, threshold ? corner : 0) && !withIcon) {
    stops.push(point(1, -corner))
  }
  add('active', activeStart, activeEnd, centered ? 2 : corner, 2, threshold ? (centered ? 2 : corner) : 0)

  const ticks: { position: Point, active: boolean }[] = []
  // Keep dense step scales cheap without changing their snapping. Every drawn
  // dot is still a real stop; limit the visual density and draw at most 101.
  const drawnDivisions = Math.min(divisions, Math.max(1, Math.floor((length - 2 * corner) / 8)), 100)
  const tickCount = divisions > 0 ? drawnDivisions + 1 : 0
  for (let index = 0; index < tickCount; index++) {
    const stop = Math.round(index * divisions / drawnDivisions)
    if (!withIcon && (stop === divisions || (centered && stop === 0))) {
      continue
    }
    const tick = point(stop / divisions, corner * (1 - 2 * stop / divisions))
    const location = at(tick)
    const thumbGap = centered && !after ? startGap : endGap
    const centreGap = after ? startGap : endGap
    if (Math.abs(location - at(position)) <= thumbGap || (centered && Math.abs(location - length / 2) <= centreGap)) {
      continue
    }
    ticks.push({ position: tick, active: location >= at(activeStart) && location <= at(activeEnd) })
  }

  let icon: { position: Point, active: boolean } | undefined
  if (withIcon) {
    if (at(activeEnd) - at(activeStart) > metrics.icon + 2 * metrics.padding) {
      icon = { position: point(0, metrics.padding + metrics.icon / 2), active: true }
    }
    else if (length - at(position) - 8 >= metrics.icon + 2 * metrics.padding) {
      icon = { position: shift(position, 8 + metrics.padding + metrics.icon / 2), active: false }
    }
  }
  return { thumb: position, parts, stops, ticks, icon }
}
