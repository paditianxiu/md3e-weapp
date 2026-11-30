<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eButton, Md3eFab, Md3eIconButton, Md3eModalWideNavigationRail, Md3eNavigationRail, Md3eSwitch, Md3eWideNavigationRail } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Navigation Rail' })

const items: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '收件箱', badge: 12, badgeLabel: '12 条未读消息' },
  { key: 'favorite', icon: 'favorite', label: '收藏', badge: true },
  { key: 'settings', icon: 'settings', label: '设置', disabled: true },
]
const selected = ref<NavigationKey>('home')
const current = computed(() => items.find(item => item.key === selected.value)?.label || '未选择')
const expanded = ref(false)
const disabled = ref(false)
const modalExpanded = ref(false)
const hiddenExpanded = ref(false)
const hiddenSelection = ref<NavigationKey>(0)
const dismissOnScrim = ref(true)
const rtl = ref(false)
const changes = ref(0)
const actions = ref(0)
const lastAction = ref('尚未点击')
const lastDismiss = ref('尚未关闭')
const longItems: NavigationDestination[] = Array.from({ length: 16 }, (_, key) => ({
  key,
  icon: key % 2 === 0 ? 'mail' : 'folder',
  label: key === 0 ? '全部邮件' : `项目文件夹 ${key}`,
  badge: key === 0 ? 1200 : key === 1 ? '新' : null,
  disabled: key === 3,
}))
const iconItems: NavigationDestination[] = items.map(item => ({ ...item, labelHidden: true }))
function onAction(key: NavigationKey) {
  actions.value++
  lastAction.value = items.find(item => item.key === key)?.label || String(key)
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Navigation Rail</text>
      <text class="component-demo__intro">在页面侧边切换主要目的地，支持收起、展开和模态导航。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">WideNavigationRail</text>
      <Md3eSwitch v-model="expanded" label="展开导航轨道" />
      <Md3eSwitch v-model="disabled" label="禁用目的地" />
      <view class="rail-demo__frame">
        <Md3eWideNavigationRail v-model="selected" :items="items" :expanded="expanded" :disabled="disabled" :safe-area="false" aria-label="可展开侧边导航" @selection-change="changes++" @action="onAction">
          <template #header>
            <Md3eIconButton :icon="expanded ? 'menu_open' : 'menu'" :aria-label="expanded ? '收起导航' : '展开导航'" @tap="expanded = !expanded" />
          </template>
        </Md3eWideNavigationRail>
        <view class="rail-demo__body"><text class="rail-demo__title">{{ current }}</text><text class="component-demo__note">当前页面内容</text></view>
      </view>
      <text class="component-demo__note">收起宽 96px，展开默认 220px。点击 {{ actions }} 次，选中变化 {{ changes }} 次；最近操作：{{ lastAction }}。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">ModalWideNavigationRail</text>
      <view class="rail-demo__frame">
        <Md3eModalWideNavigationRail v-model="selected" v-model:expanded="modalExpanded" :items="items" :safe-area="false" aria-label="邮件导航" dialog-label="邮件导航菜单" @selection-change="changes++" @action="onAction" @dismiss="lastDismiss = $event">
          <template #header>
            <Md3eIconButton :icon="modalExpanded ? 'menu_open' : 'menu'" :aria-label="modalExpanded ? '收起导航菜单' : '展开导航菜单'" @tap="modalExpanded = !modalExpanded" />
          </template>
        </Md3eModalWideNavigationRail>
        <view class="rail-demo__body">
          <text class="rail-demo__title">{{ current }}</text>
          <text class="component-demo__note">展开时覆盖页面，收起后保留侧栏。</text>
        </view>
      </view>
      <text class="component-demo__note">默认选中后保持打开。关闭原因：{{ lastDismiss }}。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">隐藏收起态与长列表</text>
      <Md3eSwitch v-model="dismissOnScrim" label="允许点击遮罩关闭" />
      <Md3eSwitch v-model="rtl" label="从右侧展开" />
      <Md3eButton @tap="hiddenExpanded = true">打开导航菜单</Md3eButton>
      <Md3eModalWideNavigationRail v-model="hiddenSelection" v-model:expanded="hiddenExpanded" :items="longItems" hide-on-collapse close-on-select :expanded-width="280" :direction="rtl ? 'rtl' : 'ltr'" :dismiss-on-scrim="dismissOnScrim" dialog-label="项目文件夹导航" @dismiss="lastDismiss = $event">
        <template #header><Md3eIconButton icon="close" aria-label="关闭文件夹导航" @tap="hiddenExpanded = false" /></template>
      </Md3eModalWideNavigationRail>
      <text class="component-demo__note">当前：{{ hiddenSelection === 0 ? '全部邮件' : `项目文件夹 ${hiddenSelection}` }}。长内容可以滚动，选中后关闭；收起时不占侧栏空间。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">NavigationRail · 80px</text>
      <view class="rail-demo__frame rail-demo__frame--legacy">
        <Md3eNavigationRail v-model="selected" :items="items" :safe-area="false" aria-label="标准侧边导航" @selection-change="changes++" @action="onAction">
          <template #header><Md3eFab icon="add" aria-label="新建项目" @tap="lastAction = '新建项目'" /></template>
        </Md3eNavigationRail>
        <view class="rail-demo__body"><text class="rail-demo__title">{{ current }}</text><text class="component-demo__note">固定窄轨道，顶部插槽可放置 FAB。</text></view>
      </view>
    </view>

    <view class="component-demo__section md3e-theme--dark rail-demo__dark">
      <text class="component-demo__heading">仅图标与深色主题</text>
      <view class="rail-demo__frame rail-demo__frame--icons">
        <Md3eNavigationRail :items="iconItems" default-value="mail" :safe-area="false" aria-label="深色仅图标导航" />
        <view class="rail-demo__body"><text class="component-demo__note">56px 圆形选中区域；隐藏可见标签后，仍保留目的地和徽标的读屏名称。</text></view>
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.rail-demo__frame {
  display: flex;
  min-height: 416px;
  margin-top: 8px;
  overflow: hidden;
  background: var(--md3e-color-surface-container-low);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 16px;
}

.rail-demo__frame--legacy {
  min-height: 320px;
}

.rail-demo__frame--icons {
  min-height: 260px;
}

.rail-demo__body {
  flex: 1;
  min-width: 0;
  padding: 16px 12px;
}

.rail-demo__title {
  font-size: 18px;
  font-weight: 500;
  line-height: 26px;
}

.rail-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
