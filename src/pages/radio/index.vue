<script setup lang="ts">
import type { RadioValue } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eButton, Md3eRadio, Md3eRadioGroup, Md3eSwitch } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Radio / RadioGroup' })

const notification = ref<RadioValue>('all')
const notificationOptions = [
  { value: 'all', label: '所有通知' },
  { value: 'important', label: '仅重要通知' },
  { value: 'none', label: '不接收通知' },
]
const notificationLabel = computed(() => notificationOptions.find(option => option.value === notification.value)?.label)
const changes = ref(0)
const defaultChoice = ref<RadioValue>('standard')
const size = ref<RadioValue>(0)
const disabled = ref(false)
const readOnly = ref(false)
const delivery = ref<RadioValue>('express')
const confirmation = ref<RadioValue>('')
const iconChoice = ref<RadioValue>('first')
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Radio</text>
      <text class="component-demo__intro">从一组选项中选择一项。点击整行标签即可选择，已选项再次点击仍保持选中。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">互斥单选</text>
      <Md3eRadioGroup v-model="notification" aria-label="通知偏好" @change="changes++">
        <Md3eRadio v-for="option in notificationOptions" :key="option.value" :value="option.value" :label="option.label" />
      </Md3eRadioGroup>
      <text class="component-demo__note">当前：{{ notificationLabel }} · 选择变更 {{ changes }} 次</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">默认值与独立分组</text>
      <Md3eRadioGroup default-value="standard" aria-label="配送方式" @change="defaultChoice = $event">
        <Md3eRadio value="standard" label="标准配送" />
        <Md3eRadio value="express" label="加急配送" />
      </Md3eRadioGroup>
      <text class="component-demo__note">当前：{{ defaultChoice === 'standard' ? '标准配送' : '加急配送' }}。此组自行保存选择，不影响其他组。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">横向排列</text>
      <Md3eRadioGroup v-model="size" orientation="horizontal" aria-label="字号">
        <Md3eRadio :value="0" label="小" />
        <Md3eRadio :value="1" label="中" />
        <Md3eRadio :value="2" label="大" />
      </Md3eRadioGroup>
      <text class="component-demo__note">当前数值：{{ size }}。数字 0 也可以作为选中值。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">禁用与只读</text>
      <view class="radio-demo__controls">
        <Md3eSwitch v-model="disabled" label="禁用整组" />
        <Md3eSwitch v-model="readOnly" label="整组只读" />
      </view>
      <Md3eRadioGroup v-model="delivery" :disabled="disabled" :read-only="readOnly" aria-label="物流服务">
        <Md3eRadio value="standard" label="普通快递" />
        <Md3eRadio value="express" label="次日达" />
        <Md3eRadio value="same-day" label="当日达（暂不可用）" disabled />
      </Md3eRadioGroup>
      <text class="component-demo__note">当前：{{ delivery === 'standard' ? '普通快递' : '次日达' }}</text>
      <Md3eRadioGroup default-value="selected" disabled orientation="horizontal" aria-label="禁用外观">
        <Md3eRadio value="unselected" label="禁用未选中" />
        <Md3eRadio value="selected" label="禁用已选中" />
      </Md3eRadioGroup>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">必选与错误提示</text>
      <Md3eRadioGroup v-model="confirmation" required :invalid="confirmation === ''" aria-label="联系渠道">
        <Md3eRadio value="email" label="电子邮件" />
        <Md3eRadio value="sms" label="短信" />
      </Md3eRadioGroup>
      <text class="component-demo__note">{{ confirmation === '' ? '请选择一个联系渠道' : `已选择：${confirmation === 'email' ? '电子邮件' : '短信'}` }}</text>
      <Md3eButton variant="text" @tap="confirmation = ''">清空选择</Md3eButton>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">标签与自定义内容</text>
      <Md3eRadioGroup default-value="details" aria-label="标签布局">
        <Md3eRadio value="start" label="标签在起始侧" label-position="start" />
        <Md3eRadio value="details" aria-label="每周精选，每周一发送摘要">
          <view class="radio-demo__custom-label">
            <text>每周精选</text>
            <text class="radio-demo__supporting">每周一发送摘要，点击此处也可以选择</text>
          </view>
        </Md3eRadio>
      </Md3eRadioGroup>
      <Md3eRadioGroup v-model="iconChoice" orientation="horizontal" aria-label="无可见标签的选项">
        <Md3eRadio value="first" aria-label="第一项" />
        <Md3eRadio value="second" aria-label="第二项" />
        <Md3eRadio value="third" aria-label="第三项" />
      </Md3eRadioGroup>
      <text class="component-demo__note">当前：{{ iconChoice === 'first' ? '第一项' : iconChoice === 'second' ? '第二项' : '第三项' }}</text>
    </view>

    <view class="component-demo__section md3e-theme--dark radio-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <Md3eRadioGroup default-value="selected" aria-label="深色主题示例">
        <Md3eRadio value="unselected" label="未选中" />
        <Md3eRadio value="selected" label="已选中" />
        <Md3eRadio value="disabled" label="禁用未选中" disabled />
      </Md3eRadioGroup>
      <Md3eRadioGroup default-value="selected" disabled aria-label="深色禁用示例">
        <Md3eRadio value="selected" label="禁用已选中" />
      </Md3eRadioGroup>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.radio-demo__controls,
.radio-demo__custom-label {
  display: flex;
  flex-direction: column;
}

.radio-demo__supporting {
  font-size: 12px;
  line-height: 20px;
  color: var(--md3e-color-on-surface-variant);
}

.radio-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
