<script setup lang="ts">
import { Md3eDivider } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'Divider',
})

const horizontalExamples = [
  { label: '通栏', insetClass: '' },
  { label: '起始侧缩进', insetClass: 'divider-demo__inset-start' },
  { label: '两侧缩进', insetClass: 'divider-demo__inset-both' },
]
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Divider</text>
      <text class="component-demo__intro">用细线划分相关内容，支持横向和纵向布局。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">横向分隔</text>
      <view v-for="example in horizontalExamples" :key="example.label" class="component-demo__group-example">
        <text class="component-demo__group-label">{{ example.label }}</text>
        <view class="divider-demo__list">
          <text class="divider-demo__item">个人资料</text>
          <view :class="example.insetClass">
            <Md3eDivider />
          </view>
          <text class="divider-demo__item">通知设置</text>
        </view>
      </view>
      <text class="component-demo__note">默认厚度为 1px。缩进由外层容器的 margin 控制。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">纵向分隔</text>
      <view class="divider-demo__row">
        <text>日视图</text>
        <Md3eDivider orientation="vertical" />
        <text>周视图</text>
        <Md3eDivider orientation="vertical" />
        <text>月视图</text>
      </view>
      <text class="component-demo__note">在横向 flex 容器中，分隔线自动拉伸至行高。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">自定义颜色和厚度</text>
      <view class="divider-demo__custom">
        <text class="divider-demo__item">主题主色</text>
        <Md3eDivider aria-label="自定义分隔线" />
        <text class="divider-demo__item">2px 分隔线</text>
        <view class="divider-demo__row">
          <text>左侧</text>
          <Md3eDivider orientation="vertical" />
          <text>右侧</text>
        </view>
      </view>
    </view>

    <view class="component-demo__section md3e-theme--dark divider-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <text class="divider-demo__item">文件与媒体</text>
      <Md3eDivider />
      <text class="divider-demo__item">存储与备份</text>
      <view class="divider-demo__row">
        <text>本地</text>
        <Md3eDivider orientation="vertical" />
        <text>云端</text>
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.divider-demo__list {
  overflow: hidden;
  background: var(--md3e-color-surface);
  border-radius: 12px;
}

.divider-demo__item {
  display: block;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 24px;
}

.divider-demo__inset-start {
  margin-inline-start: 16px;
}

.divider-demo__inset-both {
  margin-inline: 16px;
}

.divider-demo__row {
  box-sizing: border-box;
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-evenly;
  min-height: 64px;
  padding: 12px 0;
  font-size: 14px;
  line-height: 24px;
}

.divider-demo__custom {
  --md3e-divider-color: var(--md3e-color-primary);
  --md3e-divider-thickness: 2px;
}

.divider-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
