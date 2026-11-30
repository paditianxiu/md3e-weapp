<script setup lang="ts">
import type { TooltipTriggerContext } from './context'
import { computed, inject } from 'wevu'
import { tooltipTriggerKey } from './context'

defineOptions({ name: 'Md3ePlainTooltip', options: { virtualHost: true } })

defineProps<{
  text?: string
  caret?: boolean
}>()

defineComponentJson({ component: true })

const trigger = inject<TooltipTriggerContext | null>(tooltipTriggerKey, null)
const side = computed(() => trigger?.side.value)
</script>

<template>
  <view class="md3e-tooltip md3e-tooltip--plain" aria-role="tooltip">
    <slot>{{ text }}</slot>
    <view v-if="caret && side" class="md3e-tooltip__caret" :class="`md3e-tooltip__caret--${side}`" aria-hidden="true" />
  </view>
</template>

<style src="./tooltip.css"></style>
