<script setup lang="ts">
import type { IconName } from '../icon/glyphs'
import type { TabRegistration, TabsContext } from './context'
import type { TabValue } from './types'
import { computed, inject, onDetached, onHide, useSlots } from 'wevu'
import Md3eBadge from '../badge/Badge.vue'
import { useChipPress } from '../chip/use-chip-press'
import Md3eIcon from '../icon/Icon.vue'
import { tabsContextKey } from './context'

defineOptions({ name: 'Md3eTab', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  value: TabValue
  label?: string
  icon?: IconName
  badge?: boolean | number | string | null
  disabled?: boolean
  ariaLabel?: string
}>(), {
  badge: null,
})

defineComponentJson({ component: true })

const group = inject<TabsContext | null>(tabsContextKey, null)
const tab: TabRegistration = {
  value: () => props.value,
  disabled: () => !!props.disabled,
}
if (group) {
  onDetached(group.register(tab))
}

const slots = useSlots()
const selected = computed(() => group?.selectedValue.value === props.value)
const disabled = computed(() => !!(props.disabled || group?.disabled.value))
const enabled = computed(() => !!group && !disabled.value)
const secondary = computed(() => group?.variant.value === 'secondary')
const scrollable = computed(() => group?.scrollable.value ?? false)
const leading = computed(() => group?.iconPosition.value === 'leading')
const hasLabel = computed(() => !!(props.label || slots.default))
const stacked = computed(() => !!props.icon && hasLabel.value && !leading.value)
const hasBadge = computed(() => props.badge != null && props.badge !== false)
const badgeAtIcon = computed(() => hasBadge.value && !!props.icon && (stacked.value || !hasLabel.value))
const badgeCount = computed(() => typeof props.badge === 'number' ? props.badge : null)
const badgeText = computed(() => typeof props.badge === 'string' ? props.badge : '')
const { pressed, press, cancel } = useChipPress(enabled)
onHide(cancel)

function onTap() {
  if (group && enabled.value) {
    press()
    group.select(tab)
  }
}
</script>

<template>
  <button
    class="md3e-tab"
    :class="{
      'md3e-tab--secondary': secondary,
      'md3e-tab--scrollable': scrollable,
      'md3e-tab--leading': leading,
      'md3e-tab--stacked': stacked,
      'md3e-tab--selected': selected,
      'md3e-tab--disabled': disabled,
      'md3e-tab--pressed': pressed && enabled,
    }"
    size="mini"
    :disabled="disabled"
    aria-role="tab"
    :aria-label="ariaLabel || label || undefined"
    :aria-selected="selected ? 'true' : 'false'"
    :aria-disabled="disabled ? 'true' : undefined"
    :hover-class="enabled ? 'md3e-tab--touching' : 'none'"
    :hover-start-time="0"
    :hover-stay-time="80"
    hover-stop-propagation
    @tap.stop="onTap"
  >
    <view class="md3e-tab__state" aria-hidden="true" />
    <view class="md3e-tab__content">
      <view v-if="icon" class="md3e-tab__icon">
        <Md3eIcon :name="icon" :size="24" :fill="selected" />
        <view v-if="badgeAtIcon" class="md3e-tab__badge">
          <Md3eBadge :count="badgeCount" :text="badgeText" />
        </view>
      </view>
      <view v-if="label || $slots.default" class="md3e-tab__label-box">
        <view class="md3e-tab__label"><slot>{{ label }}</slot></view>
        <view v-if="hasBadge && !badgeAtIcon" class="md3e-tab__badge">
          <Md3eBadge :count="badgeCount" :text="badgeText" />
        </view>
      </view>
    </view>
  </button>
</template>

<style src="./tab.css"></style>
