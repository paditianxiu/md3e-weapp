import type { ComputedRef } from 'wevu'
import type { TooltipSide } from './types'

export const tooltipTriggerKey = Symbol('md3e-tooltip-trigger')

export interface TooltipTriggerContext {
  side: ComputedRef<TooltipSide | undefined>
  dismissAction: () => void
}
