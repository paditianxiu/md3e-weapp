<script setup lang="ts">
import type { DialogStateProps } from '../../../md3e/dialog/types'
import type { TimePickerDialogDismissReason, TimePickerMode } from './types'
import { computed, ref, watch } from 'wevu'
import Md3eButton from '../../../md3e/button/Button.vue'
import Md3eIconButton from '../../../md3e/icon-button/IconButton.vue'
import { defaultTime, initialTime, parseTime } from './time'
import Md3eTimeInput from './TimeInput.vue'
import Md3eTimePicker from './TimePicker.vue'

defineOptions({ name: 'Md3eTimePickerDialog', options: { virtualHost: true } })
const props = withDefaults(defineProps<DialogStateProps & {
  /** Committed time in HH:mm format. */
  time?: string | null
  defaultTime?: string
  defaultMode?: TimePickerMode
  is24Hour?: boolean
  showModeToggle?: boolean
  title?: string
  confirmLabel?: string
  cancelLabel?: string
}>(), {
  modelValue: null,
  defaultOpen: false,
  time: null,
  defaultMode: 'picker',
  is24Hour: true,
  showModeToggle: true,
  dismissOnScrim: true,
  zIndex: 1000,
  confirmLabel: '确定',
  cancelLabel: '取消',
})
const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'update:time': [time: string]
  'confirm': [time: string]
  'dismiss': [reason: TimePickerDialogDismissReason]
  'opened': []
  'closed': []
}>()

defineComponentJson({ component: true })

const visible = ref(props.modelValue ?? props.defaultOpen)
const renderContent = ref(visible.value)
const savedTime = ref(props.defaultTime ?? defaultTime)
const draft = ref(initialTime(props.time ?? savedTime.value))
const mode = ref<TimePickerMode>(props.defaultMode)
const inputValid = ref(true)
const canConfirm = computed(() => (mode.value === 'picker' || inputValid.value) && !!parseTime(draft.value))
const titleText = computed(() => props.title || (mode.value === 'input' ? '输入时间' : '选择时间'))
const accessibleLabel = computed(() => props.ariaLabel || titleText.value)
const toggleLabel = computed(() => mode.value === 'picker' ? '切换到手动输入' : '切换到时钟拨盘')
const popupStyle = 'width: 100%; height: 100%; background: transparent;'

watch(() => props.modelValue, (open) => {
  if (open === null || open === visible.value) {
    return
  }
  if (open) {
    draft.value = initialTime(props.time ?? savedTime.value)
    mode.value = props.defaultMode
    inputValid.value = true
    renderContent.value = true
  }
  visible.value = open
})

function toggleMode() {
  inputValid.value = true
  mode.value = mode.value === 'picker' ? 'input' : 'picker'
}

function close() {
  visible.value = false
  emit('update:modelValue', false)
}

function dismiss(reason: TimePickerDialogDismissReason) {
  if (!visible.value || (reason === 'scrim' && !props.dismissOnScrim)) {
    return
  }
  close()
  emit('dismiss', reason)
}

function confirm() {
  if (!visible.value || !canConfirm.value) {
    return
  }
  const value = draft.value
  if (props.time == null) {
    savedTime.value = value
  }
  close()
  emit('update:time', value)
  emit('confirm', value)
}

function onAfterLeave() {
  if (!visible.value) {
    renderContent.value = false
    emit('closed')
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
    @beforeleave="dismiss('back')"
    @afterenter="visible && emit('opened')"
    @afterleave="onAfterLeave"
  >
    <view class="md3e-dialog-window md3e-time-dialog-window">
      <view class="md3e-dialog-window__scrim" aria-hidden="true" @tap="dismiss('scrim')" />
      <view v-if="renderContent" class="md3e-dialog md3e-time-dialog" aria-role="dialog" :aria-label="accessibleLabel">
        <text class="md3e-time-dialog__title">{{ titleText }}</text>
        <scroll-view class="md3e-time-dialog__content" scroll-y>
          <Md3eTimeInput v-if="mode === 'input'" v-model="draft" :is24-hour="is24Hour" uncontained @validity-change="inputValid = $event" />
          <Md3eTimePicker v-else v-model="draft" :is24-hour="is24Hour" uncontained />
        </scroll-view>
        <view class="md3e-dialog__actions md3e-time-dialog__actions">
          <view v-if="showModeToggle" class="md3e-time-dialog__toggle">
            <Md3eIconButton :icon="mode === 'picker' ? 'keyboard' : 'schedule'" :aria-label="toggleLabel" @tap="toggleMode" />
          </view>
          <Md3eButton variant="text" @tap="dismiss('cancel')">{{ cancelLabel }}</Md3eButton>
          <Md3eButton variant="text" :disabled="!canConfirm" @tap="confirm">{{ confirmLabel }}</Md3eButton>
        </view>
      </view>
    </view>
  </page-container>
</template>

<style src="../../../md3e/dialog/dialog.css"></style>

<style>
.md3e-time-dialog-window {
  padding: 16px;
}

.md3e-time-dialog {
  max-width: 328px;
  max-height: calc(100vh - 32px);
  padding: 22px 20px 12px;
}

.md3e-time-dialog__title {
  display: block;
  flex: none;
  margin-bottom: 16px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--md3e-color-on-surface-variant);
}

.md3e-time-dialog__content {
  min-height: 0;
  max-height: calc(100vh - 170px);
}

.md3e-time-dialog__actions {
  align-items: center;
  margin-top: 12px;
}

.md3e-time-dialog__toggle {
  margin-right: auto;
}
</style>
