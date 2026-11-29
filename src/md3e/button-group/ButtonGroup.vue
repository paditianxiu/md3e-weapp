<script setup lang="ts">
import type { ButtonShape, ButtonSize, ButtonVariant } from '../button/types'
import type { ButtonGroupContext } from './context'
import type { ButtonGroupSelectionChange, ButtonGroupSelectionMode, ButtonGroupValue, ButtonGroupVariant } from './types'
import { computed, provide, ref } from 'wevu'
import { buttonGroupContextKey } from './context'

defineOptions({ name: 'Md3eButtonGroup', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  variant?: ButtonGroupVariant
  size?: ButtonSize
  shape?: ButtonShape
  buttonVariant?: ButtonVariant
  selectionMode?: ButtonGroupSelectionMode
  modelValue?: ButtonGroupValue[] | null
  defaultValue?: ButtonGroupValue[]
  disallowEmptySelection?: boolean
  disabled?: boolean
  ariaLabel?: string
}>(), {
  variant: 'standard',
  size: 's',
  shape: 'round',
  buttonVariant: 'filled',
  selectionMode: 'none',
  modelValue: null,
  defaultValue: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [values: ButtonGroupValue[]]
  'selection-change': [detail: ButtonGroupSelectionChange]
  'action': [value: ButtonGroupValue]
}>()

defineComponentJson({ component: true })

const localValues = ref([...props.defaultValue])
const selectedValues = computed(() => {
  if (props.selectionMode === 'none') {
    return []
  }
  const values = [...new Set(props.modelValue ?? localValues.value)]
  return props.selectionMode === 'single' ? values.slice(0, 1) : values
})

function updateSelection(value: ButtonGroupValue) {
  const current = selectedValues.value
  const selected = current.includes(value)
  if (selected && current.length === 1 && props.disallowEmptySelection) {
    return
  }

  const values = selected
    ? current.filter(item => item !== value)
    : props.selectionMode === 'single' ? [value] : [...current, value]
  if (props.modelValue == null) {
    localValues.value = values
  }
  emit('update:modelValue', values)
  emit('selection-change', { value, selected: !selected, values })
}

function activate(value: ButtonGroupValue) {
  if (props.disabled) {
    return
  }
  if (props.selectionMode !== 'none') {
    updateSelection(value)
  }
  emit('action', value)
}

provide<ButtonGroupContext>(buttonGroupContextKey, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  shape: computed(() => props.shape),
  buttonVariant: computed(() => props.buttonVariant),
  selectionMode: computed(() => props.selectionMode),
  disabled: computed(() => Boolean(props.disabled)),
  selectedValues,
  activate,
})
</script>

<template>
  <view
    class="md3e-button-group"
    :class="[`md3e-button-group--${variant}`, `md3e-button-group--size-${size}`]"
    :aria-label="ariaLabel"
    :aria-role="selectionMode === 'single' ? 'radiogroup' : 'group'"
  >
    <slot />
  </view>
</template>

<style src="./button-group.css"></style>
