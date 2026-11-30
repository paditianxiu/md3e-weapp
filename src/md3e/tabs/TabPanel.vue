<script setup lang="ts">
import type { TabsContext } from './context'
import type { TabValue } from './types'
import { computed, inject } from 'wevu'
import { tabsContextKey } from './context'

defineOptions({ name: 'Md3eTabPanel', options: { virtualHost: true } })

const props = defineProps<{
  value: TabValue
  ariaLabel?: string
}>()

defineComponentJson({ component: true })

const group = inject<TabsContext | null>(tabsContextKey, null)
const active = computed(() => group?.selectedValue.value === props.value)
</script>

<template>
  <view v-show="active" class="md3e-tab-panel" aria-role="tabpanel" :aria-label="ariaLabel">
    <slot />
  </view>
</template>
