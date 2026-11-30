<script setup lang="ts">
import { computed, ref } from 'wevu'
import { Md3eCheckbox } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'Checkbox',
})

const daily = ref(true)
const weekly = ref(false)
const all = computed(() => daily.value && weekly.value)
const some = computed(() => daily.value !== weekly.value)
const accepted = ref(false)

function toggleAll(checked: boolean) {
  daily.value = checked
  weekly.value = checked
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Checkbox</text>
      <text class="component-demo__intro">选择一项或多项，使用半选状态表示部分选中。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">选择状态</text>
      <view class="checkbox-demo__stack">
        <Md3eCheckbox label="未选中" />
        <Md3eCheckbox label="已选中" default-checked />
        <Md3eCheckbox label="半选" default-indeterminate />
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">全选联动</text>
      <Md3eCheckbox
        :model-value="all"
        :indeterminate="some"
        label="接收邮件"
        @change="toggleAll"
      />
      <view class="checkbox-demo__children">
        <Md3eCheckbox v-model="daily" label="每日摘要" />
        <Md3eCheckbox v-model="weekly" label="每周精选" />
      </view>
      <text class="component-demo__note">{{ all ? '全部选中' : (some ? '部分选中' : '全部取消') }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">错误提示</text>
      <Md3eCheckbox v-model="accepted" :invalid="!accepted" required label="我已阅读并同意条款" />
      <text class="component-demo__note">{{ accepted ? '已同意条款' : '请先同意条款' }}</text>
      <Md3eCheckbox default-checked invalid label="已选中的错误状态" />
      <Md3eCheckbox default-indeterminate invalid label="半选的错误状态" />
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">禁用与只读</text>
      <view class="checkbox-demo__stack">
        <Md3eCheckbox disabled label="禁用，未选中" />
        <Md3eCheckbox disabled default-checked label="禁用，已选中" />
        <Md3eCheckbox disabled default-indeterminate invalid label="禁用，半选（覆盖错误颜色）" />
        <Md3eCheckbox read-only default-checked label="只读，已选中" />
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">标签与独立控件</text>
      <Md3eCheckbox label="标签在起始侧" label-position="start" />
      <view class="component-demo__row">
        <Md3eCheckbox aria-label="收藏" />
        <Md3eCheckbox aria-label="订阅" default-checked />
        <Md3eCheckbox aria-label="部分选择" default-indeterminate />
      </view>
    </view>

    <view class="component-demo__section checkbox-demo__dark md3e-theme--dark">
      <text class="component-demo__heading">深色主题</text>
      <view class="checkbox-demo__stack">
        <Md3eCheckbox label="未选中" />
        <Md3eCheckbox default-checked label="已选中" />
        <Md3eCheckbox default-indeterminate label="半选" />
        <Md3eCheckbox invalid label="错误" />
        <Md3eCheckbox disabled default-checked label="禁用" />
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.checkbox-demo__stack,
.checkbox-demo__children {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.checkbox-demo__children {
  margin-inline-start: 32px;
}

.checkbox-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
