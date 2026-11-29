<script setup lang="ts">
import { computed, ref } from 'wevu'
import { Md3eTextField } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'TextField',
})

const name = ref('')
const email = ref('ada@example')
const emailInvalid = computed(() => !!email.value && !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.value))
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">TextField</text>
      <text class="component-demo__intro">用于单行和多行文本输入。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">填充式与描边式</text>
      <view class="text-field-demo__examples">
        <Md3eTextField v-model="name" label="姓名" supporting-text="与证件上的姓名一致" required />
        <Md3eTextField variant="outlined" label="昵称" leading-icon="person" placeholder="输入昵称" />
        <Md3eTextField variant="outlined" label="公司" label-position="above" placeholder="选填" />
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">提示与错误</text>
      <view class="text-field-demo__examples">
        <Md3eTextField
          v-model="email"
          variant="outlined"
          label="电子邮箱"
          leading-icon="mail"
          :trailing-icon="emailInvalid ? 'error' : undefined"
          supporting-text="用于接收通知"
          :error="emailInvalid"
          error-message="请输入完整邮箱地址，如 ada@example.com"
        />
        <Md3eTextField label="金额" type="digit" leading-icon="payments" prefix="¥" suffix="CNY" />
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">多行与禁用</text>
      <view class="text-field-demo__examples">
        <Md3eTextField variant="outlined" label="个人简介" :max-length="120" multiline />
        <Md3eTextField label="账号" default-value="ada-lovelace" supporting-text="账号创建后不可修改" disabled />
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.text-field-demo__examples {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 8px;
}
</style>
