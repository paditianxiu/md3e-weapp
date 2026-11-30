<script setup lang="ts">
import type { ChipValue } from '../chip/types'
import type { IconName } from '../icon/glyphs'
import type { InputChipGroupContext } from './context'
import { computed, inject, ref } from 'wevu'
import { useChipPress } from '../chip/use-chip-press'
import Md3eIcon from '../icon/Icon.vue'
import { inputChipGroupContextKey } from './context'

defineOptions({ name: 'Md3eInputChip', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  value: ChipValue
  modelValue?: boolean | null
  defaultSelected?: boolean
  label?: string
  leadingIcon?: IconName
  avatar?: string
  avatarText?: string
  disabled?: boolean
  readOnly?: boolean
  expressive?: boolean | null
  removable?: boolean | null
  removeLabel?: string
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultSelected: false,
  expressive: null,
  removable: null,
})

const emit = defineEmits<{
  'update:modelValue': [selected: boolean]
  'change': [selected: boolean]
  'tap': [event: WechatMiniprogram.TouchEvent]
  'remove': [value: ChipValue]
}>()
defineComponentJson({ component: true })

const group = inject<InputChipGroupContext | null>(inputChipGroupContextKey, null)
const localSelected = ref(props.defaultSelected)
const selected = computed(() => group
  ? group.selectedValues.value.includes(props.value)
  : (props.modelValue ?? localSelected.value))
const disabled = computed(() => Boolean(props.disabled || group?.isDisabled(props.value)))
const readOnly = computed(() => Boolean(props.readOnly || group?.readOnly.value))
const expressive = computed(() => props.expressive ?? group?.expressive.value ?? false)
const removable = computed(() => props.removable ?? group?.removable.value ?? false)
const selectable = computed(() => !group || group.selectionMode.value !== 'none')
const role = computed(() => !selectable.value ? 'button' : (group?.selectionMode.value === 'single' ? 'radio' : 'checkbox'))
const enabled = computed(() => !disabled.value && !readOnly.value)
const accessibleLabel = computed(() => props.ariaLabel || props.label || String(props.value))
const removeLabel = computed(() => props.removeLabel || `移除 ${accessibleLabel.value}`)
const hasAvatar = computed(() => Boolean(props.avatar || props.avatarText))
const { pressed, press, start, cancel } = useChipPress(enabled)

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (!enabled.value) {
    return
  }
  press()
  const next = group ? group.activate(props.value) : !selected.value
  if (next !== null) {
    if (!group && props.modelValue == null) {
      localSelected.value = next
    }
    emit('update:modelValue', next)
    emit('change', next)
  }
  emit('tap', event)
}

function onRemove() {
  if (!enabled.value || !removable.value) {
    return
  }
  group?.remove(props.value)
  emit('remove', props.value)
}
</script>

<template>
  <view
    class="md3e-chip md3e-chip--input"
    :class="{
      'md3e-chip--selected': selected,
      'md3e-chip--expressive': expressive,
      'md3e-chip--disabled': disabled,
      'md3e-chip--pressed': pressed,
      'md3e-chip--has-leading': hasAvatar || leadingIcon,
      'md3e-chip--has-trailing': removable,
      'md3e-chip--has-avatar': hasAvatar,
    }"
  >
    <view class="md3e-chip__surface" aria-hidden="true" />
    <view class="md3e-chip__state" aria-hidden="true" />
    <button
      class="md3e-chip__primary"
      size="mini"
      :disabled="disabled"
      :aria-role="role"
      :aria-checked="selectable ? (selected ? 'true' : 'false') : undefined"
      :aria-label="accessibleLabel"
      :aria-disabled="disabled ? 'true' : undefined"
      :aria-readonly="readOnly ? 'true' : undefined"
      :hover-class="enabled ? 'md3e-chip__primary--touching' : 'none'"
      :hover-start-time="0"
      :hover-stay-time="80"
      hover-stop-propagation
      @touchstart="start"
      @touchend="press"
      @touchcancel="cancel"
      @tap.stop="onTap"
    >
      <view v-if="hasAvatar" class="md3e-chip__avatar" aria-hidden="true">
        <image v-if="avatar" class="md3e-chip__avatar-image" :src="avatar" mode="aspectFill" />
        <text v-else>{{ avatarText }}</text>
      </view>
      <view v-else-if="leadingIcon" class="md3e-chip__input-icon" aria-hidden="true">
        <Md3eIcon :name="leadingIcon" :size="18" />
      </view>
      <text class="md3e-chip__label"><slot>{{ label }}</slot></text>
    </button>
    <button
      v-if="removable"
      class="md3e-chip__remove"
      size="mini"
      :disabled="disabled"
      :aria-label="removeLabel"
      :aria-disabled="disabled ? 'true' : undefined"
      :aria-readonly="readOnly ? 'true' : undefined"
      :hover-class="enabled ? 'md3e-chip__remove--touching' : 'none'"
      :hover-start-time="0"
      :hover-stay-time="80"
      hover-stop-propagation
      @tap.stop="onRemove"
    >
      <Md3eIcon name="close" :size="18" />
    </button>
  </view>
</template>

<style src="../chip/chip.css"></style>
