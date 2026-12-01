<script setup lang="ts">
import type { PullToRefreshIndicator } from '../components/pull-to-refresh/types'
import { computed, ref } from 'wevu'
import Md3eSwitch from '../../md3e/switch/Switch.vue'
import PullToRefreshDemo from '../components/pull-to-refresh/PullToRefreshDemo.vue'

definePageJson({ navigationBarTitleText: 'PullToRefresh' })

const useLoadingIndicator = ref(false)
const indicator = computed<PullToRefreshIndicator>(() => useLoadingIndicator.value ? 'loading-indicator' : 'default')
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">PullToRefresh</text>
    </view>
    <view class="component-demo__section">
      <Md3eSwitch v-model="useLoadingIndicator" label="使用形变加载指示器" />
      <PullToRefreshDemo :indicator="indicator" :height="260" />
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
