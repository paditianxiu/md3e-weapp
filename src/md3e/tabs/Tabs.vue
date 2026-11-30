<script setup lang="ts">
import type { TabRegistration, TabsContext } from './context'
import type { TabIconPosition, TabsVariant, TabValue } from './types'
import { computed, provide, ref, shallowRef } from 'wevu'
import { tabsContextKey } from './context'

defineOptions({ name: 'Md3eTabs', options: { virtualHost: true, multipleSlots: true } })

const props = withDefaults(defineProps<{
  modelValue?: TabValue | null
  defaultValue?: TabValue | null
  variant?: TabsVariant
  iconPosition?: TabIconPosition
  scrollable?: boolean
  disabled?: boolean
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultValue: null,
  variant: 'primary',
  iconPosition: 'top',
})

const emit = defineEmits<{
  'update:modelValue': [value: TabValue]
  'change': [value: TabValue]
}>()

defineComponentJson({ component: true })

const registrations = shallowRef<TabRegistration[]>([])
const localValue = ref(props.defaultValue)
const selectedValue = computed(() => {
  if (props.modelValue != null) {
    return props.modelValue
  }
  const available = registrations.value.filter(tab => !tab.disabled())
  const chosen = available.find(tab => tab.value() === localValue.value) ?? available[0]
  return chosen?.value() ?? null
})

function register(tab: TabRegistration) {
  registrations.value = [...registrations.value, tab]
  return () => {
    registrations.value = registrations.value.filter(item => item !== tab)
  }
}

function select(tab: TabRegistration) {
  const value = tab.value()
  if (props.disabled || tab.disabled() || value === selectedValue.value) {
    return
  }
  if (props.modelValue == null) {
    localValue.value = value
  }
  emit('update:modelValue', value)
  emit('change', value)
}

provide<TabsContext>(tabsContextKey, {
  selectedValue,
  variant: computed(() => props.variant),
  iconPosition: computed(() => props.iconPosition),
  scrollable: computed(() => !!props.scrollable),
  disabled: computed(() => !!props.disabled),
  register,
  select,
})
</script>

<template>
  <view class="md3e-tabs">
    <view class="md3e-tabs__bar" aria-role="tablist" :aria-label="ariaLabel">
      <scroll-view class="md3e-tabs__viewport" :scroll-x="scrollable" :show-scrollbar="false">
        <view class="md3e-tabs__row" :class="{ 'md3e-tabs__row--scrollable': scrollable }">
          <slot name="tabs" />
        </view>
      </scroll-view>
    </view>
    <slot />
  </view>
</template>

<style src="./tabs.css"></style>
