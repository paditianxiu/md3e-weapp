interface ItemFrame {
  left: number
  width: number
}

interface MultiBrowseLayout {
  viewport: number
  count: number
  gap: number
  widths: number[]
}

export function createMultiBrowseLayout(viewport: number, count: number, spacing: number, itemWidth: number): MultiBrowseLayout {
  const visible = Math.min(count, 3)
  const gap = visible > 1 ? Math.min(spacing, viewport * 0.08) : 0
  const available = viewport - gap * Math.max(0, visible - 1)

  if (visible === 1) {
    return { viewport, count, gap, widths: [viewport] }
  }
  if (visible === 2) {
    const large = available * 0.62
    return { viewport, count, gap, widths: [large, available - large] }
  }

  // Fit the large, medium and small keylines into the viewport, including both gaps.
  const large = Math.min(available * 0.54, Math.max(available * 0.49, itemWidth))
  const small = Math.min(56, Math.max(40, available * 0.15), available * 0.18)
  return { viewport, count, gap, widths: [large, available - large - small, small] }
}

function frameAtStop(index: number, stop: number, layout: MultiBrowseLayout): ItemFrame {
  const { viewport, count, gap, widths } = layout
  const first = Math.min(stop, count - widths.length)
  const last = first + widths.length - 1
  const leading = widths.length === 3 && first > 0 && first === stop ? viewport * 0.075 : 0
  const available = viewport - gap * (widths.length - 1)
  const widthScale = (available - leading) / available
  const small = widths[widths.length - 1]! * widthScale

  if (index < first) {
    return { left: leading + (index - first) * (small + gap), width: small }
  }
  if (index > last) {
    return { left: viewport + gap + (index - last - 1) * (small + gap), width: small }
  }

  // At the end of the list, the large item shifts right and the preview cards
  // fill the leading side instead of leaving an empty trailing space.
  function widthAt(slot: number) {
    if (slot === stop) {
      return widths[0]! * widthScale
    }
    const rank = slot > stop ? slot - stop : widths.length - (slot - first) - 1
    return widths[rank]! * widthScale
  }

  let left = leading
  for (let slot = first; slot < index; slot++) {
    left += widthAt(slot) + gap
  }
  return { left, width: widthAt(index) }
}

export function multiBrowseStyles(layout: MultiBrowseLayout, position: number) {
  if (layout.count === 0) {
    return []
  }
  const start = Math.floor(position)
  const end = Math.min(start + 1, layout.count - 1)
  const fraction = position - start
  const first = Math.max(0, Math.min(start, layout.count - layout.widths.length) - 1)
  const last = Math.min(end, layout.count - layout.widths.length) + layout.widths.length - 1
  const asPercent = (value: number) => (value * 100 / layout.viewport).toFixed(4)
  const styles: string[] = []

  for (let index = 0; index < layout.count; index++) {
    if (index < first || index > last) {
      styles.push('display:none')
      continue
    }
    const from = frameAtStop(index, start, layout)
    const to = frameAtStop(index, end, layout)
    // Interpolate both edges between stops. The gap stays constant as items resize.
    const left = from.left + (to.left - from.left) * fraction
    const width = from.width + (to.width - from.width) * fraction
    styles[index] = `left:${asPercent(left)}%;width:${asPercent(width)}%`
  }
  return styles
}
