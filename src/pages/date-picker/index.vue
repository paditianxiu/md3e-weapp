<script setup lang="ts">
import type { DatePickerDialogDismissReason } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eDatePicker, Md3eDatePickerDialog } from '../../md3e'

definePageJson({ navigationBarTitleText: 'DatePicker' })

const date = ref('2026-12-01')
const confirmedDate = ref('')
const dialogOpen = ref(false)
const result = ref('尚未确认日期')
const minDate = '2026-01-01'
const maxDate = '2027-12-31'
const disabledDates = ['2026-12-25', '2027-01-01']

function onConfirm(value: string) {
  result.value = `已确认 ${value}`
}

function onDismiss(reason: DatePickerDialogDismissReason) {
  result.value = reason === 'cancel' ? '已取消' : reason === 'scrim' ? '已点击遮罩关闭' : '已返回'
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">DatePicker</text>
      <text class="component-demo__intro">按月浏览日历、快速切换年份，或手动输入日期。</text>
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">内嵌日期选择</text>
      <Md3eDatePicker v-model="date" :min-date="minDate" :max-date="maxDate" :disabled-dates="disabledDates" />
      <text class="component-demo__note">已选日期：{{ date || '未选择' }}</text>
      <text class="component-demo__note">可选 2026–2027 年，12 月 25 日（2026 年）和 1 月 1 日（2027 年）已禁用。</text>
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">DatePickerDialog</text>
      <view class="component-demo__row">
        <Md3eButton variant="tonal" @tap="dialogOpen = true">{{ confirmedDate || '选择日期' }}</Md3eButton>
        <text class="component-demo__note">{{ result }}</text>
      </view>
    </view>
    <Md3eDatePickerDialog
      v-model="dialogOpen"
      v-model:date="confirmedDate"
      :min-date="minDate"
      :max-date="maxDate"
      :disabled-dates="disabledDates"
      @confirm="onConfirm"
      @dismiss="onDismiss"
    />
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
