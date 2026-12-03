import type { MenuDirection, MenuOffset, MenuPosition, MenuRect } from './types'

// Adapted from m3exp-web (Copyright 2026 Kyra Labs, Apache-2.0),
// packages/m3e-motion/src/menu-position.ts, a port of AndroidX Compose
// DropdownMenuPositionProvider (Copyright The Android Open Source Project).
// Modified for native mini-program bounds and scrollable viewport limits.
export function menuPosition(
  anchor: MenuRect,
  menu: { width: number, height: number },
  viewport: { width: number, height: number },
  position: MenuPosition = 'below',
  direction: MenuDirection = 'ltr',
  offset: MenuOffset = { x: 0, y: 0 },
  baseline = false,
) {
  const rtl = direction === 'rtl'
  const horizontalMargin = baseline ? 0 : 8
  const verticalMargin = Math.min(48, Math.max(0, (viewport.height - 1) / 2))
  const width = Math.max(0, Math.min(menu.width, viewport.width - 2 * horizontalMargin))
  const height = Math.max(0, Math.min(menu.height, viewport.height - 2 * verticalMargin))
  const right = anchor.left + anchor.width
  const bottom = anchor.top + anchor.height
  const sameStart = rtl ? right - width : anchor.left
  const sameEnd = rtl ? anchor.left : right - width
  const before = rtl ? right : anchor.left - width
  const after = rtl ? anchor.left - width : right
  const edgeX = anchor.left + anchor.width / 2 < viewport.width / 2 ? 0 : viewport.width - width
  const edgeY = anchor.top + anchor.height / 2 < viewport.height / 2 ? 0 : viewport.height - height
  const side = position === 'start' || position === 'left' || position === 'end' || position === 'right'
  const start = position === 'start' || position === 'left'
  const xs = side ? (start ? [before, after, edgeX] : [after, before, edgeX]) : [sameStart, sameEnd, edgeX]
  const ys = side
    ? [anchor.top, bottom - height, edgeY]
    : position === 'above'
      ? [anchor.top - height, bottom, anchor.top - Math.round(height / 2), edgeY]
      : [bottom, anchor.top - height, anchor.top - Math.round(height / 2), edgeY]
  const finite = (n: number) => n > -Infinity && n < Infinity ? n : 0
  const pick = (values: number[], size: number, space: number, margin: number) => {
    for (const candidate of values) {
      if (candidate >= margin && candidate + size <= space - margin) {
        return candidate
      }
    }
    return Math.max(margin, Math.min(space - margin - size, values[values.length - 1]!))
  }
  const x = pick(xs.map(x => x + finite(offset.x) * (rtl ? -1 : 1)), width, viewport.width, horizontalMargin)
  const y = pick(ys.map(y => y + finite(offset.y)), height, viewport.height, verticalMargin)
  const originX = x >= right
    ? 0
    : x + width <= anchor.left
      ? 1
      : width === 0
        ? 0
        : ((Math.max(anchor.left, x) + Math.min(right, x + width)) / 2 - x) / width
  const originY = y >= bottom
    ? 0
    : y + height <= anchor.top
      ? 1
      : height === 0
        ? 0
        : ((Math.max(anchor.top, y) + Math.min(bottom, y + height)) / 2 - y) / height
  return { x, y, width, height, originX, originY }
}
