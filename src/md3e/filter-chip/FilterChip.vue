<script setup lang="ts">
import type { ChipVariant } from '../chip/types'
import type { IconName } from '../icon/glyphs'
import { computed, ref } from 'wevu'
import Md3eChipButton from '../chip/ChipButton.vue'

defineOptions({ name: 'Md3eFilterChip', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: boolean | null
  defaultSelected?: boolean
  variant?: ChipVariant
  expressive?: boolean
  leadingIcon?: IconName
  trailingIcon?: IconName
  disabled?: boolean
  readOnly?: boolean
  label?: string
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultSelected: false,
  variant: 'flat',
})

const emit = defineEmits<{
  'update:modelValue': [selected: boolean]
  'change': [selected: boolean]
  'tap': [event: WechatMiniprogram.TouchEvent]
}>()
defineComponentJson({ component: true })

const localSelected = ref(props.defaultSelected)
const selected = computed(() => props.modelValue ?? localSelected.value)

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (props.disabled || props.readOnly) {
    return
  }
  const next = !selected.value
  if (props.modelValue == null) {
    localSelected.value = next
  }
  emit('update:modelValue', next)
  emit('change', next)
  emit('tap', event)
}
</script>

<template>
  <Md3eChipButton
    kind="filter"
    :variant="variant"
    :selected="selected"
    :expressive="expressive"
    :leading-icon="leadingIcon"
    :trailing-icon="trailingIcon"
    :disabled="disabled"
    :read-only="readOnly"
    :label="label"
    :aria-label="ariaLabel"
    @tap="onTap"
  >
    <slot>{{ label }}</slot>
  </Md3eChipButton>
</template>
