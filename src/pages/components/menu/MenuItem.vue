<script setup lang="ts">
import type { IconName } from '../../../md3e/icon/glyphs'
import type { MenuContext, MenuItemOrder, MenuTriggerContext } from './context'
import type { MenuValue } from './types'
import { computed, inject, onDetached, ref, useBoundingClientRect, watch } from 'wevu'
import Md3eIcon from '../../../md3e/icon/Icon.vue'
import { menuContextKey, menuSectionContextKey, menuTriggerContextKey } from './context'

defineOptions({ name: 'Md3eMenuItem', options: { virtualHost: true } })
const props = withDefaults(defineProps<{
  value: MenuValue
  label?: string
  icon?: IconName
  checkedIcon?: IconName
  supportingText?: string
  trailingIcon?: IconName
  trailingText?: string
  disabled?: boolean
  closeOnSelect?: boolean | null
  ariaLabel?: string
}>(), { closeOnSelect: null })
const emit = defineEmits<{
  action: [value: MenuValue]
  tap: [event: WechatMiniprogram.TouchEvent]
}>()
defineComponentJson({ component: true })

const menu = inject<MenuContext | null>(menuContextKey, null)
const popup = inject<MenuTriggerContext | null>(menuTriggerContextKey, null)
const order = inject<MenuItemOrder | null>(menuSectionContextKey, null) ?? menu
const id = Symbol('menu-item')
const unregister = order?.register(id)
const first = computed(() => order?.items.value[0] === id)
const last = computed(() => order?.items.value[order.items.value.length - 1] === id)
const selectionMode = computed(() => menu?.selectionMode.value ?? 'none')
const selected = computed(() => selectionMode.value !== 'none' && !!menu?.selectedValues.value.includes(props.value))
const disabled = computed(() => !!(props.disabled || menu?.disabled.value || menu?.disabledValues.value.includes(props.value)))
const baseline = computed(() => menu?.variant.value === 'baseline')
const iconSize = computed(() => baseline.value ? 24 : 20)
const leadingIcon = computed(() => selected.value && props.checkedIcon ? props.checkedIcon : props.icon || props.checkedIcon)
const toggleIcon = computed(() => !props.icon && !!props.checkedIcon)
const role = computed(() => selectionMode.value === 'single' ? 'menuitemradio' : selectionMode.value === 'multiple' ? 'menuitemcheckbox' : 'menuitem')
const rtl = computed(() => menu?.direction.value === 'rtl')
watch([() => props.label, () => props.supportingText, () => props.trailingText, leadingIcon], () => menu?.reposition())

const queryRect = useBoundingClientRect()
const ripples = ref<{ id: number, style: Record<string, string> }[]>([])
const canShowRipple = computed(() => !disabled.value && (popup?.visible.value ?? true))
const rippleActive = computed(() => canShowRipple.value && ripples.value.length > 0)
let rippleId = 0
let rippleTimer: ReturnType<typeof setTimeout> | undefined

function clearRipple() {
  rippleId++
  if (rippleTimer !== undefined) {
    clearTimeout(rippleTimer)
    rippleTimer = undefined
  }
  ripples.value = []
}

watch(canShowRipple, (value) => {
  if (!value) {
    clearRipple()
  }
}, { flush: 'sync' })
onDetached(() => {
  clearRipple()
  unregister?.()
})

async function startRipple(event: WechatMiniprogram.TouchEvent) {
  const id = ++rippleId
  const touch = event.changedTouches?.[0] ?? event.touches?.[0]
  let style: Record<string, string> = {}
  if (touch && Number.isFinite(touch.clientX) && Number.isFinite(touch.clientY)) {
    const rect = await queryRect('.md3e-menu-item').catch(() => null)
    if (rect && rect.width > 0 && rect.height > 0) {
      const x = Math.max(0, Math.min(rect.width, touch.clientX - rect.left))
      const y = Math.max(0, Math.min(rect.height, touch.clientY - rect.top))
      const dx = Math.max(x, rect.width - x)
      const dy = Math.max(y, rect.height - y)
      const size = Math.ceil(2 * Math.sqrt(dx * dx + dy * dy))
      style = { left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px` }
    }
  }
  if (id !== rippleId || !canShowRipple.value) {
    return
  }
  if (rippleTimer !== undefined) {
    clearTimeout(rippleTimer)
  }
  ripples.value = [{ id, style }]
  // Allow time for the native render before removing the finished 280ms animation.
  rippleTimer = setTimeout(() => {
    rippleTimer = undefined
    ripples.value = []
  }, 320)
}

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (disabled.value || menu?.activate(props.value, props.closeOnSelect) === false) {
    return
  }
  void startRipple(event)
  emit('action', props.value)
  emit('tap', event)
}
</script>

<template>
  <button
    class="md3e-menu-item"
    :class="{
      'md3e-menu-item--first': first,
      'md3e-menu-item--last': last,
      'md3e-menu-item--selected': selected,
      'md3e-menu-item--disabled': disabled,
      'md3e-menu-item--baseline': baseline,
      'md3e-menu-item--supporting': supportingText,
      'md3e-menu-item--rtl': rtl,
      'md3e-menu-item--rippling': rippleActive,
    }"
    :disabled="disabled"
    :aria-role="role"
    :aria-label="ariaLabel || label || undefined"
    :aria-checked="selectionMode === 'none' ? undefined : selected ? 'true' : 'false'"
    :aria-disabled="disabled ? 'true' : undefined"
    :hover-class="disabled ? 'none' : 'md3e-menu-item--pressed'"
    :hover-start-time="0"
    :hover-stay-time="0"
    hover-stop-propagation
    @tap.stop="onTap"
  >
    <template v-if="rippleActive">
      <view
        v-for="ripple in ripples"
        :key="ripple.id"
        class="md3e-menu-item__ripple"
        :style="ripple.style"
        aria-hidden="true"
      />
    </template>
    <view v-if="leadingIcon" class="md3e-menu-item__leading" :class="{ 'md3e-menu-item__leading--hidden': toggleIcon && !selected }" aria-hidden="true">
      <Md3eIcon :name="leadingIcon" :size="iconSize" :fill="selected" />
    </view>
    <view class="md3e-menu-item__text">
      <view class="md3e-menu-item__label"><slot>{{ label }}</slot></view>
      <text v-if="supportingText" class="md3e-menu-item__supporting">{{ supportingText }}</text>
    </view>
    <view v-if="trailingText || trailingIcon" class="md3e-menu-item__trailing">
      <text v-if="trailingText">{{ trailingText }}</text>
      <Md3eIcon v-else-if="trailingIcon" :name="trailingIcon" :size="iconSize" />
    </view>
  </button>
</template>

<style src="./menu-item.css"></style>
