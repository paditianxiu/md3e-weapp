<script setup lang="ts">
import type { ButtonShape, ButtonSize, ButtonVariant } from './types'
import { computed, onDetached, ref, watch } from 'wevu'

defineOptions({
  name: 'Md3eButton',
  options: { virtualHost: true },
})

const props = withDefaults(defineProps<{
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: ButtonShape
  disabled?: boolean
  selected?: boolean | null
  ariaLabel?: string
  ariaRole?: 'radio'
  connected?: boolean
}>(), {
  variant: 'filled',
  size: 's',
  shape: 'round',
  selected: null,
})

const emit = defineEmits<{
  'tap': [event: WechatMiniprogram.TouchEvent]
  'update:selected': [selected: boolean]
}>()

defineComponentJson({ component: true })

// Keep the press visible even when release follows touch start in the same frame.
const tapFeedbackDuration = 105
const isTapPressed = ref(false)
let releaseTimer: ReturnType<typeof setTimeout> | undefined

const isToggle = computed(() => typeof props.selected === 'boolean' && props.variant !== 'text')
const isSelected = computed(() => isToggle.value && props.selected === true)
const classes = computed(() => [
  `md3e-button--${props.variant}`,
  `md3e-button--size-${props.size}`,
  {
    'md3e-button--connected': props.connected,
    'md3e-button--square': props.shape === 'square',
    'md3e-button--toggle': isToggle.value,
    'md3e-button--selected': isSelected.value,
    'md3e-button--disabled': props.disabled,
    'md3e-button--pressed': isTapPressed.value,
  },
])

function cancelRelease() {
  if (releaseTimer !== undefined) {
    clearTimeout(releaseTimer)
    releaseTimer = undefined
  }
}

watch(() => props.disabled, (disabled) => {
  if (disabled) {
    cancelRelease()
    isTapPressed.value = false
  }
})
onDetached(cancelRelease)

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (props.disabled) {
    return
  }

  cancelRelease()
  isTapPressed.value = true
  releaseTimer = setTimeout(() => {
    releaseTimer = undefined
    isTapPressed.value = false
  }, tapFeedbackDuration)

  if (isToggle.value) {
    emit('update:selected', !isSelected.value)
  }
  emit('tap', event)
}
</script>

<template>
  <button
    class="md3e-button"
    :class="classes"
    :disabled="disabled"
    :aria-label="ariaLabel"
    :aria-role="ariaRole"
    :aria-checked="ariaRole === 'radio' ? (isSelected ? 'true' : 'false') : undefined"
    :aria-pressed="isToggle && !ariaRole ? (isSelected ? 'true' : 'false') : undefined"
    :hover-class="disabled ? 'none' : 'md3e-button--touching'"
    :hover-start-time="0"
    :hover-stay-time="80"
    hover-stop-propagation
    @tap.stop="onTap"
  >
    <view class="md3e-button__surface">
      <view class="md3e-button__content">
        <slot name="icon" />
        <view class="md3e-button__label">
          <slot />
        </view>
      </view>
    </view>
  </button>
</template>

<style src="./button.css"></style>
