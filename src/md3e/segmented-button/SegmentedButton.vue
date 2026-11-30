<script setup lang="ts">
import type { IconName } from '../icon/glyphs'
import type { SegmentedButtonRowContext } from './context'
import type { SegmentedButtonValue } from './types'
import { computed, inject, onDetached, onHide, ref, watch } from 'wevu'
import Md3eIcon from '../icon/Icon.vue'
import { segmentedButtonRowKey } from './context'

defineOptions({ name: 'Md3eSegmentedButton', options: { virtualHost: true, multipleSlots: true } })

const props = defineProps<{
  value: SegmentedButtonValue
  label?: string
  icon?: IconName
  disabled?: boolean
  ariaLabel?: string
}>()

const emit = defineEmits<{
  change: [selected: boolean]
  tap: [event: WechatMiniprogram.TouchEvent]
}>()

defineComponentJson({ component: true })

const group = inject<SegmentedButtonRowContext | null>(segmentedButtonRowKey, null)
if (!group) {
  throw new Error('Md3eSegmentedButton must be inside Md3eSingleChoiceSegmentedButtonRow or Md3eMultiChoiceSegmentedButtonRow')
}
const selected = computed(() => group.selectedValues.value.includes(props.value))
const disabled = computed(() => !!(props.disabled || group.disabled.value))
const readOnly = group.readOnly
const required = group.required
const rtl = computed(() => group.direction.value === 'rtl')
const role = group.choice === 'single' ? 'radio' : 'checkbox'
const enabled = computed(() => !disabled.value && !readOnly.value)
const pressed = ref(false)
let releaseTimer: ReturnType<typeof setTimeout> | undefined

function resetPress() {
  if (releaseTimer !== undefined) {
    clearTimeout(releaseTimer)
    releaseTimer = undefined
  }
  pressed.value = false
}

watch(enabled, (value) => {
  if (!value) {
    resetPress()
  }
}, { flush: 'sync' })
onHide(resetPress)
onDetached(resetPress)

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (!enabled.value) {
    return
  }
  resetPress()
  pressed.value = true
  releaseTimer = setTimeout(resetPress, 105)
  const next = role === 'radio' || !selected.value
  if (group!.select(props.value)) {
    emit('change', next)
  }
  emit('tap', event)
}
</script>

<template>
  <button
    class="md3e-segmented-button"
    :class="{
      'md3e-segmented-button--selected': selected,
      'md3e-segmented-button--disabled': disabled,
      'md3e-segmented-button--pressed': pressed && enabled,
      'md3e-segmented-button--with-icon': icon || $slots.icon,
      'md3e-segmented-button--rtl': rtl,
    }"
    size="mini"
    :disabled="disabled"
    :aria-role="role"
    :aria-label="ariaLabel || label || undefined"
    :aria-checked="selected ? 'true' : 'false'"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-readonly="readOnly ? 'true' : undefined"
    :aria-required="required ? 'true' : undefined"
    :hover-class="enabled ? 'md3e-segmented-button--touching' : 'none'"
    :hover-start-time="0"
    :hover-stay-time="80"
    hover-stop-propagation
    @tap.stop="onTap"
  >
    <view class="md3e-segmented-button__surface" aria-hidden="true" />
    <view class="md3e-segmented-button__content">
      <view class="md3e-segmented-button__icon" aria-hidden="true">
        <view class="md3e-segmented-button__check"><Md3eIcon name="check" :size="18" fill /></view>
        <view v-if="icon || $slots.icon" class="md3e-segmented-button__inactive-icon">
          <slot name="icon"><Md3eIcon v-if="icon" :name="icon" :size="18" /></slot>
        </view>
      </view>
      <view class="md3e-segmented-button__label"><slot>{{ label }}</slot></view>
    </view>
  </button>
</template>

<style src="./segmented-button.css"></style>
