<script setup lang="ts">
import type { IconName } from '../icon/glyphs'
import { computed, onDetached, ref, watch } from 'wevu'
import Md3eIcon from '../icon/Icon.vue'

defineOptions({ name: 'Md3eSwitch', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: boolean | null
  defaultChecked?: boolean
  disabled?: boolean
  checkedIcon?: IconName
  uncheckedIcon?: IconName
  label?: string
  labelPosition?: 'start' | 'end'
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultChecked: false,
  labelPosition: 'end',
})

const emit = defineEmits<{
  'update:modelValue': [checked: boolean]
  'change': [checked: boolean]
}>()

defineComponentJson({ component: true })

const localChecked = ref(props.defaultChecked)
const checked = computed(() => props.modelValue ?? localChecked.value)
const icon = computed(() => checked.value ? props.checkedIcon : props.uncheckedIcon)
const isTapPressed = ref(false)
let releaseTimer: ReturnType<typeof setTimeout> | undefined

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

function onToggle() {
  if (props.disabled) {
    return
  }

  // Keep the enlarged thumb visible when a quick tap ends before hover paints.
  cancelRelease()
  isTapPressed.value = true
  releaseTimer = setTimeout(() => {
    releaseTimer = undefined
    isTapPressed.value = false
  }, 95)

  const next = !checked.value
  if (props.modelValue == null) {
    localChecked.value = next
  }
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<template>
  <button
    class="md3e-switch"
    :class="{
      'md3e-switch--checked': checked,
      'md3e-switch--with-icon': icon,
      'md3e-switch--disabled': disabled,
      'md3e-switch--pressed': isTapPressed && !disabled,
    }"
    size="mini"
    :disabled="disabled"
    aria-role="switch"
    :aria-label="ariaLabel || label || undefined"
    :aria-checked="checked ? 'true' : 'false'"
    :hover-class="disabled ? 'none' : 'md3e-switch--touching'"
    :hover-start-time="0"
    :hover-stay-time="55"
    hover-stop-propagation
    @tap.stop="onToggle"
  >
    <view class="md3e-switch__track" aria-hidden="true">
      <view class="md3e-switch__thumb">
        <view class="md3e-switch__state" />
        <view v-if="icon" class="md3e-switch__icon">
          <Md3eIcon :name="icon" :size="16" fill />
        </view>
      </view>
    </view>
    <text
      v-if="label"
      class="md3e-switch__label"
      :class="{ 'md3e-switch__label--start': labelPosition === 'start' }"
    >
      {{ label }}
    </text>
  </button>
</template>

<style src="./switch.css"></style>
