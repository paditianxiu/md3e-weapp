<script setup lang="ts">
import type { IconName } from '../icon/glyphs'
import type { FabColor, FabSize } from './types'
import Md3eFabButton from './FabButton.vue'

defineOptions({ name: 'Md3eFab', options: { virtualHost: true } })

withDefaults(defineProps<{
  ariaLabel?: string
  icon?: IconName
  size?: FabSize
  color?: FabColor
}>(), {
  icon: 'add',
  size: 'baseline',
  color: 'primary-container',
})

const emit = defineEmits<{ tap: [event: WechatMiniprogram.TouchEvent] }>()

defineComponentJson({ component: true })
</script>

<template>
  <Md3eFabButton
    :icon="icon"
    :size="size"
    :color="color"
    :aria-label="ariaLabel"
    @tap="emit('tap', $event)"
  />
</template>
