<script setup lang="ts">
import type { TimeControlProps, TimePeriodValue, TimePickerField } from './types'
import { computed, ref, watch } from 'wevu'
import { displayHour, formatTime, parseTimeField, toHour24, twoDigits } from './time'
import TimePeriod from './TimePeriod.vue'
import { useTimeValue } from './use-time-value'

defineOptions({ name: 'Md3eTimeInput', options: { virtualHost: true } })
const props = withDefaults(defineProps<TimeControlProps & { uncontained?: boolean }>(), {
  modelValue: null,
  is24Hour: true,
})
const emit = defineEmits<{
  'update:modelValue': [time: string]
  'change': [time: string]
  'validity-change': [valid: boolean]
}>()

defineComponentJson({ component: true })

const { value, time, period, publish } = useTimeValue(props, (next) => {
  emit('update:modelValue', next)
  emit('change', next)
})
const hourText = ref(twoDigits(displayHour(time.value.hour, props.is24Hour)))
const minuteText = ref(twoDigits(time.value.minute))
const inputPeriod = ref<TimePeriodValue>(period.value)
const showHourError = ref(false)
const showMinuteError = ref(false)
const focusMinute = ref(false)
const hour = computed(() => parseTimeField(hourText.value, 'hour', props.is24Hour))
const minute = computed(() => parseTimeField(minuteText.value, 'minute', props.is24Hour))
const candidate = computed(() => {
  if (hour.value === null || minute.value === null) {
    return ''
  }
  const hour24 = props.is24Hour ? hour.value : toHour24(hour.value, inputPeriod.value)
  return formatTime(hour24, minute.value)
})
const valid = computed(() => !!candidate.value)
const hourError = computed(() => showHourError.value && hour.value === null)
const minuteError = computed(() => showMinuteError.value && minute.value === null)

function resetInput() {
  hourText.value = twoDigits(displayHour(time.value.hour, props.is24Hour))
  minuteText.value = twoDigits(time.value.minute)
  inputPeriod.value = period.value
  showHourError.value = false
  showMinuteError.value = false
}

watch(value, (next) => {
  // Keep what the user typed when the parent reflects the same time.
  if (next !== candidate.value) {
    resetInput()
  }
})
watch(() => props.is24Hour, resetInput)
watch(valid, next => emit('validity-change', next), { flush: 'sync' })

function publishInput() {
  if (hour.value !== null && minute.value !== null) {
    publish(props.is24Hour ? hour.value : toHour24(hour.value, inputPeriod.value), minute.value)
  }
}

function onInput(field: TimePickerField, event: WechatMiniprogram.Input) {
  if (props.disabled) {
    return
  }
  const text = event.detail.value
  if (field === 'hour') {
    hourText.value = text
    showHourError.value = text.length >= 2
  }
  else {
    minuteText.value = text
    showMinuteError.value = text.length >= 2
  }
  publishInput()
}

function finishField(field: TimePickerField) {
  if (field === 'hour') {
    showHourError.value = true
    if (hour.value !== null) {
      hourText.value = twoDigits(hour.value)
    }
  }
  else {
    showMinuteError.value = true
    focusMinute.value = false
    if (minute.value !== null) {
      minuteText.value = twoDigits(minute.value)
    }
  }
}

function onHourConfirm() {
  finishField('hour')
  if (hour.value !== null && !props.disabled) {
    focusMinute.value = true
  }
}

function changePeriod(next: TimePeriodValue) {
  inputPeriod.value = next
  publishInput()
}
</script>

<template>
  <view
    class="md3e-time-control"
    :class="{ 'md3e-time-control--uncontained': uncontained, 'md3e-time-control--disabled': disabled }"
  >
    <view class="md3e-time-control__row">
      <view class="md3e-time-input__field">
        <input
          class="md3e-time-control__number md3e-time-input__number"
          :class="{ 'md3e-time-input__number--error': hourError }"
          type="number"
          confirm-type="next"
          placeholder="00"
          :maxlength="2"
          :disabled="disabled"
          :value="hourText"
          aria-label="小时"
          @input="onInput('hour', $event)"
          @blur="finishField('hour')"
          @confirm="onHourConfirm"
        >
        <text class="md3e-time-input__hint" :class="{ 'md3e-time-input__hint--error': hourError }">
          {{ hourError ? (is24Hour ? '请输入 00–23' : '请输入 1–12') : '小时' }}
        </text>
      </view>
      <text class="md3e-time-control__colon" aria-hidden="true">:</text>
      <view class="md3e-time-input__field">
        <input
          class="md3e-time-control__number md3e-time-input__number"
          :class="{ 'md3e-time-input__number--error': minuteError }"
          type="number"
          confirm-type="done"
          placeholder="00"
          :maxlength="2"
          :disabled="disabled"
          :value="minuteText"
          :focus="focusMinute"
          aria-label="分钟"
          @input="onInput('minute', $event)"
          @blur="finishField('minute')"
          @confirm="finishField('minute')"
        >
        <text class="md3e-time-input__hint" :class="{ 'md3e-time-input__hint--error': minuteError }">
          {{ minuteError ? '请输入 00–59' : '分钟' }}
        </text>
      </view>
      <TimePeriod v-if="!is24Hour" :period="inputPeriod" :disabled="disabled" @change="changePeriod" />
    </view>
  </view>
</template>

<style src="./time-control.css"></style>

<style>
.md3e-time-input__field {
  flex: 1 1 0;
  min-width: 0;
}

.md3e-time-input__number {
  text-align: center;
}

.md3e-time-input__number:focus {
  border-color: var(--md3e-color-primary);
}

.md3e-time-input__number--error,
.md3e-time-input__number--error:focus {
  border-color: var(--md3e-color-error);
}

.md3e-time-input__hint {
  display: block;
  padding-top: 5px;
  font-size: 12px;
  line-height: 16px;
  color: var(--md3e-color-on-surface-variant);
}

.md3e-time-input__hint--error {
  color: var(--md3e-color-error);
}
</style>
