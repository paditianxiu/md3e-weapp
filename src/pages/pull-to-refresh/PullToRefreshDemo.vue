<script setup lang="ts">
import type { PullToRefreshIndicator } from '../../md3e/pull-to-refresh/types'
import { onDetached, ref } from 'wevu'
import Md3eButton from '../../md3e/button/Button.vue'
import Md3ePullToRefresh from '../../md3e/pull-to-refresh/PullToRefresh.vue'

defineOptions({ name: 'PullToRefreshDemo', options: { virtualHost: true } })
defineProps<{
  indicator?: PullToRefreshIndicator
  height?: number
}>()
defineComponentJson({ component: true })

const refreshing = ref(false)
const refreshCount = ref(0)
const items = ['设计评审', '组件文档', '交互验收', '发布准备', '本周计划', '项目归档']
let timer: ReturnType<typeof setTimeout> | undefined

function refresh() {
  if (timer !== undefined) {
    return
  }
  refreshing.value = true
  timer = setTimeout(() => {
    refreshCount.value++
    refreshing.value = false
    timer = undefined
  }, 850)
}

onDetached(() => {
  if (timer !== undefined) {
    clearTimeout(timer)
  }
})
</script>

<template>
  <view class="pull-refresh-demo">
    <view class="pull-refresh-demo__toolbar">
      <text class="pull-refresh-demo__status" aria-live="polite">{{ refreshCount ? `已刷新 ${refreshCount} 次` : '在列表顶部下拉刷新' }}</text>
      <Md3eButton variant="text" :disabled="refreshing" @tap="refresh">刷新</Md3eButton>
    </view>
    <view class="pull-refresh-demo__panel">
      <Md3ePullToRefresh v-model="refreshing" :height="height || 216" :indicator="indicator || 'default'" @refresh="refresh">
        <view v-for="item in items" :key="item" class="pull-refresh-demo__item">{{ item }}</view>
      </Md3ePullToRefresh>
    </view>
  </view>
</template>

<style>
.pull-refresh-demo__toolbar {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.pull-refresh-demo__status {
  font-size: 13px;
  color: var(--md3e-color-on-surface-variant);
}

.pull-refresh-demo__panel {
  overflow: hidden;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 16px;
}

.pull-refresh-demo__item {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  min-height: 52px;
  padding: 12px 16px;
  font-size: 15px;
  color: var(--md3e-color-on-surface);
}

.pull-refresh-demo__item + .pull-refresh-demo__item {
  border-top: 1px solid var(--md3e-color-outline-variant);
}
</style>
