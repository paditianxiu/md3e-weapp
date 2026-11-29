<script setup lang="ts">
import type { ButtonVariant } from '../button/types'
import type { ButtonGroupContext } from './context'
import type { ButtonGroupValue } from './types'
import { computed, inject } from 'wevu'
import Md3eButton from '../button/Button.vue'
import { buttonGroupContextKey } from './context'

defineOptions({ name: 'Md3eButtonGroupItem', options: { virtualHost: true } })

const props = defineProps<{
  value: ButtonGroupValue
  variant?: ButtonVariant
  disabled?: boolean
  ariaLabel?: string
}>()

const emit = defineEmits<{ tap: [event: WechatMiniprogram.TouchEvent] }>()

defineComponentJson({ component: true })

const group = inject<ButtonGroupContext | null>(buttonGroupContextKey, null)
const size = computed(() => group?.size.value ?? 's')
const shape = computed(() => group?.shape.value ?? 'round')
const selectionMode = computed(() => group?.selectionMode.value ?? 'none')
const selected = computed(() => selectionMode.value === 'none' ? null : Boolean(group?.selectedValues.value.includes(props.value)))
const disabled = computed(() => Boolean(props.disabled || group?.disabled.value))
const connected = computed(() => group?.variant.value === 'connected')
const buttonVariant = computed(() => {
  const variant = props.variant || group?.buttonVariant.value || 'filled'
  return selectionMode.value !== 'none' && variant === 'text' ? 'filled' : variant
})

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (disabled.value) {
    return
  }
  group?.activate(props.value)
  emit('tap', event)
}
</script>

<template>
  <view
    class="md3e-button-group-item"
    :class="{
      'md3e-button-group-item--connected': connected,
      'md3e-button-group-item--square': shape === 'square',
    }"
  >
    <Md3eButton
      :variant="buttonVariant"
      :size="size"
      :shape="shape"
      :disabled="disabled"
      :selected="selected"
      :connected="connected"
      :aria-label="ariaLabel"
      :aria-role="selectionMode === 'single' ? 'radio' : undefined"
      @tap="onTap"
    >
      <template #icon>
        <slot name="icon" />
      </template>
      <slot />
    </Md3eButton>
  </view>
</template>

<style src="./button-group-item.css"></style>
