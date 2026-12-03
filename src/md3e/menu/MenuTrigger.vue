<script setup lang="ts">
import type { MenuTriggerContext } from './context'
import type { MenuDirection, MenuDismissReason, MenuOffset, MenuPosition, MenuVariant } from './types'
import { computed, nextTick, onDetached, onHide, onReady, onResize, onShow, provide, ref, useBoundingClientRect, watch } from 'wevu'
import { menuTriggerContextKey } from './context'
import { menuPosition } from './position'

defineOptions({ name: 'Md3eMenuTrigger', options: { virtualHost: true, multipleSlots: true } })
const props = withDefaults(defineProps<{
  modelValue?: boolean | null
  defaultOpen?: boolean
  position?: MenuPosition
  offset?: MenuOffset
  direction?: MenuDirection
  disabled?: boolean
  width?: number
  zIndex?: number
  ariaLabel?: string
}>(), {
  modelValue: null,
  position: 'below',
  offset: () => ({ x: 0, y: 0 }),
  direction: 'ltr',
  width: 240,
  zIndex: 1100,
  ariaLabel: '打开菜单',
})
const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'open-change': [open: boolean]
  'dismiss': [reason: MenuDismissReason]
  'opened': []
  'closed': []
}>()
defineComponentJson({ component: true })

const visible = ref(!props.disabled && (props.modelValue ?? props.defaultOpen ?? false))
const mounted = ref(visible.value)
const positioned = ref(false)
const menuVariant = ref<MenuVariant>('standard')
const layout = ref({ x: 8, y: 48, originX: 0, originY: 0 })
const scrollHeight = ref<number | null>(null)
const queryRect = useBoundingClientRect()
let version = 0
let detached = false
let hidden = false
let entered = false
let openedEmitted = false
let selectionTimer: ReturnType<typeof setTimeout> | undefined
const panelStyle = computed(() => ({
  'left': `${layout.value.x}px`,
  'top': `${layout.value.y}px`,
  'width': `${props.width > 0 && props.width < Infinity ? props.width : 240}px`,
  '--md3e-menu-enter-x': `${(layout.value.originX - 0.5) * 12}px`,
  '--md3e-menu-enter-y': `${(layout.value.originY - 0.5) * 12}px`,
}))
const scrollStyle = computed(() => ({ height: scrollHeight.value == null ? undefined : `${scrollHeight.value}px` }))

function publish(open: boolean) {
  emit('update:modelValue', open)
  emit('open-change', open)
}
function close(reason: MenuDismissReason) {
  if (!visible.value) {
    return
  }
  visible.value = false
  publish(false)
  emit('dismiss', reason)
}
function cancelSelectionClose() {
  if (selectionTimer !== undefined) {
    clearTimeout(selectionTimer)
    selectionTimer = undefined
  }
}
function beginSelection(closeOnSelect: boolean) {
  if (!visible.value || !positioned.value || selectionTimer !== undefined) {
    return false
  }
  if (closeOnSelect) {
    // Keep the panel mounted for the expanding part of the item's ripple.
    selectionTimer = setTimeout(() => {
      selectionTimer = undefined
      close('select')
    }, 180)
  }
  return true
}
function onTriggerTap() {
  if (props.disabled || detached || hidden) {
    return
  }
  if (visible.value) {
    close('trigger')
  }
  else {
    visible.value = true
    publish(true)
  }
}
function emitOpened() {
  if (entered && positioned.value && visible.value && !openedEmitted) {
    openedEmitted = true
    emit('opened')
  }
}
async function measure() {
  if (!visible.value || !entered || detached || hidden) {
    return
  }
  const current = ++version
  await nextTick()
  if (detached || hidden || current !== version || !visible.value) {
    return
  }
  try {
    // The native host has settled. Only the panel moves during the CSS reveal,
    // so remeasuring its content still yields the same width and height.
    const [anchor, content, viewport] = await Promise.all([
      queryRect('.md3e-menu-trigger__anchor'),
      queryRect('.md3e-menu-trigger__content'),
      queryRect('.md3e-menu-trigger__window'),
    ])
    if (detached || hidden || current !== version || !visible.value) {
      return
    }
    if (!anchor || !content || !viewport || !(viewport.width > 0 && viewport.height > 0 && content.width > 0 && content.height > 0)) {
      return
    }
    const localAnchor = { ...anchor, left: anchor.left - viewport.left, top: anchor.top - viewport.top }
    layout.value = menuPosition(localAnchor, content, viewport, props.position, props.direction, props.offset, menuVariant.value === 'baseline')
    scrollHeight.value = Math.min(content.height, Math.max(1, viewport.height - 96))
    positioned.value = true
    emitOpened()
  }
  catch {
    // A detached or not-yet-rendered native view cannot supply valid bounds.
    // Content changes and resize can retry while the host is open.
  }
}
function reposition() {
  void measure()
}
function onAfterEnter() {
  if (!visible.value) {
    return
  }
  entered = true
  reposition()
}
function onBeforeLeave() {
  close('back')
}
function onAfterLeave() {
  if (!visible.value && mounted.value) {
    mounted.value = false
    emit('closed')
  }
}

