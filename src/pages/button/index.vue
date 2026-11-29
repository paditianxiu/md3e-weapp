<script setup lang="ts">
import type { ButtonSize, ButtonVariant } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eIcon } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'Button',
})

const variants: { value: ButtonVariant, label: string }[] = [
  { value: 'filled', label: 'Filled' },
  { value: 'tonal', label: 'Tonal' },
  { value: 'elevated', label: 'Elevated' },
  { value: 'outlined', label: 'Outlined' },
  { value: 'text', label: 'Text' },
]

const sizes: { value: ButtonSize, label: string, height: number }[] = [
  { value: 'xs', label: 'XS', height: 32 },
  { value: 's', label: 'S', height: 40 },
  { value: 'm', label: 'M', height: 56 },
  { value: 'l', label: 'L', height: 96 },
  { value: 'xl', label: 'XL', height: 136 },
]

const lastAction = ref('点按按钮试试')
const saved = ref(false)
const pinned = ref(true)
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Button</text>
      <text class="component-demo__intro">点按按钮，查看不同外观、尺寸和切换状态。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">外观</text>
      <view class="component-demo__row">
        <Md3eButton
          v-for="item in variants"
          :key="item.value"
          :variant="item.value"
          @tap="lastAction = `已点按 ${item.label}`"
        >
          {{ item.label }}
        </Md3eButton>
      </view>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">尺寸</text>
      <view v-for="item in sizes" :key="item.value" class="component-demo__size-row">
        <view class="component-demo__size-label">
          <text>{{ item.label }}</text>
          <text class="component-demo__note">{{ item.height }} px</text>
        </view>
        <Md3eButton :size="item.value" variant="tonal" @tap="lastAction = `已点按 ${item.label}`">
          <template #icon>
            <Md3eIcon name="add" />
          </template>
          新建
        </Md3eButton>
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">形状与状态</text>
      <view class="component-demo__row">
        <Md3eButton shape="square" @tap="lastAction = '已点按方形按钮'">
          方形
        </Md3eButton>
        <Md3eButton variant="elevated" disabled>
          禁用
        </Md3eButton>
        <Md3eButton variant="outlined" disabled>
          禁用描边
        </Md3eButton>
      </view>
      <view class="component-demo__row">
        <Md3eButton v-model:selected="saved" variant="tonal" aria-label="收藏">
          <template #icon>
            <Md3eIcon name="favorite" :fill="saved" />
          </template>
          {{ saved ? '已收藏' : '收藏' }}
        </Md3eButton>
        <Md3eButton v-model:selected="pinned" variant="outlined" shape="square" aria-label="置顶">
          {{ pinned ? '已置顶' : '置顶' }}
        </Md3eButton>
      </view>
      <text class="component-demo__note">切换按钮会在圆形和方形之间变换。</text>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
