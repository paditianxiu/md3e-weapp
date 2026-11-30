<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eCircularProgress, Md3eLinearProgress, Md3eSlider, Md3eSwitch } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Progress' })

const progress = ref(40)
const wavy = ref(true)
const thick = ref(false)
const reducedMotion = ref(false)
const milestones = [0, 25, 50, 75, 100]
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Progress</text>
      <text class="component-demo__intro">线性和环形进度指示器，用确定进度表达完成比例，用循环动画表达等待。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">实际进度：{{ Math.round(progress) }}%</text>
      <view class="progress-demo__line">
        <Md3eLinearProgress :value="progress / 100" :shape="wavy ? 'wavy' : 'flat'" :thickness="thick ? 'thick' : 'default'" :reduced-motion="reducedMotion" aria-label="文件下载进度" />
      </view>
      <view class="progress-demo__row">
        <Md3eCircularProgress :value="progress / 100" :shape="wavy ? 'wavy' : 'flat'" :thickness="thick ? 'thick' : 'default'" :reduced-motion="reducedMotion" aria-label="文件下载进度" />
        <text class="component-demo__note">拖动滑块，观察进度过渡和波浪变化。</text>
      </view>
      <view class="progress-demo__slider">
        <Md3eSlider v-model="progress" :max="100" :step="1" :value-text="`${Math.round(progress)}%`" aria-label="下载进度" />
      </view>
      <Md3eSwitch v-model="wavy" label="波浪形状" />
      <Md3eSwitch v-model="thick" label="加粗线条" />
      <Md3eSwitch v-model="reducedMotion" label="减少动态效果" />
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">循环加载</text>
      <view class="progress-demo__line">
        <Md3eLinearProgress :shape="wavy ? 'wavy' : 'flat'" :thickness="thick ? 'thick' : 'default'" :reduced-motion="reducedMotion" aria-label="正在加载列表" />
      </view>
      <view class="progress-demo__row">
        <Md3eCircularProgress :shape="wavy ? 'wavy' : 'flat'" :thickness="thick ? 'thick' : 'default'" :reduced-motion="reducedMotion" aria-label="正在加载列表" />
        <text class="component-demo__note">省略 value 或传入 null；没有当前百分比。</text>
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">线性：直线与波浪</text>
      <view v-for="value in milestones" :key="value" class="progress-demo__milestone">
        <text class="component-demo__group-label">{{ value }}%</text>
        <Md3eLinearProgress :value="value / 100" :reduced-motion="reducedMotion" :aria-label="`直线进度 ${value}%`" />
        <Md3eLinearProgress :value="value / 100" shape="wavy" :reduced-motion="reducedMotion" :aria-label="`波浪进度 ${value}%`" />
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">环形：直线与波浪</text>
      <view class="progress-demo__milestones">
        <view v-for="value in milestones" :key="value" class="progress-demo__column">
          <Md3eCircularProgress :value="value / 100" :reduced-motion="reducedMotion" :aria-label="`环形进度 ${value}%`" />
          <Md3eCircularProgress :value="value / 100" shape="wavy" :reduced-motion="reducedMotion" :aria-label="`波浪环形进度 ${value}%`" />
          <text class="component-demo__note">{{ value }}%</text>
        </view>
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">反向、宽度和尺寸</text>
      <view class="progress-demo__line">
        <Md3eLinearProgress :value="progress / 100" direction="rtl" :reduced-motion="reducedMotion" aria-label="从右向左的下载进度" />
      </view>
      <view class="progress-demo__line progress-demo__full-width">
        <Md3eLinearProgress :value="progress / 100" shape="wavy" :reduced-motion="reducedMotion" aria-label="填满容器的下载进度" />
      </view>
      <view class="progress-demo__row">
        <Md3eCircularProgress :value="progress / 100" :size="28" :reduced-motion="reducedMotion" aria-label="小尺寸下载进度" />
        <Md3eCircularProgress :value="progress / 100" shape="wavy" thickness="thick" :size="72" :reduced-motion="reducedMotion" aria-label="大尺寸下载进度" />
      </view>
    </view>

    <view class="component-demo__section progress-demo__custom">
      <text class="component-demo__heading">自定义配色与静止波浪</text>
      <view class="progress-demo__line">
        <Md3eLinearProgress :value="0.6" shape="wavy" :amplitude="0.5" :wave-speed="0" :reduced-motion="reducedMotion" aria-label="静止的半振幅进度" />
      </view>
      <view class="progress-demo__row">
        <Md3eCircularProgress :value="0.6" shape="wavy" :amplitude="0.5" :wave-speed="0" :reduced-motion="reducedMotion" aria-label="静止的半振幅进度" />
        <Md3eCircularProgress shape="wavy" thickness="thick" :reduced-motion="reducedMotion" aria-label="正在同步" />
      </view>
    </view>

    <view class="component-demo__section md3e-theme--dark progress-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <view class="progress-demo__line">
        <Md3eLinearProgress :value="progress / 100" shape="wavy" :reduced-motion="reducedMotion" aria-label="深色主题下载进度" />
      </view>
      <view class="progress-demo__row">
        <Md3eCircularProgress :value="progress / 100" :reduced-motion="reducedMotion" aria-label="深色主题下载进度" />
        <Md3eCircularProgress shape="wavy" :reduced-motion="reducedMotion" aria-label="正在加载" />
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.progress-demo__line {
  padding: 20px 0;
}

.progress-demo__row,
.progress-demo__milestones {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
  padding: 16px 0;
}

.progress-demo__row .component-demo__note {
  flex: 1;
  min-width: 120px;
}

.progress-demo__slider {
  padding: 36px 8px 12px;
}

.progress-demo__milestone,
.progress-demo__column {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
  padding: 12px 0;
}

.progress-demo__column {
  align-items: center;
}

.progress-demo__full-width {
  --md3e-linear-progress-width: 100%;
}

.progress-demo__custom {
  --md3e-progress-color: var(--md3e-color-tertiary);
  --md3e-progress-track-color: var(--md3e-color-tertiary-container);
}

.progress-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
