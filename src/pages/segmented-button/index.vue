<script setup lang="ts">
import type { IconName, SegmentedButtonValue } from '../../md3e'
import { ref } from 'wevu'
import {
  Md3eButton,
  Md3eIcon,
  Md3eMultiChoiceSegmentedButtonRow,
  Md3eSegmentedButton,
  Md3eSingleChoiceSegmentedButtonRow,
  Md3eSwitch,
} from '../../md3e'

definePageJson({ navigationBarTitleText: 'SegmentedButton' })

const range = ref<SegmentedButtonValue>('day')
const ranges = [
  { value: 'day', label: '日' },
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
]
const filters = ref<SegmentedButtonValue[]>(['saved'])
const filterOptions: { value: string, label: string, icon: IconName }[] = [
  { value: 'favorites', label: '收藏', icon: 'star' },
  { value: 'trending', label: '热门', icon: 'trending_up' },
  { value: 'saved', label: '已存', icon: 'bookmark' },
]
const singleChanges = ref(0)
const multipleChanges = ref(0)
const itemChanges = ref(0)
const taps = ref(0)
const disabled = ref(false)
const readOnly = ref(false)
const mode = ref<SegmentedButtonValue>('list')
const features = ref<SegmentedButtonValue[]>(['wifi'])
const defaultChoice = ref<SegmentedButtonValue>(0)
const rtlChoice = ref<SegmentedButtonValue>('first')
const customChoice = ref<SegmentedButtonValue>('star')

