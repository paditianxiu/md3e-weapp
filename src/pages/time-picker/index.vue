<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eSwitch, Md3eTimeInput, Md3eTimePicker, Md3eTimePickerDialog } from '../../md3e'

definePageJson({ navigationBarTitleText: 'TimePicker' })

const time = ref('14:35')
const confirmedTime = ref('08:30')
const is24Hour = ref(true)
const open = ref(false)
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">TimePicker</text>
      <text class="component-demo__intro">在拨盘上点选或拖动指针，也可以直接输入小时和分钟。</text>
    </view>
    <view class="component-demo__section">
      <Md3eSwitch v-model="is24Hour" label="24 小时制" />
      <text class="component-demo__note">当前时间 {{ time }}</text>
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">时钟拨盘</text>
      <Md3eTimePicker v-model="time" :is24-hour="is24Hour" />
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">TimeInput</text>
      <Md3eTimeInput v-model="time" :is24-hour="is24Hour" />
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">TimePickerDialog</text>
      <Md3eButton variant="tonal" @tap="open = true">修改提醒时间 {{ confirmedTime }}</Md3eButton>
    </view>
    <Md3eTimePickerDialog v-model="open" v-model:time="confirmedTime" :is24-hour="is24Hour" />
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
