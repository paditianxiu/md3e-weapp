<script setup lang="ts">
import type { NavigationDestination, NavigationKey, NavigationRailDirection } from '../../../md3e/navigation/types'
import Md3eNavigationBarBase from '../../../md3e/navigation/NavigationBarBase.vue'

defineOptions({ name: 'Md3eNavigationRail', options: { virtualHost: true, multipleSlots: true } })

withDefaults(defineProps<{
  items: NavigationDestination[]
  modelValue?: NavigationKey | null
  defaultValue?: NavigationKey | null
  disabled?: boolean
  safeArea?: boolean
  direction?: NavigationRailDirection
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: null,
  safeArea: true,
  direction: 'ltr',
  ariaLabel: '主导航',
})
const emit = defineEmits<{
  'update:modelValue': [key: NavigationKey]
  'selection-change': [key: NavigationKey]
  'action': [key: NavigationKey]
}>()
defineComponentJson({ component: true })
</script>

<template>
  <Md3eNavigationBarBase
    variant="rail"
    :items="items"
    :model-value="modelValue"
    :default-value="defaultValue"
    :disabled="disabled"
    :safe-area="safeArea"
    :direction="direction"
    :aria-label="ariaLabel"
    :header-visible="!!$slots.header"
    @update:modelValue="emit('update:modelValue', $event)"
    @selection-change="emit('selection-change', $event)"
    @action="emit('action', $event)"
  >
    <template #header><slot name="header" /></template>
  </Md3eNavigationBarBase>
</template>
