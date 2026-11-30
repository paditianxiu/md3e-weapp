<script setup lang="ts">
defineOptions({ name: 'Md3eChipSet', options: { virtualHost: true } })
defineProps<{
  singleLine?: boolean
  ariaLabel?: string
  ariaRole?: 'group' | 'radiogroup'
}>()
defineComponentJson({ component: true })
</script>

<template>
  <scroll-view
    v-if="singleLine"
    class="md3e-chip-set-scroll"
    scroll-x
    :show-scrollbar="false"
    :aria-role="ariaRole || 'group'"
    :aria-label="ariaLabel"
  >
    <view class="md3e-chip-set md3e-chip-set--single-line"><slot /></view>
  </scroll-view>
  <view v-else class="md3e-chip-set" :aria-role="ariaRole || 'group'" :aria-label="ariaLabel">
    <slot />
  </view>
</template>

<style src="./chip-set.css"></style>
