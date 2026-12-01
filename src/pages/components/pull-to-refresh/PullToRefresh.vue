<script setup lang="ts">
import type { PullToRefreshIndicator } from './types'
import { computed, nextTick, onDetached, ref, watch } from 'wevu'
import Md3eIcon from '../../../md3e/icon/Icon.vue'
import Md3eLoadingIndicator from '../loading-indicator/LoadingIndicator.vue'

defineOptions({ name: 'Md3ePullToRefresh', options: { virtualHost: true } })
const props = withDefaults(defineProps<{
  modelValue: boolean
  disabled?: boolean
  height?: string | number
  threshold?: number
  indicator?: PullToRefreshIndicator
  ariaLabel?: string
}>(), {
  height: 320,
  threshold: 80,
  indicator: 'default',
  ariaLabel: '正在刷新',
})
const emit = defineEmits<{
  'update:modelValue': [refreshing: boolean]
  'refresh': []
}>()

defineComponentJson({ component: true })

type PullEvent = WechatMiniprogram.CustomEvent<{ dy?: number }>

const refreshing = ref(props.modelValue)
const distance = ref(0)
const thresholdPx = computed(() => props.threshold > 0 && props.threshold < Infinity ? props.threshold : 80)
const pullFraction = computed(() => Math.min(1, distance.value / thresholdPx.value))
const armed = computed(() => pullFraction.value === 1)
const pulling = computed(() => distance.value > 0 && !refreshing.value)
const rootStyle = computed(() => ({ height: typeof props.height === 'number' ? `${props.height}px` : props.height }))
const indicatorStyle = computed(() => {
  const travel = Math.max(58, Math.min(96, thresholdPx.value))
  const overdrag = Math.min(20, Math.max(0, distance.value - thresholdPx.value) * 0.25)
  const offset = refreshing.value ? travel : pullFraction.value * travel + overdrag
  return { transform: `translateY(${offset - 54}px)` }
})
const arrowStyle = computed(() => ({ transform: `rotate(${pullFraction.value * 300}deg)` }))
let detached = false

function resetPull() {
  distance.value = 0
}

function onPull(event: PullEvent) {
  if (props.disabled || refreshing.value) {
    return
  }
  const dy = event.detail?.dy
  // Some hosts expose the pulling event without a usable offset.
  distance.value = typeof dy === 'number' && dy < Infinity ? Math.max(0, dy) : thresholdPx.value * 0.65
}

async function onRefresh() {
  if (props.disabled || refreshing.value) {
    return
  }
  refreshing.value = true
  resetPull()
  emit('update:modelValue', true)
  // Commit the triggered state before an immediate refresh handler can clear it.
  await nextTick()
  if (!detached && refreshing.value) {
    emit('refresh')
  }
}

watch(() => props.modelValue, (value) => {
  refreshing.value = value
  resetPull()
})
watch(() => props.disabled, resetPull)
onDetached(() => {
  detached = true
})
</script>

<template>
  <view class="md3e-pull-to-refresh" :style="rootStyle">
    <scroll-view
      class="md3e-pull-to-refresh__scroll"
      scroll-y
      :refresher-enabled="!disabled || refreshing"
      refresher-default-style="none"
      :refresher-threshold="thresholdPx"
      :refresher-triggered="refreshing"
      @refresherpulling="onPull"
      @refresherrefresh="onRefresh"
      @refresherabort="resetPull"
      @refresherrestore="resetPull"
    >
      <slot />
    </scroll-view>
    <view class="md3e-pull-to-refresh__overlay" :aria-hidden="refreshing ? undefined : 'true'">
      <view
        class="md3e-pull-to-refresh__indicator"
        :class="{
          'md3e-pull-to-refresh__indicator--loading': indicator === 'loading-indicator',
          'md3e-pull-to-refresh__indicator--pulling': pulling,
          'md3e-pull-to-refresh__indicator--armed': armed,
        }"
        :style="indicatorStyle"
        :aria-role="refreshing ? 'status' : undefined"
        :aria-label="refreshing ? ariaLabel : undefined"
      >
        <view v-if="(pulling || refreshing) && indicator === 'loading-indicator'" aria-hidden="true">
          <Md3eLoadingIndicator :size="32" :progress="refreshing ? null : pullFraction" />
        </view>
        <view v-else-if="refreshing" class="md3e-pull-to-refresh__spinner" aria-hidden="true" />
        <view v-else class="md3e-pull-to-refresh__arrow" :style="arrowStyle" aria-hidden="true">
          <Md3eIcon name="refresh" :size="20" />
        </view>
      </view>
    </view>
  </view>
</template>

<style src="./pull-to-refresh.css"></style>
