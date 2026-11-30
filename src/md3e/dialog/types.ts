export type DialogDismissReason = 'scrim' | 'back' | 'close-button'

export interface DialogStateProps {
  modelValue?: boolean | null
  defaultOpen?: boolean
  dismissOnScrim?: boolean
  ariaLabel?: string
  zIndex?: number
}
