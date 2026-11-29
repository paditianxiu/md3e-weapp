<script setup lang="ts">
import type { CardVariant, IconName } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eCard, Md3eIcon } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'Card',
})

const variants: { variant: CardVariant, title: string, description: string, icon: IconName }[] = [
  { variant: 'filled', title: 'Filled', description: '填充背景', icon: 'circle' },
  { variant: 'elevated', title: 'Elevated', description: '一级阴影', icon: 'layers' },
  { variant: 'outlined', title: 'Outlined', description: '细描边', icon: 'crop_square' },
]
const openCount = ref(0)
const saved = ref(false)
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Card</text>
      <text class="component-demo__intro">把相关内容和操作组织在同一张卡片里。</text>
    </view>

    <view class="card-demo__section">
      <text class="component-demo__heading">外观</text>
      <view class="card-demo__stack">
        <Md3eCard v-for="example in variants" :key="example.variant" :variant="example.variant">
          <view class="card-demo__body">
            <Md3eIcon :name="example.icon" class="card-demo__icon" />
            <view>
              <text class="card-demo__title">{{ example.title }}</text>
              <text class="component-demo__note">{{ example.description }}</text>
            </view>
          </view>
        </Md3eCard>
      </view>
    </view>

    <view class="card-demo__section">
      <text class="component-demo__heading">交互</text>
      <view class="card-demo__stack">
        <Md3eCard interactive aria-label="打开旅行计划" @action="openCount += 1">
          <view class="card-demo__body">
            <Md3eIcon name="map" class="card-demo__icon" />
            <view>
              <text class="card-demo__title">旅行计划</text>
              <text class="component-demo__note">打开了 {{ openCount }} 次</text>
            </view>
          </view>
          <template #actions>
            <view class="card-demo__actions">
              <Md3eButton variant="text" @tap="saved = !saved">
                <template #icon>
                  <Md3eIcon name="bookmark" :fill="saved" />
                </template>
                {{ saved ? '已收藏' : '收藏' }}
              </Md3eButton>
            </view>
          </template>
        </Md3eCard>

        <Md3eCard variant="outlined" interactive disabled aria-label="打开归档计划">
          <view class="card-demo__body">
            <Md3eIcon name="archive" class="card-demo__icon" />
            <view>
              <text class="card-demo__title">归档计划</text>
              <text class="component-demo__note">主操作已禁用</text>
            </view>
          </view>
        </Md3eCard>
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.card-demo__section {
  margin-top: 20px;
}

.card-demo__stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-demo__body {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
}

.card-demo__icon {
  flex: none;
  color: var(--md3e-color-primary);
}

.card-demo__title {
  display: block;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}

.card-demo__body .component-demo__note {
  margin-top: 0;
}

.card-demo__actions {
  padding: 0 8px 4px;
}
</style>
