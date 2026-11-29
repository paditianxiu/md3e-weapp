<script setup lang="ts">
import type { ModalBottomSheetDismissReason } from './types'
import { computed, ref, watch } from 'wevu'

defineOptions({ name: 'Md3eModalBottomSheet', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: boolean
  skipPartiallyExpanded?: boolean
  gesturesEnabled?: boolean
  ariaLabel?: string
  zIndex?: number
}>(), {
  modelValue: false,
  gesturesEnabled: true,
  ariaLabel: '底部弹层',
  zIndex: 1000,
})

const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'dismiss': [reason: ModalBottomSheetDismissReason]
  'opened': []
  'closed': []
}>()

defineComponentJson({ component: true })

const popupStyle = 'right: 0; margin: 0 auto; max-width: 640px; background: transparent; transition-timing-function: cubic-bezier(.2, 0, 0, 1);'
const visible = ref(props.modelValue)
const expanded = ref(false)
const isExpanded = computed(() => props.skipPartiallyExpanded || expanded.value)
const dragging = ref(false)
const dragY = ref(0)
const surfaceStyle = computed(() => ({
  '--md3e-modal-bottom-sheet-drag-down': `${Math.max(0, dragY.value)}px`,
  '--md3e-modal-bottom-sheet-drag-up': `${isExpanded.value ? 0 : Math.max(0, -dragY.value)}px`,
}))

interface HandleDrag {
  id: number
  startX: number
  startY: number
  lastY: number
  lastTime: number
  velocity: number
}

let drag: HandleDrag | undefined
let suppressTap = false

function resetDrag() {
  drag = undefined
  dragging.value = false
  dragY.value = 0
}

watch(() => props.modelValue, (open) => {
  if (open) {
    expanded.value = false
    suppressTap = false
  }
  resetDrag()
  visible.value = open
})
watch(() => props.gesturesEnabled, resetDrag)

function dismiss(reason: ModalBottomSheetDismissReason) {
  if (!visible.value) {
    return
  }
  visible.value = false
  resetDrag()
  emit('update:modelValue', false)
  emit('dismiss', reason)
}

function onBeforeLeave() {
  // WeChat also closes the container for the system Back action.
  if (visible.value) {
    dismiss('back')
  }
}

function onHandleTap() {
  if (suppressTap) {
    suppressTap = false
    return
  }
  if (!props.gesturesEnabled || !visible.value) {
    return
  }
  if (props.skipPartiallyExpanded) {
    dismiss('handle')
  }
  else {
    expanded.value = !expanded.value
  }
}

function onTouchCancel() {
  suppressTap = suppressTap || dragging.value
  resetDrag()
}

function onTouchStart(event: WechatMiniprogram.TouchEvent) {
  const touch = event.touches[0]
  if (!props.gesturesEnabled || !visible.value || event.touches.length !== 1 || !touch) {
    onTouchCancel()
    return
  }
  suppressTap = false
  drag = {
    id: touch.identifier,
    startX: touch.clientX,
    startY: touch.clientY,
    lastY: touch.clientY,
    lastTime: event.timeStamp,
    velocity: 0,
  }
}

function onTouchMove(event: WechatMiniprogram.TouchEvent) {
  const touch = event.touches[0]
  if (event.touches.length !== 1 || !touch || drag?.id !== touch.identifier) {
    onTouchCancel()
    return
  }

  const distance = touch.clientY - drag.startY
  if (!dragging.value && (Math.abs(distance) < 8 || Math.abs(distance) <= Math.abs(touch.clientX - drag.startX))) {
    return
  }

  dragging.value = true
  suppressTap = true
  const elapsed = event.timeStamp - drag.lastTime
  if (elapsed > 0) {
    drag.velocity = (touch.clientY - drag.lastY) / elapsed
    drag.lastTime = event.timeStamp
    drag.lastY = touch.clientY
  }
  dragY.value = Math.round(distance)
}

function onTouchEnd(event: WechatMiniprogram.TouchEvent) {
  const touch = event.changedTouches[0]
  const completed = drag
  const wasDragging = dragging.value
  resetDrag()
  if (!wasDragging || !completed || touch?.identifier !== completed.id) {
    return
  }

  const distance = touch.clientY - completed.startY
  const isFling = Math.abs(distance) >= 12 && event.timeStamp - completed.lastTime <= 100
    && (distance < 0 ? completed.velocity <= -0.125 : completed.velocity >= 0.125)
  if (Math.abs(distance) < 56 && !isFling) {
    return
  }
  if (distance < 0) {
    expanded.value = true
  }
  else if (isExpanded.value && !props.skipPartiallyExpanded) {
    expanded.value = false
  }
  else {
    dismiss('swipe')
  }
}
</script>

<template>
  <page-container
    :show="visible"
    :z-index="zIndex"
    :duration="280"
    position="bottom"
    :custom-style="popupStyle"
    overlay-style="background-color: rgba(0, 0, 0, 0.32);"
    @clickoverlay="dismiss('scrim')"
    @beforeleave="onBeforeLeave"
    @afterenter="visible && emit('opened')"
    @afterleave="!visible && emit('closed')"
  >
    <view
      class="md3e-modal-bottom-sheet"
      :class="{
        'md3e-modal-bottom-sheet--expanded': isExpanded,
        'md3e-modal-bottom-sheet--dragging': dragging,
      }"
      :style="surfaceStyle"
      aria-role="dialog"
      :aria-label="ariaLabel"
    >
      <button
        class="md3e-modal-bottom-sheet__handle"
        size="mini"
        hover-class="none"
        :disabled="!gesturesEnabled"
        :aria-label="skipPartiallyExpanded ? '关闭底部弹层' : isExpanded ? '收起底部弹层' : '展开底部弹层'"
        @tap="onHandleTap"
        @touchstart="onTouchStart"
        @touchmove.stop="onTouchMove"
        @touchend="onTouchEnd"
        @touchcancel="onTouchCancel"
      >
        <view class="md3e-modal-bottom-sheet__grip" aria-hidden="true" />
      </button>
      <scroll-view class="md3e-modal-bottom-sheet__scroll" scroll-y>
        <view class="md3e-modal-bottom-sheet__content">
          <slot />
        </view>
      </scroll-view>
    </view>
  </page-container>
</template>

<style src="./modal-bottom-sheet.css"></style>
