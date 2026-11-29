<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eSwitch } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'Switch',
})

const notifications = ref(false)
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Switch</text>
      <text class="component-demo__intro">打开或关闭一项设置。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">开关状态</text>
      <view class="switch-demo__examples">
        <Md3eSwitch label="默认关闭" />
        <Md3eSwitch label="默认开启" default-checked />
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">图标和标签</text>
      <Md3eSwitch
        v-model="notifications"
        label="消息通知"
        label-position="start"
        checked-icon="notifications"
        unchecked-icon="notifications_off"
      />
      <text class="component-demo__note">消息通知{{ notifications ? '已开启' : '已关闭' }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">禁用</text>
      <view class="switch-demo__examples">
        <Md3eSwitch label="关闭" unchecked-icon="close" disabled />
        <Md3eSwitch label="开启" checked-icon="check" default-checked disabled />
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.switch-demo__examples {
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
}
</style>
