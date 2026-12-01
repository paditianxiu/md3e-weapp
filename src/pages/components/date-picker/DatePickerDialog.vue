<script setup lang="ts">
import type { DialogStateProps } from '../../../md3e/dialog/types'
import type { DatePickerDialogDismissReason, DatePickerProps } from './types'
import { computed, ref, watch } from 'wevu'
import Md3eButton from '../../../md3e/button/Button.vue'
import { dateBounds, dateError } from './date'
import Md3eDatePicker from './DatePicker.vue'

defineOptions({ name: 'Md3eDatePickerDialog', options: { virtualHost: true } })
const props = withDefaults(defineProps<DialogStateProps & Omit<DatePickerProps, 'modelValue' | 'defaultValue'> & {
  /** A local calendar date (YYYY-MM-DD), or an empty string for no selection. */
  date?: string | null
  defaultDate?: string
  confirmLabel?: string
  cancelLabel?: string
}>(), {
  modelValue: null,
  defaultOpen: false,
  date: null,
  defaultDate: '',
  defaultMode: 'picker',
  firstDayOfWeek: 1,
  showModeToggle: true,
  dismissOnScrim: true,
  zIndex: 1000,
  confirmLabel: '确定',
  cancelLabel: '取消',
})

const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'update:date': [value: string]
  'confirm': [value: string]
  'dismiss': [reason: DatePickerDialogDismissReason]
  'opened': []
  'closed': []
}>()

defineComponentJson({ component: true })

const visible = ref(props.modelValue ?? props.defaultOpen)
const renderPicker = ref(visible.value)
const savedDate = ref(props.defaultDate)
const draft = ref(props.date ?? savedDate.value)
const pickerValid = ref(true)
const bounds = computed(() => dateBounds(props.minDate, props.maxDate))
const canConfirm = computed(() => pickerValid.value && !dateError(draft.value, bounds.value, props.disabledDates))
const accessibleLabel = computed(() => props.ariaLabel || props.title || '日期选择器')
const popupStyle = 'width: 100%; height: 100%; background: transparent;'

watch(() => props.modelValue, (open) => {
  if (open === null || open === visible.value) {
    return
  }
  if (open) {
    draft.value = props.date ?? savedDate.value
    pickerValid.value = true
    renderPicker.value = true
  }
  visible.value = open
})

function close() {
  visible.value = false
  emit('update:modelValue', false)
}

function dismiss(reason: DatePickerDialogDismissReason) {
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
  if (props.date == null) {
    savedDate.value = value
  }
  close()
  emit('update:date', value)
  emit('confirm', value)
}

function onAfterLeave() {
  if (!visible.value) {
    renderPicker.value = false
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
    <view class="md3e-dialog-window md3e-date-picker-dialog-window">
      <view class="md3e-dialog-window__scrim" aria-hidden="true" @tap="dismiss('scrim')" />
      <view class="md3e-dialog md3e-date-picker-dialog" aria-role="dialog" :aria-label="accessibleLabel">
        <scroll-view v-if="renderPicker" class="md3e-date-picker-dialog__content" scroll-y>
          <Md3eDatePicker
            v-model="draft"
            :title="title"
            :min-date="minDate"
            :max-date="maxDate"
            :disabled-dates="disabledDates"
            :first-day-of-week="firstDayOfWeek"
            :default-mode="defaultMode"
            :show-mode-toggle="showModeToggle"
            @validity-change="pickerValid = $event"
          />
        </scroll-view>
        <view class="md3e-dialog__actions md3e-date-picker-dialog__actions">
          <Md3eButton variant="text" @tap="dismiss('cancel')">{{ cancelLabel }}</Md3eButton>
          <Md3eButton variant="text" :disabled="!canConfirm" @tap="confirm">{{ confirmLabel }}</Md3eButton>
        </view>
      </view>
    </view>
  </page-container>
</template>

<style src="../../../md3e/dialog/dialog.css"></style>

<style>
.md3e-date-picker-dialog-window {
  padding: 16px;
}

.md3e-date-picker-dialog {
  max-width: 360px;
  max-height: calc(100vh - 32px);
  padding: 0;
}

.md3e-date-picker-dialog__content {
  max-height: calc(100vh - 104px);
}

.md3e-date-picker-dialog__actions {
  min-height: 48px;
  padding: 4px 12px 12px;
}
</style>
