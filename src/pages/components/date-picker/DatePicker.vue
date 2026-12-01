<script setup lang="ts">
import type { DatePickerMode, DatePickerProps } from './types'
import { computed, ref, watch } from 'wevu'
import Md3eButton from '../../../md3e/button/Button.vue'
import Md3eIconButton from '../../../md3e/icon-button/IconButton.vue'
import Md3eIcon from '../../../md3e/icon/Icon.vue'
import Md3eTextField from '../../../md3e/text-field/TextField.vue'
import { dateBounds, dateError, daysInMonth, firstWeekday, formatDate, monthIndex, monthParts, parseDate, todayDate } from './date'

defineOptions({ name: 'Md3eDatePicker', options: { virtualHost: true } })
const props = withDefaults(defineProps<DatePickerProps>(), {
  modelValue: null,
  defaultValue: '',
  firstDayOfWeek: 1,
  defaultMode: 'picker',
  showModeToggle: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'change': [value: string]
  'mode-change': [mode: DatePickerMode]
  'validity-change': [valid: boolean]
}>()

defineComponentJson({ component: true })

const weekdayNames = ['日', '一', '二', '三', '四', '五', '六']
const today = todayDate()
const localValue = ref(props.defaultValue)
const value = computed(() => props.modelValue ?? localValue.value)
const selectedDate = computed(() => parseDate(value.value))
const bounds = computed(() => dateBounds(props.minDate, props.maxDate))
const minMonth = computed(() => monthIndex(bounds.value.min))
const maxMonth = computed(() => monthIndex(bounds.value.max))
const hasRange = computed(() => bounds.value.min <= bounds.value.max)

function clampMonth(index: number) {
  return Math.max(minMonth.value, Math.min(maxMonth.value, index))
}

const displayedMonth = ref(clampMonth(monthIndex(selectedDate.value ? value.value : today)))
const month = computed(() => monthParts(displayedMonth.value))
const monthLabel = computed(() => `${month.value.year}年${month.value.month}月`)
const mode = ref<DatePickerMode>(props.defaultMode)
const choosingYear = ref(false)
const yearAnchor = ref('')
const years = computed(() => {
  const firstYear = monthParts(minMonth.value).year
  const lastYear = monthParts(maxMonth.value).year
  return Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index)
})
const weekStart = computed(() => weekdayNames[props.firstDayOfWeek] ? props.firstDayOfWeek : 1)
const weekdays = computed(() => weekdayNames.slice(weekStart.value).concat(weekdayNames.slice(0, weekStart.value)))

const days = computed(() => {
  const { year, month: number } = month.value
  const offset = (firstWeekday(year, number) - weekStart.value + 7) % 7
  const length = daysInMonth(year, number)
  return Array.from({ length: 42 }, (_, index) => {
    const day = index - offset + 1
    const date = day > 0 && day <= length ? formatDate(year, number, day) : ''
    const isToday = date === today
    return {
      date,
      day,
      disabled: !date || date < bounds.value.min || date > bounds.value.max || !!props.disabledDates?.includes(date),
      selected: !!date && date === value.value,
      today: isToday,
      label: isToday ? `今天，${date}` : date,
    }
  })
})

const input = ref(selectedDate.value ? value.value : '')
const showInputError = ref(false)
const inputError = computed(() => input.value ? dateError(input.value, bounds.value, props.disabledDates) : '')
const valid = computed(() => mode.value === 'input'
  ? !!input.value && !inputError.value
  : !dateError(value.value, bounds.value, props.disabledDates))
const headline = computed(() => {
  const date = mode.value === 'input' && !valid.value ? null : selectedDate.value
  return date ? `${date.year}年${date.month}月${date.day}日` : '未选择日期'
})
const modeLabel = computed(() => mode.value === 'input' ? '切换到日历选择' : '切换到手动输入')

watch(valid, next => emit('validity-change', next))
watch(value, (next) => {
  if (parseDate(next)) {
    displayedMonth.value = clampMonth(monthIndex(next))
  }
  const nextInput = parseDate(next) ? next : ''
  if (input.value !== nextInput) {
    input.value = nextInput
    showInputError.value = false
  }
})
watch(bounds, () => {
  displayedMonth.value = clampMonth(displayedMonth.value)
  if (!hasRange.value) {
    choosingYear.value = false
  }
})

function commit(next: string) {
  if (next === value.value) {
    return
  }
  if (props.modelValue == null) {
    localValue.value = next
  }
  emit('update:modelValue', next)
  emit('change', next)
}

function moveMonth(delta: number) {
  displayedMonth.value = clampMonth(displayedMonth.value + delta)
}

