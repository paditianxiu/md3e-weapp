<script setup lang="ts">
import type { ButtonGroupValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButtonGroup, Md3eButtonGroupItem, Md3eIcon } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'Button Group',
})

const groupAction = ref('')
const period = ref<ButtonGroupValue[]>(['week'])
const filters = ref<ButtonGroupValue[]>(['photo'])
const groupActions = ['复制', '转发', '存档']
const periods = [
  { value: 'day', label: '日' },
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
]
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Button Group</text>
      <text class="component-demo__intro">试用标准式操作组和连接式选择组。</text>
    </view>

    <view class="component-demo__section">
      <view class="component-demo__group-example">
        <text class="component-demo__group-label">标准式 · 操作</text>
        <Md3eButtonGroup button-variant="tonal" aria-label="快捷操作" @action="groupAction = `已点按 ${$event}`">
          <Md3eButtonGroupItem v-for="item in groupActions" :key="item" :value="item">
            {{ item }}
          </Md3eButtonGroupItem>
        </Md3eButtonGroup>
        <text v-if="groupAction" class="component-demo__note">{{ groupAction }}</text>
      </view>
      <view class="component-demo__group-example">
        <text class="component-demo__group-label">连接式 · 单选</text>
        <Md3eButtonGroup v-model="period" variant="connected" selection-mode="single" disallow-empty-selection aria-label="时间范围">
          <Md3eButtonGroupItem v-for="item in periods" :key="item.value" :value="item.value">
            {{ item.label }}
          </Md3eButtonGroupItem>
        </Md3eButtonGroup>
      </view>
      <view class="component-demo__group-example">
        <text class="component-demo__group-label">连接式 · 多选</text>
        <Md3eButtonGroup v-model="filters" variant="connected" shape="square" button-variant="tonal" selection-mode="multiple" aria-label="文件类型">
          <Md3eButtonGroupItem value="photo">
            <template #icon>
              <Md3eIcon name="image" :fill="filters.includes('photo')" />
            </template>
            图片
          </Md3eButtonGroupItem>
          <Md3eButtonGroupItem value="video">视频</Md3eButtonGroupItem>
          <Md3eButtonGroupItem value="audio" disabled>音频</Md3eButtonGroupItem>
        </Md3eButtonGroup>
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
