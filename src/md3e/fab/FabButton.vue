<script setup lang="ts">
import type { IconName } from '../icon/glyphs'
import type { FabColor, FabSize } from './types'
import { computed, onDetached, ref } from 'wevu'
import Md3eIcon from '../icon/Icon.vue'

defineOptions({ name: 'Md3eFabButton', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  size?: FabSize
  color?: FabColor
  icon?: IconName
  label?: string
  ariaLabel?: string
  extended?: boolean
  expanded?: boolean
  menuOpen?: boolean | null
  menuCloseIcon?: IconName
}>(), {
  size: 'baseline',
  color: 'primary-container',
  expanded: true,
  menuOpen: null,
  menuCloseIcon: 'close',
})

const emit = defineEmits<{ tap: [event: WechatMiniprogram.TouchEvent] }>()

defineComponentJson({ component: true })

const collapsed = computed(() => props.extended && !props.expanded && Boolean(props.icon))
const iconSize = computed(() => props.size === 'large' ? 36 : props.size === 'medium' ? 28 : 24)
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
  cancelPress()
  pressed.value = true
}

function releasePress() {
  startPress()
  releaseTimer = setTimeout(cancelPress, 105)
}

function onTap(event: WechatMiniprogram.TouchEvent) {
  releasePress()
  emit('tap', event)
}

onDetached(cancelPress)
</script>

<template>
  <button
    class="md3e-fab"
    :class="[
      `md3e-fab--size-${size}`,
      `md3e-fab--${color}`,
      {
        'md3e-fab--extended': extended,
        'md3e-fab--collapsed': collapsed,
        'md3e-fab--has-icon': icon,
        'md3e-fab--pressed': pressed,
        'md3e-fab--menu': menuOpen !== null,
        'md3e-fab--menu-open': menuOpen === true,
      },
    ]"
    size="mini"
    aria-role="button"
    :aria-label="ariaLabel || label"
    :aria-haspopup="menuOpen !== null ? 'menu' : undefined"
    :aria-expanded="menuOpen === null ? undefined : menuOpen ? 'true' : 'false'"
    hover-class="md3e-fab--touching"
    :hover-start-time="0"
    :hover-stay-time="80"
    hover-stop-propagation
    @touchstart="startPress"
    @touchend="releasePress"
    @touchcancel="cancelPress"
    @tap.stop="onTap"
  >
    <view class="md3e-fab__surface">
      <view class="md3e-fab__state" aria-hidden="true" />
      <view v-if="icon" class="md3e-fab__icon" aria-hidden="true">
        <Md3eIcon :name="icon" :size="iconSize" />
      </view>
      <view v-if="menuOpen !== null" class="md3e-fab__icon md3e-fab__icon--close" aria-hidden="true">
        <Md3eIcon :name="menuCloseIcon" :size="24" />
      </view>
      <view v-if="extended" class="md3e-fab__label" :aria-hidden="collapsed">
        <text>{{ label }}</text>
      </view>
    </view>
  </button>
</template>

<style src="./fab.css"></style>
