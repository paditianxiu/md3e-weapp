<script setup lang="ts">
import type { TopAppBarScrollBehavior, TopAppBarTitleAlignment, TopAppBarVariant } from './types'
import { computed, ref, watch } from 'wevu'

defineOptions({ name: 'Md3eTopAppBar', options: { virtualHost: true, multipleSlots: true } })

const props = withDefaults(defineProps<{
  title: string
  subtitle?: string
  expandedTitle?: string | null
  expandedSubtitle?: string | null
  variant?: TopAppBarVariant
  titleHorizontalAlignment?: TopAppBarTitleAlignment
  collapsedHeight?: number
  expandedHeight?: number
  scrollBehavior?: TopAppBarScrollBehavior
  scrollTop?: number
  sticky?: boolean
}>(), {
  expandedTitle: null,
  expandedSubtitle: null,
  variant: 'small',
  titleHorizontalAlignment: 'start',
  collapsedHeight: 64,
  scrollBehavior: 'none',
  scrollTop: 0,
})

defineComponentJson({ component: true })

const twoRows = computed(() => props.variant === 'medium-flexible' || props.variant === 'large-flexible' || props.variant === 'two-rows')
const centered = computed(() => props.variant === 'center-aligned' || props.titleHorizontalAlignment === 'center')
const openTitle = computed(() => props.expandedTitle ?? props.title)
const openSubtitle = computed(() => props.expandedSubtitle ?? props.subtitle)
const topHeight = computed(() => props.collapsedHeight > 0 && props.collapsedHeight < Infinity ? props.collapsedHeight : 64)
const extraHeight = computed(() => {
  if (!twoRows.value) {
    return 0
  }
  const large = props.variant === 'large-flexible'
  const extra = large ? 56 : 48
  const subtitleSpace = openSubtitle.value ? (large ? 32 : 24) : 0
  if (props.expandedHeight && props.expandedHeight < Infinity && props.expandedHeight > topHeight.value) {
    return props.expandedHeight - topHeight.value
  }
  return extra + subtitleSpace
})

const collapseRange = computed(() => twoRows.value ? extraHeight.value : topHeight.value)
const top = computed(() => props.scrollTop >= 0 && props.scrollTop < Infinity ? props.scrollTop : 0)
const enteredOffset = ref(Math.min(top.value, collapseRange.value))

watch([top, collapseRange, () => props.scrollBehavior], ([position, range, behavior], [previous, previousRange, previousBehavior]) => {
  if (behavior !== 'enter-always') {
    return
  }
  if (previousBehavior !== behavior || previousRange !== range) {
    enteredOffset.value = Math.min(position, range)
  }
  else {
    // Bound the offset by the scroll position so it always resets at the start.
    enteredOffset.value = Math.max(0, Math.min(enteredOffset.value + position - previous, range, position))
  }
}, { flush: 'sync' })

const offset = computed(() => {
  if (props.scrollBehavior === 'enter-always') {
    return enteredOffset.value
  }
  if (props.scrollBehavior === 'exit-until-collapsed') {
    return Math.min(top.value, collapseRange.value)
  }
  return 0
})
const fraction = computed(() => offset.value / collapseRange.value)
const compactHidden = computed(() => twoRows.value && fraction.value < 0.5)
const scrolled = computed(() => props.scrollBehavior !== 'none' && top.value > 0)
const compactOffset = computed(() => twoRows.value ? 0 : offset.value)
const fullyHidden = computed(() => !twoRows.value && compactOffset.value >= topHeight.value)
const barStyle = computed(() => ({
  '--md3e-top-app-bar-compact-height': `${topHeight.value}px`,
  '--md3e-top-app-bar-visible-compact-height': `${topHeight.value - compactOffset.value}px`,
  '--md3e-top-app-bar-compact-shift': `${-compactOffset.value}px`,
  '--md3e-top-app-bar-expanded-height': `${extraHeight.value}px`,
  '--md3e-top-app-bar-visible-expanded-height': `${Math.max(0, extraHeight.value - offset.value)}px`,
  '--md3e-top-app-bar-compact-opacity': twoRows.value ? fraction.value ** 2 : 1,
  '--md3e-top-app-bar-expanded-opacity': 1 - fraction.value,
}))
</script>

<template>
  <view
    class="md3e-top-app-bar"
    :class="[
      `md3e-top-app-bar--${variant}`,
      {
        'md3e-top-app-bar--centered': centered,
        'md3e-top-app-bar--scrolled': scrolled,
        'md3e-top-app-bar--sticky': sticky,
      },
    ]"
    :style="barStyle"
    aria-role="banner"
    :aria-hidden="fullyHidden ? 'true' : undefined"
  >
    <view
      class="md3e-top-app-bar__compact"
      :class="{ 'md3e-top-app-bar__compact--clipped': compactOffset > 0 }"
    >
      <view class="md3e-top-app-bar__row">
        <view class="md3e-top-app-bar__navigation">
          <slot name="navigation" />
        </view>
        <view
          class="md3e-top-app-bar__headline md3e-top-app-bar__headline--compact"
          :class="{ 'md3e-top-app-bar__headline--inset': !$slots.navigation }"
          :aria-hidden="compactHidden ? 'true' : undefined"
        >
          <text class="md3e-top-app-bar__title" aria-role="heading">{{ title }}</text>
          <text v-if="subtitle" class="md3e-top-app-bar__subtitle">{{ subtitle }}</text>
        </view>
        <view class="md3e-top-app-bar__actions">
          <slot name="actions" />
        </view>
      </view>
    </view>
    <view v-if="twoRows" class="md3e-top-app-bar__expandable" :aria-hidden="compactHidden ? undefined : 'true'">
      <view class="md3e-top-app-bar__headline md3e-top-app-bar__headline--expanded">
        <text class="md3e-top-app-bar__title" aria-role="heading">{{ openTitle }}</text>
        <text v-if="openSubtitle" class="md3e-top-app-bar__subtitle">{{ openSubtitle }}</text>
      </view>
    </view>
  </view>
</template>

<style src="./top-app-bar.css"></style>
