<script setup lang="ts">
import type { IconName } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eIcon, Md3eModalBottomSheet } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'Modal Bottom Sheet',
})

const open = ref(false)
const skipPartiallyExpanded = ref(false)
const selectedAction = ref('')

const actions: { icon: IconName, label: string }[] = [
  { icon: 'link', label: '复制链接' },
  { icon: 'chat', label: '发给好友' },
  { icon: 'mail', label: '通过邮件分享' },
  { icon: 'qr_code_2', label: '显示二维码' },
  { icon: 'bookmark', label: '添加到收藏' },
  { icon: 'download', label: '保存到本地' },
  { icon: 'print', label: '打印' },
]

function showSheet(skip: boolean) {
  skipPartiallyExpanded.value = skip
  open.value = true
}

function selectAction(label: string) {
  selectedAction.value = label
  open.value = false
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Modal Bottom Sheet</text>
      <text class="component-demo__intro">从屏幕底部打开一组选项。</text>
    </view>

    <view class="component-demo__section">
      <view class="component-demo__row">
        <Md3eButton @tap="showSheet(false)">
          半屏打开
        </Md3eButton>
        <Md3eButton variant="tonal" @tap="showSheet(true)">
          直接展开
        </Md3eButton>
      </view>
      <text v-if="selectedAction" class="component-demo__note">已选择「{{ selectedAction }}」</text>
    </view>

    <Md3eModalBottomSheet v-model="open" :skip-partially-expanded="skipPartiallyExpanded" aria-label="分享文件">
      <text class="sheet-demo__title">分享文件</text>
      <view class="sheet-demo__actions">
        <view
          v-for="action in actions"
          :key="action.icon"
          class="sheet-demo__action"
          hover-class="sheet-demo__action--pressed"
          aria-role="button"
          @tap="selectAction(action.label)"
        >
          <Md3eIcon :name="action.icon" />
          <text>{{ action.label }}</text>
        </view>
      </view>
      <Md3eButton variant="text" @tap="open = false">
        取消
      </Md3eButton>
    </Md3eModalBottomSheet>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.sheet-demo__title {
  display: block;
  margin-bottom: 16px;
  font-size: 24px;
  font-weight: 500;
  line-height: 32px;
}

.sheet-demo__actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
}

.sheet-demo__action {
  display: flex;
  gap: 16px;
  align-items: center;
  min-height: 48px;
  padding: 0 16px;
  font-size: 16px;
  background: var(--md3e-color-surface-container);
  border-radius: 12px;
}

.sheet-demo__action--pressed {
  color: var(--md3e-color-on-secondary-container);
  background: var(--md3e-color-secondary-container);
}
</style>
