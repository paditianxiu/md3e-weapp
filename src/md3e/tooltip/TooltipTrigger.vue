<script setup lang="ts">
import type { TooltipTriggerContext } from './context'
import type { TooltipDismissReason, TooltipPosition, TooltipTriggerMode } from './types'
import { computed, nextTick, onDetached, onHide, onReady, onResize, onShow, provide, ref, useBoundingClientRect, watch } from 'wevu'
import { tooltipTriggerKey } from './context'
import { tooltipPosition } from './position'

defineOptions({ name: 'Md3eTooltipTrigger', options: { virtualHost: true, multipleSlots: true } })

const props = withDefaults(defineProps<{
  modelValue?: boolean | null
  defaultOpen?: boolean
  trigger?: TooltipTriggerMode
  position?: TooltipPosition
  direction?: 'ltr' | 'rtl'
  persistent?: boolean
  duration?: number
  disabled?: boolean
}>(), {
  modelValue: null,
  trigger: 'longpress',
  position: 'above',
  direction: 'ltr',
  duration: 1500,
})

const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'open-change': [open: boolean]
  'dismiss': [reason: TooltipDismissReason]
}>()

defineComponentJson({ component: true })

const localOpen = ref(!!props.defaultOpen)
const hidden = ref(false)
const requested = computed(() => props.modelValue ?? localOpen.value)
const visible = computed(() => requested.value && !props.disabled && !hidden.value)
const layout = ref<ReturnType<typeof tooltipPosition> | null>(null)
const outsideEnabled = computed(() => !!layout.value && (props.persistent || props.trigger === 'tap'))
const queryRect = useBoundingClientRect()
let measureVersion = 0
let retryTimer: ReturnType<typeof setTimeout> | undefined
let dismissTimer: ReturnType<typeof setTimeout> | undefined
let detached = false

const panelStyle = computed(() => {
  const resolved = layout.value
  return resolved
    ? {
        'left': `${resolved.left}px`,
        'top': `${resolved.top}px`,
        '--md3e-tooltip-tip-x': `${resolved.tipX}px`,
        '--md3e-tooltip-tip-y': `${resolved.tipY}px`,
      }
    : {}
})

function publish(open: boolean) {
  if (props.modelValue == null) {
    localOpen.value = open
  }
  emit('update:modelValue', open)
  emit('open-change', open)
}

function dismiss(reason: TooltipDismissReason) {
  if (requested.value) {
    publish(false)
    emit('dismiss', reason)
  }
}

function onTrigger(mode: TooltipTriggerMode) {
  if (props.trigger !== mode || props.disabled || hidden.value) {
    return
  }
  if (!requested.value) {
    publish(true)
  }
  else if (mode === 'tap') {
    dismiss('trigger')
  }
}

function clearRetry() {
  if (retryTimer !== undefined) {
    clearTimeout(retryTimer)
    retryTimer = undefined
  }
}

function scheduleDismiss() {
  if (dismissTimer !== undefined) {
    clearTimeout(dismissTimer)
    dismissTimer = undefined
  }
  if (visible.value && layout.value && !props.persistent && props.trigger !== 'tap') {
    const duration = props.duration > 0 && props.duration < Infinity ? props.duration : 1500
    dismissTimer = setTimeout(() => {
      dismissTimer = undefined
      dismiss('timeout')
    }, duration)
  }
}

async function measure(version: number, attempt: number) {
  await nextTick()
  if (version !== measureVersion || detached || !visible.value) {
    return
  }
  try {
    const [anchor, panel, viewport] = await Promise.all([
      queryRect('.md3e-tooltip-trigger__anchor'),
      queryRect('.md3e-tooltip-trigger__panel'),
      queryRect('.md3e-tooltip-trigger__viewport'),
    ])
    if (version !== measureVersion || detached || !visible.value) {
      return
    }
    if (anchor && panel && viewport && anchor.width > 0 && anchor.height > 0 && panel.width > 0 && panel.height > 0 && viewport.width > 0 && viewport.height > 0) {
      const localAnchor = { ...anchor, left: anchor.left - viewport.left, top: anchor.top - viewport.top }
      const measured = tooltipPosition(localAnchor, panel, viewport, props.position, props.direction === 'rtl')
      const wasPositioned = !!layout.value
      // Convert viewport coordinates to the anchor wrapper so the bubble follows page scrolling.
      layout.value = { ...measured, left: measured.left - localAnchor.left, top: measured.top - localAnchor.top }
      if (!wasPositioned) {
        scheduleDismiss()
      }
      return
    }
  }
  catch {
    // Layout may not be ready on the first native setData commit.
  }
  if (version !== measureVersion || detached || !visible.value) {
    return
  }
  if (attempt < 4) {
    retryTimer = setTimeout(() => {
      retryTimer = undefined
      void measure(version, attempt + 1)
    }, 32)
  }
  else if (!layout.value) {
    dismiss('unavailable')
  }
}

function reposition() {
  clearRetry()
  const version = ++measureVersion
  if (visible.value && !detached) {
    void measure(version, 0)
  }
}

provide<TooltipTriggerContext>(tooltipTriggerKey, {
  side: computed(() => layout.value?.side),
  dismissAction: () => dismiss('action'),
})

watch(visible, (open) => {
  if (!open) {
    layout.value = null
  }
  reposition()
  scheduleDismiss()
}, { flush: 'sync', immediate: true })
watch(() => props.disabled, (disabled) => {
  if (disabled) {
    dismiss('disabled')
  }
}, { flush: 'sync' })
watch([() => props.position, () => props.direction], reposition)
watch([() => props.duration, () => props.persistent, () => props.trigger], scheduleDismiss)
onReady(reposition)
onResize(reposition)
onHide(() => {
  hidden.value = true
  dismiss('hide')
})
onShow(() => {
  hidden.value = false
})
onDetached(() => {
  detached = true
  measureVersion++
  clearRetry()
  if (dismissTimer !== undefined) {
    clearTimeout(dismissTimer)
  }
})
</script>

<template>
  <view class="md3e-tooltip-trigger">
    <view
      v-if="visible"
      class="md3e-tooltip-trigger__viewport"
      :class="{ 'md3e-tooltip-trigger__viewport--interactive': outsideEnabled }"
      aria-hidden="true"
      @tap.stop="dismiss('outside')"
    />
    <view
      class="md3e-tooltip-trigger__anchor"
      :class="{ 'md3e-tooltip-trigger__anchor--active': outsideEnabled && trigger === 'tap' }"
      @tap.capture="onTrigger('tap')"
      @longpress.capture="onTrigger('longpress')"
    >
      <slot name="trigger" />
    </view>
    <view
      v-if="visible"
      class="md3e-tooltip-trigger__panel"
      :class="{ 'md3e-tooltip-trigger__panel--visible': layout }"
      :style="panelStyle"
      :aria-hidden="layout ? undefined : 'true'"
    >
      <view class="md3e-tooltip-trigger__motion">
        <slot />
      </view>
    </view>
  </view>
</template>

<style src="./tooltip-trigger.css"></style>
