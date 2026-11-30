export type ProgressShape = 'flat' | 'wavy'
export type ProgressThickness = 'default' | 'thick'
export type ProgressDirection = 'ltr' | 'rtl'

export interface ProgressAnimationOptions {
  value?: number | null
  shape: ProgressShape
  amplitude?: number | null
  waveSpeed?: number | null
  reducedMotion?: boolean
}
