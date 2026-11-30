<script setup lang="ts">
import type { ChipVariant } from '../chip/types'
import type { IconName } from '../icon/glyphs'
import Md3eChipButton from '../chip/ChipButton.vue'

defineOptions({ name: 'Md3eSuggestionChip', options: { virtualHost: true } })
withDefaults(defineProps<{
  variant?: ChipVariant
  icon?: IconName
  disabled?: boolean
  label?: string
  ariaLabel?: string
}>(), { variant: 'flat' })

const emit = defineEmits<{ tap: [event: WechatMiniprogram.TouchEvent] }>()
defineComponentJson({ component: true })
</script>

<template>
  <Md3eChipButton
    kind="suggestion"
    :variant="variant"
    :disabled="disabled"
    :label="label"
    :leading-icon="icon"
    :aria-label="ariaLabel"
    @tap="emit('tap', $event)"
  >
    <slot>{{ label }}</slot>
  </Md3eChipButton>
</template>
