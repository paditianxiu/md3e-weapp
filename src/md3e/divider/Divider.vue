<script setup lang="ts">
import type { DividerOrientation } from './types'

defineOptions({ name: 'Md3eDivider', options: { virtualHost: true } })

withDefaults(defineProps<{
  orientation?: DividerOrientation
  ariaLabel?: string
}>(), {
  orientation: 'horizontal',
})

defineComponentJson({ component: true })
</script>

<template>
  <view
    class="md3e-divider"
    :class="{ 'md3e-divider--vertical': orientation === 'vertical' }"
    aria-role="separator"
    :aria-orientation="orientation"
    :aria-label="ariaLabel"
  />
</template>

<style src="./divider.css"></style>
