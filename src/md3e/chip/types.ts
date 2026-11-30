import type { IconName } from '../icon/glyphs'

export type ChipVariant = 'flat' | 'elevated'
export type ChipValue = string | number
export type ChipSelectionMode = 'none' | 'single' | 'multiple'

export interface ChipActionProps {
  variant?: ChipVariant
  disabled?: boolean
  label?: string
  leadingIcon?: IconName
  trailingIcon?: IconName
  ariaLabel?: string
}

export interface ChipSelectionChange {
  value: ChipValue
  selected: boolean
  values: ChipValue[]
}
