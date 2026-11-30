<script setup lang="ts">
import type { SegmentedButtonRowContext } from './context'
import type { SegmentedButtonDirection, SegmentedButtonValue } from './types'
import { computed, provide, ref } from 'wevu'
import { segmentedButtonRowKey } from './context'

defineOptions({ name: 'Md3eMultiChoiceSegmentedButtonRow', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: SegmentedButtonValue[] | null
  defaultValue?: SegmentedButtonValue[]
  disabled?: boolean
  readOnly?: boolean
  direction?: SegmentedButtonDirection
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: () => [],
  direction: 'ltr',
})

const emit = defineEmits<{
  'update:modelValue': [values: SegmentedButtonValue[]]
  'change': [values: SegmentedButtonValue[]]
}>()

defineComponentJson({ component: true })

const localValues = ref([...props.defaultValue])
const selectedValues = computed(() => [...new Set(props.modelValue ?? localValues.value)])

function select(value: SegmentedButtonValue) {
  if (props.disabled || props.readOnly) {
    return false
  }
  const current = selectedValues.value
  const values = current.includes(value) ? current.filter(item => item !== value) : [...current, value]
  if (props.modelValue == null) {
    localValues.value = values
  }
  // Separate arrays keep event consumers from changing the component's own state.
  emit('update:modelValue', [...values])
  emit('change', [...values])
  return true
}

provide<SegmentedButtonRowContext>(segmentedButtonRowKey, {
  choice: 'multiple',
  selectedValues,
  disabled: computed(() => !!props.disabled),
  readOnly: computed(() => !!props.readOnly),
  required: computed(() => false),
  direction: computed(() => props.direction),
  select,
})
</script>

<template>
  <view
    class="md3e-segmented-button-row"
    :class="{ 'md3e-segmented-button-row--rtl': direction === 'rtl' }"
    aria-role="group"
    :aria-label="ariaLabel"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-readonly="readOnly ? 'true' : undefined"
  >
    <slot />
  </view>
</template>

<style src="./segmented-button-row.css"></style>
