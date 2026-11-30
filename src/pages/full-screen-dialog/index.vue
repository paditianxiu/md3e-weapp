<script setup lang="ts">
import type { DialogDismissReason } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eFullScreenDialog, Md3eSwitch, Md3eTextField } from '../../md3e'

definePageJson({ navigationBarTitleText: 'FullScreenDialog' })

const open = ref(false)
const dark = ref(false)
const eventTitle = ref('团队设计评审')
const location = ref('线上会议室')
const reminder = ref(true)
const result = ref('尚未保存')
const paragraphs = Array.from({ length: 12 }, (_, index) => `活动说明 ${index + 1}：填写活动信息后点击保存。正文滚动时，标题栏会保持在顶部并改变背景颜色，关闭按钮和保存操作始终可用。`)

function showDialog(useDark: boolean) {
  dark.value = useDark
  open.value = true
}

function save() {
  if (!eventTitle.value.trim()) {
    return
  }
  result.value = `已保存「${eventTitle.value}」，${reminder.value ? '开启' : '关闭'}提醒`
  open.value = false
}

function onDismiss(reason: DialogDismissReason) {
  result.value = reason === 'close-button' ? '已关闭编辑' : reason === 'scrim' ? '点击遮罩关闭' : '系统返回关闭'
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">FullScreenDialog</text>
      <text class="component-demo__intro">在独立弹层中编辑内容，正文可滚动，顶部提供关闭和保存操作。</text>
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">编辑活动</text>
      <view class="component-demo__row">
        <Md3eButton @tap="showDialog(false)">打开全屏对话框</Md3eButton>
        <Md3eButton variant="outlined" @tap="showDialog(true)">深色主题</Md3eButton>
      </view>
      <text class="component-demo__note">窄屏铺满页面内容区；宽度达到 600px 后显示居中面板。</text>
      <text class="component-demo__note">{{ result }}</text>
    </view>

    <view :class="{ 'md3e-theme--dark': dark }">
      <Md3eFullScreenDialog v-model="open" headline="新建活动" close-label="关闭活动编辑" @dismiss="onDismiss">
        <view class="full-screen-dialog-demo__form">
          <Md3eTextField v-model="eventTitle" variant="outlined" label="活动名称" required />
          <Md3eTextField v-model="location" variant="outlined" label="地点" />
          <Md3eSwitch v-model="reminder" label="活动开始前提醒我" />
        </view>
        <text v-for="paragraph in paragraphs" :key="paragraph" class="full-screen-dialog-demo__paragraph">{{ paragraph }}</text>
        <template #action>
          <Md3eButton variant="text" :disabled="!eventTitle.trim()" @tap="save">保存</Md3eButton>
        </template>
      </Md3eFullScreenDialog>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.full-screen-dialog-demo__form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 24px;
}

.full-screen-dialog-demo__paragraph {
  display: block;
  margin-bottom: 16px;
}
</style>
