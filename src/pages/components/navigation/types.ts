import type { IconName } from '../../../md3e/icon/glyphs'

export type NavigationKey = string | number
export type NavigationBarLayout = 'vertical' | 'horizontal'
export type NavigationRailDirection = 'ltr' | 'rtl'
export type NavigationRailDismissReason = 'scrim' | 'back' | 'selection' | 'disabled' | 'hide'
export type NavigationBadgeValue = boolean | number | string | null

export interface NavigationDestination {
  key: NavigationKey
  icon: IconName
  selectedIcon?: IconName
  label: string
  disabled?: boolean
  labelHidden?: boolean
  badge?: NavigationBadgeValue
  badgeLabel?: string
  ariaLabel?: string
}
