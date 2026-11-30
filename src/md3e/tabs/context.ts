import type { ComputedRef } from 'wevu'
import type { TabIconPosition, TabsVariant, TabValue } from './types'

export const tabsContextKey = Symbol('md3e-tabs')

export interface TabRegistration {
  value: () => TabValue
  disabled: () => boolean
}

export interface TabsContext {
  selectedValue: ComputedRef<TabValue | null>
  variant: ComputedRef<TabsVariant>
  iconPosition: ComputedRef<TabIconPosition>
  scrollable: ComputedRef<boolean>
  disabled: ComputedRef<boolean>
  register: (tab: TabRegistration) => () => void
  select: (tab: TabRegistration) => void
}
