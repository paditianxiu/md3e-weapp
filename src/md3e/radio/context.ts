import type { ComputedRef } from 'wevu'
import type { RadioOrientation, RadioValue } from './types'

export const radioGroupContextKey = Symbol('md3e-radio-group')

export interface RadioGroupContext {
  selectedValue: ComputedRef<RadioValue | null>
  orientation: ComputedRef<RadioOrientation>
  disabled: ComputedRef<boolean>
  readOnly: ComputedRef<boolean>
  required: ComputedRef<boolean>
  invalid: ComputedRef<boolean>
  select: (value: RadioValue) => boolean
}
