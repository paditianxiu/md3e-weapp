<script setup lang="ts">
import type { ChipSelectionChange, ChipSelectionMode, ChipValue } from '../chip/types'
import type { InputChipGroupContext } from './context'
import { computed, provide, ref } from 'wevu'
import Md3eChipSet from '../chip-set/ChipSet.vue'
import { inputChipGroupContextKey } from './context'

defineOptions({ name: 'Md3eInputChipGroup', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: ChipValue[] | null
  defaultValue?: ChipValue[]
  selectionMode?: ChipSelectionMode
  disallowEmptySelection?: boolean
  disabledValues?: ChipValue[]
  disabled?: boolean
  readOnly?: boolean
  expressive?: boolean
  removable?: boolean
  singleLine?: boolean
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: () => [],
  selectionMode: 'none',
  disabledValues: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [values: ChipValue[]]
  'selection-change': [detail: ChipSelectionChange]
  'action': [value: ChipValue]
  'remove': [values: ChipValue[]]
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

function isDisabled(value: ChipValue) {
  return Boolean(props.disabled || props.disabledValues.includes(value))
}

function activate(value: ChipValue): boolean | null {
  if (isDisabled(value) || props.readOnly) {
    return null
  }
  if (props.selectionMode === 'none') {
    emit('action', value)
    return null
  }
  const current = selectedValues.value
  const selected = current.includes(value)
  if (selected && current.length === 1 && props.disallowEmptySelection) {
    emit('action', value)
    return null
  }
  const values = selected
    ? current.filter(item => item !== value)
    : props.selectionMode === 'single' ? [value] : [...current, value]
  if (props.modelValue == null) {
    localValues.value = values
  }
  emit('update:modelValue', values)
  emit('selection-change', { value, selected: !selected, values })
  emit('action', value)
  return !selected
}

function remove(value: ChipValue) {
  if (!isDisabled(value) && !props.readOnly) {
    // Removal is a request; the parent owns the chips and updates its list.
    emit('remove', [value])
  }
}

provide<InputChipGroupContext>(inputChipGroupContextKey, {
  selectionMode: computed(() => props.selectionMode),
  selectedValues,
  disabled: computed(() => Boolean(props.disabled)),
  readOnly: computed(() => Boolean(props.readOnly)),
  expressive: computed(() => Boolean(props.expressive)),
  removable: computed(() => Boolean(props.removable)),
  isDisabled,
  activate,
  remove,
})
</script>

<template>
  <Md3eChipSet
    :single-line="singleLine"
    :aria-label="ariaLabel"
    :aria-role="selectionMode === 'single' ? 'radiogroup' : 'group'"
  >
    <slot />
  </Md3eChipSet>
</template>