watch(() => props.modelValue, (open) => {
  if (open !== null) {
    visible.value = !props.disabled && !hidden && open
  }
}, { flush: 'sync' })
watch(visible, (open) => {
  cancelSelectionClose()
  version++
  positioned.value = false
  entered = false
  openedEmitted = false
  if (open) {
    mounted.value = true
    scrollHeight.value = null
  }
}, { flush: 'sync' })
watch(() => props.disabled, (disabled) => {
  if (disabled) {
    close('disabled')
  }
}, { flush: 'sync' })
watch([() => props.position, () => props.direction, () => props.offset.x, () => props.offset.y, () => props.width, menuVariant], reposition)
provide<MenuTriggerContext>(menuTriggerContextKey, { visible, direction: computed(() => props.direction), variant: menuVariant, beginSelection, reposition })
onReady(reposition)
onResize(reposition)
onHide(() => {
  hidden = true
  close('hide')
  // Hidden pages need not wait for a native leave animation to release the host.
  onAfterLeave()
})
onShow(() => {
  hidden = false
})
onDetached(() => {
  cancelSelectionClose()
  detached = true
  version++
})
</script>

<template>
  <view class="md3e-menu-trigger">
    <view
      class="md3e-menu-trigger__anchor"
      aria-haspopup="menu"
      :aria-expanded="visible ? 'true' : 'false'"
      :aria-disabled="disabled ? 'true' : undefined"
      :aria-label="ariaLabel"
      @tap.capture="onTriggerTap"
    >
      <slot name="trigger">
        <button class="md3e-menu-trigger__button" :disabled="disabled">{{ ariaLabel }}</button>
      </slot>
    </view>
    <page-container
      v-if="mounted"
      :show="visible"
      :z-index="zIndex"
      :duration="0"
      :overlay="false"
      position="center"
      custom-style="width: 100%; height: 100%; background: transparent;"
      @beforeleave="onBeforeLeave"
      @afterenter="onAfterEnter"
      @afterleave="onAfterLeave"
    >
      <view class="md3e-menu-trigger__window">
        <view
          class="md3e-menu-trigger__outside"
          :class="{ 'md3e-menu-trigger__outside--visible': positioned && visible }"
          @tap="close('outside')"
        />
        <view
          class="md3e-menu-trigger__panel"
          :class="[
            `md3e-menu-trigger__panel--${menuVariant}`,
            { 'md3e-menu-trigger__panel--visible': positioned && visible },
          ]"
          :style="panelStyle"
        >
          <scroll-view class="md3e-menu-trigger__scroll" :style="scrollStyle" scroll-y :show-scrollbar="false">
            <view class="md3e-menu-trigger__content">
              <slot />
            </view>
          </scroll-view>
        </view>
      </view>
    </page-container>
  </view>
</template>

<style src="./menu-trigger.css"></style>
