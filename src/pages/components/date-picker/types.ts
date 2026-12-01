export type DatePickerMode = 'picker' | 'input'
export type DatePickerDialogDismissReason = 'cancel' | 'scrim' | 'back'

export interface DatePickerProps {
  /** A local calendar date (YYYY-MM-DD), or an empty string for no selection. */
  modelValue?: string | null
  defaultValue?: string
  minDate?: string
  maxDate?: string
  disabledDates?: readonly string[]
  /** First day of the week, from 0 (Sunday) to 6 (Saturday). */
  firstDayOfWeek?: number
  defaultMode?: DatePickerMode
  showModeToggle?: boolean
  title?: string
}
