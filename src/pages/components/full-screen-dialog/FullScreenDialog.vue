<script setup lang="ts">
import type { DialogDismissReason, DialogStateProps } from '../../../md3e/dialog/types'
import { computed, ref, watch } from 'wevu'
import Md3eIcon from '../../../md3e/icon/Icon.vue'

defineOptions({ name: 'Md3eFullScreenDialog', options: { virtualHost: true } })

const props = withDefaults(defineProps<DialogStateProps & {
  headline?: string
  closeLabel?: string
}>(), {
  modelValue: null,
  defaultOpen: false,
  dismissOnScrim: true,
  closeLabel: '关闭对话框',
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
const scrolled = ref(false)
const scrollTop = ref(0)
let contentScrollTop = 0
const accessibleLabel = computed(() => props.ariaLabel || props.headline || '对话框')
const popupStyle = 'width: 100%; height: 100%; background: transparent;'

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

function onBeforeEnter() {
  scrolled.value = false
  scrollTop.value = 0
  contentScrollTop = 0
}

function onScroll(event: WechatMiniprogram.CustomEvent<{ scrollTop: number }>) {
  // Only the header's boolean state needs to cross setData during scrolling.
  contentScrollTop = event.detail.scrollTop
  scrolled.value = event.detail.scrollTop > 0
}

function onBeforeLeave() {
  scrollTop.value = contentScrollTop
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
    @beforeenter="onBeforeEnter"
    @beforeleave="onBeforeLeave"
    @afterenter="visible && emit('opened')"
    @afterleave="!visible && emit('closed')"
  >
    <view class="md3e-dialog-window md3e-dialog-window--full-screen">
      <view class="md3e-dialog-window__scrim" aria-hidden="true" @tap="dismiss('scrim')" />
      <view
        class="md3e-dialog md3e-dialog--full-screen"
        :class="{ 'md3e-dialog--scrolled': scrolled }"
        aria-role="dialog"
        :aria-label="accessibleLabel"
      >
        <view class="md3e-dialog__header">
          <button
            class="md3e-dialog__close"
            size="mini"
            :aria-label="closeLabel"
            hover-class="md3e-dialog__close--touching"
            :hover-start-time="0"
            :hover-stay-time="80"
            hover-stop-propagation
            @tap.stop="dismiss('close-button')"
          >
            <Md3eIcon name="close" :size="24" />
          </button>
          <text v-if="headline" class="md3e-dialog__headline">{{ headline }}</text>
        </view>
        <scroll-view class="md3e-dialog__scroll" scroll-y :scroll-top="scrollTop" @scroll="onScroll">
          <view class="md3e-dialog__content"><slot /></view>
        </scroll-view>
        <view class="md3e-dialog__actions"><slot name="action" /></view>
      </view>
    </view>
  </page-container>
</template>

<style src="../../../md3e/dialog/dialog.css"></style>
