<script setup lang="ts">
import { computed, ref } from 'wevu'
import { Md3eButton, Md3eSnackbar } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Snackbar' })

type Example = 'saved' | 'archived' | 'multiline' | 'restored'
const examples: Record<Example, { message: string, actionLabel?: string, actionOnNewLine?: boolean }> = {
  saved: { message: '照片已保存' },
  archived: { message: '邮件已归档', actionLabel: '撤销' },
  multiline: { message: '所选邮件已移到归档。你仍然可以在「所有邮件」中找到这些邮件。', actionLabel: '撤销', actionOnNewLine: true },
  restored: { message: '邮件已移回收件箱' },
}

const open = ref(false)
const example = ref<Example>('saved')
const messageKey = ref(0)
const current = computed(() => examples[example.value])

function show(next: Example) {
  example.value = next
  messageKey.value++
  open.value = true
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Snackbar</text>
      <text class="component-demo__intro">在页面底部显示操作反馈。</text>
    </view>

    <view class="component-demo__section">
      <view class="component-demo__row">
        <Md3eButton @tap="show('saved')">显示提示</Md3eButton>
        <Md3eButton variant="tonal" @tap="show('archived')">带撤销操作</Md3eButton>
        <Md3eButton variant="outlined" @tap="show('multiline')">操作另起一行</Md3eButton>
      </view>
    </view>

    <Md3eSnackbar
      v-model="open"
      :message="current.message"
      :message-key="messageKey"
      :action-label="current.actionLabel"
      :action-on-new-line="current.actionOnNewLine"
      @action="show('restored')"
    />
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
