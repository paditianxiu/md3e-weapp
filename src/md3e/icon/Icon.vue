<script setup lang="ts">
import type { IconName } from './glyphs'
import { computed } from 'wevu'
import { adjustableIconGlyphs, filledIconBase, iconGlyphIndex, outlineIconBase } from './glyphs'

defineOptions({ name: 'Md3eIcon', options: { virtualHost: true } })

// Omitted numeric properties otherwise arrive from the native component as 0.
const props = withDefaults(defineProps<{
  name: IconName
  size?: number
  fill?: boolean
  weight?: number
  grade?: number
  opticalSize?: number
  label?: string
}>(), {
  weight: 400,
  grade: 0,
  opticalSize: 24,
})

defineComponentJson({ component: true })

const glyphIndex = computed(() => {
  const index = iconGlyphIndex[props.name]
  return typeof index === 'number' ? index : iconGlyphIndex.help
})
const adjustableGlyph = computed(() => adjustableIconGlyphs[glyphIndex.value])

function axis(value: number | undefined, min: number, max: number, fallback: number) {
  const clamped = Math.max(min, Math.min(max, value ?? fallback))
  return clamped >= min ? clamped : fallback
}

const variableAxes = computed(() => {
  const weight = axis(props.weight, 100, 700, 400)
  const grade = axis(props.grade, -50, 200, 0)
  const opticalSize = axis(props.opticalSize, 20, 48, 24)
  if ((weight === 400 && grade === 0 && opticalSize === 24) || !adjustableGlyph.value) {
    return undefined
  }
  return `'FILL' ${props.fill ? 1 : 0}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${opticalSize}`
})

const fontClass = computed(() => variableAxes.value ? 'md3e-icon--adjustable' : '')

const glyph = computed(() => {
  if (variableAxes.value && adjustableGlyph.value) {
    return adjustableGlyph.value
  }
  const base = props.fill ? filledIconBase : outlineIconBase
  // Encode the supplementary private-use codepoint as a UTF-16 surrogate pair.
  const offset = base + glyphIndex.value - 0x10000
  return String.fromCharCode(0xD800 + (offset >> 10), 0xDC00 + (offset & 0x3FF))
})

const style = computed(() => ({
  '--md3e-icon-size': props.size && props.size > 0 && props.size < Infinity ? `${props.size}px` : undefined,
  'font-variation-settings': variableAxes.value,
}))
</script>

<template>
  <text
    class="md3e-icon"
    :class="fontClass"
    :style="style"
    :aria-hidden="!label"
    :aria-label="label || undefined"
    :aria-role="label ? 'img' : undefined"
  >
    {{ glyph }}
  </text>
</template>

<style src="./icon.css"></style>
