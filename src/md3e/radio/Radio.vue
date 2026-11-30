<script setup lang="ts">
import type { RadioGroupContext } from './context'
import type { RadioValue } from './types'
import { computed, inject, onDetached, onHide, ref, watch } from 'wevu'
import { radioGroupContextKey } from './context'

defineOptions({ name: 'Md3eRadio', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  value: RadioValue
  disabled?: boolean
  label?: string
  labelPosition?: 'start' | 'end'
  ariaLabel?: string
}>(), { labelPosition: 'end' })

const emit = defineEmits<{
  change: [value: RadioValue]
  tap: [event: WechatMiniprogram.TouchEvent]
}>()

defineComponentJson({ component: true })

const group = inject<RadioGroupContext | null>(radioGroupContextKey, null)
if (!group) {
  throw new Error('Md3eRadio must be inside Md3eRadioGroup')
}
const selected = computed(() => group.selectedValue.value === props.value)
const disabled = computed(() => !!(props.disabled || group.disabled.value))
const readOnly = group.readOnly
const required = group.required
const invalid = group.invalid
const vertical = computed(() => group.orientation.value === 'vertical')
const canSelect = computed(() => !disabled.value && !readOnly.value)
const pressed = ref(false)
let releaseTimer: ReturnType<typeof setTimeout> | undefined

function resetPress() {
  if (releaseTimer !== undefined) {
    clearTimeout(releaseTimer)
    releaseTimer = undefined
  }
  pressed.value = false
}

watch(canSelect, (enabled) => {
  if (!enabled) {
    resetPress()
  }
}, { flush: 'sync' })
onHide(resetPress)
onDetached(resetPress)

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (!canSelect.value) {
    return
  }
  // Keep the circular feedback visible even for a quick label tap.
  resetPress()
  pressed.value = true
  releaseTimer = setTimeout(() => {
    releaseTimer = undefined
    pressed.value = false
  }, 105)
  if (group!.select(props.value)) {
    emit('change', props.value)
  }
  emit('tap', event)
}
</script>

<template>
  <button
    class="md3e-radio"
    :class="{
      'md3e-radio--selected': selected,
      'md3e-radio--disabled': disabled,
      'md3e-radio--invalid': invalid,
      'md3e-radio--vertical': vertical,
      'md3e-radio--pressed': pressed && canSelect,
    }"
    size="mini"
    :disabled="disabled"
    aria-role="radio"
    :aria-label="ariaLabel || label || undefined"
    :aria-checked="selected ? 'true' : 'false'"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-readonly="readOnly ? 'true' : undefined"
    :aria-required="required ? 'true' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
    :hover-class="canSelect ? 'md3e-radio--touching' : 'none'"
    :hover-start-time="0"
    :hover-stay-time="80"
    hover-stop-propagation
    @tap.stop="onTap"
  >
    <view class="md3e-radio__target" aria-hidden="true">
      <view class="md3e-radio__ring" />
      <view class="md3e-radio__state" />
    </view>
    <view
      v-if="label || $slots.default"
      class="md3e-radio__label"
      :class="{ 'md3e-radio__label--start': labelPosition === 'start' }"
    >
      <slot>{{ label }}</slot>
    </view>
  </button>
</template>

<style src="./radio.css"></style>
