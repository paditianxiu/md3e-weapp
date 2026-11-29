export type ButtonGroupVariant = 'standard' | 'connected'
export type ButtonGroupSelectionMode = 'none' | 'single' | 'multiple'
export type ButtonGroupValue = string | number

export interface ButtonGroupSelectionChange {
  value: ButtonGroupValue
  selected: boolean
  values: ButtonGroupValue[]
}
