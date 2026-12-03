<script setup lang="ts">
import type { TimeControlProps, TimePeriodValue, TimePickerField } from './types'
import { computed, onDetached, onHide, onResize, ref, useBoundingClientRect, watch } from 'wevu'
import { dialAngle, dialPosition, dialValue, displayHour, innerRadius, outerRadius, toHour24, twoDigits } from './time'
import TimePeriod from './TimePeriod.vue'
import { useTimeValue } from './use-time-value'

defineOptions({ name: 'Md3eTimePicker', options: { virtualHost: true } })
const props = withDefaults(defineProps<TimeControlProps & {
  autoSwitch?: boolean
  uncontained?: boolean
}>(), {
  modelValue: null,
  is24Hour: true,
  autoSwitch: true,
})
const emit = defineEmits<{
  'update:modelValue': [time: string]
  'change': [time: string]
}>()

defineComponentJson({ component: true })

const { time, period, publish } = useTimeValue(props, (value) => {
  emit('update:modelValue', value)
  emit('change', value)
})
const field = ref<TimePickerField>('hour')
const dragValue = ref<number | null>(null)
const hour = computed(() => field.value === 'hour' && dragValue.value !== null ? dragValue.value : displayHour(time.value.hour, props.is24Hour))
const minute = computed(() => field.value === 'minute' && dragValue.value !== null ? dragValue.value : time.value.minute)
const selected = computed(() => field.value === 'hour' ? hour.value : minute.value)
const currentAngle = computed(() => dialAngle(selected.value, field.value))
const rotation = ref(currentAngle.value)
const inner = computed(() => field.value === 'hour' && props.is24Hour && (hour.value === 0 || hour.value > 12))
const handStyle = computed(() => ({
  height: `${(inner.value ? innerRadius : outerRadius) * 100}%`,
  transform: `rotate(${rotation.value}deg)`,
}))
const showMinuteDot = computed(() => field.value === 'minute' && minute.value % 5 !== 0)
const labels = computed(() => {
  const mode = field.value
  const result = Array.from({ length: 12 }, (_, index) => {
    const value = mode === 'minute' ? index * 5 : index || 12
    return { value, text: mode === 'minute' ? twoDigits(value) : String(value), style: dialPosition(index * 30, outerRadius), inner: false }
  })
  if (mode === 'hour' && props.is24Hour) {
    for (let index = 0; index < 12; index++) {
      const value = index === 0 ? 0 : index + 12
      result.push({ value, text: twoDigits(value), style: dialPosition(index * 30, innerRadius), inner: true })
    }
  }
  return result
})

watch(currentAngle, (angle) => {
  // Pick the shorter path, including when the pointer crosses twelve o'clock.
  rotation.value += ((angle - rotation.value + 180) % 360 + 360) % 360 - 180
})

function select(fieldValue: TimePickerField, value: number) {
  if (props.disabled) {
    return
  }
  if (fieldValue === 'hour') {
    publish(props.is24Hour ? value : toHour24(value, period.value), time.value.minute)
    if (props.autoSwitch) {
      field.value = 'minute'
    }
  }
  else {
    publish(time.value.hour, value)
  }
}

function selectField(next: TimePickerField) {
  if (!props.disabled) {
    field.value = next
  }
}

function changePeriod(next: TimePeriodValue) {
  publish(toHour24(time.value.hour, next), time.value.minute)
}

interface DialGesture {
  id: number
  field: TimePickerField
  startX: number
  startY: number
  x: number
  y: number
  label?: number
  moved: boolean
  ended: boolean
  rect?: { left: number, top: number, width: number, height: number } | null
}

const queryRect = useBoundingClientRect()
let gesture: DialGesture | undefined
let lastTouchEnd = -Infinity

function cancelGesture() {
  gesture = undefined
  dragValue.value = null
}

function updateGesture(session: DialGesture) {
  if (gesture !== session || props.disabled) {
    return
  }
  let next = session.ended && !session.moved ? session.label : undefined
  if (next === undefined) {
    const rect = session.rect
    if (!rect) {
      if (rect === null && session.ended) {
        cancelGesture()
      }
      return
    }
    const x = session.x - rect.left - rect.width / 2
    const y = session.y - rect.top - rect.height / 2
    next = dialValue(x, y, Math.min(rect.width, rect.height), session.field, props.is24Hour, session.moved) ?? undefined
  }
  if (session.ended) {
    cancelGesture()
    if (next !== undefined) {
      select(session.field, next)
    }
  }
  else if (session.moved && next !== undefined) {
    dragValue.value = next
  }
}

async function measure(session: DialGesture) {
  const rect = await queryRect('.md3e-time-picker__dial').catch(() => null)
  if (gesture !== session) {
    return
  }
  if (rect && rect.width > 0 && rect.height > 0) {
    session.rect = rect
    updateGesture(session)
  }
  else {
    session.rect = null
    if (session.ended) {
      cancelGesture()
    }
  }
}

