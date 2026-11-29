<script setup lang="ts">
import { computed } from 'wevu'

defineOptions({ name: 'Md3eBadge', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  count?: number | null
  max?: number
  text?: string
  label?: string | null
}>(), {
  count: null,
  max: 999,
  label: null,
})

defineComponentJson({ component: true })

const content = computed(() => {
  const count = props.count
  if (typeof count !== 'number' || !(count >= 0 && count < Infinity)) {
    return props.text?.trim() || ''
  }

  const max = props.max >= 0 && props.max < Infinity ? Math.floor(props.max) : 999
  const value = Math.floor(count)
  return value > max ? `${max}+` : String(value)
})
const accessibleLabel = computed(() => props.label ?? (content.value || '新通知'))
</script>

<template>
  <text
    class="md3e-badge"
    :class="{ 'md3e-badge--dot': !content, 'md3e-badge--content': !!content }"
    :aria-label="accessibleLabel || undefined"
    :aria-hidden="accessibleLabel === ''"
  >
    {{ content }}
  </text>
</template>

<style src="./badge.css"></style>
