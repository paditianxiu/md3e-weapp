<script setup lang="ts">
import type { ExtendedFabSize, FabColor } from '../fab/types'
import type { IconName } from '../icon/glyphs'
import Md3eFabButton from '../fab/FabButton.vue'

defineOptions({ name: 'Md3eExtendedFab', options: { virtualHost: true } })

withDefaults(defineProps<{
  label: string
  icon?: IconName
  size?: ExtendedFabSize
  color?: FabColor
  isExpanded?: boolean
  ariaLabel?: string
}>(), {
  size: 'small',
  color: 'primary-container',
  isExpanded: true,
})

const emit = defineEmits<{ tap: [event: WechatMiniprogram.TouchEvent] }>()

defineComponentJson({ component: true })
</script>

<template>
  <Md3eFabButton
    extended
    :label="label"
    :icon="icon"
    :size="size === 'small' ? 'baseline' : size"
    :color="color"
    :expanded="isExpanded"
    :aria-label="ariaLabel"
    @tap="emit('tap', $event)"
  />
</template>
