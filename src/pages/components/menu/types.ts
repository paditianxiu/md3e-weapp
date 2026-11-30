export type MenuVariant = 'standard' | 'vibrant' | 'baseline'
export type MenuValue = string | number
export type MenuSelectionMode = 'none' | 'single' | 'multiple'
export type MenuPosition = 'below' | 'above' | 'start' | 'end' | 'left' | 'right'
export type MenuDirection = 'ltr' | 'rtl'
export type MenuDismissReason = 'outside' | 'back' | 'select' | 'trigger' | 'disabled' | 'hide'

export interface MenuOffset { x: number, y: number }
export interface MenuSelectionChange { value: MenuValue, selected: boolean, values: MenuValue[] }
export interface MenuRect { left: number, top: number, width: number, height: number }
