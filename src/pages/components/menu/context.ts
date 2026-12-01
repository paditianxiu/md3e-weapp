import type { ComputedRef, Ref } from 'wevu'
import type { MenuDirection, MenuSelectionMode, MenuValue, MenuVariant } from './types'

export const menuContextKey = Symbol('md3e-menu')
export const menuSectionContextKey = Symbol('md3e-menu-section')
export const menuTriggerContextKey = Symbol('md3e-menu-trigger')

export interface MenuItemOrder {
  items: Ref<symbol[]>
  register: (id: symbol) => () => void
}

export interface MenuContext extends MenuItemOrder {
  variant: ComputedRef<MenuVariant>
  direction: ComputedRef<MenuDirection>
  selectionMode: ComputedRef<MenuSelectionMode>
  selectedValues: ComputedRef<MenuValue[]>
  disabled: ComputedRef<boolean>
  disabledValues: ComputedRef<MenuValue[]>
  sections: Ref<symbol[]>
  registerSection: (id: symbol) => () => void
  reposition: () => void
  activate: (value: MenuValue, closeOnSelect?: boolean | null) => boolean
}

export interface MenuTriggerContext {
  visible: Readonly<Ref<boolean>>
  direction: ComputedRef<MenuDirection>
  variant: Ref<MenuVariant>
  beginSelection: (closeOnSelect: boolean) => boolean
  reposition: () => void
}
