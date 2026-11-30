<script setup lang="ts">
import type { DialogDismissReason, DialogStateProps } from '../../../md3e/dialog/types'
import type { IconName } from '../../../md3e/icon/glyphs'
import { computed, ref, watch } from 'wevu'
import Md3eIcon from '../../../md3e/icon/Icon.vue'

defineOptions({ name: 'Md3eAlertDialog', options: { virtualHost: true } })

const props = withDefaults(defineProps<DialogStateProps & {
  headline?: string
  icon?: IconName
  supportingText?: string
}>(), {
  modelValue: null,
  defaultOpen: false,
  dismissOnScrim: true,
  zIndex: 1000,
})

const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'dismiss': [reason: DialogDismissReason]
  'opened': []
  'closed': []
}>()
defineComponentJson({ component: true })

const visible = ref(props.modelValue ?? props.defaultOpen)
const accessibleLabel = computed(() => props.ariaLabel || props.headline || '对话框')
const popupStyle = 'width: 100%; height: 100%; background: transparent;'
const contentStyle = computed(() => ({
  'max-height': `calc(100vh - ${144 + (props.icon ? 40 : 0) + (props.headline ? 48 : 0)}px)`,
}))

watch(() => props.modelValue, (open) => {
  if (open !== null) {
    visible.value = open
  }
})

function dismiss(reason: DialogDismissReason) {
  if (!visible.value || (reason === 'scrim' && !props.dismissOnScrim)) {
    return
  }
  visible.value = false
  emit('update:modelValue', false)
  emit('dismiss', reason)
}

function onBeforeLeave() {
  // A system Back closes the native container before the parent changes its model.
  if (visible.value) {
    dismiss('back')
  }
}
</script>

<template>
  <page-container
    :show="visible"
    :z-index="zIndex"
    :duration="280"
    position="center"
    :custom-style="popupStyle"
    overlay-style="background-color: rgba(0, 0, 0, 0.32);"
    @clickoverlay="dismiss('scrim')"
    @beforeleave="onBeforeLeave"
    @afterenter="visible && emit('opened')"
    @afterleave="!visible && emit('closed')"
  >
    <view class="md3e-dialog-window">
      <view class="md3e-dialog-window__scrim" aria-hidden="true" @tap="dismiss('scrim')" />
      <view
        class="md3e-dialog"
        :class="{ 'md3e-dialog--has-icon': icon }"
        aria-role="alertdialog"
        :aria-label="accessibleLabel"
      >
        <view v-if="icon" class="md3e-dialog__icon" aria-hidden="true">
          <Md3eIcon :name="icon" :size="24" />
        </view>
        <text v-if="headline" class="md3e-dialog__headline">{{ headline }}</text>
        <scroll-view class="md3e-dialog__scroll" :style="contentStyle" scroll-y>
          <view class="md3e-dialog__content"><slot>{{ supportingText }}</slot></view>
        </scroll-view>
        <view class="md3e-dialog__actions">
          <slot name="dismiss-button" />
          <slot name="confirm-button" />
        </view>
      </view>
    </view>
  </page-container>
</template>

<style src="../../../md3e/dialog/dialog.css"></style>
