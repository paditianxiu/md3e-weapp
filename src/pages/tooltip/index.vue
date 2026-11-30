<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eIconButton, Md3ePlainTooltip, Md3eRichTooltip, Md3eTooltipTrigger } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Tooltip' })

const permissionOpen = ref(false)
const requested = ref(false)
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Tooltip</text>
      <text class="component-demo__intro">为按钮补充简短说明，或提供带操作的上下文提示。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">PlainTooltip</text>
      <view class="component-demo__row">
        <Md3eTooltipTrigger>
          <template #trigger><Md3eIconButton icon="favorite" aria-label="收藏" /></template>
          <Md3ePlainTooltip>加入收藏</Md3ePlainTooltip>
        </Md3eTooltipTrigger>
        <Md3eTooltipTrigger position="end">
          <template #trigger><Md3eIconButton icon="download" aria-label="下载" /></template>
          <Md3ePlainTooltip text="保存到本地" caret />
        </Md3eTooltipTrigger>
      </view>
      <text class="component-demo__note">长按图标，提示显示后自动关闭。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">RichTooltip</text>
      <Md3eTooltipTrigger v-model="permissionOpen" trigger="tap" position="below" persistent>
        <template #trigger><Md3eButton variant="tonal">权限说明</Md3eButton></template>
        <Md3eRichTooltip subhead="管理权限" action-label="申请访问" caret @action="requested = true">
          访问共享文件前，请先向管理员申请权限。
        </Md3eRichTooltip>
      </Md3eTooltipTrigger>
      <text class="component-demo__note">{{ requested ? '已发出访问申请。' : '点击按钮打开提示，再点空白处或操作按钮关闭。' }}</text>
    </view>

    <view class="component-demo__section md3e-theme--dark tooltip-demo__dark">
      <text class="component-demo__heading">深色主题与边缘定位</text>
      <view class="tooltip-demo__edges">
        <Md3eTooltipTrigger position="left" trigger="tap">
          <template #trigger><Md3eIconButton icon="info" aria-label="左侧信息" /></template>
          <Md3ePlainTooltip text="空间不足时翻到另一侧" caret />
        </Md3eTooltipTrigger>
        <Md3eTooltipTrigger position="right" trigger="tap">
          <template #trigger><Md3eIconButton icon="info" aria-label="右侧信息" /></template>
          <Md3eRichTooltip subhead="边缘对齐" text="提示靠近锚点并保持在屏幕内。" caret />
        </Md3eTooltipTrigger>
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.tooltip-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}

.tooltip-demo__edges {
  display: flex;
  justify-content: space-between;
}
</style>
