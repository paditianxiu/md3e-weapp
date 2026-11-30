<script setup lang="ts">
import type { FabColor } from '../fab/types'
import type { IconName } from '../icon/glyphs'
import type { FabMenuAlign, FabMenuColor, FabMenuDismissReason, FabMenuItem, FabMenuSize } from './types'
import { computed, onHide, onShow, ref } from 'wevu'
import Md3eFabButton from '../fab/FabButton.vue'
import Md3eIcon from '../icon/Icon.vue'

defineOptions({ name: 'Md3eFabMenu', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  items: readonly FabMenuItem[]
  modelValue?: boolean | null
  defaultOpen?: boolean
  size?: FabMenuSize
  color?: FabMenuColor
  align?: FabMenuAlign
  icon?: IconName
  closeIcon?: IconName
  ariaLabel?: string
  closeLabel?: string
  fixed?: boolean
  bottomOffset?: number
  scrim?: boolean
}>(), {
  modelValue: null,
  size: 'baseline',
  color: 'primary',
  align: 'end',
  icon: 'add',
  closeIcon: 'close',
  ariaLabel: '更多操作',
  closeLabel: '关闭操作菜单',
  bottomOffset: 16,
  scrim: true,
})

const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'open-change': [open: boolean]
  'dismiss': [reason: FabMenuDismissReason]
  'select': [item: FabMenuItem]
}>()

defineComponentJson({ component: true })

const localOpen = ref(!!props.defaultOpen)
const pageHidden = ref(false)
const requested = computed(() => props.modelValue ?? localOpen.value)
const open = computed(() => requested.value && !pageHidden.value)
const fabColor = computed<FabColor>(() => open.value ? props.color : `${props.color}-container`)
const itemStyles = computed(() => props.items.map((_, index) => ({
  '--md3e-fab-menu-enter-delay': `${18 + Math.min(5, props.items.length - index - 1) * 24}ms`,
  '--md3e-fab-menu-exit-delay': `${Math.min(5, index) * 12}ms`,
})))
const placement = computed(() => ({
  '--md3e-fab-menu-bottom-offset': `${props.bottomOffset >= 0 && props.bottomOffset < Infinity ? props.bottomOffset : 16}px`,
}))

function setOpen(value: boolean) {
  if (props.modelValue == null) {
    localOpen.value = value
  }
  emit('update:modelValue', value)
  emit('open-change', value)
}

function dismiss(reason: FabMenuDismissReason) {
  if (open.value) {
    setOpen(false)
    emit('dismiss', reason)
  }
}

function onToggle() {
  if (pageHidden.value) {
    return
  }
  if (open.value) {
    dismiss('toggle')
  }
  else if (props.items.length > 0) {
    setOpen(true)
  }
}

function onSelect(item: FabMenuItem) {
  if (!open.value || item.disabled) {
    return
  }
  dismiss('selection')
  emit('select', item)
}

onHide(() => {
  dismiss('hide')
  pageHidden.value = true
})
onShow(() => {
  pageHidden.value = false
})
</script>

<template>
  <view
    class="md3e-fab-menu"
    :class="[
      `md3e-fab-menu--size-${size}`,
      `md3e-fab-menu--${color}`,
      `md3e-fab-menu--align-${align}`,
      { 'md3e-fab-menu--open': open, 'md3e-fab-menu--fixed': fixed },
    ]"
    :style="placement"
  >
    <view
      class="md3e-fab-menu__outside"
      :class="{ 'md3e-fab-menu__outside--dim': scrim }"
      aria-hidden="true"
      @tap.stop="dismiss('outside')"
    />
    <view class="md3e-fab-menu__toggle">
      <Md3eFabButton
        :icon="icon"
        :menu-close-icon="closeIcon"
        :menu-open="open"
        :color="fabColor"
        :size="size"
        :aria-label="open ? closeLabel : ariaLabel"
        @tap="onToggle"
      />
    </view>
    <view class="md3e-fab-menu__items" aria-role="menu" :aria-label="ariaLabel" :aria-hidden="!open">
      <button
        v-for="(item, index) in items"
        :key="item.key"
        class="md3e-fab-menu__item"
        :class="{ 'md3e-fab-menu__item--disabled': item.disabled }"
        :style="itemStyles[index]"
        size="mini"
        :disabled="!open || item.disabled"
        aria-role="menuitem"
        :aria-disabled="item.disabled ? 'true' : undefined"
        :hover-class="open && !item.disabled ? 'md3e-fab-menu__item--touching' : 'none'"
        :hover-start-time="0"
        :hover-stay-time="80"
        hover-stop-propagation
        @tap.stop="onSelect(item)"
      >
        <view class="md3e-fab-menu__state" aria-hidden="true" />
        <Md3eIcon v-if="item.icon" :name="item.icon" :size="24" />
        <text class="md3e-fab-menu__label">{{ item.label }}</text>
      </button>
    </view>
  </view>
</template>

<style src="./fab-menu.css"></style>
