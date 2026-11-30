import type { ComputedRef } from 'wevu'
import type { ChipSelectionMode, ChipValue } from '../chip/types'

export const inputChipGroupContextKey = Symbol('md3e-input-chip-group')

export interface InputChipGroupContext {
  selectionMode: ComputedRef<ChipSelectionMode>
  selectedValues: ComputedRef<ChipValue[]>
  disabled: ComputedRef<boolean>
  readOnly: ComputedRef<boolean>
  expressive: ComputedRef<boolean>
  removable: ComputedRef<boolean>
  isDisabled: (value: ChipValue) => boolean
  activate: (value: ChipValue) => boolean | null
  remove: (value: ChipValue) => void
}
