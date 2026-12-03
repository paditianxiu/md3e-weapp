import type { ButtonVariant } from '../button/types'

export type SplitButtonVariant = Exclude<ButtonVariant, 'text'>
