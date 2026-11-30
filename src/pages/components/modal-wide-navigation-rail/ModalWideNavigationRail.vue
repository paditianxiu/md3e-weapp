<script setup lang="ts">
import type { NavigationDestination, NavigationKey, NavigationRailDirection, NavigationRailDismissReason } from '../../../md3e/navigation/types'
import { computed, onDetached, onHide, onShow, ref, watch } from 'wevu'
import Md3eNavigationBarBase from '../../../md3e/navigation/NavigationBarBase.vue'

defineOptions({ name: 'Md3eModalWideNavigationRail', options: { virtualHost: true, multipleSlots: true } })

const props = withDefaults(defineProps<{
  items: NavigationDestination[]
  modelValue?: NavigationKey | null
  defaultValue?: NavigationKey | null
  expanded?: boolean | null
  defaultExpanded?: boolean
  expandedWidth?: number
  hideOnCollapse?: boolean
  disabled?: boolean
  safeArea?: boolean
  direction?: NavigationRailDirection
  dismissOnScrim?: boolean
  closeOnSelect?: boolean
  zIndex?: number
  ariaLabel?: string
  dialogLabel?: string
}>(), {
  modelValue: null,
  defaultValue: null,
  expanded: null,
  expandedWidth: 220,
  safeArea: true,
  direction: 'ltr',
  dismissOnScrim: true,
  zIndex: 1000,
  ariaLabel: '主导航',
  dialogLabel: '导航菜单',
})
const emit = defineEmits<{
  'update:modelValue': [key: NavigationKey]
  'selection-change': [key: NavigationKey]
  'action': [key: NavigationKey]
  'update:expanded': [expanded: boolean]
  'expanded-change': [expanded: boolean]
  'dismiss': [reason: NavigationRailDismissReason]
  'opened': []
  'closed': []
}>()
defineComponentJson({ component: true })

const localValue = ref(props.defaultValue)
const selectedKey = computed(() => props.modelValue ?? localValue.value)
const localExpanded = ref(props.defaultExpanded ?? false)
const expanded = computed(() => props.expanded ?? localExpanded.value)
const visible = ref(!props.disabled && expanded.value)
const mounted = ref(visible.value)
const widthStyle = computed(() => ({ '--md3e-modal-rail-width': `${Math.max(220, Math.min(360, props.expandedWidth >= 0 && props.expandedWidth < Infinity ? props.expandedWidth : 220))}px` }))
let hidden = false
let detached = false
let entered = false

function select(key: NavigationKey) {
  if (props.disabled || !props.items.some(item => item.key === key && !item.disabled)) {
    return
  }
  if (props.modelValue == null) {
    localValue.value = key
  }
  emit('update:modelValue', key)
  emit('selection-change', key)
}
function dismiss(reason: NavigationRailDismissReason, force = false) {
  if (!visible.value || (reason === 'scrim' && !props.dismissOnScrim)) {
    return
  }
  if (props.expanded == null) {
    localExpanded.value = false
  }
  if (force) {
    visible.value = false
  }
  emit('update:expanded', false)
  emit('expanded-change', false)
  emit('dismiss', reason)
}
function action(key: NavigationKey) {
  if (props.disabled || !props.items.some(item => item.key === key && !item.disabled)) {
    return
  }
  emit('action', key)
  if (visible.value && props.closeOnSelect) {
    dismiss('selection')
  }
}
function onAfterEnter() {
  if (visible.value && !entered) {
    entered = true
    emit('opened')
  }
}
function onAfterLeave() {
  if (!visible.value && mounted.value) {
    mounted.value = false
    entered = false
    emit('closed')
  }
}
function onBeforeLeave() {
  // System Back closes the native host even when a controlled parent has not
  // acknowledged the request; release it and notify the owner once.
  dismiss('back', true)
}
watch(expanded, (value) => {
  visible.value = !props.disabled && !hidden && !detached && value
}, { flush: 'sync' })
watch(visible, (value) => {
  entered = false
  if (value) {
    mounted.value = true
  }
}, { flush: 'sync' })
watch(() => props.disabled, (value) => {
  if (value) {
    dismiss('disabled', true)
  }
}, { flush: 'sync' })
onHide(() => {
  hidden = true
  dismiss('hide', true)
  onAfterLeave()
})
onShow(() => {
  hidden = false
})
onDetached(() => {
  detached = true
})
</script>

<template>
  <view class="md3e-modal-wide-navigation-rail" :style="widthStyle">
    <view v-if="!hideOnCollapse" class="md3e-modal-wide-navigation-rail__placeholder" :aria-hidden="mounted ? 'true' : undefined">
      <Md3eNavigationBarBase
        v-if="!mounted"
        variant="wide-rail"
        :items="items"
        :model-value="selectedKey"
        :disabled="disabled"
        :safe-area="safeArea"
        :direction="direction"
        :aria-label="ariaLabel"
        :header-visible="!!$slots.header"
        @update:modelValue="select"
        @action="action"
      >
        <template #header><slot name="header" /></template>
      </Md3eNavigationBarBase>
    </view>
    <page-container
      v-if="mounted"
      :show="visible"
      :z-index="zIndex"
      :duration="280"
      :position="direction === 'rtl' ? 'right' : 'left'"
      custom-style="width: 100%; height: 100%; background: transparent;"
      overlay-style="background-color: rgba(0, 0, 0, 0.32);"
      @clickoverlay="dismiss('scrim')"
      @beforeleave="onBeforeLeave"
      @afterenter="onAfterEnter"
      @afterleave="onAfterLeave"
    >
      <view
        class="md3e-modal-wide-navigation-rail__window"
        :class="{ 'md3e-modal-wide-navigation-rail__window--rtl': direction === 'rtl' }"
        :style="widthStyle"
        aria-role="dialog"
        aria-modal="true"
        :aria-label="dialogLabel"
      >
        <view class="md3e-modal-wide-navigation-rail__scrim" aria-hidden="true" @tap="dismiss('scrim')" />
        <scroll-view class="md3e-modal-wide-navigation-rail__scroll" scroll-y :show-scrollbar="false">
          <Md3eNavigationBarBase
            variant="wide-rail"
            expanded
            modal-surface
            :items="items"
            :model-value="selectedKey"
            :disabled="disabled"
            :safe-area="safeArea"
            :direction="direction"
            :aria-label="ariaLabel"
            :header-visible="!!$slots.header"
            @update:modelValue="select"
            @action="action"
          >
            <template #header><slot name="header" /></template>
          </Md3eNavigationBarBase>
        </scroll-view>
      </view>
    </page-container>
  </view>
</template>

<style src="./modal-wide-navigation-rail.css"></style>
