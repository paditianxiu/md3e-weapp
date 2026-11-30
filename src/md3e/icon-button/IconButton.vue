<script setup lang="ts">
import type { IconName } from '../icon/glyphs'
import type { IconButtonShape, IconButtonSize, IconButtonVariant, IconButtonWidth } from './types'
import { computed, onDetached, ref, watch } from 'wevu'
import Md3eIcon from '../icon/Icon.vue'

defineOptions({ name: 'Md3eIconButton', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  icon?: IconName
  selectedIcon?: IconName
  variant?: IconButtonVariant
  size?: IconButtonSize
  width?: IconButtonWidth
  shape?: IconButtonShape
  vibrant?: boolean
  disabled?: boolean
  selected?: boolean | null
  defaultSelected?: boolean | null
  ariaLabel?: string
}>(), {
  variant: 'standard',
  size: 's',
  width: 'default',
  shape: 'round',
  selected: null,
  defaultSelected: null,
})

const emit = defineEmits<{
  'update:selected': [selected: boolean]
  'change': [selected: boolean]
  'tap': [event: WechatMiniprogram.TouchEvent]
}>()

defineSlots<{
  default?: (props: { selected: boolean, size: number }) => any
}>()

defineComponentJson({ component: true })

const localSelected = ref(props.defaultSelected === true)
const isToggle = computed(() => typeof props.selected === 'boolean' || typeof props.defaultSelected === 'boolean')
const isSelected = computed(() => isToggle.value && (props.selected ?? localSelected.value))
const resolvedIcon = computed(() => isSelected.value && props.selectedIcon ? props.selectedIcon : props.icon)
const iconSize = computed(() => ({ xs: 20, s: 24, m: 24, l: 32, xl: 40 })[props.size])
const pressed = ref(false)
let releaseTimer: ReturnType<typeof setTimeout> | undefined

function cancelPress() {
  if (releaseTimer !== undefined) {
    clearTimeout(releaseTimer)
    releaseTimer = undefined
  }
  pressed.value = false
}

function startPress() {
  if (props.disabled) {
    return
  }
  cancelPress()
  pressed.value = true
}

function releasePress() {
  if (props.disabled) {
    return
  }
  startPress()
  releaseTimer = setTimeout(cancelPress, 105)
}

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (props.disabled) {
    return
  }
  releasePress()
  if (isToggle.value) {
    const next = !isSelected.value
    if (props.selected == null) {
      localSelected.value = next
    }
    emit('update:selected', next)
    emit('change', next)
  }
  emit('tap', event)
}

watch(() => props.disabled, (disabled) => {
  if (disabled) {
    cancelPress()
  }
})
onDetached(cancelPress)
</script>

<template>
  <button
    class="md3e-icon-button"
    :class="[
      `md3e-icon-button--${variant}`,
      `md3e-icon-button--size-${size}`,
      `md3e-icon-button--width-${width}`,
      {
        'md3e-icon-button--square': shape === 'square',
        'md3e-icon-button--vibrant': vibrant,
        'md3e-icon-button--toggle': isToggle,
        'md3e-icon-button--selected': isSelected,
        'md3e-icon-button--disabled': disabled,
        'md3e-icon-button--pressed': pressed,
      },
    ]"
    size="mini"
    :disabled="disabled"
    aria-role="button"
    :aria-label="ariaLabel"
    :aria-pressed="isToggle ? (isSelected ? 'true' : 'false') : undefined"
    :aria-disabled="disabled ? 'true' : undefined"
    :hover-class="disabled ? 'none' : 'md3e-icon-button--touching'"
    :hover-start-time="0"
    :hover-stay-time="80"
    hover-stop-propagation
    @touchstart="startPress"
    @touchend="releasePress"
    @touchcancel="cancelPress"
    @tap.stop="onTap"
  >
    <view class="md3e-icon-button__surface">
      <view class="md3e-icon-button__state" aria-hidden="true" />
      <view class="md3e-icon-button__icon" aria-hidden="true">
        <slot :selected="isSelected" :size="iconSize">
          <Md3eIcon v-if="resolvedIcon" :name="resolvedIcon" :size="iconSize" :fill="isSelected" />
        </slot>
      </view>
    </view>
  </button>
</template>

<style src="./icon-button.css"></style>