function toggleYears() {
  choosingYear.value = !choosingYear.value
  yearAnchor.value = choosingYear.value ? `md3e-date-year-${month.value.year}` : ''
}

function selectYear(year: number) {
  displayedMonth.value = clampMonth(year * 12 + month.value.month - 1)
  choosingYear.value = false
}

function selectDay(date: string) {
  if (!dateError(date, bounds.value, props.disabledDates)) {
    commit(date)
  }
}

function toggleMode() {
  const next = mode.value === 'picker' ? 'input' : 'picker'
  input.value = selectedDate.value ? value.value : ''
  showInputError.value = false
  choosingYear.value = false
  mode.value = next
  emit('mode-change', next)
}

function onInput(next: string) {
  input.value = next
  if (!next || !inputError.value) {
    showInputError.value = false
    commit(next)
  }
  else if (next.length >= 10) {
    showInputError.value = true
  }
}
</script>

<template>
  <view class="md3e-date-picker">
    <view class="md3e-date-picker__header">
      <text class="md3e-date-picker__title">{{ title || (mode === 'input' ? '输入日期' : '选择日期') }}</text>
      <view class="md3e-date-picker__headline-row">
        <text class="md3e-date-picker__headline" aria-live="polite">{{ headline }}</text>
        <Md3eIconButton v-if="showModeToggle" :icon="mode === 'input' ? 'calendar_month' : 'edit'" :aria-label="modeLabel" @tap="toggleMode" />
      </view>
    </view>

    <view v-if="mode === 'input'" class="md3e-date-picker__input">
      <Md3eTextField
        :model-value="input"
        variant="outlined"
        label="日期"
        placeholder="YYYY-MM-DD"
        supporting-text="格式：YYYY-MM-DD"
        :max-length="10"
        :error="showInputError && !!inputError"
        :error-message="inputError"
        @input="onInput"
        @blur="showInputError = true"
        @confirm="showInputError = true"
      />
    </view>
    <view v-else class="md3e-date-picker__calendar">
      <view class="md3e-date-picker__navigation">
        <Md3eButton
          variant="text"
          :aria-label="choosingYear ? '返回日期选择' : `${monthLabel}，选择年份`"
          :disabled="!hasRange"
          @tap="toggleYears"
        >
          <view class="md3e-date-picker__month-label">
            <text>{{ monthLabel }}</text>
            <Md3eIcon :name="choosingYear ? 'arrow_drop_up' : 'arrow_drop_down'" :size="18" />
          </view>
        </Md3eButton>
        <view v-if="!choosingYear" class="md3e-date-picker__arrows">
          <Md3eIconButton icon="chevron_left" aria-label="上个月" :disabled="!hasRange || displayedMonth <= minMonth" @tap="moveMonth(-1)" />
          <Md3eIconButton icon="chevron_right" aria-label="下个月" :disabled="!hasRange || displayedMonth >= maxMonth" @tap="moveMonth(1)" />
        </view>
      </view>

      <scroll-view v-if="choosingYear" class="md3e-date-picker__years" scroll-y :scroll-into-view="yearAnchor">
        <view class="md3e-date-picker__year-grid">
          <view
            v-for="year in years"
            :id="`md3e-date-year-${year}`"
            :key="year"
            class="md3e-date-picker__year"
            :class="{ 'md3e-date-picker__year--selected': year === month.year }"
            aria-role="button"
            :aria-label="`${year}年${year === month.year ? '，当前显示' : ''}`"
            hover-class="md3e-date-picker__year--pressed"
            :hover-start-time="0"
            @tap="selectYear(year)"
          >
            {{ year }}
          </view>
        </view>
      </scroll-view>
      <view v-else>
        <view class="md3e-date-picker__weekdays" aria-hidden="true">
          <text v-for="weekday in weekdays" :key="weekday">{{ weekday }}</text>
        </view>
        <view class="md3e-date-picker__days" aria-role="radiogroup" :aria-label="monthLabel">
          <view v-for="day in days" :key="day.day" class="md3e-date-picker__day-cell">
            <view
              v-if="day.date"
              class="md3e-date-picker__day"
              :class="{
                'md3e-date-picker__day--today': day.today,
                'md3e-date-picker__day--selected': day.selected,
                'md3e-date-picker__day--disabled': day.disabled,
              }"
              aria-role="radio"
              :aria-label="day.label"
              :aria-checked="day.selected ? 'true' : 'false'"
              :aria-disabled="day.disabled ? 'true' : 'false'"
              :hover-class="day.disabled ? 'none' : 'md3e-date-picker__day--pressed'"
              :hover-start-time="0"
              @tap="selectDay(day.date)"
            >
              {{ day.day }}
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<style src="./date-picker.css"></style>
