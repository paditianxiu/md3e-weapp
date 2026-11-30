<script setup lang="ts">
import { computed, onAttached, onDetached, onHide, onShow, ref, watch } from 'wevu'
import { morphRotations } from './frames'

defineOptions({ name: 'Md3eLoadingIndicator', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  contained?: boolean
  progress?: number | null
  size?: number
  reducedMotion?: boolean
  ariaLabel?: string
}>(), {
  // Native numeric properties otherwise turn an omitted progress into 0.
  progress: null,
  ariaLabel: '加载中',
})

defineComponentJson({ component: true })

const isDeterminate = computed(() => typeof props.progress === 'number')
const progressValue = computed(() => {
  const value = props.progress ?? 0
  return value >= 0 ? Math.min(1, value) : 0
})
const percentage = computed(() => Math.round(progressValue.value * 100))
const elapsedMillis = ref(0)
const frameIndex = computed(() => {
  const completed = Math.floor(elapsedMillis.value / 650)
  const step = Math.min(19, Math.floor(elapsedMillis.value % 650 / 32.5))
  return completed % 7 * 20 + step
})
const glyph = computed(() => String.fromCharCode(isDeterminate.value
  ? 0xE100 + percentage.value
  : 0xE000 + frameIndex.value))
const shapeStyle = computed(() => {
  // Seven quarter turns do not end on a whole turn. Carry that rotation into
  // each subsequent cycle instead of snapping back to the first orientation.
  const cycles = Math.floor(elapsedMillis.value / 4550)
  const rotation = isDeterminate.value
    ? -180 * progressValue.value
    : morphRotations[frameIndex.value]! + cycles * 630 % 360 + 360 * (elapsedMillis.value % 4666) / 4666
  return { transform: `rotate(${Math.round(rotation * 1000) / 1000}deg)` }
})
const style = computed(() => ({
  '--md3e-loading-indicator-size': props.size && props.size > 0 && props.size < Infinity ? `${props.size}px` : undefined,
}))

let attached = false
let visible = true
let startedAt = 0
let pausedMillis = 0
let timer: ReturnType<typeof setTimeout> | undefined

function stopAnimation() {
  if (timer !== undefined) {
    pausedMillis = Math.max(0, Date.now() - startedAt)
    clearTimeout(timer)
    timer = undefined
  }
}

function startAnimation() {
  if (!attached || !visible || isDeterminate.value || props.reducedMotion || timer !== undefined) {
    return
  }
  startedAt = Date.now() - pausedMillis
  const tick = () => {
    elapsedMillis.value = Math.max(0, Date.now() - startedAt)
    // Keep bridge updates small: one vector glyph and one rotation, about 30 fps.
    timer = setTimeout(tick, 33)
  }
  tick()
}

watch([isDeterminate, () => props.reducedMotion], () => {
  stopAnimation()
  pausedMillis = 0
  elapsedMillis.value = 0
  startAnimation()
}, { flush: 'sync' })

onAttached(() => {
  attached = true
  startAnimation()
})
onHide(() => {
  visible = false
  stopAnimation()
})
onShow(() => {
  visible = true
  startAnimation()
})
onDetached(() => {
  attached = false
  stopAnimation()
})
</script>

<template>
  <view
    class="md3e-loading-indicator"
    :class="{ 'md3e-loading-indicator--contained': contained }"
    :style="style"
    aria-role="progressbar"
    :aria-label="ariaLabel"
    :aria-valuemin="isDeterminate ? 0 : undefined"
    :aria-valuemax="isDeterminate ? 100 : undefined"
    :aria-valuenow="isDeterminate ? percentage : undefined"
  >
    <text class="md3e-loading-indicator__shape" :style="shapeStyle" aria-hidden="true">{{ glyph }}</text>
  </view>
</template>

<style src="./loading-indicator.css"></style>
