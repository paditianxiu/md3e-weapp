<script setup lang="ts">
import type { ExtendedFabSize, FabColor, FabSize } from '../../md3e'
import { ref } from 'wevu'
import { Md3eExtendedFab, Md3eFab, Md3eSwitch } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'Fab / ExtendedFab',
})

const colors: FabColor[] = ['primary-container', 'secondary-container', 'tertiary-container', 'primary', 'secondary', 'tertiary']
const fabSizes: { value: FabSize, label: string, height: number }[] = [
  { value: 'baseline', label: 'Baseline', height: 56 },
  { value: 'medium', label: 'Medium', height: 80 },
  { value: 'large', label: 'Large', height: 96 },
]
const extendedSizes: { value: ExtendedFabSize, height: number }[] = [
  { value: 'small', height: 56 },
  { value: 'medium', height: 80 },
  { value: 'large', height: 96 },
]
const expanded = ref(true)
const scrollExpanded = ref(true)
const lastAction = ref('点按悬浮操作按钮试试')
let previousScrollTop = 0

function onScroll(event: WechatMiniprogram.CustomEvent<{ scrollTop: number }>) {
  const offset = event.detail.scrollTop
  if (offset === previousScrollTop) {
    return
  }
  scrollExpanded.value = offset <= 8 || offset < previousScrollTop
  previousScrollTop = offset
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Fab</text>
      <text class="component-demo__intro">突出页面的主要操作，支持图标和带文字的悬浮操作按钮。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">Fab 尺寸</text>
      <view v-for="item in fabSizes" :key="item.value" class="fab-demo__size-row">
        <view class="fab-demo__size-label">
          <text>{{ item.label }}</text>
          <text class="component-demo__note">{{ item.height }}px</text>
        </view>
        <Md3eFab :size="item.value" aria-label="新建文件" @tap="lastAction = `新建文件：${item.label}`" />
      </view>
      <view class="fab-demo__size-row">
        <view class="fab-demo__size-label">
          <text>Small</text>
          <text class="component-demo__note">40px 兼容尺寸</text>
        </view>
        <Md3eFab size="small" icon="edit" aria-label="编辑文件" @tap="lastAction = '编辑文件'" />
      </view>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">六种配色</text>
      <view v-for="color in colors" :key="color" class="component-demo__group-example">
        <text class="component-demo__group-label">{{ color }}</text>
        <view class="fab-demo__row">
          <Md3eFab :color="color" icon="edit" aria-label="撰写消息" @tap="lastAction = `撰写消息：${color}`" />
          <Md3eExtendedFab :color="color" icon="edit" label="撰写消息" @tap="lastAction = `撰写消息：${color}`" />
        </view>
      </view>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">ExtendedFab 尺寸</text>
      <view v-for="item in extendedSizes" :key="item.value" class="component-demo__group-example">
        <text class="component-demo__group-label">{{ item.value }} · {{ item.height }}px</text>
        <view class="fab-demo__row">
          <Md3eExtendedFab :size="item.value" icon="add" label="新建" @tap="lastAction = `新建：${item.value}`" />
          <Md3eExtendedFab :size="item.value" color="secondary-container" label="保存" @tap="lastAction = '保存草稿'" />
        </view>
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">展开与收起</text>
      <Md3eSwitch v-model="expanded" label="展开文字标签" />
      <view v-for="item in extendedSizes" :key="item.value" class="fab-demo__expand-row">
        <Md3eExtendedFab
          :size="item.value"
          :is-expanded="expanded"
          color="tertiary-container"
          icon="edit"
          label="撰写消息"
          @tap="lastAction = '撰写消息'"
        />
      </view>
      <text class="component-demo__note">收起后保留操作名称。纯文字按钮始终保持展开。</text>
      <Md3eExtendedFab :is-expanded="expanded" label="保存草稿" @tap="lastAction = '保存草稿'" />
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">随内容滚动收起</text>
      <view class="fab-demo__viewport">
        <scroll-view class="fab-demo__scroll" scroll-y @scroll="onScroll">
          <view v-for="index in 12" :key="index" class="fab-demo__list-item">
            <text>旅行记录 {{ index }}</text>
            <text class="component-demo__note">记录途中的风景与心情</text>
          </view>
          <view class="fab-demo__scroll-spacer" />
        </scroll-view>
        <view class="fab-demo__floating">
          <Md3eExtendedFab
            :is-expanded="scrollExpanded"
            icon="add"
            label="添加记录"
            @tap="lastAction = '添加旅行记录'"
          />
        </view>
      </view>
      <text class="component-demo__note">列表向下滚动时收起，向上滚动或回到顶部时展开。</text>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section md3e-theme--dark fab-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <view class="fab-demo__row">
        <Md3eFab v-for="color in colors" :key="color" :color="color" icon="add" aria-label="新建文件" @tap="lastAction = '新建文件'" />
        <Md3eExtendedFab icon="edit" label="撰写消息" @tap="lastAction = '撰写消息'" />
        <Md3eExtendedFab color="tertiary" icon="save" label="保存" @tap="lastAction = '保存草稿'" />
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.fab-demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  padding: 8px 0 12px;
}

.fab-demo__size-row {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 12px 0;
}

.fab-demo__size-label {
  flex: 0 0 100px;
  font-size: 14px;
  line-height: 20px;
}

.fab-demo__expand-row {
  padding: 12px 0;
}

.fab-demo__viewport {
  position: relative;
  overflow: hidden;
  background: var(--md3e-color-surface);
  border-radius: 16px;
}

.fab-demo__scroll {
  height: 260px;
}

.fab-demo__list-item {
  padding: 16px;
  font-size: 14px;
  line-height: 24px;
  border-bottom: 1px solid var(--md3e-color-outline-variant);
}

.fab-demo__scroll-spacer {
  height: 88px;
}

.fab-demo__floating {
  position: absolute;
  inset-inline-end: 16px;
  bottom: 16px;
}

.fab-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
