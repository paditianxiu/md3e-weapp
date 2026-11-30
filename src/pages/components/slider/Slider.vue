<script setup lang="ts">
import type { IconName } from '../../../md3e/icon/glyphs'
import type { SliderDirection, SliderOrientation, SliderSize, SliderVariant } from './types'
import { computed, nextTick, onDetached, onHide, onReady, onResize, onShow, ref, useBoundingClientRect, watch } from 'wevu'
import Md3eIcon from '../../../md3e/icon/Icon.vue'
import { finiteSliderNumber, sliderFraction, sliderLayout, sliderPosition, sliderScale, sliderSizes, sliderValue } from './slider'

defineOptions({ name: 'Md3eSlider', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: number | null
  defaultValue?: number | null
  min?: number
  max?: number
  step?: number
  size?: SliderSize
  variant?: SliderVariant
  orientation?: SliderOrientation
  direction?: SliderDirection
  disabled?: boolean
  icon?: IconName
  length?: number
  showValue?: boolean
  valueText?: string
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: null,
  min: 0,
  max: 1,
  step: 0,
  size: 'xs',
  variant: 'standard',
  orientation: 'horizontal',
  direction: 'ltr',
  showValue: true,
  ariaLabel: '滑块',
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
  'change': [value: number]
  'change-end': [value: number]
}>()

defineComponentJson({ component: true })

const scale = computed(() => sliderScale(props.min, props.max, props.step))
const localValue = ref(props.defaultValue ?? scale.value.min)
const value = computed(() => sliderValue(props.modelValue ?? localValue.value, scale.value))
const fraction = computed(() => sliderFraction(value.value, scale.value))
const metrics = computed(() => sliderSizes[props.size])
const vertical = computed(() => props.orientation === 'vertical')
const reversed = computed(() => !vertical.value && props.direction === 'rtl')
const canInteract = computed(() => !props.disabled && scale.value.max > scale.value.min)
const dragging = ref(false)
const valueLabel = computed(() => props.valueText || String(Math.round(value.value * 100) / 100))
const trackLength = ref(240)
const withIcon = computed(() => !!props.icon && props.variant === 'standard' && metrics.value.icon > 0)
const layout = computed(() => sliderLayout(trackLength.value, fraction.value, scale.value.divisions, props.size, props.variant === 'centered', withIcon.value))
const style = computed(() => ({
  '--md3e-slider-length': props.length && props.length > 0 && props.length < Infinity ? `${props.length}px` : undefined,
  '--md3e-slider-cross-size': `${Math.max(48, metrics.value.thumb)}px`,
  '--md3e-slider-track-size': `${metrics.value.track}px`,
  '--md3e-slider-thumb-size': `${metrics.value.thumb}px`,
}))
const axis = computed(() => vertical.value ? 'bottom' : reversed.value ? 'right' : 'left')
const parts = computed(() => layout.value.parts.map((part) => {
  const startRadius = `${part.startRadius}px`
  const endRadius = `${part.endRadius}px`
  return {
    kind: part.kind,
    style: {
      [axis.value]: sliderPosition(part.start),
      [vertical.value ? 'height' : 'width']: sliderPosition(part.extent),
      'border-radius': vertical.value
        ? `${endRadius} ${endRadius} ${startRadius} ${startRadius}`
        : reversed.value
          ? `${endRadius} ${startRadius} ${startRadius} ${endRadius}`
          : `${startRadius} ${endRadius} ${endRadius} ${startRadius}`,
    },
  }
}))
const thumbStyle = computed(() => ({ [axis.value]: sliderPosition(layout.value.thumb) }))
const stops = computed(() => layout.value.stops.map(position => ({ [axis.value]: sliderPosition(position) })))
const ticks = computed(() => layout.value.ticks.map(tick => ({
  active: tick.active,
  style: { [axis.value]: sliderPosition(tick.position) },
})))
const iconStyle = computed(() => layout.value.icon ? { [axis.value]: sliderPosition(layout.value.icon.position) } : {})

interface TrackRect { left: number, top: number, width: number, height: number }
interface Gesture {
  id: number
  x: number
  y: number
  initial: number
  last: number
  ended: boolean
  rect?: TrackRect
}

const queryRect = useBoundingClientRect()
let gesture: Gesture | undefined
let detached = false
let hidden = false
let measureVersion = 0

function cancelInteraction() {
  gesture = undefined
  dragging.value = false
}

function publish(next: number, session: Gesture) {
  if (next === session.last) {
    return
  }
  session.last = next
  if (props.modelValue == null) {
    localValue.value = next
  }
  emit('update:modelValue', next)
  emit('change', next)
}

function updateGesture(session: Gesture) {
  const rect = session.rect
  if (gesture !== session || !rect || !canInteract.value) {
    return
  }
  const raw = vertical.value
    ? (rect.top + rect.height - session.y) / rect.height
    : reversed.value ? (rect.left + rect.width - session.x) / rect.width : (session.x - rect.left) / rect.width
  const ratio = Math.max(0, Math.min(1, finiteSliderNumber(raw, 0)))
  publish(sliderValue(scale.value.min + (scale.value.max - scale.value.min) * ratio, scale.value), session)
  if (session.ended) {
    cancelInteraction()
    if (session.last !== session.initial) {
      emit('change-end', session.last)
    }
  }
}

async function measure(session?: Gesture) {
  if (detached || hidden || (!session && gesture)) {
    return
  }
  const version = ++measureVersion
  try {
    const rect = await queryRect('.md3e-slider__track')
    if (detached || hidden || version !== measureVersion) {
      return
    }
    const length = rect ? (vertical.value ? rect.height : rect.width) : 0
    if (!rect || !(length > 0) || !(length < Infinity)) {
      if (session && gesture === session) {
        cancelInteraction()
      }
      return
    }
    trackLength.value = length
    if (session && gesture === session) {
      session.rect = rect
      updateGesture(session)
    }
  }
  catch {
    if (session && gesture === session) {
      cancelInteraction()
    }
  }
}

function onTouchStart(event: WechatMiniprogram.TouchEvent) {
  cancelInteraction()
  const touch = event.touches[0]
  if (!canInteract.value || detached || hidden || event.touches.length !== 1 || !touch) {
    return
  }
  gesture = { id: touch.identifier, x: touch.clientX, y: touch.clientY, initial: value.value, last: value.value, ended: false }
  dragging.value = true
  // Re-query on every press: viewport coordinates change when the page scrolls.
  void measure(gesture)
}

function onTouchMove(event: WechatMiniprogram.TouchEvent) {
  const touch = event.touches[0]
  if (!gesture || gesture.ended) {
    return
  }
  if (event.touches.length !== 1 || touch?.identifier !== gesture.id) {
    cancelInteraction()
    return
  }
  gesture.x = touch.clientX
  gesture.y = touch.clientY
  updateGesture(gesture)
}

function onTouchEnd(event: WechatMiniprogram.TouchEvent) {
  if (!gesture || gesture.ended) {
    return
  }
  const touch = event.changedTouches.find(touch => touch.identifier === gesture?.id)
  if (!touch) {
    return
  }
  gesture.x = touch.clientX
  gesture.y = touch.clientY
  gesture.ended = true
  dragging.value = false
  // A fast tap may finish before the layout query. Its final coordinate is
  // retained and committed once that same gesture's measurement returns.
  updateGesture(gesture)
}

watch([canInteract, scale, vertical, () => props.size, () => props.direction, () => props.variant, () => props.length], () => {
  measureVersion++
  cancelInteraction()
  if (props.modelValue == null) {
    localValue.value = sliderValue(localValue.value, scale.value)
  }
  void nextTick(() => measure())
}, { flush: 'sync' })
onReady(() => {
  void measure()
})
onResize(() => {
  cancelInteraction()
  void measure()
})
onHide(() => {
  hidden = true
  measureVersion++
  cancelInteraction()
})
onShow(() => {
  hidden = false
  void nextTick(() => measure())
})
onDetached(() => {
  detached = true
  measureVersion++
  cancelInteraction()
})
</script>

<template>
  <view
    class="md3e-slider"
    :class="{
      'md3e-slider--vertical': vertical,
      'md3e-slider--rtl': reversed,
      'md3e-slider--disabled': disabled,
      'md3e-slider--dragging': dragging,
    }"
    :style="style"
    aria-role="slider"
    :aria-label="ariaLabel"
    :aria-valuemin="scale.min"
    :aria-valuemax="scale.max"
    :aria-valuenow="value"
    :aria-valuetext="valueLabel"
    :aria-orientation="orientation"
    :aria-disabled="!canInteract ? 'true' : undefined"
    @touchstart="onTouchStart"
    @touchmove.stop="onTouchMove"
    @touchend="onTouchEnd"
    @touchcancel="cancelInteraction"
  >
    <view class="md3e-slider__track" aria-hidden="true">
      <view v-for="part in parts" :key="part.kind" class="md3e-slider__part" :class="`md3e-slider__part--${part.kind}`" :style="part.style" />
      <view v-for="(stop, index) in stops" :key="index" class="md3e-slider__dot md3e-slider__stop" :style="stop" />
      <view v-for="(tick, index) in ticks" :key="index" class="md3e-slider__dot md3e-slider__tick" :class="{ 'md3e-slider__tick--active': tick.active }" :style="tick.style" />
      <view v-if="icon && layout.icon" class="md3e-slider__icon" :class="{ 'md3e-slider__icon--active': layout.icon.active }" :style="iconStyle">
        <Md3eIcon :name="icon" :size="metrics.icon" />
      </view>
      <view class="md3e-slider__thumb" :style="thumbStyle">
        <view class="md3e-slider__handle" />
        <view v-if="dragging && showValue && !disabled" class="md3e-slider__value-indicator">{{ valueLabel }}</view>
      </view>
    </view>
  </view>
</template>

<style src="./slider.css"></style>
