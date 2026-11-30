<script setup lang="ts">
import type { NavigationBarLayout, NavigationDestination, NavigationKey } from '../../../md3e/navigation/types'
import Md3eNavigationBarBase from '../../../md3e/navigation/NavigationBarBase.vue'

defineOptions({ name: 'Md3eShortNavigationBar', options: { virtualHost: true } })

withDefaults(defineProps<{
  items: NavigationDestination[]
  modelValue?: NavigationKey | null
  defaultValue?: NavigationKey | null
  layout?: NavigationBarLayout
  disabled?: boolean
  safeArea?: boolean
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: null,
  layout: 'vertical',
  safeArea: true,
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
    :items="items"
    :model-value="modelValue"
    :default-value="defaultValue"
    :layout="layout"
    :disabled="disabled"
    :safe-area="safeArea"
    :aria-label="ariaLabel"
    @update:modelValue="emit('update:modelValue', $event)"
    @selection-change="emit('selection-change', $event)"
    @action="emit('action', $event)"
  />
</template>
