<script setup lang="ts">
import type { IconName } from '../../md3e'
import { computed, ref, usePageScrollThrottle } from 'wevu'
import { Md3eIcon } from '../../md3e'
import { iconGlyphIndex } from '../../md3e/icon/glyphs'

definePageJson({
  navigationBarTitleText: 'Icon',
})

const icons: IconName[] = ['home', 'favorite', 'settings', 'star']
const rows = [
  { id: 'default', fill: false, weight: 400 },
  { id: 'filled', fill: true, weight: 400 },
  { id: 'bold', fill: false, weight: 700 },
]

const catalogNames = (Object.keys(iconGlyphIndex) as IconName[]).sort()
const columns = 4
const rowHeight = 88
const stepRows = 8
const windowRows = 32
const gridStyle = `grid-template-columns:repeat(${columns},minmax(0,1fr));grid-auto-rows:${rowHeight}px`

const query = ref('')
const searchTerm = computed(() => query.value.trim().toLowerCase().replace(/[\s-]+/g, '_'))
const matchingNames = computed(() => {
  const term = searchTerm.value
  return term ? catalogNames.filter(name => name.includes(term)) : catalogNames
})
const matchCount = computed(() => matchingNames.value.length)
const totalRows = computed(() => Math.ceil(matchCount.value / columns))
const scrollTop = ref(0)
const startRow = computed(() => {
  // Keep a block of preceding rows mounted to account for the content above the grid.
  const scrollBlock = Math.floor(scrollTop.value / (rowHeight * stepRows))
  const lastStartRow = Math.max(0, totalRows.value - windowRows)
  return Math.min(lastStartRow, Math.max(0, (scrollBlock - 1) * stepRows))
})
const endRow = computed(() => Math.min(totalRows.value, startRow.value + windowRows))
const visibleNames = computed(() => matchingNames.value.slice(startRow.value * columns, endRow.value * columns))
const beforeStyle = computed(() => `height:${startRow.value * rowHeight}px`)
const afterStyle = computed(() => `height:${(totalRows.value - endRow.value) * rowHeight}px`)

usePageScrollThrottle((event) => {
  scrollTop.value = event.scrollTop
}, { interval: 32 })

function updateQuery(value: string) {
  query.value = value
  if (scrollTop.value > 0) {
    scrollTop.value = 0
    wx.pageScrollTo({ scrollTop: 0, duration: 0 })
  }
}

function onSearchInput(event: WechatMiniprogram.Input) {
  updateQuery(event.detail.value)
}

function copyName(name: IconName) {
  wx.setClipboardData({
    data: name,
    fail: () => wx.showToast({ title: '复制失败，请重试', icon: 'none' }),
  })
}
</script>

<template>
  <view class="icon-demo">
    <view class="icon-search">
      <view class="icon-search__field">
        <Md3eIcon name="search" :size="20" />
        <input
          class="icon-search__input"
          type="text"
          confirm-type="search"
          :value="query"
          placeholder="搜索图标名称"
          aria-label="搜索图标名称"
          @input="onSearchInput"
        >
        <view
          v-if="query"
          class="icon-search__clear"
          aria-role="button"
          aria-label="清空搜索"
          hover-class="icon-search__clear--pressed"
          @tap="updateQuery('')"
        >
          <Md3eIcon name="close" :size="18" />
        </view>
      </view>
    </view>

    <view v-if="!searchTerm" class="icon-demo__card">
      <view v-for="row in rows" :key="row.id" class="icon-demo__row">
        <view
          v-for="name in icons"
          :key="name"
          class="icon-demo__sample"
          aria-role="button"
          :aria-label="`复制 ${name}`"
          hover-class="icon-demo__sample--pressed"
          @tap="copyName(name)"
        >
          <Md3eIcon :name="name" :size="40" :fill="row.fill" :weight="row.weight" />
        </view>
      </view>
      <text class="icon-demo__caption">Rounded icons: default, filled, and weight 700.</text>
    </view>

    <view class="icon-catalog">
      <view class="icon-catalog__header">
        <text class="icon-catalog__title">{{ searchTerm ? '搜索结果' : '全部图标' }}</text>
        <text class="icon-catalog__count">{{ matchCount }} 个</text>
      </view>
      <block v-if="matchCount">
        <view :style="beforeStyle" aria-hidden="true" />
        <view class="icon-catalog__grid" :style="gridStyle">
          <view
            v-for="name in visibleNames"
            :key="name"
            class="icon-catalog__tile"
            aria-role="button"
            :aria-label="`复制 ${name}`"
            hover-class="icon-catalog__tile--pressed"
            @tap="copyName(name)"
          >
            <Md3eIcon :name="name" :size="28" />
            <text class="icon-catalog__name">{{ name }}</text>
          </view>
        </view>
        <view :style="afterStyle" aria-hidden="true" />
      </block>
      <text v-else class="icon-catalog__empty">没有匹配的图标</text>
    </view>
  </view>
</template>

<style>
.icon-demo {
  box-sizing: border-box;
  max-width: 640px;
  padding: 10px 4px 24px;
  margin: 0 auto;
}

.icon-search {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 4px 4px 10px;
  background: var(--md3e-color-surface);
}

.icon-search__field {
  display: flex;
  gap: 8px;
  align-items: center;
  min-height: 48px;
  padding: 0 4px 0 16px;
  color: var(--md3e-color-on-surface-variant);
  background: var(--md3e-color-surface-container);
  border-radius: 24px;
}

.icon-search__input {
  flex: 1;
  min-width: 0;
  height: 44px;
  font-size: 14px;
  color: var(--md3e-color-on-surface);
}

.icon-search__clear {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border-radius: 22px;
}

.icon-demo__card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  background: var(--md3e-color-surface-container-low);
  border-radius: 16px;
}

.icon-demo__row {
  display: flex;
  gap: 24px;
  align-items: center;
  color: var(--md3e-color-primary);
}

.icon-demo__sample {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  overflow: visible;
  border-radius: 8px;
}

.icon-demo__caption {
  font-size: 12px;
  line-height: 16px;
  color: var(--md3e-color-on-surface-variant);
  letter-spacing: 0.4px;
}

.icon-catalog {
  padding: 12px 8px 8px;
  margin-top: 12px;
  background: var(--md3e-color-surface-container-low);
  border-radius: 16px;
}

.icon-catalog__header {
  display: flex;
  gap: 8px;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 8px 8px;
  color: var(--md3e-color-on-surface);
}

.icon-catalog__title {
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
}

.icon-catalog__count {
  font-size: 12px;
  line-height: 16px;
  color: var(--md3e-color-on-surface-variant);
}

.icon-catalog__grid {
  display: grid;
  column-gap: 4px;
}

.icon-catalog__tile {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-width: 0;
  padding: 4px;
  line-height: 1;
  color: var(--md3e-color-primary);
  border-radius: 12px;
}

.icon-catalog__tile--pressed,
.icon-demo__sample--pressed {
  background: var(--md3e-color-surface-container);
}

.icon-search__clear--pressed {
  background: var(--md3e-color-surface-container-low);
}

.icon-catalog__empty {
  display: block;
  padding: 24px 8px;
  font-size: 14px;
  color: var(--md3e-color-on-surface-variant);
  text-align: center;
}

.icon-catalog__name {
  max-width: 100%;
  font-family: monospace;
  font-size: 10px;
  line-height: 12px;
  color: var(--md3e-color-on-surface-variant);
  text-align: center;
  overflow-wrap: anywhere;
}
</style>
