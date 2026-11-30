<script setup lang="ts">
import type { SnackbarDismissReason, SnackbarDuration } from './types'
import { computed, onDetached, onHide, onShow, ref, watch } from 'wevu'
import Md3eButton from '../button/Button.vue'
import Md3eIconButton from '../icon-button/IconButton.vue'

defineOptions({ name: 'Md3eSnackbar', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: boolean
  message: string
  messageKey?: string | number
  actionLabel?: string
  actionOnNewLine?: boolean
  dismissible?: boolean | null
  dismissLabel?: string
  duration?: SnackbarDuration
  bottomOffset?: number
}>(), {
  modelValue: false,
  dismissible: null,
  dismissLabel: '关闭提示',
  bottomOffset: 16,
})

const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'action': []
  'dismiss': [reason: SnackbarDismissReason]
}>()

defineComponentJson({ component: true })

const durationMillis: Record<SnackbarDuration, number> = { short: 4000, long: 10000, indefinite: Infinity }
const leaveMillis = 150
const duration = computed(() => props.duration || (props.actionLabel ? 'indefinite' : 'short'))
const showClose = computed(() => props.dismissible ?? (duration.value === 'indefinite'))
const placement = computed(() => ({
  '--md3e-snackbar-bottom-offset': `${Math.max(0, props.bottomOffset)}px`,
  '--md3e-snackbar-leave-duration': `${leaveMillis}ms`,
}))
const phase = ref<'hidden' | 'open' | 'leaving'>('hidden')
let pageVisible = true
let remaining = 0
let startedAt = 0
let autoTimer: ReturnType<typeof setTimeout> | undefined
let leaveTimer: ReturnType<typeof setTimeout> | undefined

function pauseTimeout() {
  if (autoTimer !== undefined) {
    clearTimeout(autoTimer)
    autoTimer = undefined
    remaining = Math.max(0, remaining - (Date.now() - startedAt))
  }
}

function cancelLeave() {
  if (leaveTimer !== undefined) {
    clearTimeout(leaveTimer)
    leaveTimer = undefined
  }
}

function leave() {
  pauseTimeout()
  if (phase.value !== 'open') {
    return
  }
  phase.value = 'leaving'
  leaveTimer = setTimeout(() => {
    leaveTimer = undefined
    phase.value = 'hidden'
  }, leaveMillis)
}

function dismiss(reason: SnackbarDismissReason) {
  if (phase.value !== 'open') {
    return
  }
  leave()
  emit('update:modelValue', false)
  emit('dismiss', reason)
  if (reason === 'action') {
    emit('action')
  }
}

function resumeTimeout() {
  if (!pageVisible || phase.value !== 'open' || autoTimer !== undefined || remaining === Infinity) {
    return
  }
  startedAt = Date.now()
  autoTimer = setTimeout(() => {
    autoTimer = undefined
    dismiss('timeout')
  }, remaining)
}

watch([() => props.modelValue, () => props.message, () => props.messageKey, () => props.actionLabel, duration], ([open, message]) => {
  if (!open || !message) {
    leave()
    return
  }
  cancelLeave()
  pauseTimeout()
  remaining = durationMillis[duration.value]
  phase.value = 'open'
  resumeTimeout()
}, { immediate: true })

onHide(() => {
  pageVisible = false
  pauseTimeout()
})
onShow(() => {
  pageVisible = true
  resumeTimeout()
})
onDetached(() => {
  pauseTimeout()
  cancelLeave()
})
</script>

<template>
  <view
    v-if="phase !== 'hidden'"
    class="md3e-snackbar"
    :class="{
      'md3e-snackbar--new-line': actionOnNewLine && actionLabel,
      'md3e-snackbar--with-close': showClose,
      'md3e-snackbar--leaving': phase === 'leaving',
    }"
    :style="placement"
    :aria-hidden="phase === 'leaving' ? 'true' : undefined"
  >
    <text class="md3e-snackbar__message" aria-role="status" aria-live="polite">{{ message }}</text>
    <view v-if="actionLabel || showClose" class="md3e-snackbar__actions">
      <view v-if="actionLabel" class="md3e-snackbar__action">
        <Md3eButton variant="text" @tap="dismiss('action')">{{ actionLabel }}</Md3eButton>
      </view>
      <Md3eIconButton v-if="showClose" icon="close" :aria-label="dismissLabel" @tap="dismiss('close')" />
    </view>
  </view>
</template>

<style src="./snackbar.css"></style>
