<script setup lang="ts">
import type { SliderSize } from '../../md3e'
import { ref } from 'wevu'
import { Md3eSlider, Md3eSwitch } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Slider' })

const volume = ref(0.4)
const percentage = ref(40)
const balance = ref(10)
const brightness = ref(60)
const disabled = ref(false)
const committed = ref('拖动后松开，查看最终值')
const sizes: SliderSize[] = ['xs', 's', 'm', 'l', 'xl']
const iconSizes: SliderSize[] = ['m', 'l', 'xl']
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Slider</text>
      <text class="component-demo__intro">拖动手柄或点按轨道调整数值，支持连续值、离散刻度和不同轨道样式。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">连续调整</text>
      <text class="component-demo__note">音量：{{ Math.round(volume * 100) }}%</text>
      <view class="slider-demo__example">
        <Md3eSlider v-model="volume" :disabled="disabled" :value-text="`${Math.round(volume * 100)}%`" aria-label="音量" @change-end="committed = `音量：${Math.round($event * 100)}%`" />
      </view>
      <text class="component-demo__note">{{ committed }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">步进刻度</text>
      <text class="component-demo__note">百分比：{{ percentage }}%</text>
      <view class="slider-demo__example">
        <Md3eSlider v-model="percentage" :max="100" :step="10" :disabled="disabled" aria-label="百分比" />
      </view>
      <text class="component-demo__note">小数步进：0–1，每次 0.1；独立组件使用 default-value。</text>
      <view class="slider-demo__example">
        <Md3eSlider :default-value="0.5" :step="0.1" :disabled="disabled" aria-label="小数步进" />
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">五档尺寸</text>
      <view v-for="size in sizes" :key="size" class="slider-demo__example">
        <text class="component-demo__group-label">{{ size.toUpperCase() }}</text>
        <Md3eSlider v-model="percentage" :size="size" :max="100" :step="10" :disabled="disabled" :aria-label="`${size} 尺寸滑块`" />
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">居中轨道</text>
      <text class="component-demo__note">声道平衡：{{ balance }}</text>
      <view class="slider-demo__example">
        <Md3eSlider v-model="balance" variant="centered" :min="-50" :max="50" :disabled="disabled" aria-label="声道平衡" />
      </view>
      <text class="component-demo__note">高亮从范围中点延伸到当前值，向左或向右拖动试试。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">轨道内图标</text>
      <view v-for="size in iconSizes" :key="size" class="slider-demo__example">
        <Md3eSlider v-model="brightness" :size="size" icon="light_mode" :max="100" :disabled="disabled" aria-label="亮度" />
      </view>
      <text class="component-demo__note">中号及以上支持图标；高亮部分不足时，图标移到未激活轨道。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">纵向与反向布局</text>
      <view class="slider-demo__verticals">
        <Md3eSlider v-model="brightness" orientation="vertical" :length="220" :max="100" :step="10" :disabled="disabled" aria-label="纵向亮度" />
        <Md3eSlider v-model="balance" orientation="vertical" variant="centered" size="m" :length="220" :min="-50" :max="50" :disabled="disabled" aria-label="纵向声道平衡" />
        <text class="component-demo__note">最小值在底部</text>
      </view>
      <view class="slider-demo__example">
        <Md3eSlider v-model="percentage" direction="rtl" :max="100" :step="10" :disabled="disabled" aria-label="从右向左的百分比" />
      </view>
      <text class="component-demo__note">direction="rtl" 时，横向滑块从右向左增加。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">禁用与数值提示</text>
      <Md3eSwitch v-model="disabled" label="禁用示例中的滑块" />
      <view class="slider-demo__example">
        <Md3eSlider v-model="percentage" :max="100" :disabled="disabled" :show-value="false" aria-label="不显示浮动提示的百分比" />
      </view>
      <text class="component-demo__note">此处关闭浮动数值提示，拖动反馈和数值语义仍保留。</text>
    </view>

    <view class="component-demo__section md3e-theme--dark slider-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <view class="slider-demo__example">
        <Md3eSlider v-model="percentage" :max="100" :step="10" :disabled="disabled" aria-label="深色主题百分比" />
      </view>
      <view class="slider-demo__example">
        <Md3eSlider v-model="brightness" size="m" icon="volume_up" :max="100" :disabled="disabled" aria-label="深色主题音量" />
      </view>
      <view class="slider-demo__example">
        <Md3eSlider :default-value="0.4" disabled aria-label="禁用的滑块" />
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.slider-demo__example {
  padding: 36px 8px 12px;
}

.slider-demo__verticals {
  display: flex;
  gap: 48px;
  align-items: center;
  padding: 24px 0 24px 48px;
}

.slider-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
