export type TimePickerField = 'hour' | 'minute'
export type TimePickerMode = 'picker' | 'input'
export type TimePeriodValue = 'am' | 'pm'
export type TimePickerDialogDismissReason = 'cancel' | 'scrim' | 'back'

export interface TimeControlProps {
  /** Time in 24-hour HH:mm format, regardless of the display format. */
  modelValue?: string | null
  defaultValue?: string
  is24Hour?: boolean
  disabled?: boolean
}
