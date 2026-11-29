<script setup lang="ts">
import type { IconName } from '../../md3e'
import { ref } from 'wevu'
import { Md3eBadge, Md3eBadgedBox, Md3eButton, Md3eIcon } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'BadgedBox',
})

const examples: { icon: IconName, label: string, count: number | null, text: string }[] = [
  { icon: 'mail', label: '圆点', count: null, text: '' },
  { icon: 'notifications', label: '计数', count: 8, text: '' },
  { icon: 'inbox', label: '超出上限', count: 1200, text: '' },
  { icon: 'shopping_bag', label: '短文本', count: null, text: '新' },
]
const hasUnread = ref(true)
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">BadgedBox</text>
      <text class="component-demo__intro">在图标或按钮的右上角显示通知状态。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">徽标样式</text>
      <view class="badged-box-demo__examples">
        <view v-for="example in examples" :key="example.icon" class="badged-box-demo__example">
          <Md3eBadgedBox>
            <Md3eIcon :name="example.icon" />
            <template #badge>
              <Md3eBadge :count="example.count" :text="example.text" />
            </template>
          </Md3eBadgedBox>
          <text class="component-demo__note">{{ example.label }}</text>
        </view>
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">按钮锚点</text>
      <Md3eBadgedBox>
        <Md3eButton
          variant="tonal"
          :aria-label="hasUnread ? '消息，8 条未读' : '消息，没有未读'"
          @tap="hasUnread = !hasUnread"
        >
          消息
        </Md3eButton>
        <template #badge>
          <Md3eBadge v-if="hasUnread" :count="8" label="" />
        </template>
      </Md3eBadgedBox>
      <text class="component-demo__note">点按按钮切换未读状态。</text>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.badged-box-demo__examples {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.badged-box-demo__example {
  display: flex;
  flex: 1 0 56px;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  padding: 12px 0;
}
</style>
