<script setup lang="ts">
import type { SegmentedButtonRowContext } from './context'
import type { SegmentedButtonDirection, SegmentedButtonValue } from './types'
import { computed, provide, ref } from 'wevu'
import { segmentedButtonRowKey } from './context'

defineOptions({ name: 'Md3eSingleChoiceSegmentedButtonRow', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: SegmentedButtonValue | null
  defaultValue?: SegmentedButtonValue | null
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  direction?: SegmentedButtonDirection
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: null,
  direction: 'ltr',
})

const emit = defineEmits<{
  'update:modelValue': [value: SegmentedButtonValue]
  'change': [value: SegmentedButtonValue]
}>()

defineComponentJson({ component: true })

const localValue = ref(props.defaultValue)
const selectedValue = computed(() => props.modelValue ?? localValue.value)
const selectedValues = computed(() => selectedValue.value == null ? [] : [selectedValue.value])

function select(value: SegmentedButtonValue) {
  if (props.disabled || props.readOnly || selectedValue.value === value) {
    return false
  }
  if (props.modelValue == null) {
    localValue.value = value
  }
  emit('update:modelValue', value)
  emit('change', value)
  return true
}

provide<SegmentedButtonRowContext>(segmentedButtonRowKey, {
  choice: 'single',
  selectedValues,
  disabled: computed(() => !!props.disabled),
  readOnly: computed(() => !!props.readOnly),
  required: computed(() => !!props.required),
  direction: computed(() => props.direction),
  select,
})
</script>

<template>
  <view
    class="md3e-segmented-button-row"
    :class="{ 'md3e-segmented-button-row--rtl': direction === 'rtl' }"
    aria-role="radiogroup"
    aria-orientation="horizontal"
    :aria-label="ariaLabel"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-readonly="readOnly ? 'true' : undefined"
    :aria-required="required ? 'true' : undefined"
  >
    <slot />
  </view>
</template>

<style src="./segmented-button-row.css"></style>
