<script setup lang="ts">
import type { TopAppBarScrollBehavior, TopAppBarVariant } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eIconButton, Md3eTopAppBar } from '../../md3e'

definePageJson({ navigationBarTitleText: 'TopAppBar' })

const variants: { variant: TopAppBarVariant, label: string, subtitle?: string, expandedTitle?: string }[] = [
  { variant: 'small', label: '最近文件' },
  { variant: 'center-aligned', label: '工作台' },
  { variant: 'medium-flexible', label: '文件夹', subtitle: '按名称排序' },
  { variant: 'large-flexible', label: '照片和视频' },
  { variant: 'two-rows', label: '联系人', expandedTitle: '通讯录', subtitle: '我的联系人' },
]
const behaviors: { value: TopAppBarScrollBehavior, label: string }[] = [
  { value: 'pinned', label: '固定' },
  { value: 'enter-always', label: '回滚即展开' },
  { value: 'exit-until-collapsed', label: '回到顶部展开' },
]
const messages = [
  '设计评审邀请',
  '本周日程',
  '组件交付清单',
  '首页改版反馈',
  '导航方案草稿',
  '图标资源更新',
  '交互动效评审',
  '下次会议安排',
]
const behavior = ref<TopAppBarScrollBehavior>('exit-until-collapsed')
const scrollTop = ref(0)
const lastAction = ref('请选择导航或操作按钮。')

function onScroll(event: WechatMiniprogram.CustomEvent<{ scrollTop: number }>) {
  scrollTop.value = event.detail.scrollTop
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__section">
      <text class="component-demo__heading">布局变体</text>
      <view v-for="item in variants" :key="item.variant" class="app-bar-demo__variant">
        <text class="component-demo__group-label">{{ item.variant }}</text>
        <Md3eTopAppBar :variant="item.variant" :title="item.label" :subtitle="item.subtitle" :expanded-title="item.expandedTitle ?? null">
          <template #navigation>
            <Md3eIconButton icon="menu" aria-label="打开导航" @tap="lastAction = '打开导航'" />
          </template>
          <template #actions>
            <Md3eIconButton icon="search" aria-label="搜索" @tap="lastAction = `搜索${item.label}`" />
            <Md3eIconButton icon="more_vert" aria-label="更多选项" @tap="lastAction = `${item.label}的更多选项`" />
          </template>
        </Md3eTopAppBar>
      </view>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section md3e-theme--dark app-bar-demo__dark">
      <text class="component-demo__heading">滚动联动</text>
      <view class="component-demo__row">
        <Md3eButton
          v-for="item in behaviors"
          :key="item.value"
          :variant="behavior === item.value ? 'tonal' : 'text'"
          size="xs"
          @tap="behavior = item.value"
        >
          {{ item.label }}
        </Md3eButton>
      </view>
      <view class="app-bar-demo__frame">
        <Md3eTopAppBar
          variant="large-flexible"
          title="收件箱"
          subtitle="8 条消息"
          :scroll-behavior="behavior"
          :scroll-top="scrollTop"
        >
          <template #navigation>
            <Md3eIconButton icon="inbox" aria-label="收件箱" />
          </template>
        </Md3eTopAppBar>
        <scroll-view class="app-bar-demo__scroll" scroll-y @scroll="onScroll">
          <view v-for="message in messages" :key="message" class="app-bar-demo__message">{{ message }}</view>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.app-bar-demo__variant + .app-bar-demo__variant {
  margin-top: 12px;
}

.app-bar-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}

.app-bar-demo__frame {
  display: flex;
  flex-direction: column;
  height: 336px;
  margin-top: 8px;
  overflow: hidden;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 16px;
}

.app-bar-demo__scroll {
  flex: 1;
  height: 0;
}

.app-bar-demo__message {
  padding: 14px 16px;
  font-size: 14px;
  line-height: 22px;
  border-bottom: 1px solid var(--md3e-color-outline-variant);
}
</style>
