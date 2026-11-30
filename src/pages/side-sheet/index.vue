<script setup lang="ts">
import { reactive, ref } from 'wevu'
import { Md3eButton, Md3eCheckbox, Md3eSideSheet } from '../../md3e'

definePageJson({ navigationBarTitleText: 'SideSheet' })

const detailsOpen = ref(true)
const filtersOpen = ref(false)
const detached = ref(false)
const availableFilters = [
  { key: 'inStock', label: '有现货' },
  { key: 'freeShipping', label: '包邮' },
  { key: 'discount', label: '参与促销' },
] as const
const draft = reactive({ inStock: true, freeShipping: false, discount: false })
const filters = ref({ ...draft })
const applied = ref('')

function openFilters(inset: boolean) {
  detached.value = inset
  Object.assign(draft, filters.value)
  filtersOpen.value = true
}

function applyFilters() {
  filters.value = { ...draft }
  const labels = availableFilters.filter(filter => draft[filter.key]).map(filter => filter.label)
  applied.value = labels.length ? `当前筛选 · ${labels.join('、')}` : '已清除筛选'
  filtersOpen.value = false
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">SideSheet</text>
      <text class="component-demo__intro">在页面侧边查看详情或调整筛选条件。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">标准式</text>
      <view class="side-sheet-demo__workspace">
        <view class="side-sheet-demo__main">
          <text class="side-sheet-demo__item">轻便双肩包</text>
          <Md3eButton size="xs" variant="tonal" @tap="detailsOpen = !detailsOpen">
            {{ detailsOpen ? '收起详情' : '查看详情' }}
          </Md3eButton>
        </view>
        <Md3eSideSheet v-model="detailsOpen" headline="商品详情" :width="172" divider>
          <view class="side-sheet-demo__details">
            <text>容量 · 18 升</text>
            <text>重量 · 450 克</text>
            <text>材质 · 再生尼龙</text>
            <text>内置隔层可放入 13 英寸笔记本电脑。外侧口袋适合收纳水瓶和随身物品。</text>
          </view>
        </Md3eSideSheet>
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">模态式</text>
      <view class="component-demo__row">
        <Md3eButton @tap="openFilters(false)">打开筛选</Md3eButton>
        <Md3eButton variant="outlined" @tap="openFilters(true)">打开悬浮样式</Md3eButton>
      </view>
      <text v-if="applied" class="component-demo__note" aria-live="polite">{{ applied }}</text>
    </view>

    <Md3eSideSheet v-model="filtersOpen" variant="modal" headline="筛选" :detached="detached" divider>
      <view class="side-sheet-demo__filters">
        <Md3eCheckbox v-for="filter in availableFilters" :key="filter.key" v-model="draft[filter.key]" :label="filter.label" />
      </view>
      <template #actions>
        <Md3eButton @tap="applyFilters">应用</Md3eButton>
        <Md3eButton variant="text" @tap="filtersOpen = false">取消</Md3eButton>
      </template>
    </Md3eSideSheet>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.side-sheet-demo__workspace {
  display: flex;
  height: 232px;
  overflow: hidden;
  background: var(--md3e-color-surface-container);
  border-radius: 16px;
}

.side-sheet-demo__main {
  box-sizing: border-box;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  min-width: 0;
  padding: 12px;
}

.side-sheet-demo__item {
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.side-sheet-demo__details,
.side-sheet-demo__filters {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.side-sheet-demo__details {
  font-size: 14px;
  line-height: 20px;
}

.side-sheet-demo__filters {
  align-items: flex-start;
}
</style>
