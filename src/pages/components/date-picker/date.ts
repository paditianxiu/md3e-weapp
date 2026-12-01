export interface DateBounds {
  min: string
  max: string
}

const defaultMinDate = '1900-01-01'
const defaultMaxDate = '2100-12-31'

export function daysInMonth(year: number, month: number) {
  if (month === 2) {
    const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
    return leapYear ? 29 : 28
  }
  return month === 4 || month === 6 || month === 9 || month === 11 ? 30 : 31
}

export function parseDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.length !== 10) {
    return null
  }
  const year = Number(value.slice(0, 4))
  const month = Number(value.slice(5, 7))
  const day = Number(value.slice(8))
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
    return null
  }
  return { year, month, day }
}

export function formatDate(year: number, month: number, day: number) {
  return `${(`000${year}`).slice(-4)}-${(`0${month}`).slice(-2)}-${(`0${day}`).slice(-2)}`
}

export function todayDate() {
  const now = new Date()
  return formatDate(now.getFullYear(), now.getMonth() + 1, now.getDate())
}

export function dateBounds(min = defaultMinDate, max = defaultMaxDate): DateBounds {
  return {
    min: parseDate(min) ? min : defaultMinDate,
    max: parseDate(max) ? max : defaultMaxDate,
  }
}

export function dateError(value: string, bounds: DateBounds, disabledDates?: readonly string[]) {
  if (!parseDate(value)) {
    return '请输入有效日期，格式为 YYYY-MM-DD'
  }
  if (value < bounds.min || value > bounds.max) {
    return '日期超出可选范围'
  }
  if (disabledDates?.includes(value)) {
    return '该日期不可选'
  }
  return ''
}

export function monthIndex(date: string) {
  return Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1
}

export function monthParts(index: number) {
  return { year: Math.floor(index / 12), month: index % 12 + 1 }
}

export function firstWeekday(year: number, month: number) {
  // UTC keeps weekday arithmetic independent of local daylight saving changes.
  const date = new Date(0)
  date.setUTCFullYear(year, month - 1, 1)
  return date.getUTCDay()
}
