<script setup lang="ts">
import Md3eIconButton from '../icon-button/IconButton.vue'

defineOptions({ name: 'Md3eSideSheetPanel', options: { virtualHost: true, multipleSlots: true } })

defineProps<{
  headline?: string
  panelLabel: string
  closeLabel: string
  modal?: boolean
  detached?: boolean
  divider?: boolean
  hasActions?: boolean
}>()

const emit = defineEmits<{ close: [] }>()

defineSlots<{
  default?: () => any
  actions?: () => any
}>()

defineComponentJson({ component: true })
</script>

<template>
  <view
    class="md3e-side-sheet-panel"
    :class="{
      'md3e-side-sheet-panel--modal': modal,
      'md3e-side-sheet-panel--detached': detached,
      'md3e-side-sheet-panel--divider': divider,
    }"
    :aria-role="modal ? 'dialog' : 'region'"
    :aria-modal="modal ? 'true' : undefined"
    :aria-label="panelLabel"
  >
    <view class="md3e-side-sheet-panel__header">
      <text v-if="headline" class="md3e-side-sheet-panel__headline">{{ headline }}</text>
      <view class="md3e-side-sheet-panel__close">
        <Md3eIconButton icon="close" :aria-label="closeLabel" @tap="emit('close')" />
      </view>
    </view>
    <scroll-view class="md3e-side-sheet-panel__scroll" scroll-y :show-scrollbar="false">
      <view class="md3e-side-sheet-panel__body"><slot /></view>
    </scroll-view>
    <view v-if="hasActions" class="md3e-side-sheet-panel__actions"><slot name="actions" /></view>
  </view>
</template>

<style src="./side-sheet-panel.css"></style>
