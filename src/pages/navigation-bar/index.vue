<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eNavigationBar, Md3eShortNavigationBar, Md3eSwitch } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Navigation Bar' })

const items: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'explore', icon: 'explore', label: '发现' },
  { key: 'favorite', icon: 'favorite', label: '收藏', badge: true },
  { key: 'person', icon: 'person', label: '我的', badge: 12, badgeLabel: '12 条未读消息' },
]
const descriptions: Record<string, string> = {
  home: '在这里查看为你推荐的内容。',
  explore: '在这里发现新的主题与灵感。',
  favorite: '在这里查看你收藏的内容。',
  person: '在这里管理个人信息和消息。',
}
const selected = ref<NavigationKey>('home')
const current = computed(() => items.find(item => item.key === selected.value))
const description = computed(() => descriptions[String(selected.value)])
const changes = ref(0)
const actions = ref(0)
const lastAction = ref('尚未点击')
function onAction(key: NavigationKey) {
  actions.value++
  lastAction.value = items.find(item => item.key === key)?.label || String(key)
}

const horizontalItems: NavigationDestination[] = [
  { key: 'mail', icon: 'mail', label: '邮件', badge: 8 },
  { key: 'search', icon: 'search', label: '搜索' },
]
const horizontal = ref<NavigationKey>('mail')
const independent = ref<NavigationKey>('search')
const disabled = ref(false)
const disabledItems: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '消息' },
  { key: 'lock', icon: 'lock', label: '未开放', disabled: true },
]
const disabledChoice = ref<NavigationKey>('home')
const badgeItems: NavigationDestination[] = [
  { key: 'dot', icon: 'home', label: '圆点', badge: true },
  { key: 'zero', icon: 'mail', label: '零值', badge: 0 },
  { key: 'count', icon: 'notifications', label: '计数', badge: 12 },
  { key: 'max', icon: 'favorite', label: '上限', badge: 1200 },
  { key: 'text', icon: 'person', label: '文字', badge: '新', badgeLabel: '有新功能' },
]
const badgeChoice = ref<NavigationKey>('count')
const iconItems: NavigationDestination[] = items.map(item => ({ ...item, labelHidden: true }))
const iconChoice = ref<NavigationKey>('home')
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Navigation Bar</text>
      <text class="component-demo__intro">在主要目的地之间切换，使用选中指示器、图标和徽标表达当前位置。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">ShortNavigationBar · 64px</text>
      <view class="navigation-demo__preview">
        <view class="navigation-demo__content">
          <text class="navigation-demo__title">{{ current?.label }}</text>
          <text class="component-demo__note">{{ description }}</text>
        </view>
        <Md3eShortNavigationBar v-model="selected" :items="items" :safe-area="false" aria-label="短导航示例" @selection-change="changes++" @action="onAction" />
      </view>
      <text class="component-demo__note">选中变化 {{ changes }} 次 · 点击 {{ actions }} 次 · 最近点击：{{ lastAction }}</text>
      <text class="component-demo__note">再次点击当前项仍触发 action，可用于回到顶部。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">横向图标与标签</text>
      <view class="navigation-demo__preview">
        <Md3eShortNavigationBar v-model="horizontal" :items="horizontalItems" layout="horizontal" :safe-area="false" aria-label="横向导航示例" />
      </view>
      <text class="component-demo__note">当前：{{ horizontal === 'mail' ? '邮件' : '搜索' }}。40px 胶囊，图标在文字前，条目居中。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">NavigationBar · 80px</text>
      <view class="navigation-demo__preview">
        <Md3eNavigationBar v-model="selected" :items="items" :safe-area="false" aria-label="标准导航示例" @selection-change="changes++" @action="onAction" />
      </view>
      <text class="component-demo__note">与上方短导航共用选中值：{{ current?.label }}。此处点击也会更新上方内容和事件计数。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">默认值与独立状态</text>
      <view class="navigation-demo__preview">
        <Md3eShortNavigationBar :items="horizontalItems" default-value="search" :safe-area="false" aria-label="独立导航示例" @selection-change="independent = $event" />
      </view>
      <text class="component-demo__note">当前：{{ independent === 'mail' ? '邮件' : '搜索' }}。组件自行保存选择，各导航栏互不影响。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">禁用</text>
      <Md3eSwitch v-model="disabled" label="禁用整个导航栏" />
      <view class="navigation-demo__preview">
        <Md3eShortNavigationBar v-model="disabledChoice" :items="disabledItems" :disabled="disabled" :safe-area="false" aria-label="禁用导航示例" />
      </view>
      <text class="component-demo__note">当前：{{ disabledChoice === 'home' ? '首页' : '消息' }}。未开放的目的地始终禁用。</text>
      <view class="navigation-demo__preview navigation-demo__spaced">
        <Md3eShortNavigationBar :items="horizontalItems" default-value="mail" layout="horizontal" disabled :safe-area="false" aria-label="禁用横向导航示例" />
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">徽标</text>
      <view class="navigation-demo__preview">
        <Md3eShortNavigationBar v-model="badgeChoice" :items="badgeItems" :safe-area="false" aria-label="徽标导航示例" />
      </view>
      <text class="component-demo__note">支持圆点、0、数量、999+ 和短文字；选中后保留徽标，由业务决定何时清除。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">仅图标</text>
      <view class="navigation-demo__preview">
        <Md3eShortNavigationBar v-model="iconChoice" :items="iconItems" :safe-area="false" aria-label="仅图标导航示例" />
      </view>
      <text class="component-demo__note">当前：{{ items.find(item => item.key === iconChoice)?.label }}。隐藏可见标签时，仍保留完整的读屏名称。</text>
    </view>

    <view class="component-demo__section md3e-theme--dark navigation-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <view class="navigation-demo__preview">
        <Md3eShortNavigationBar :items="items" default-value="favorite" :safe-area="false" aria-label="深色短导航示例" />
        <Md3eNavigationBar :items="disabledItems" default-value="mail" :safe-area="false" aria-label="深色标准导航示例" />
      </view>
      <text class="component-demo__note">页面示例关闭底部安全区；用作页面底部导航时，默认会为安全区预留空间。</text>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.navigation-demo__preview {
  overflow: hidden;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 16px;
}

.navigation-demo__content {
  min-height: 72px;
  padding: 20px 16px;
}

.navigation-demo__title {
  font-size: 20px;
  font-weight: 500;
  line-height: 28px;
}

.navigation-demo__spaced {
  margin-top: 12px;
}

.navigation-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