function resetSelection() {
  range.value = 'day'
  filters.value = []
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title segmented-demo__title">SegmentedButton</text>
      <text class="component-demo__intro">连接成组的描边按钮，可用于互斥单选或多选。选中时显示勾号，并保留完整的 48px 点击区域。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">单选 · 时间范围</text>
      <Md3eSingleChoiceSegmentedButtonRow v-model="range" aria-label="时间范围" @change="singleChanges++">
        <Md3eSegmentedButton
          v-for="option in ranges"
          :key="option.value"
          :value="option.value"
          :label="option.label"
          @change="itemChanges++"
          @tap="taps++"
        />
      </Md3eSingleChoiceSegmentedButtonRow>
      <text class="component-demo__note">当前：{{ range === 'day' ? '日' : range === 'week' ? '周' : '月' }} · 分组变更 {{ singleChanges }} 次</text>
      <text class="component-demo__note">按钮变更 {{ itemChanges }} 次 · 点击 {{ taps }} 次。再次点击已选项仍保持选中。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">多选 · 图标与勾号切换</text>
      <Md3eMultiChoiceSegmentedButtonRow v-model="filters" aria-label="内容筛选" @change="multipleChanges++">
        <Md3eSegmentedButton
          v-for="option in filterOptions"
          :key="option.value"
          :value="option.value"
          :label="option.label"
          :icon="option.icon"
        />
      </Md3eMultiChoiceSegmentedButtonRow>
      <text class="component-demo__note">已选 {{ filters.length }} 项 · 变更 {{ multipleChanges }} 次</text>
      <text class="component-demo__note">{{ filters.length ? filters.join('、') : '未选择，可全部取消' }}</text>
      <Md3eButton variant="text" @tap="resetSelection">重置上面两组选择</Md3eButton>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">禁用与只读</text>
      <view class="segmented-demo__controls">
        <Md3eSwitch v-model="disabled" label="禁用整组" />
        <Md3eSwitch v-model="readOnly" label="整组只读" />
      </view>
      <view class="segmented-demo__example">
        <Md3eSingleChoiceSegmentedButtonRow v-model="mode" :disabled="disabled" :read-only="readOnly" aria-label="浏览方式">
          <Md3eSegmentedButton value="list" label="列表" />
          <Md3eSegmentedButton value="grid" label="网格" />
          <Md3eSegmentedButton value="map" label="地图" disabled />
        </Md3eSingleChoiceSegmentedButtonRow>
      </view>
      <view class="segmented-demo__example">
        <Md3eMultiChoiceSegmentedButtonRow v-model="features" :disabled="disabled" :read-only="readOnly" aria-label="设备功能">
          <Md3eSegmentedButton value="wifi" label="网络" icon="wifi" />
          <Md3eSegmentedButton value="bluetooth" label="蓝牙" icon="bluetooth" />
          <Md3eSegmentedButton value="location" label="定位" icon="location_on" disabled />
        </Md3eMultiChoiceSegmentedButtonRow>
      </view>
      <text class="component-demo__note">地图和定位始终禁用。只读保留外观，点击不改变选择或发出事件。</text>
      <Md3eSingleChoiceSegmentedButtonRow default-value="selected" disabled aria-label="禁用状态外观">
        <Md3eSegmentedButton value="unselected" label="未选中" />
        <Md3eSegmentedButton value="selected" label="已选中" />
      </Md3eSingleChoiceSegmentedButtonRow>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">默认值与数字选项</text>
      <Md3eSingleChoiceSegmentedButtonRow :default-value="0" aria-label="初始数字选项" @change="defaultChoice = $event">
        <Md3eSegmentedButton :value="0" label="数字 0" />
        <Md3eSegmentedButton value="0" label="文本 0" />
      </Md3eSingleChoiceSegmentedButtonRow>
      <text class="component-demo__note">当前：{{ typeof defaultChoice === 'number' ? '数字 0' : '文本 0' }}。不传 v-model 时，分组自行保存选择。</text>
      <Md3eSingleChoiceSegmentedButtonRow default-value="only" aria-label="只有一个选项">
        <Md3eSegmentedButton value="only" label="唯一选项" />
      </Md3eSingleChoiceSegmentedButtonRow>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">自定义内容与从右向左</text>
      <Md3eSingleChoiceSegmentedButtonRow v-model="customChoice" aria-label="自定义选项">
        <Md3eSegmentedButton value="star" label="星标">
          <template #icon><Md3eIcon name="star" /></template>
        </Md3eSegmentedButton>
        <Md3eSegmentedButton value="bookmark"><text>书签</text></Md3eSegmentedButton>
      </Md3eSingleChoiceSegmentedButtonRow>
      <view class="segmented-demo__example">
        <Md3eSingleChoiceSegmentedButtonRow v-model="rtlChoice" direction="rtl" aria-label="从右向左排列">
          <Md3eSegmentedButton value="first" label="第一项" />
          <Md3eSegmentedButton value="last" label="第二项" />
        </Md3eSingleChoiceSegmentedButtonRow>
      </view>
      <text class="component-demo__note">RTL 同时翻转端部圆角、图标位置和标签滑动方向。</text>
    </view>

    <view class="component-demo__section md3e-theme--dark segmented-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <Md3eMultiChoiceSegmentedButtonRow :default-value="['star']" aria-label="深色筛选">
        <Md3eSegmentedButton value="star" label="收藏" icon="star" />
        <Md3eSegmentedButton value="bookmark" label="已存" icon="bookmark" />
        <Md3eSegmentedButton value="disabled" label="禁用" icon="block" disabled />
      </Md3eMultiChoiceSegmentedButtonRow>
      <view class="segmented-demo__example">
        <Md3eSingleChoiceSegmentedButtonRow default-value="selected" disabled aria-label="深色禁用状态">
          <Md3eSegmentedButton value="unselected" label="未选中" />
          <Md3eSegmentedButton value="selected" label="已选中" />
        </Md3eSingleChoiceSegmentedButtonRow>
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.segmented-demo__title {
  font-size: 32px;
  overflow-wrap: break-word;
}

.segmented-demo__controls {
  display: flex;
  flex-direction: column;
}

.segmented-demo__example + .segmented-demo__example {
  margin-top: 8px;
}

.segmented-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
