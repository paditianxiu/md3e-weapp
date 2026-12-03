import type { TimeControlProps, TimePeriodValue } from './types'
import { computed, ref } from 'wevu'
import { defaultTime, formatTime, parseTime } from './time'

export function useTimeValue(props: TimeControlProps, onChange: (value: string) => void) {
  const localValue = ref(props.defaultValue || defaultTime)
  const value = computed(() => props.modelValue ?? localValue.value)
  const time = computed(() => parseTime(value.value) || { hour: 0, minute: 0 })
  const period = computed<TimePeriodValue>(() => time.value.hour >= 12 ? 'pm' : 'am')

  function publish(hour: number, minute: number) {
    const next = formatTime(hour, minute)
    if (props.disabled || next === value.value) {
      return
    }
    if (props.modelValue == null) {
      localValue.value = next
    }
    onChange(next)
  }

  return { value, time, period, publish }
}
