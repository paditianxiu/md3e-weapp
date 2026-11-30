<script setup lang="ts">
import type { RadioGroupContext } from './context'
import type { RadioOrientation, RadioValue } from './types'
import { computed, provide, ref } from 'wevu'
import { radioGroupContextKey } from './context'

defineOptions({ name: 'Md3eRadioGroup', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: RadioValue | null
  defaultValue?: RadioValue | null
  orientation?: RadioOrientation
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  invalid?: boolean
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: null,
  orientation: 'vertical',
})

const emit = defineEmits<{
  'update:modelValue': [value: RadioValue]
  'change': [value: RadioValue]
}>()

defineComponentJson({ component: true })

const localValue = ref(props.defaultValue)
const selectedValue = computed(() => props.modelValue ?? localValue.value)

function select(value: RadioValue) {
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

provide<RadioGroupContext>(radioGroupContextKey, {
  selectedValue,
  orientation: computed(() => props.orientation),
  disabled: computed(() => !!props.disabled),
  readOnly: computed(() => !!props.readOnly),
  required: computed(() => !!props.required),
  invalid: computed(() => !!props.invalid),
  select,
})
</script>

<template>
  <view
    class="md3e-radio-group"
    :class="{ 'md3e-radio-group--horizontal': orientation === 'horizontal' }"
    aria-role="radiogroup"
    :aria-label="ariaLabel"
    :aria-orientation="orientation"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-readonly="readOnly ? 'true' : undefined"
    :aria-required="required ? 'true' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
  >
    <slot />
  </view>
</template>

<style src="./radio-group.css"></style>
