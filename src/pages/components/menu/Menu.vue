<script setup lang="ts">
import type { MenuContext, MenuTriggerContext } from './context'
import type { MenuDirection, MenuSelectionChange, MenuSelectionMode, MenuValue, MenuVariant } from './types'
import { computed, inject, onDetached, provide, ref, watch } from 'wevu'
import { menuContextKey, menuSectionContextKey, menuTriggerContextKey } from './context'

defineOptions({ name: 'Md3eMenu', options: { virtualHost: true } })
const props = withDefaults(defineProps<{
  variant?: MenuVariant
  selectionMode?: MenuSelectionMode
  modelValue?: MenuValue[] | null
  defaultValue?: MenuValue[]
  disabledValues?: MenuValue[]
  disallowEmptySelection?: boolean
  disabled?: boolean
  closeOnSelect?: boolean | null
  direction?: MenuDirection | null
  width?: number | null
  ariaLabel?: string
}>(), {
  variant: 'standard',
  selectionMode: 'none',
  modelValue: null,
  defaultValue: () => [],
  disabledValues: () => [],
  closeOnSelect: null,
  direction: null,
  width: null,
  ariaLabel: '菜单',
})
const emit = defineEmits<{
  'update:modelValue': [values: MenuValue[]]
  'selection-change': [detail: MenuSelectionChange]
  'action': [value: MenuValue]
}>()
defineComponentJson({ component: true })

const popup = inject<MenuTriggerContext | null>(menuTriggerContextKey, null)
// A nested menu starts a fresh item-order scope.
provide(menuSectionContextKey, null)
const localValues = ref([...props.defaultValue])
const items = ref<symbol[]>([])
const sections = ref<symbol[]>([])
const direction = computed(() => props.direction ?? popup?.direction.value ?? 'ltr')
const selectedValues = computed(() => {
  if (props.selectionMode === 'none') {
    return []
  }
  const values = [...new Set(props.modelValue ?? localValues.value)]
  return props.selectionMode === 'single' ? values.slice(0, 1) : values
})
const style = computed(() => ({
  '--md3e-menu-width': props.width != null && props.width > 0 && props.width < Infinity ? `${props.width}px` : undefined,
}))

function register(id: symbol) {
  items.value = [...items.value, id]
  return () => {
    items.value = items.value.filter(item => item !== id)
  }
}
function registerSection(id: symbol) {
  sections.value = [...sections.value, id]
  return () => {
    sections.value = sections.value.filter(item => item !== id)
  }
}
function activate(value: MenuValue, closeOnSelect?: boolean | null) {
  if (props.disabled || props.disabledValues.includes(value)) {
    return false
  }
  const dismissOnSelect = closeOnSelect ?? props.closeOnSelect ?? (props.selectionMode !== 'multiple')
  if (popup && !popup.beginSelection(dismissOnSelect)) {
    return false
  }
  if (props.selectionMode !== 'none') {
    const current = selectedValues.value
    const selected = current.includes(value)
    if (!(selected && current.length === 1 && props.disallowEmptySelection)) {
      const values = selected
        ? current.filter(item => item !== value)
        : props.selectionMode === 'single' ? [value] : [...current, value]
      if (props.modelValue == null) {
        localValues.value = values
      }
      emit('update:modelValue', values)
      emit('selection-change', { value, selected: !selected, values })
    }
  }
  emit('action', value)
  return true
}

provide<MenuContext>(menuContextKey, {
  variant: computed(() => props.variant),
  direction,
  selectionMode: computed(() => props.selectionMode),
  selectedValues,
  disabled: computed(() => !!props.disabled),
  disabledValues: computed(() => props.disabledValues),
  items,
  sections,
  register,
  registerSection,
  reposition: () => popup?.reposition(),
  activate,
})
watch(() => props.variant, (variant) => {
  if (popup) {
    popup.variant.value = variant
  }
}, { immediate: true })
watch([items, sections, selectedValues, () => props.variant, () => props.width], () => popup?.reposition())
onDetached(() => popup?.reposition())
</script>

<template>
  <view
    class="md3e-menu"
    :class="[`md3e-menu--${variant}`, { 'md3e-menu--popup': !!popup, 'md3e-menu--segmented': sections.length > 0, 'md3e-menu--rtl': direction === 'rtl' }]"
    :style="style"
    aria-role="menu"
    :aria-label="ariaLabel"
    :aria-disabled="disabled ? 'true' : undefined"
  >
    <slot />
  </view>
</template>

<style src="./menu.css"></style>
