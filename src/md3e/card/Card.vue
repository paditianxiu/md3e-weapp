<script setup lang="ts">
import type { CardVariant } from './types'
import { computed, onDetached, ref, watch } from 'wevu'

defineOptions({
  name: 'Md3eCard',
  options: { virtualHost: true },
})

const props = withDefaults(defineProps<{
  variant?: CardVariant
  interactive?: boolean
  disabled?: boolean
  ariaLabel?: string
}>(), {
  variant: 'filled',
})

const emit = defineEmits<{
  action: [event: WechatMiniprogram.TouchEvent]
}>()

defineComponentJson({ component: true })

const canAct = computed(() => props.interactive && !props.disabled)
const isTapPressed = ref(false)
let releaseTimer: ReturnType<typeof setTimeout> | undefined

function cancelRelease() {
  if (releaseTimer !== undefined) {
    clearTimeout(releaseTimer)
    releaseTimer = undefined
  }
}

watch(canAct, (enabled) => {
  if (!enabled) {
    cancelRelease()
    isTapPressed.value = false
  }
})
onDetached(cancelRelease)

function onAction(event: WechatMiniprogram.TouchEvent) {
  if (!canAct.value) {
    return
  }

  // Keep the state layer visible for taps that end before the native hover class paints.
  cancelRelease()
  isTapPressed.value = true
  releaseTimer = setTimeout(() => {
    releaseTimer = undefined
    isTapPressed.value = false
  }, 105)
  emit('action', event)
}
</script>

<template>
  <view
    class="md3e-card"
    :class="[`md3e-card--${variant}`, { 'md3e-card--disabled': interactive && disabled }]"
  >
    <view class="md3e-card__content">
      <slot />
    </view>
    <button
      v-if="interactive"
      class="md3e-card__primary"
      :class="{ 'md3e-card__primary--pressed': isTapPressed }"
      size="mini"
      :disabled="disabled"
      :aria-label="ariaLabel"
      :hover-class="disabled ? 'none' : 'md3e-card__primary--touching'"
      :hover-start-time="0"
      :hover-stay-time="80"
      hover-stop-propagation
      @tap.stop="onAction"
    >
      <view class="md3e-card__state" aria-hidden="true" />
    </button>
    <view class="md3e-card__actions">
      <slot name="actions" />
    </view>
  </view>
</template>

<style src="./card.css"></style>
