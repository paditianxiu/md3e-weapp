import { computed, onDetached, onReady, onResize, ref, useBoundingClientRect, watch } from 'wevu'
import { createMultiBrowseLayout, multiBrowseStyles } from './multi-browse-layout'

interface MultiBrowseOptions {
  enabled: () => boolean
  count: () => number
  current: () => number
  gap: () => number
  itemWidth: () => number
  select: (index: number) => void
}

interface Drag {
  id: number
  startX: number
  startY: number
  startPosition: number
  lastX: number
  lastTime: number
  velocity: number
  axis?: 'x' | 'y'
}

const intentThreshold = 6
const snapDuration = 220

export function useMultiBrowse(options: MultiBrowseOptions) {
  const queryRect = useBoundingClientRect()
  const viewportWidth = ref(360)
  const position = ref(options.current())
  const metrics = computed(() => createMultiBrowseLayout(viewportWidth.value, options.count(), options.gap(), options.itemWidth()))
  let drag: Drag | undefined
  let frameTimer: ReturnType<typeof setTimeout> | undefined
  let animationTarget: number | undefined
  let detached = false

  function clampPosition(value: number) {
    return Math.min(Math.max(0, options.count() - 1), Math.max(0, value))
  }

  const multiStyles = computed(() => options.enabled() ? multiBrowseStyles(metrics.value, clampPosition(position.value)) : [])

  async function measure() {
    const rect = await queryRect('.md3e-carousel')
    if (!detached && rect && rect.width > 0) {
      viewportWidth.value = rect.width
    }
  }

  function stopAnimation() {
    if (frameTimer !== undefined) {
      clearTimeout(frameTimer)
      frameTimer = undefined
    }
    animationTarget = undefined
  }

  function animateTo(target: number) {
    if (animationTarget === target) {
      return
    }
    stopAnimation()
    const start = position.value
    if (Math.abs(start - target) < 0.002) {
      position.value = target
      return
    }

    animationTarget = target
    const startedAt = Date.now()
    const tick = () => {
      const elapsed = Math.min(1, (Date.now() - startedAt) / snapDuration)
      position.value = elapsed === 1 ? target : start + (target - start) * (1 - (1 - elapsed) ** 3)
      if (elapsed < 1) {
        frameTimer = setTimeout(tick, 16)
      }
      else {
        stopAnimation()
      }
    }
    frameTimer = setTimeout(tick, 16)
  }

  function onMultiTouchStart(event: WechatMiniprogram.TouchEvent) {
    const touch = event.touches[0]
    if (event.touches.length !== 1 || !touch || options.count() < 2) {
      return
    }
    stopAnimation()
    drag = {
      id: touch.identifier,
      startX: touch.clientX,
      startY: touch.clientY,
      startPosition: position.value,
      lastX: touch.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
    }
  }

  function onMultiTouchMove(event: WechatMiniprogram.TouchEvent) {
    const touch = event.touches[0]
    if (!drag || event.touches.length !== 1 || touch?.identifier !== drag.id) {
      return
    }
    const dx = touch.clientX - drag.startX
    const dy = touch.clientY - drag.startY
    if (!drag.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= intentThreshold) {
      drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    }
    if (drag.axis !== 'x') {
      return
    }

    const elapsed = event.timeStamp - drag.lastTime
    if (elapsed > 0) {
      drag.velocity = (drag.lastX - touch.clientX) / elapsed
      drag.lastX = touch.clientX
      drag.lastTime = event.timeStamp
    }
    const stride = metrics.value.widths[0]! + metrics.value.gap
    position.value = clampPosition(drag.startPosition - dx / stride)
  }

  function onMultiTouchEnd(event: WechatMiniprogram.TouchEvent) {
    if (!drag || !event.changedTouches.some(touch => touch.identifier === drag?.id)) {
      return
    }
    const completed = drag
    drag = undefined
    if (completed.axis === 'x') {
      const stride = metrics.value.widths[0]! + metrics.value.gap
      const lookAhead = event.timeStamp - completed.lastTime < 90 ? completed.velocity * 70 / stride : 0
      const projected = position.value + Math.max(-0.4, Math.min(0.4, lookAhead))
      options.select(clampPosition(Math.round(projected)))
    }
    animateTo(options.current())
  }

  function onMultiTouchCancel() {
    drag = undefined
    animateTo(options.current())
  }

  onReady(measure)
  onResize(measure)
  onDetached(() => {
    detached = true
    stopAnimation()
  })
  watch(options.enabled, () => {
    drag = undefined
    stopAnimation()
    position.value = options.current()
  })
  watch(options.current, (current) => {
    if (options.enabled() && !drag) {
      animateTo(current)
    }
  })

  return { multiStyles, onMultiTouchStart, onMultiTouchMove, onMultiTouchEnd, onMultiTouchCancel }
}
