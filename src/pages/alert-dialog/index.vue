<script setup lang="ts">
import type { DialogDismissReason, IconName } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eAlertDialog, Md3eButton } from '../../md3e'

definePageJson({ navigationBarTitleText: 'AlertDialog' })

type Example = 'basic' | 'icon' | 'long' | 'critical' | 'dark'
const open = ref(false)
const example = ref<Example>('basic')
const result = ref('尚未操作')
const lifecycle = ref('已关闭')
const headline = computed(() => example.value === 'long' ? '使用位置信息？' : example.value === 'critical' ? '删除草稿？' : '开启通知？')
const icon = computed<IconName | undefined>(() => example.value === 'basic' || example.value === 'long' ? undefined : example.value === 'critical' ? 'delete' : 'notifications')
const supportingText = computed(() => example.value === 'critical' ? '删除后无法恢复。请确认是否删除这份草稿。' : '开启后，你将收到活动提醒。你可以随时在设置中关闭通知。')
const paragraphs = Array.from({ length: 10 }, (_, index) => `说明 ${index + 1}：位置信息用于展示附近的地点、提供路线和标记照片。你可以随时在设置中调整授权。`)

function showDialog(value: Example) {
  example.value = value
  open.value = true
}

function decide(confirmed: boolean) {
  result.value = confirmed ? '已确认' : '已取消'
  open.value = false
}

function onDismiss(reason: DialogDismissReason) {
  result.value = reason === 'scrim' ? '点击遮罩关闭' : '系统返回关闭'
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">AlertDialog</text>
      <text class="component-demo__intro">在当前页面上方展示重要信息，并等待用户作出决定。</text>
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">标题、图标和操作</text>
      <view class="component-demo__row">
        <Md3eButton @tap="showDialog('basic')">基础提示</Md3eButton>
        <Md3eButton variant="tonal" @tap="showDialog('icon')">带图标</Md3eButton>
        <Md3eButton variant="outlined" @tap="showDialog('long')">长正文</Md3eButton>
      </view>
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">关闭方式与主题</text>
      <view class="component-demo__row">
        <Md3eButton variant="tonal" @tap="showDialog('critical')">禁止遮罩关闭</Md3eButton>
        <Md3eButton variant="outlined" @tap="showDialog('dark')">深色主题</Md3eButton>
      </view>
      <text class="component-demo__note">确认和取消按钮由页面处理，长正文可以单独滚动。</text>
      <text class="component-demo__note">最近操作：{{ result }}；弹层：{{ lifecycle }}</text>
    </view>

    <view :class="{ 'md3e-theme--dark': example === 'dark' }">
      <Md3eAlertDialog
        v-model="open"
        :headline="headline"
        :icon="icon"
        :supporting-text="supportingText"
        :dismiss-on-scrim="example !== 'critical'"
        @dismiss="onDismiss"
        @opened="lifecycle = '已打开'"
        @closed="lifecycle = '已关闭'"
      >
        <view v-if="example === 'long'">
          <text v-for="paragraph in paragraphs" :key="paragraph" class="alert-dialog-demo__paragraph">{{ paragraph }}</text>
        </view>
        <text v-else>{{ supportingText }}</text>
        <template #dismiss-button>
          <Md3eButton variant="text" @tap="decide(false)">取消</Md3eButton>
        </template>
        <template #confirm-button>
          <Md3eButton variant="text" @tap="decide(true)">{{ example === 'critical' ? '删除' : '确定' }}</Md3eButton>
        </template>
      </Md3eAlertDialog>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.alert-dialog-demo__paragraph {
  display: block;
  margin-bottom: 16px;
}
</style>
