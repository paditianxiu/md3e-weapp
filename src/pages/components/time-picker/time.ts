import type { TimePeriodValue, TimePickerField } from './types'

export const defaultTime = '00:00'
export const outerRadius = 101 / 256
export const innerRadius = 69 / 256
const ringThreshold = (innerRadius + outerRadius) / 2

export function twoDigits(value: number) {
  return value < 10 ? `0${value}` : String(value)
}

export function parseTime(value: string) {
  if (value.length !== 5 || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) {
    return null
  }
  return { hour: Number(value.slice(0, 2)), minute: Number(value.slice(3)) }
}

export function initialTime(value: string) {
  return parseTime(value) ? value : defaultTime
}

export function formatTime(hour: number, minute: number) {
  return `${twoDigits(hour)}:${twoDigits(minute)}`
}

export function displayHour(hour: number, is24Hour: boolean) {
  return is24Hour ? hour : hour % 12 || 12
}

export function toHour24(hour: number, period: TimePeriodValue) {
  return hour % 12 + (period === 'pm' ? 12 : 0)
}

export function parseTimeField(text: string, field: TimePickerField, is24Hour: boolean) {
  if (!/^\d{1,2}$/.test(text) || text.length > 2) {
    return null
  }
  const value = Number(text)
  if (field === 'minute') {
    return value < 60 ? value : null
  }
  return is24Hour ? (value < 24 ? value : null) : (value >= 1 && value <= 12 ? value : null)
}

export function dialAngle(value: number, field: TimePickerField) {
  return field === 'minute' ? value * 6 : (value % 12) * 30
}

export function dialPosition(angle: number, radius: number) {
  const radians = angle * Math.PI / 180
  return {
    left: `${50 + Math.sin(radians) * radius * 100}%`,
    top: `${50 - Math.cos(radians) * radius * 100}%`,
  }
}

export function dialValue(x: number, y: number, size: number, field: TimePickerField, is24Hour: boolean, dragging: boolean) {
  const distance = Math.sqrt(x * x + y * y) / size
  if (!(distance >= 0.04) || distance === Infinity) {
    return null
  }
  const turns = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1
  if (field === 'minute') {
    return dragging ? Math.round(turns * 60) % 60 : (Math.round(turns * 12) % 12) * 5
  }
  const position = Math.round(turns * 12) % 12
  if (is24Hour && distance < ringThreshold) {
    return position === 0 ? 0 : position + 12
  }
  return position || 12
}
