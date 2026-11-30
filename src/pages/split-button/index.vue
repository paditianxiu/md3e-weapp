<script setup lang="ts">
import type { ButtonSize, MenuValue, SplitButtonVariant } from '../../md3e'
import { ref } from 'wevu'
import { Md3eMenu, Md3eMenuItem, Md3eSplitButton } from '../../md3e'

definePageJson({ navigationBarTitleText: 'SplitButton' })

const open = ref(false)
const lastAction = ref('')
const variants: { value: SplitButtonVariant, label: string }[] = [
  { value: 'filled', label: '填充' },
  { value: 'tonal', label: '色调' },
  { value: 'elevated', label: '浮起' },
  { value: 'outlined', label: '描边' },
]
const sizes: ButtonSize[] = ['xs', 's', 'm', 'l', 'xl']

function send() {
  lastAction.value = '已发送'
}

function onMenuAction(value: MenuValue) {
  lastAction.value = value === 'schedule' ? '已设为定时发送' : '已保存草稿'
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">SplitButton</text>
      <text class="component-demo__intro">将常用操作和更多选项放在同一组按钮里。</text>
    </view>

    <view class="component-demo__section">
      <Md3eSplitButton v-model="open" label="发送" icon="send" menu-label="更多发送选项" @tap="send">
        <template #menu>
          <Md3eMenu aria-label="发送选项" @action="onMenuAction">
            <Md3eMenuItem value="schedule" label="定时发送" icon="schedule" />
            <Md3eMenuItem value="draft" label="保存草稿" icon="draft" />
          </Md3eMenu>
        </template>
      </Md3eSplitButton>
      <text v-if="lastAction" class="component-demo__note" aria-live="polite">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">外观</text>
      <view class="component-demo__row">
        <Md3eSplitButton v-for="variant in variants" :key="variant.value" :variant="variant.value" :label="variant.label" @tap="send">
          <template #menu>
            <Md3eMenu @action="onMenuAction">
              <Md3eMenuItem value="draft" label="保存草稿" icon="draft" />
            </Md3eMenu>
          </template>
        </Md3eSplitButton>
        <Md3eSplitButton label="禁用" disabled>
          <template #menu>
            <Md3eMenu><Md3eMenuItem value="draft" label="保存草稿" /></Md3eMenu>
          </template>
        </Md3eSplitButton>
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">尺寸</text>
      <view v-for="size in sizes" :key="size" class="component-demo__size-row">
        <text class="component-demo__size-label">{{ size.toUpperCase() }}</text>
        <Md3eSplitButton variant="tonal" :size="size" label="发送" @tap="send">
          <template #menu>
            <Md3eMenu @action="onMenuAction">
              <Md3eMenuItem value="schedule" label="定时发送" icon="schedule" />
            </Md3eMenu>
          </template>
        </Md3eSplitButton>
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.component-demo__size-label {
  flex-basis: 28px;
}
</style>
