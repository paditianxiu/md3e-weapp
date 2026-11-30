import type { TooltipPosition, TooltipSide } from './types'

interface Size {
  width: number
  height: number
}

interface Rect extends Size {
  left: number
  top: number
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(value, max))
}

export function tooltipPosition(anchor: Rect, panel: Size, viewport: Size, position: TooltipPosition, rtl: boolean) {
  const margin = 8
  const gap = 8
  const centerX = anchor.left + anchor.width / 2
  const centerY = anchor.top + anchor.height / 2
  const right = anchor.left + anchor.width
  const bottom = anchor.top + anchor.height
  const preferred: TooltipSide = position === 'start' ? (rtl ? 'right' : 'left') : position === 'end' ? (rtl ? 'left' : 'right') : position
  const opposite = { above: 'below', below: 'above', left: 'right', right: 'left' } as const
  const space = {
    above: anchor.top - panel.height - gap - margin,
    below: viewport.height - bottom - panel.height - gap - margin,
    left: anchor.left - panel.width - gap - margin,
    right: viewport.width - right - panel.width - gap - margin,
  }
  const alternatives: TooltipSide[] = preferred === 'above' || preferred === 'below' ? ['right', 'left'] : ['below', 'above']
  const candidates = [preferred, opposite[preferred], ...alternatives]
  const side = candidates.find(candidate => space[candidate] >= 0)
    ?? candidates.reduce((best, candidate) => space[candidate] > space[best] ? candidate : best)
  const vertical = side === 'above' || side === 'below'
  const left = clamp(
    vertical ? centerX - panel.width / 2 : side === 'left' ? anchor.left - panel.width - gap : right + gap,
    margin,
    viewport.width - panel.width - margin,
  )
  const top = clamp(
    vertical ? side === 'above' ? anchor.top - panel.height - gap : bottom + gap : centerY - panel.height / 2,
    margin,
    viewport.height - panel.height - margin,
  )
  const insetX = Math.min(14, panel.width / 2)
  const insetY = Math.min(14, panel.height / 2)
  const tipX = vertical ? clamp(centerX - left, insetX, panel.width - insetX) : side === 'left' ? panel.width : 0
  const tipY = vertical ? (side === 'above' ? panel.height : 0) : clamp(centerY - top, insetY, panel.height - insetY)
  return { left, top, side, tipX, tipY }
}
