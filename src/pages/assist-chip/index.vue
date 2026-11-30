<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eAssistChip, Md3eChipSet } from '../../md3e'

definePageJson({ navigationBarTitleText: 'AssistChip' })
const action = ref('点击标签执行操作')
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">AssistChip</text>
      <text class="component-demo__intro">提供与当前内容相关的快捷操作。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">描边与阴影</text>
      <Md3eChipSet aria-label="快捷操作">
        <Md3eAssistChip leading-icon="event" @tap="action = '已添加到日历'">添加到日历</Md3eAssistChip>
        <Md3eAssistChip variant="elevated" leading-icon="bookmark" @tap="action = '已保存'">保存</Md3eAssistChip>
        <Md3eAssistChip @tap="action = '已分享'">分享</Md3eAssistChip>
      </Md3eChipSet>
      <text class="component-demo__note">{{ action }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">图标和标签</text>
      <Md3eChipSet aria-label="常用工具">
        <Md3eAssistChip label="设置" leading-icon="settings" />
        <Md3eAssistChip label="查看路线" leading-icon="map" trailing-icon="arrow_forward" />
        <Md3eAssistChip label="展开详情" trailing-icon="expand_more" />
      </Md3eChipSet>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">禁用</text>
      <Md3eChipSet aria-label="不可用操作">
        <Md3eAssistChip disabled leading-icon="event">添加到日历</Md3eAssistChip>
        <Md3eAssistChip disabled variant="elevated" leading-icon="bookmark">保存</Md3eAssistChip>
      </Md3eChipSet>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">横向滚动 ChipSet</text>
      <Md3eChipSet single-line aria-label="横向快捷操作">
        <Md3eAssistChip leading-icon="event">添加到日历</Md3eAssistChip>
        <Md3eAssistChip leading-icon="map">查看路线</Md3eAssistChip>
        <Md3eAssistChip leading-icon="share">分享给朋友</Md3eAssistChip>
        <Md3eAssistChip leading-icon="bookmark">保存至收藏</Md3eAssistChip>
      </Md3eChipSet>
    </view>

    <view class="component-demo__section assist-chip-demo__dark md3e-theme--dark">
      <text class="component-demo__heading">深色主题</text>
      <Md3eChipSet aria-label="深色快捷操作">
        <Md3eAssistChip leading-icon="event">日程</Md3eAssistChip>
        <Md3eAssistChip variant="elevated" leading-icon="favorite">收藏</Md3eAssistChip>
        <Md3eAssistChip disabled>不可用</Md3eAssistChip>
      </Md3eChipSet>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.assist-chip-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
