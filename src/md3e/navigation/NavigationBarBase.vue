<script setup lang="ts">
import type { NavigationBarLayout, NavigationDestination, NavigationKey } from './types'
import { computed, onDetached, onHide, ref, watch } from 'wevu'
import Md3eBadge from '../badge/Badge.vue'
import Md3eBadgedBox from '../badge/BadgedBox.vue'
import Md3eIcon from '../icon/Icon.vue'
import { navigationBadge, navigationCenteredStyle } from './navigation'

defineOptions({ name: 'Md3eNavigationBarBase', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  items: NavigationDestination[]
  modelValue?: NavigationKey | null
  defaultValue?: NavigationKey | null
  variant?: 'short' | 'legacy'
  layout?: NavigationBarLayout
  disabled?: boolean
  safeArea?: boolean
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: null,
  variant: 'short',
  layout: 'vertical',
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
const horizontal = computed(() => props.variant === 'short' && props.layout === 'horizontal')
const centered = computed(() => horizontal.value && props.items.length > 0 && props.items.length <= 6)
const style = computed(() => centered.value ? navigationCenteredStyle(props.items.length) : {})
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
      variant === 'short' ? 'md3e-short-navigation-bar' : 'md3e-navigation-bar',
      {
        'md3e-navigation--legacy': variant === 'legacy',
        'md3e-navigation--horizontal': horizontal,
        'md3e-navigation--centered': centered,
        'md3e-navigation--safe-area': safeArea,
      },
    ]"
    :style="style"
    aria-role="navigation"
    :aria-label="ariaLabel"
    :aria-disabled="disabled ? 'true' : undefined"
  >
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
