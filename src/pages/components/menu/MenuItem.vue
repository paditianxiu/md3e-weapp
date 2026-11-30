<script setup lang="ts">
import type { IconName } from '../../../md3e/icon/glyphs'
import type { MenuContext, MenuItemOrder } from './context'
import type { MenuValue } from './types'
import { computed, inject, onDetached, watch } from 'wevu'
import Md3eIcon from '../../../md3e/icon/Icon.vue'
import { menuContextKey, menuSectionContextKey } from './context'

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
const order = inject<MenuItemOrder | null>(menuSectionContextKey, null) ?? menu
const id = Symbol('menu-item')
const unregister = order?.register(id)
onDetached(() => unregister?.())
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

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (disabled.value) {
    return
  }
  menu?.activate(props.value, props.closeOnSelect)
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
    }"
    :disabled="disabled"
    :aria-role="role"
    :aria-label="ariaLabel || label || undefined"
    :aria-checked="selectionMode === 'none' ? undefined : selected ? 'true' : 'false'"
    :aria-disabled="disabled ? 'true' : undefined"
    :hover-class="disabled ? 'none' : 'md3e-menu-item--pressed'"
    :hover-start-time="0"
    :hover-stay-time="80"
    hover-stop-propagation
    @tap.stop="onTap"
  >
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
