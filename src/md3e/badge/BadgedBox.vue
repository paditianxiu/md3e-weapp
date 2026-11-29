<script setup lang="ts">
defineOptions({ name: 'Md3eBadgedBox', options: { virtualHost: true } })

defineComponentJson({ component: true })
</script>

<template>
  <view class="md3e-badged-box">
    <view class="md3e-badged-box__anchor">
      <slot />
    </view>
    <view class="md3e-badged-box__corner">
      <view class="md3e-badged-box__overlay">
        <slot name="badge" />
      </view>
    </view>
  </view>
</template>

<style src="./badged-box.css"></style>
