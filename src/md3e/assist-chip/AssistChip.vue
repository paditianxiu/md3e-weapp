<script setup lang="ts">
import type { ChipActionProps } from '../chip/types'
import Md3eChipButton from '../chip/ChipButton.vue'

defineOptions({ name: 'Md3eAssistChip', options: { virtualHost: true } })
withDefaults(defineProps<ChipActionProps>(), { variant: 'flat' })
const emit = defineEmits<{ tap: [event: WechatMiniprogram.TouchEvent] }>()
defineComponentJson({ component: true })
</script>

<template>
  <Md3eChipButton
    kind="assist"
    :variant="variant"
    :disabled="disabled"
    :label="label"
    :leading-icon="leadingIcon"
    :trailing-icon="trailingIcon"
    :aria-label="ariaLabel"
    @tap="emit('tap', $event)"
  >
    <slot>{{ label }}</slot>
  </Md3eChipButton>
</template>