function onTouchStart(event: WechatMiniprogram.TouchEvent) {
  cancelGesture()
  const touch = event.touches[0]
  if (props.disabled || event.touches.length !== 1 || !touch) {
    return
  }
  const label = event.target.dataset.timeValue as number | undefined
  gesture = {
    id: touch.identifier,
    field: field.value,
    startX: touch.clientX,
    startY: touch.clientY,
    x: touch.clientX,
    y: touch.clientY,
    label,
    moved: false,
    ended: false,
  }
  void measure(gesture)
}

function updateTouch(session: DialGesture, touch: WechatMiniprogram.TouchDetail) {
  session.x = touch.clientX
  session.y = touch.clientY
  const dx = session.x - session.startX
  const dy = session.y - session.startY
  session.moved ||= dx * dx + dy * dy >= 16
  updateGesture(session)
}

function onTouchMove(event: WechatMiniprogram.TouchEvent) {
  const session = gesture
  if (!session || session.ended) {
    return
  }
  const touch = event.touches[0]
  if (event.touches.length !== 1 || touch?.identifier !== session.id) {
    cancelGesture()
    return
  }
  updateTouch(session, touch)
}

function onTouchEnd(event: WechatMiniprogram.TouchEvent) {
  const session = gesture
  if (!session || session.ended) {
    return
  }
  const touch = event.changedTouches.find(touch => touch.identifier === session.id)
  if (touch) {
    lastTouchEnd = event.timeStamp
    session.ended = true
    updateTouch(session, touch)
  }
}

function onLabelTap(value: number, event: WechatMiniprogram.TouchEvent) {
  // Assistive activation may emit tap without a preceding touch sequence.
  if (event.timeStamp < lastTouchEnd || event.timeStamp - lastTouchEnd > 250) {
    select(field.value, value)
  }
}

watch([field, () => props.disabled, () => props.is24Hour], cancelGesture, { flush: 'sync' })
onDetached(cancelGesture)
onHide(cancelGesture)
onResize(cancelGesture)
</script>

<template>
  <view
    class="md3e-time-control"
    :class="{ 'md3e-time-control--uncontained': uncontained, 'md3e-time-control--disabled': disabled }"
  >
    <view class="md3e-time-control__row">
      <view
        class="md3e-time-control__number md3e-time-picker__selector"
        :class="{ 'md3e-time-picker__selector--active': field === 'hour' }"
        aria-role="button"
        :aria-label="`选择小时，当前 ${hour}`"
        :aria-pressed="field === 'hour' ? 'true' : 'false'"
        :aria-disabled="disabled ? 'true' : undefined"
        @tap="selectField('hour')"
      >
        {{ twoDigits(hour) }}
      </view>
      <text class="md3e-time-control__colon" aria-hidden="true">:</text>
      <view
        class="md3e-time-control__number md3e-time-picker__selector"
        :class="{ 'md3e-time-picker__selector--active': field === 'minute' }"
        aria-role="button"
        :aria-label="`选择分钟，当前 ${minute}`"
        :aria-pressed="field === 'minute' ? 'true' : 'false'"
        :aria-disabled="disabled ? 'true' : undefined"
        @tap="selectField('minute')"
      >
        {{ twoDigits(minute) }}
      </view>
      <TimePeriod v-if="!is24Hour" :period="period" :disabled="disabled" @change="changePeriod" />
    </view>
    <view class="md3e-time-picker__face">
      <view
        class="md3e-time-picker__dial"
        :class="{ 'md3e-time-picker__dial--dragging': dragValue !== null }"
        aria-role="radiogroup"
        :aria-label="field === 'hour' ? '小时拨盘' : '分钟拨盘'"
        @touchstart="onTouchStart"
        @touchmove.stop="onTouchMove"
        @touchend="onTouchEnd"
        @touchcancel="cancelGesture"
      >
        <view class="md3e-time-picker__hand" :style="handStyle" aria-hidden="true">
          <view class="md3e-time-picker__handle">
            <view v-if="showMinuteDot" class="md3e-time-picker__mark" />
          </view>
        </view>
        <view class="md3e-time-picker__pivot" aria-hidden="true" />
        <view
          v-for="label in labels"
          :key="label.value"
          class="md3e-time-picker__label"
          :class="{ 'md3e-time-picker__label--selected': label.value === selected, 'md3e-time-picker__label--inner': label.inner }"
          :style="label.style"
          :data-time-value="label.value"
          aria-role="radio"
          :aria-checked="label.value === selected ? 'true' : 'false'"
          :aria-disabled="disabled ? 'true' : undefined"
          @tap.stop="onLabelTap(label.value, $event)"
        >
          {{ label.text }}
        </view>
      </view>
    </view>
  </view>
</template>

<style src="./time-control.css"></style>

<style src="./time-picker.css"></style>
