<script setup lang="ts">
import type { IconName } from '../icon/glyphs'
import type { ChipVariant } from './types'
import { computed } from 'wevu'
import Md3eIcon from '../icon/Icon.vue'
import { useChipPress } from './use-chip-press'

defineOptions({ name: 'Md3eChipButton', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  kind?: 'assist' | 'suggestion' | 'filter'
  variant?: ChipVariant
  selected?: boolean
  expressive?: boolean
  disabled?: boolean
  readOnly?: boolean
  label?: string
  leadingIcon?: IconName
  trailingIcon?: IconName
  ariaLabel?: string
}>(), {
  kind: 'assist',
  variant: 'flat',
})

const emit = defineEmits<{ tap: [event: WechatMiniprogram.TouchEvent] }>()
defineComponentJson({ component: true })

const enabled = computed(() => !props.disabled && !props.readOnly)
const hasLeading = computed(() => Boolean(props.leadingIcon || (props.kind === 'filter' && props.selected)))
const { pressed, press, start, cancel } = useChipPress(enabled)

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (!enabled.value) {
    return
  }
  press()
  emit('tap', event)
}
</script>

<template>
  <button
    class="md3e-chip"
    :class="[
      `md3e-chip--${kind}`,
      {
        'md3e-chip--elevated': variant === 'elevated',
        'md3e-chip--selected': selected,
        'md3e-chip--expressive': expressive,
        'md3e-chip--has-leading': hasLeading,
        'md3e-chip--has-trailing': trailingIcon,
        'md3e-chip--disabled': disabled,
        'md3e-chip--pressed': pressed,
      },
    ]"
    size="mini"
    :disabled="disabled"
    :aria-role="kind === 'filter' ? 'checkbox' : 'button'"
    :aria-checked="kind === 'filter' ? (selected ? 'true' : 'false') : undefined"
    :aria-label="ariaLabel || label || undefined"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-readonly="readOnly ? 'true' : undefined"
    :hover-class="enabled ? 'md3e-chip--touching' : 'none'"
    :hover-start-time="0"
    :hover-stay-time="80"
    hover-stop-propagation
    @touchstart="start"
    @touchend="press"
    @touchcancel="cancel"
    @tap.stop="onTap"
  >
    <view class="md3e-chip__surface" aria-hidden="true" />
    <view class="md3e-chip__state" aria-hidden="true" />
    <view class="md3e-chip__leading" aria-hidden="true">
      <view v-if="kind === 'filter'" class="md3e-chip__check">
        <Md3eIcon name="check" :size="18" fill />
      </view>
      <view v-if="leadingIcon" class="md3e-chip__leading-icon">
        <Md3eIcon :name="leadingIcon" :size="18" />
      </view>
    </view>
    <text class="md3e-chip__label"><slot>{{ label }}</slot></text>
    <view v-if="trailingIcon" class="md3e-chip__trailing" aria-hidden="true">
      <Md3eIcon :name="trailingIcon" :size="18" />
    </view>
  </button>
</template>

<style src="./chip.css"></style>
