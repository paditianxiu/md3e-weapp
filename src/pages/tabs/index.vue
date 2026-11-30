<script setup lang="ts">
import type { TabValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eTab, Md3eTabPanel, Md3eTabs } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Tabs' })

const travel = ref<TabValue>('flights')
const tripNotes = ref(0)
const library = [
  { value: 'all', label: '全部', icon: 'apps', description: '查看媒体库中的所有文件。' },
  { value: 'photos', label: '照片', icon: 'photo', description: '查看已保存的照片。' },
  { value: 'videos', label: '视频', icon: 'movie', description: '查看已保存的视频。' },
  { value: 'music', label: '音乐', icon: 'music_note', description: '查看下载的音乐。' },
  { value: 'books', label: '书籍', icon: 'menu_book', description: '查看加入书架的书籍。' },
  { value: 'files', label: '文档', icon: 'description', description: '查看已下载的文档。' },
] as const
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Tabs</text>
      <text class="component-demo__intro">在同一页面内切换一组相关内容。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">主标签</text>
      <Md3eTabs v-model="travel" aria-label="旅行">
        <template #tabs>
          <Md3eTab value="flights" label="航班" icon="flight" />
          <Md3eTab value="trips" label="行程" icon="luggage" :badge="3" />
          <Md3eTab value="explore" label="探索" icon="explore" />
        </template>
        <Md3eTabPanel value="flights"><view class="tabs-demo__panel">暂时没有即将出发的航班。</view></Md3eTabPanel>
        <Md3eTabPanel value="trips">
          <view class="tabs-demo__panel">
            <text>已规划三段行程，已添加 {{ tripNotes }} 条备注。</text>
            <Md3eButton variant="text" @tap="tripNotes++">添加备注</Md3eButton>
          </view>
        </Md3eTabPanel>
        <Md3eTabPanel value="explore"><view class="tabs-demo__panel">发现适合下一次旅行的目的地。</view></Md3eTabPanel>
      </Md3eTabs>
      <Md3eButton variant="text" @tap="travel = 'trips'">切换到行程</Md3eButton>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">次标签</text>
      <Md3eTabs variant="secondary" aria-label="行程详情">
        <template #tabs>
          <Md3eTab value="overview">总览</Md3eTab>
          <Md3eTab value="schedule" label="日程" />
          <Md3eTab value="tickets" label="门票" disabled />
        </template>
        <Md3eTabPanel value="overview"><view class="tabs-demo__panel">在山间度过五天。</view></Md3eTabPanel>
        <Md3eTabPanel value="schedule"><view class="tabs-demo__panel">第一天抵达后入住营地。</view></Md3eTabPanel>
        <Md3eTabPanel value="tickets"><view class="tabs-demo__panel">门票尚未开售。</view></Md3eTabPanel>
      </Md3eTabs>
    </view>

    <view class="component-demo__section md3e-theme--dark tabs-demo__dark">
      <text class="component-demo__heading">横向滚动</text>
      <Md3eTabs scrollable default-value="photos" icon-position="leading" aria-label="媒体库">
        <template #tabs>
          <Md3eTab v-for="item in library" :key="item.value" :value="item.value" :label="item.label" :icon="item.icon" />
        </template>
        <Md3eTabPanel v-for="item in library" :key="item.value" :value="item.value">
          <view class="tabs-demo__panel">{{ item.description }}</view>
        </Md3eTabPanel>
      </Md3eTabs>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.tabs-demo__panel {
  padding: 12px 8px;
  font-size: 14px;
  line-height: 22px;
}

.tabs-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
