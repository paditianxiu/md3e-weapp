<script setup lang="ts">
import type { NavigationBarLayout, NavigationDestination, NavigationKey, NavigationRailDirection } from './types'
import { computed, onDetached, onHide, ref, watch } from 'wevu'
import Md3eBadge from '../../../md3e/badge/Badge.vue'
import Md3eBadgedBox from '../../../md3e/badge/BadgedBox.vue'
import Md3eIcon from '../../../md3e/icon/Icon.vue'
import { navigationBadge, navigationCenteredStyle } from './navigation'

defineOptions({ name: 'Md3eNavigationBarBase', options: { virtualHost: true, multipleSlots: true } })

const props = withDefaults(defineProps<{
  items: NavigationDestination[]
  modelValue?: NavigationKey | null
  defaultValue?: NavigationKey | null
  variant?: 'short' | 'legacy' | 'rail' | 'wide-rail'
  layout?: NavigationBarLayout
  expanded?: boolean
  expandedWidth?: number
  headerVisible?: boolean
  modalSurface?: boolean
  direction?: NavigationRailDirection
  disabled?: boolean
  safeArea?: boolean
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: null,
  variant: 'short',
  layout: 'vertical',
  expandedWidth: 220,
  direction: 'ltr',
  safeArea: true,
  ariaLabel: '主导航',
})

const emit = defineEmits<{
  'update:modelValue': [key: NavigationKey]
  'selection-change': [key: NavigationKey]
  'action': [key: NavigationKey]
}>()

defineComponentJson({ component: true })

const localValue = ref(props.defaultValue)
const selectedKey = computed(() => props.modelValue ?? localValue.value)
const rail = computed(() => props.variant === 'rail' || props.variant === 'wide-rail')
const rootClass = computed(() => ({
  'short': 'md3e-short-navigation-bar',
  'legacy': 'md3e-navigation-bar',
  'rail': 'md3e-navigation-rail',
  'wide-rail': 'md3e-wide-navigation-rail',
})[props.variant])
const horizontal = computed(() => props.variant === 'short' && props.layout === 'horizontal')
const centered = computed(() => horizontal.value && props.items.length > 0 && props.items.length <= 6)
const style = computed(() => rail.value
  ? { '--md3e-rail-expanded-width': `${Math.max(220, Math.min(360, props.expandedWidth >= 0 && props.expandedWidth < Infinity ? props.expandedWidth : 220))}px` }
  : centered.value ? navigationCenteredStyle(props.items.length) : {})
const destinations = computed(() => props.items.map((item) => {
  const selected = item.key === selectedKey.value
  const badge = navigationBadge(item.badge, item.badgeLabel)
  const label = item.ariaLabel || item.label
  return {
    ...item,
    selected,
    disabled: !!(props.disabled || item.disabled),
    resolvedIcon: selected && item.selectedIcon ? item.selectedIcon : item.icon,
    badge,
    accessibleLabel: badge?.label ? `${label} ${badge.label}` : label,
  }
}))
const pressedKey = ref<NavigationKey | null>(null)
let releaseTimer: ReturnType<typeof setTimeout> | undefined

function cancelPress() {
  if (releaseTimer !== undefined) {
    clearTimeout(releaseTimer)
    releaseTimer = undefined
  }
  pressedKey.value = null
}
function enabled(key: NavigationKey) {
  return destinations.value.some(item => item.key === key && !item.disabled)
}
function startPress(key: NavigationKey) {
  if (!enabled(key)) {
    return
  }
  cancelPress()
  pressedKey.value = key
}
function releasePress(key: NavigationKey) {
  if (!enabled(key)) {
    return
  }
  startPress(key)
  releaseTimer = setTimeout(cancelPress, 105)
}
function onTap(key: NavigationKey) {
  if (!enabled(key)) {
    return
  }
  releasePress(key)
  if (key !== selectedKey.value) {
    if (props.modelValue == null) {
      localValue.value = key
    }
    emit('update:modelValue', key)
    emit('selection-change', key)
  }
  emit('action', key)
}

watch(destinations, () => {
  if (pressedKey.value !== null && !enabled(pressedKey.value)) {
    cancelPress()
  }
}, { flush: 'sync' })
onHide(cancelPress)
onDetached(cancelPress)
</script>

<template>
  <view
    class="md3e-navigation"
    :class="[
      rootClass,
      {
        'md3e-navigation--legacy': variant === 'legacy',
        'md3e-navigation--horizontal': horizontal,
        'md3e-navigation--centered': centered,
        'md3e-navigation--safe-area': safeArea,
        'md3e-navigation--rail': rail,
        'md3e-navigation--wide-rail': variant === 'wide-rail',
        'md3e-navigation--rail-expanded': variant === 'wide-rail' && expanded,
        'md3e-navigation--rail-rtl': rail && direction === 'rtl',
        'md3e-navigation--modal-rail': modalSurface,
      },
    ]"
    :style="style"
    aria-role="navigation"
    :aria-label="ariaLabel"
    :aria-disabled="disabled ? 'true' : undefined"
  >
    <view v-if="rail && headerVisible" class="md3e-navigation-rail__header"><slot name="header" /></view>
    <button
      v-for="item in destinations"
      :key="item.key"
      class="md3e-navigation-item"
      :class="{
        'md3e-navigation-item--selected': item.selected,
        'md3e-navigation-item--disabled': item.disabled,
        'md3e-navigation-item--horizontal': horizontal && !item.labelHidden,
        'md3e-navigation-item--icon-only': item.labelHidden,
        'md3e-navigation-item--pressed': pressedKey === item.key,
      }"
      :disabled="item.disabled"
      aria-role="button"
      :aria-label="item.accessibleLabel"
      :aria-current="item.selected ? 'page' : undefined"
      :aria-disabled="item.disabled ? 'true' : undefined"
      :hover-class="item.disabled ? 'none' : 'md3e-navigation-item--touching'"
      :hover-start-time="0"
      :hover-stay-time="80"
      hover-stop-propagation
      @touchstart="startPress(item.key)"
      @touchend="releasePress(item.key)"
      @touchcancel="cancelPress"
      @tap.stop="onTap(item.key)"
    >
      <view class="md3e-navigation-item__content" aria-hidden="true">
        <view class="md3e-navigation-item__indicator" />
        <view class="md3e-navigation-item__state" />
        <view class="md3e-navigation-item__icon-area">
          <Md3eBadgedBox v-if="item.badge">
            <view class="md3e-navigation-item__icon"><Md3eIcon :name="item.resolvedIcon" :size="24" :fill="item.selected" /></view>
            <template #badge><Md3eBadge :text="item.badge.text" label="" /></template>
          </Md3eBadgedBox>
          <view v-else class="md3e-navigation-item__icon"><Md3eIcon :name="item.resolvedIcon" :size="24" :fill="item.selected" /></view>
        </view>
        <text v-if="!item.labelHidden" class="md3e-navigation-item__label">{{ item.label }}</text>
      </view>
    </button>
  </view>
</template>

<style src="./navigation-bar.css"></style>

<style src="./navigation-rail.css"></style>
