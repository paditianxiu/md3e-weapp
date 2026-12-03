<script setup lang="ts">
import type { ProgressDirection, ProgressShape, ProgressThickness } from '../progress/types'
import { computed, nextTick, onDetached, onReady, onResize, onShow, ref, useBoundingClientRect, watch } from 'wevu'
import { linearProgressParts, linearWaveX, linearWaveY, positiveProgressNumber, repeatedProgressGlyph } from '../progress/progress'
import { useProgressAnimation } from '../progress/use-progress-animation'

defineOptions({ name: 'Md3eLinearProgress', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  value?: number | null
  shape?: ProgressShape
  thickness?: ProgressThickness
  width?: number
  direction?: ProgressDirection
  amplitude?: number | null
  waveSpeed?: number | null
  reducedMotion?: boolean
  ariaLabel?: string
}>(), {
  // Preserve indeterminate mode through the native numeric property bridge.
  value: null,
  shape: 'flat',
  thickness: 'default',
  direction: 'ltr',
  amplitude: null,
  waveSpeed: null,
  ariaLabel: '加载中',
})

defineComponentJson({ component: true })

const { determinate, percentage, displayed, elapsed, phase, amplitudeIndex } = useProgressAnimation(props, false)
const thick = computed(() => props.thickness === 'thick')
const wavy = computed(() => props.shape === 'wavy')
const stroke = computed(() => thick.value ? 8 : 4)
const height = computed(() => wavy.value ? thick.value ? 14 : 10 : stroke.value)
const width = ref(positiveProgressNumber(props.width, 240))
const wavelength = computed(() => determinate.value ? 40 : 20)
const time = computed(() => props.reducedMotion ? 750 : elapsed.value)
const geometry = computed(() => linearProgressParts(width.value, stroke.value, determinate.value ? displayed.value : null, time.value, props.shape))
const bars = computed(() => geometry.value.filter(part => part.kind === 'track' || !wavy.value).map((part, index) => ({
  id: index,
  kind: part.kind,
  style: { left: `${part.start - stroke.value / 2}px`, width: `${part.end - part.start + stroke.value}px` },
})))
const waves = computed(() => geometry.value.filter(part => part.kind === 'indicator' && wavy.value).map((part, index) => {
  const start = linearWaveX(part.start, wavelength.value, phase.value, amplitudeIndex.value)
  const end = linearWaveX(part.end, wavelength.value, phase.value, amplitudeIndex.value)
  return {
    id: index,
    style: { left: `${start}px`, width: `${Math.max(0, end - start)}px` },
    ink: { left: `${-start - phase.value * wavelength.value}px` },
    caps: [start, end].map(x => ({
      left: `${x}px`,
      top: `${linearWaveY(x + phase.value * wavelength.value, wavelength.value, height.value, stroke.value, amplitudeIndex.value / 20)}px`,
    })),
  }
}))
const glyphs = computed(() => repeatedProgressGlyph(0xE100 + (thick.value ? 42 : 0) + (determinate.value ? 0 : 21) + amplitudeIndex.value, Math.ceil(width.value / wavelength.value) + 2))
const stop = computed(() => {
  if (!determinate.value) {
    return undefined
  }
  let size = Math.min(stroke.value, 4)
  let x = width.value - size - (wavy.value ? size === stroke.value ? 0 : stroke.value / 4 : Math.min((stroke.value - size) / 2, 6))
  if (wavy.value) {
    const end = displayed.value * width.value + stroke.value / 2
    if (x <= end) {
      size = Math.max(0, size - (end - x))
      x = end
    }
  }
  return size > 0 ? { left: `${x}px`, width: `${size}px`, height: `${size}px` } : undefined
})
const style = computed(() => ({
  '--md3e-linear-progress-width': props.width && props.width > 0 && props.width < Infinity ? `${props.width}px` : undefined,
  '--md3e-progress-height': `${height.value}px`,
  '--md3e-progress-stroke': `${stroke.value}px`,
}))

const query = useBoundingClientRect()
let version = 0
let detached = false
async function measure() {
  if (detached) {
    return
  }
  const current = ++version
  try {
    const rect = await query('.md3e-linear-progress')
    if (!detached && current === version && rect && rect.width > 0 && rect.width < Infinity) {
      width.value = rect.width
    }
  }
  catch {
    // Keep the last valid layout if this page has not rendered yet.
  }
}
watch(() => props.width, () => {
  width.value = positiveProgressNumber(props.width, width.value)
  void nextTick(() => measure())
})
onReady(() => {
  void measure()
})
onShow(() => {
  void nextTick(() => measure())
})
onResize(() => {
  void measure()
})
onDetached(() => {
  detached = true
  version++
})
</script>

<template>
  <view
    class="md3e-linear-progress"
    :style="style"
    aria-role="progressbar"
    :aria-label="ariaLabel"
    :aria-valuemin="determinate ? 0 : undefined"
    :aria-valuemax="determinate ? 100 : undefined"
    :aria-valuenow="determinate ? percentage : undefined"
  >
    <view class="md3e-linear-progress__drawing" :class="{ 'md3e-linear-progress__drawing--rtl': direction === 'rtl' }" aria-hidden="true">
      <view v-for="bar in bars" :key="bar.id" class="md3e-linear-progress__bar" :class="{ 'md3e-linear-progress__bar--track': bar.kind === 'track' }" :style="bar.style" />
      <view v-for="wave in waves" :key="wave.id" class="md3e-linear-progress__wave">
        <view class="md3e-linear-progress__clip" :style="wave.style">
          <text class="md3e-progress-glyph md3e-linear-progress__ink" :style="wave.ink">{{ glyphs }}</text>
        </view>
        <view v-for="(cap, index) in wave.caps" :key="index" class="md3e-linear-progress__cap" :style="cap" />
      </view>
      <view v-if="stop" class="md3e-linear-progress__stop" :style="stop" />
    </view>
  </view>
</template>

<style src="../progress/progress.css"></style>
