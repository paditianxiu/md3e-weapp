<script setup lang="ts">
import type { ButtonSize } from '../../../md3e/button/types'
import type { IconName } from '../../../md3e/icon/glyphs'
import type { MenuDismissReason, MenuPosition } from '../menu/types'
import type { SplitButtonVariant } from './types'
import { computed, ref, watch } from 'wevu'
import Md3eButton from '../../../md3e/button/Button.vue'
import Md3eIcon from '../../../md3e/icon/Icon.vue'
import Md3eMenuTrigger from '../menu/MenuTrigger.vue'

defineOptions({ name: 'Md3eSplitButton', options: { virtualHost: true, multipleSlots: true } })

const props = withDefaults(defineProps<{
  modelValue?: boolean | null
  defaultOpen?: boolean
  variant?: SplitButtonVariant
  size?: ButtonSize
  label?: string
  icon?: IconName
  trailingIcon?: IconName
  disabled?: boolean
  ariaLabel?: string
  menuLabel?: string
  menuPosition?: MenuPosition
  menuWidth?: number
}>(), {
  modelValue: null,
  variant: 'filled',
  size: 's',
  trailingIcon: 'keyboard_arrow_down',
  menuLabel: '更多操作',
  menuPosition: 'below',
  menuWidth: 240,
})

const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'open-change': [open: boolean]
  'dismiss': [reason: MenuDismissReason]
  'tap': [event: WechatMiniprogram.TouchEvent]
}>()

defineSlots<{
  default?: () => any
  menu: () => any
}>()

defineComponentJson({ component: true })

const expanded = ref(props.modelValue ?? props.defaultOpen ?? false)
const primaryIconSize = computed(() => ({ xs: 20, s: 20, m: 24, l: 32, xl: 40 })[props.size])
const trailingIconSize = computed(() => ({ xs: 22, s: 22, m: 26, l: 38, xl: 50 })[props.size])

watch(() => props.modelValue, (open) => {
  if (open != null) {
    expanded.value = open && !props.disabled
  }
})

function onOpenChange(open: boolean) {
  expanded.value = open
  emit('update:modelValue', open)
  emit('open-change', open)
}
</script>

<template>
  <view class="md3e-split-button" :class="`md3e-split-button--size-${size}`">
    <view class="md3e-split-button__primary">
      <Md3eButton :variant="variant" :size="size" :disabled="disabled" :aria-label="ariaLabel" @tap="emit('tap', $event)">
        <template v-if="icon" #icon>
          <Md3eIcon :name="icon" :size="primaryIconSize" />
        </template>
        <slot>{{ label }}</slot>
      </Md3eButton>
    </view>
    <view class="md3e-split-button__menu">
      <Md3eMenuTrigger
        :model-value="modelValue"
        :default-open="defaultOpen"
        :position="menuPosition"
        :width="menuWidth"
        :disabled="disabled"
        :aria-label="menuLabel"
        @open-change="onOpenChange"
        @dismiss="emit('dismiss', $event)"
      >
        <template #trigger>
          <view class="md3e-split-button__trailing" :class="{ 'md3e-split-button__trailing--expanded': expanded && !disabled }">
            <Md3eButton :variant="variant" :size="size" :disabled="disabled" :aria-label="menuLabel">
              <view class="md3e-split-button__arrow">
                <Md3eIcon :name="trailingIcon" :size="trailingIconSize" />
              </view>
            </Md3eButton>
          </view>
        </template>
        <slot name="menu" />
      </Md3eMenuTrigger>
    </view>
  </view>
</template>

<style src="./split-button.css"></style>
