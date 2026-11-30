<script setup lang="ts">
import type { MenuContext, MenuItemOrder } from './context'
import { computed, inject, onDetached, provide, ref, watch } from 'wevu'
import { menuContextKey, menuSectionContextKey } from './context'

defineOptions({ name: 'Md3eMenuSection', options: { virtualHost: true } })
const props = defineProps<{ title?: string, divider?: boolean, ariaLabel?: string }>()
defineComponentJson({ component: true })

const menu = inject<MenuContext | null>(menuContextKey, null)
const id = Symbol('menu-section')
const unregister = menu?.registerSection(id)
onDetached(() => unregister?.())
const items = ref<symbol[]>([])
const first = computed(() => menu?.sections.value[0] === id)
const last = computed(() => menu?.sections.value[menu.sections.value.length - 1] === id)
const baseline = computed(() => menu?.variant.value === 'baseline')
provide<MenuItemOrder>(menuSectionContextKey, {
  items,
  register(id) {
    items.value = [...items.value, id]
    return () => {
      items.value = items.value.filter(item => item !== id)
    }
  },
})
watch([items, () => props.title, () => props.divider], () => menu?.reposition())
</script>

<template>
  <view
    class="md3e-menu-section"
    :class="{ 'md3e-menu-section--first': first, 'md3e-menu-section--last': last, 'md3e-menu-section--baseline': baseline }"
    aria-role="group"
    :aria-label="ariaLabel || title || undefined"
  >
    <text v-if="title" class="md3e-menu-section__title">{{ title }}</text>
    <view v-if="divider" class="md3e-menu-section__divider" aria-role="separator" aria-orientation="horizontal" />
    <slot />
  </view>
</template>

<style src="./menu-section.css"></style>
