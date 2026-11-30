<script setup lang="ts">
import type { SideSheetDismissReason, SideSheetVariant } from './types'
import { computed, onHide, ref, watch } from 'wevu'
import SideSheetPanel from './SideSheetPanel.vue'

defineOptions({ name: 'Md3eSideSheet', options: { virtualHost: true, multipleSlots: true } })

const props = withDefaults(defineProps<{
  modelValue?: boolean | null
  defaultOpen?: boolean
  variant?: SideSheetVariant
  headline?: string
  ariaLabel?: string
  closeLabel?: string
  width?: number
  detached?: boolean
  divider?: boolean
  dismissOnScrim?: boolean
  zIndex?: number
}>(), {
  modelValue: null,
  defaultOpen: false,
  variant: 'standard',
  closeLabel: '关闭侧边面板',
  width: 256,
  dismissOnScrim: true,
  zIndex: 1000,
})

const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'dismiss': [reason: SideSheetDismissReason]
}>()

defineSlots<{
  default?: () => any
  actions?: () => any
}>()

defineComponentJson({ component: true })

const visible = ref(props.modelValue ?? props.defaultOpen)
const modalMounted = ref(visible.value && props.variant === 'modal')
const accessibleLabel = computed(() => props.ariaLabel || props.headline || '侧边面板')
const width = computed(() => props.width > 0 && props.width < Infinity ? Math.min(props.width, 400) : 256)
const widthStyle = computed(() => ({ '--md3e-side-sheet-width': `${width.value}px` }))
const modalStyle = computed(() => {
  const margin = props.detached ? 16 : 0
  const maxWidth = margin ? 'calc(100vw - 16px)' : '100vw'
  return `width:${width.value + margin}px;max-width:${maxWidth};height:100%;background:transparent;`
})

watch(() => props.modelValue, (open) => {
  if (open != null) {
    visible.value = open
  }
}, { flush: 'sync' })
watch(visible, (open) => {
  if (open && props.variant === 'modal') {
    modalMounted.value = true
  }
}, { flush: 'sync' })
watch(() => props.variant, (variant) => {
  modalMounted.value = variant === 'modal' && visible.value
}, { flush: 'sync' })

function dismiss(reason: SideSheetDismissReason) {
  if (!visible.value || (reason === 'scrim' && !props.dismissOnScrim)) {
    return
  }
  visible.value = false
  emit('update:modelValue', false)
  emit('dismiss', reason)
}

function onAfterLeave() {
  if (!visible.value) {
    modalMounted.value = false
  }
}

onHide(() => {
  if (props.variant === 'modal') {
    dismiss('hide')
    modalMounted.value = false
  }
})
</script>

<template>
  <view
    v-if="variant === 'standard'"
    class="md3e-side-sheet"
    :class="{
      'md3e-side-sheet--open': visible,
      'md3e-side-sheet--detached': detached,
    }"
    :style="widthStyle"
    :aria-hidden="visible ? undefined : 'true'"
  >
    <view class="md3e-side-sheet__standard-panel">
      <SideSheetPanel
        :headline="headline"
        :panel-label="accessibleLabel"
        :close-label="closeLabel"
        :detached="detached"
        :divider="divider"
        :has-actions="!!$slots.actions"
        @close="dismiss('close-button')"
      >
        <slot />
        <template #actions><slot name="actions" /></template>
      </SideSheetPanel>
    </view>
  </view>
  <page-container
    v-else-if="modalMounted"
    :show="visible"
    :z-index="zIndex"
    :duration="280"
    position="right"
    :custom-style="modalStyle"
    overlay-style="background-color: rgba(0, 0, 0, 0.32);"
    @clickoverlay="dismiss('scrim')"
    @beforeleave="dismiss('back')"
    @afterleave="onAfterLeave"
  >
    <view class="md3e-side-sheet__window" :class="{ 'md3e-side-sheet__window--detached': detached }">
      <view v-if="detached" class="md3e-side-sheet__scrim" aria-hidden="true" @tap="dismiss('scrim')" />
      <view class="md3e-side-sheet__modal-panel">
        <SideSheetPanel
          modal
          :headline="headline"
          :panel-label="accessibleLabel"
          :close-label="closeLabel"
          :detached="detached"
          :divider="divider"
          :has-actions="!!$slots.actions"
          @close="dismiss('close-button')"
        >
          <slot />
          <template #actions><slot name="actions" /></template>
        </SideSheetPanel>
      </view>
    </view>
  </page-container>
</template>

<style src="./side-sheet.css"></style>
