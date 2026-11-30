import type { ComputedRef } from 'wevu'
import type { SegmentedButtonDirection, SegmentedButtonValue } from './types'

export const segmentedButtonRowKey = Symbol('md3e-segmented-button-row')

export interface SegmentedButtonRowContext {
  choice: 'single' | 'multiple'
  selectedValues: ComputedRef<SegmentedButtonValue[]>
  disabled: ComputedRef<boolean>
  readOnly: ComputedRef<boolean>
  required: ComputedRef<boolean>
  direction: ComputedRef<SegmentedButtonDirection>
  select: (value: SegmentedButtonValue) => boolean
}
