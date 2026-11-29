import type { ComputedRef } from 'wevu'
import type { ButtonShape, ButtonSize, ButtonVariant } from '../button/types'
import type { ButtonGroupSelectionMode, ButtonGroupValue, ButtonGroupVariant } from './types'

export const buttonGroupContextKey = Symbol('md3e-button-group')

export interface ButtonGroupContext {
  variant: ComputedRef<ButtonGroupVariant>
  size: ComputedRef<ButtonSize>
  shape: ComputedRef<ButtonShape>
  buttonVariant: ComputedRef<ButtonVariant>
  selectionMode: ComputedRef<ButtonGroupSelectionMode>
  disabled: ComputedRef<boolean>
  selectedValues: ComputedRef<ButtonGroupValue[]>
  activate: (value: ButtonGroupValue) => void
}
