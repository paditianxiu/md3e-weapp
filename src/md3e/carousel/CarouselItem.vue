<script setup lang="ts">
defineOptions({
  name: 'Md3eCarouselItem',
  options: { virtualHost: true },
})

const props = defineProps<{
  interactive?: boolean
  disabled?: boolean
  ariaLabel?: string
}>()

const emit = defineEmits<{
  action: [event: WechatMiniprogram.TouchEvent]
}>()

defineComponentJson({ component: true })

function onTap(event: WechatMiniprogram.TouchEvent) {
  if (props.interactive && !props.disabled) {
    emit('action', event)
  }
}
</script>

<template>
  <view
    class="md3e-carousel-item"
    :aria-label="interactive ? undefined : ariaLabel"
    :aria-role="interactive ? undefined : 'group'"
  >
    <view class="md3e-carousel-item__content">
      <slot />
    </view>
    <button
      v-if="interactive"
      class="md3e-carousel-item__action"
      size="mini"
      :disabled="disabled"
      :aria-label="ariaLabel"
      :hover-class="disabled ? 'none' : 'md3e-carousel-item__action--pressed'"
      :hover-start-time="0"
      :hover-stay-time="90"
      hover-stop-propagation
      @tap.stop="onTap"
    >
      <view class="md3e-carousel-item__state" aria-hidden="true" />
    </button>
  </view>
</template>

<style src="./carousel-item.css"></style>
