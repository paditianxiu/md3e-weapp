<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eLoadingIndicator, Md3eSlider, Md3eSwitch } from '../../md3e'

definePageJson({ navigationBarTitleText: 'LoadingIndicator' })

const progress = ref(40)
const determinate = ref(false)
const reducedMotion = ref(false)
const sizes = [32, 48, 64, 96]
const milestones = [0, 25, 50, 75, 100]
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">LoadingIndicator</text>
      <text class="component-demo__intro">用持续变换的形状表达等待，也可随实际进度从圆形变化为花瓣形。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">循环加载</text>
      <view class="loading-demo__row">
        <view class="loading-demo__example">
          <Md3eLoadingIndicator :reduced-motion="reducedMotion" aria-label="正在加载内容" />
          <text class="component-demo__note">默认</text>
        </view>
        <view class="loading-demo__example">
          <Md3eLoadingIndicator contained :reduced-motion="reducedMotion" aria-label="正在加载内容" />
          <text class="component-demo__note">Contained</text>
        </view>
      </view>
      <Md3eSwitch v-model="reducedMotion" label="减少动态效果" />
      <text class="component-demo__note">七种形状循环变换；减少动态效果时固定显示初始形状。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">实际进度</text>
      <view class="loading-demo__row">
        <Md3eLoadingIndicator :progress="progress / 100" aria-label="文件上传进度" />
        <Md3eLoadingIndicator contained :progress="progress / 100" aria-label="文件上传进度" />
        <text class="loading-demo__percentage">{{ Math.round(progress) }}%</text>
      </view>
      <view class="loading-demo__slider">
        <Md3eSlider v-model="progress" :min="0" :max="100" :step="1" :value-text="`${Math.round(progress)}%`" aria-label="文件上传进度" />
      </view>
      <view class="loading-demo__milestones">
        <view v-for="value in milestones" :key="value" class="loading-demo__example">
          <Md3eLoadingIndicator :progress="value / 100" :aria-label="`进度 ${value}%`" />
          <text class="component-demo__note">{{ value }}%</text>
        </view>
      </view>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">模式切换</text>
      <Md3eSwitch v-model="determinate" label="使用实际进度" />
      <view class="loading-demo__row">
        <Md3eLoadingIndicator
          contained
          :progress="determinate ? progress / 100 : null"
          :reduced-motion="reducedMotion"
          :aria-label="determinate ? '文件上传进度' : '正在准备上传'"
        />
        <text class="component-demo__note">{{ determinate ? `上传 ${Math.round(progress)}%` : '正在准备上传…' }}</text>
      </view>
      <text class="component-demo__note">省略 progress 或传入 null 时循环加载；传入 0 时显示零进度。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">尺寸</text>
      <scroll-view scroll-x class="loading-demo__scroll">
        <view class="loading-demo__sizes">
          <view v-for="size in sizes" :key="size" class="loading-demo__example">
            <Md3eLoadingIndicator contained :size="size" :reduced-motion="reducedMotion" aria-label="正在加载内容" />
            <text class="component-demo__note">{{ size }}px</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <view class="component-demo__section loading-demo__custom">
      <text class="component-demo__heading">自定义配色</text>
      <view class="loading-demo__row">
        <Md3eLoadingIndicator :reduced-motion="reducedMotion" aria-label="正在加载内容" />
        <Md3eLoadingIndicator contained :reduced-motion="reducedMotion" aria-label="正在加载内容" />
      </view>
    </view>

    <view class="component-demo__section md3e-theme--dark loading-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <view class="loading-demo__row">
        <Md3eLoadingIndicator :reduced-motion="reducedMotion" aria-label="正在加载内容" />
        <Md3eLoadingIndicator contained :reduced-motion="reducedMotion" aria-label="正在加载内容" />
        <Md3eLoadingIndicator contained :progress="progress / 100" aria-label="文件上传进度" />
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.loading-demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
  padding: 12px 0;
}

.loading-demo__example {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: center;
}

.loading-demo__percentage {
  font-size: 20px;
  font-weight: 500;
}

.loading-demo__slider {
  padding: 36px 8px 12px;
}

.loading-demo__milestones {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
}

.loading-demo__scroll {
  width: 100%;
}

.loading-demo__sizes {
  display: inline-flex;
  gap: 24px;
  align-items: center;
  padding: 12px 0;
}

.loading-demo__custom {
  --md3e-loading-indicator-color: var(--md3e-color-on-tertiary-container);
  --md3e-loading-indicator-container-color: var(--md3e-color-tertiary-container);
}

.loading-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
