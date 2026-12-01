<script setup lang="ts">
import type { TimePeriodValue } from './types'

defineOptions({ name: 'Md3eTimePeriod', options: { virtualHost: true } })
defineProps<{
  period: TimePeriodValue
  disabled?: boolean
}>()
const emit = defineEmits<{ change: [period: TimePeriodValue] }>()

defineComponentJson({ component: true })

const periods: { value: TimePeriodValue, label: string }[] = [
  { value: 'am', label: '上午' },
  { value: 'pm', label: '下午' },
]
</script>

<template>
  <view class="md3e-time-period" aria-role="radiogroup" aria-label="上午或下午">
    <view
      v-for="item in periods"
      :key="item.value"
      class="md3e-time-period__item"
      :class="{ 'md3e-time-period__item--selected': item.value === period }"
      aria-role="radio"
      :aria-label="item.label"
      :aria-checked="item.value === period ? 'true' : 'false'"
      :aria-disabled="disabled ? 'true' : undefined"
      :hover-class="disabled ? 'none' : 'md3e-time-period__item--pressed'"
      :hover-start-time="0"
      @tap="!disabled && emit('change', item.value)"
    >
      {{ item.label }}
    </view>
  </view>
</template>

<style>
.md3e-time-period {
  box-sizing: border-box;
  display: flex;
  flex: none;
  flex-direction: column;
  width: 54px;
  height: 80px;
  margin-left: 12px;
  overflow: hidden;
  border: 1px solid var(--md3e-color-outline);
  border-radius: 8px;
}

.md3e-time-period__item {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--md3e-color-on-surface-variant);
}

.md3e-time-period__item + .md3e-time-period__item {
  border-top: 1px solid var(--md3e-color-outline);
}

.md3e-time-period__item--selected {
  color: var(--md3e-color-on-tertiary-container);
  background: var(--md3e-color-tertiary-container);
}

.md3e-time-period__item--pressed {
  opacity: 0.7;
}
</style>
