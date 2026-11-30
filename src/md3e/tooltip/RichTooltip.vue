<script setup lang="ts">
import type { TooltipTriggerContext } from './context'
import { computed, inject } from 'wevu'
import Md3eButton from '../button/Button.vue'
import { tooltipTriggerKey } from './context'

defineOptions({ name: 'Md3eRichTooltip', options: { virtualHost: true } })

defineProps<{
  text?: string
  subhead?: string
  actionLabel?: string
  caret?: boolean
}>()

const emit = defineEmits<{
  action: []
}>()

defineComponentJson({ component: true })

const trigger = inject<TooltipTriggerContext | null>(tooltipTriggerKey, null)
const side = computed(() => trigger?.side.value)

function onAction() {
  emit('action')
  trigger?.dismissAction()
}
</script>

<template>
  <view
    class="md3e-tooltip md3e-tooltip--rich"
    :aria-role="actionLabel ? 'dialog' : 'tooltip'"
    :aria-label="subhead || undefined"
  >
    <text v-if="subhead" class="md3e-tooltip__subhead">{{ subhead }}</text>
    <view class="md3e-tooltip__body"><slot>{{ text }}</slot></view>
    <view v-if="actionLabel" class="md3e-tooltip__actions">
      <Md3eButton variant="text" size="xs" @tap="onAction">{{ actionLabel }}</Md3eButton>
    </view>
    <view v-if="caret && side" class="md3e-tooltip__caret" :class="`md3e-tooltip__caret--${side}`" aria-hidden="true" />
  </view>
</template>

<style src="./tooltip.css"></style>
