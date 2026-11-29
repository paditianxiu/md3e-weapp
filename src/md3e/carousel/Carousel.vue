<script setup lang="ts" generic="T extends CarouselEntry">
import type { CarouselEntry, CarouselLayout } from './types'
import { computed, ref } from 'wevu'
import { useMultiBrowse } from './use-multi-browse'

defineOptions({
  name: 'Md3eCarousel',
  options: { virtualHost: true },
})

const props = withDefaults(defineProps<{
  items: readonly T[]
  layout?: CarouselLayout
  modelValue?: number
  height?: number
  itemWidth?: number
  itemSpacing?: number
  ariaLabel?: string
}>(), {
  layout: 'multi-browse',
  height: 200,
  itemWidth: 200,
  itemSpacing: 8,
})

const emit = defineEmits<{
  'update:modelValue': [index: number]
  'change': [index: number]
}>()

defineSlots<{
  item: (props: { item: T, index: number }) => unknown
}>()

defineComponentJson({ component: true })

function validSize(value: number, fallback: number, minimum: number) {
  return value >= minimum && value < Infinity ? value : fallback
}

const localIndex = ref(0)
const entries = computed(() => props.items ?? [])
const isVertical = computed(() => props.layout === 'full-screen')
const isMultiBrowse = computed(() => props.layout === 'multi-browse')
const lastIndex = computed(() => Math.max(0, entries.value.length - 1))
const itemGap = computed(() => validSize(props.itemSpacing, 8, 0))
const preferredWidth = computed(() => validSize(props.itemWidth, 200, 1))

function boundIndex(index: number) {
  return index >= 0 ? Math.min(Math.floor(index), lastIndex.value) : 0
}

const currentIndex = computed(() => boundIndex(props.modelValue ?? localIndex.value))
const canAdvance = computed(() => lastIndex.value > 0)
const previousMargin = computed(() => canAdvance.value && props.layout === 'centered-hero' ? '48px' : '0px')
const nextMargin = computed(() => {
  if (!canAdvance.value) {
    return '0px'
  }
  if (props.layout === 'hero') {
    return '56px'
  }
  return previousMargin.value
})
const viewportStyle = computed(() => ({
  '--md3e-carousel-height': `${validSize(props.height, 200, 1)}px`,
  '--md3e-carousel-item-width': `${preferredWidth.value}px`,
  '--md3e-carousel-gap': `${itemGap.value}px`,
  '--md3e-carousel-item-radius': isVertical.value ? '0px' : '28px',
}))

function selectIndex(index: number) {
  const nextIndex = boundIndex(index)
  if (nextIndex === currentIndex.value) {
    return
  }

  if (props.modelValue == null) {
    localIndex.value = nextIndex
  }
  emit('update:modelValue', nextIndex)
  emit('change', nextIndex)
}

function onSwiperChange(event: WechatMiniprogram.SwiperChange) {
  if (event.detail.source !== 'touch') {
    return
  }

  selectIndex(event.detail.current)
}

const { multiStyles, onMultiTouchStart, onMultiTouchMove, onMultiTouchEnd, onMultiTouchCancel } = useMultiBrowse({
  enabled: () => isMultiBrowse.value,
  count: () => entries.value.length,
  current: () => currentIndex.value,
  gap: () => itemGap.value,
  itemWidth: () => preferredWidth.value,
  select: selectIndex,
})
</script>

<template>
  <view
    class="md3e-carousel"
    :class="{
      'md3e-carousel--spaced': entries.length > 1 && !isVertical,
      'md3e-carousel--centered': layout === 'centered-hero',
    }"
    :style="viewportStyle"
    :aria-label="ariaLabel"
    aria-role="group"
  >
    <view
      v-if="isMultiBrowse && entries.length"
      class="md3e-carousel__viewport md3e-carousel__multi"
      @touchstart="onMultiTouchStart"
      @touchmove="onMultiTouchMove"
      @touchend="onMultiTouchEnd"
      @touchcancel="onMultiTouchCancel"
    >
      <view
        v-for="(item, index) in entries"
        :key="item.id"
        class="md3e-carousel__mask"
        :style="multiStyles[index]"
      >
        <slot name="item" :item="item" :index="index" />
      </view>
    </view>
    <scroll-view
      v-else-if="layout === 'uncontained' && entries.length"
      class="md3e-carousel__viewport"
      scroll-x
    >
      <view class="md3e-carousel__track">
        <view v-for="(item, index) in entries" :key="item.id" class="md3e-carousel__free-item">
          <slot name="item" :item="item" :index="index" />
        </view>
      </view>
    </scroll-view>
    <swiper
      v-else-if="entries.length"
      class="md3e-carousel__viewport"
      :current="currentIndex"
      :vertical="isVertical"
      :previous-margin="previousMargin"
      :next-margin="nextMargin"
      :duration="280"
      @change.stop="onSwiperChange"
    >
      <swiper-item v-for="(item, index) in entries" :key="item.id">
        <view class="md3e-carousel__page">
          <slot name="item" :item="item" :index="index" />
        </view>
      </swiper-item>
    </swiper>
  </view>
</template>

<style src="./carousel.css"></style>
