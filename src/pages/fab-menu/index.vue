<script setup lang="ts">
import type { FabMenuItem } from '../../md3e'
import { ref } from 'wevu'
import { Md3eFabMenu, Md3eSwitch } from '../../md3e'

definePageJson({ navigationBarTitleText: 'FabMenu' })

const createActions: FabMenuItem[] = [
  { key: 'note', label: '新建笔记', icon: 'edit' },
  { key: 'photo', label: '添加照片', icon: 'photo' },
  { key: 'folder', label: '新建文件夹', icon: 'create_new_folder' },
]
const shareActions: FabMenuItem[] = [
  { key: 'mail', label: '发送邮件', icon: 'mail' },
  { key: 'link', label: '复制链接', icon: 'link', disabled: true },
]
const shareOpen = ref(false)
const dim = ref(true)
const lastAction = ref('点击加号选择操作。')

function onSelect(item: FabMenuItem) {
  lastAction.value = `已选择「${item.label}」`
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">FabMenu</text>
      <text class="component-demo__intro">从一个悬浮按钮展开一组相关操作。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">新建</text>
      <Md3eSwitch v-model="dim" label="显示遮罩" />
      <view class="fab-menu-demo__stage">
        <view class="fab-menu-demo__anchor">
          <Md3eFabMenu :items="createActions" :scrim="dim" aria-label="新建" @select="onSelect" />
        </view>
      </view>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section md3e-theme--dark fab-menu-demo__dark">
      <text class="component-demo__heading">分享</text>
      <view class="fab-menu-demo__stage fab-menu-demo__stage--short">
        <view class="fab-menu-demo__anchor fab-menu-demo__anchor--center">
          <Md3eFabMenu
            v-model="shareOpen"
            :items="shareActions"
            size="medium"
            color="tertiary"
            align="center"
            icon="share"
            aria-label="分享"
            @select="onSelect"
          />
        </view>
      </view>
      <text class="component-demo__note">{{ shareOpen ? '分享菜单已展开' : lastAction }}</text>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.fab-menu-demo__stage {
  position: relative;
  height: 272px;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 24px;
}

.fab-menu-demo__stage--short {
  height: 234px;
}

.fab-menu-demo__anchor {
  position: absolute;
  right: 16px;
  bottom: 16px;
  display: flex;
}

.fab-menu-demo__anchor--center {
  right: 0;
  left: 0;
  justify-content: center;
}

.fab-menu-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
