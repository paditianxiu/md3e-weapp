import type { FabSize } from '../fab/types'
import type { IconName } from '../icon/glyphs'

export type FabMenuSize = Exclude<FabSize, 'small'>
export type FabMenuColor = 'primary' | 'secondary' | 'tertiary'
export type FabMenuAlign = 'start' | 'center' | 'end'
export type FabMenuDismissReason = 'toggle' | 'outside' | 'selection' | 'hide'

export interface FabMenuItem {
  key: string | number
  label: string
  icon?: IconName
  disabled?: boolean
}
