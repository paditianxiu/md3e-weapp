<script setup lang="ts">
import type { IconButtonSize, IconButtonVariant, IconButtonWidth } from '../../md3e'
import { ref } from 'wevu'
import { Md3eIcon, Md3eIconButton, Md3eSwitch } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'IconButton',
})

const variants: IconButtonVariant[] = ['standard', 'filled', 'tonal', 'outlined']
const sizes: { value: IconButtonSize, height: number }[] = [
  { value: 'xs', height: 32 },
  { value: 's', height: 40 },
  { value: 'm', height: 56 },
  { value: 'l', height: 96 },
  { value: 'xl', height: 136 },
]
const widths: IconButtonWidth[] = ['narrow', 'default', 'wide']
const saved = ref(false)
const playing = ref(false)
const disabled = ref(false)
const lastAction = ref('点按按钮查看操作反馈')
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">IconButton</text>
      <text class="component-demo__intro">用图标呈现常用操作，支持形状变化和选中状态。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">四种外观</text>
      <view class="icon-button-demo__variants">
        <view v-for="variant in variants" :key="variant" class="icon-button-demo__example">
          <Md3eIconButton :variant="variant" icon="settings" aria-label="打开设置" @tap="lastAction = `设置：${variant}`" />
          <text class="component-demo__note">{{ variant }}</text>
        </view>
      </view>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">尺寸与宽度</text>
      <view v-for="item in sizes" :key="item.value" class="component-demo__group-example">
        <text class="component-demo__group-label">{{ item.value.toUpperCase() }} · {{ item.height }}px</text>
        <scroll-view scroll-x class="icon-button-demo__width-scroll">
          <view class="icon-button-demo__width-row">
            <view v-for="width in widths" :key="width" class="icon-button-demo__example">
              <Md3eIconButton
                :size="item.value"
                :width="width"
                variant="filled"
                icon="add"
                aria-label="新建项目"
                @tap="lastAction = `新建：${item.value} / ${width}`"
              />
              <text class="component-demo__note">{{ width }}</text>
            </view>
          </view>
        </scroll-view>
      </view>
      <text class="component-demo__note">横向滑动查看宽度。较小尺寸仍保留至少 48px 的触控区域。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">圆形与方形</text>
      <view class="icon-button-demo__row">
        <Md3eIconButton variant="tonal" size="m" icon="edit" aria-label="编辑" @tap="lastAction = '圆形编辑按钮'" />
        <Md3eIconButton variant="tonal" size="m" shape="square" icon="edit" aria-label="编辑" @tap="lastAction = '方形编辑按钮'" />
      </view>
      <text class="component-demo__note">按住按钮查看圆角变化。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">继承颜色与 Vibrant</text>
      <view class="icon-button-demo__inherited-color">
        <view class="icon-button-demo__row">
          <Md3eIconButton icon="favorite" aria-label="喜欢" @tap="lastAction = '继承周围内容颜色'" />
          <Md3eIconButton variant="outlined" icon="favorite" aria-label="喜欢" @tap="lastAction = '继承颜色的描边按钮'" />
          <Md3eIconButton vibrant icon="favorite" aria-label="喜欢" @tap="lastAction = '使用主题图标颜色'" />
          <Md3eIconButton variant="outlined" vibrant icon="favorite" aria-label="喜欢" @tap="lastAction = '使用主题图标及描边颜色'" />
        </view>
      </view>
      <text class="component-demo__note">前两个继承容器颜色，后两个使用 vibrant 主题颜色。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">切换状态</text>
      <view class="icon-button-demo__row">
        <Md3eIconButton v-for="variant in variants" :key="variant" v-model:selected="saved" :variant="variant" icon="bookmark" aria-label="收藏" />
        <Md3eIconButton v-model:selected="saved" variant="filled" shape="square" icon="bookmark" aria-label="收藏" />
      </view>
      <text class="component-demo__note">{{ saved ? '已收藏，图标填充并改变形状' : '未收藏，点按任一按钮同步切换' }}</text>
      <view class="icon-button-demo__row">
        <Md3eIconButton
          v-model:selected="playing"
          icon="play_arrow"
          selected-icon="pause"
          variant="tonal"
          :aria-label="playing ? '暂停播放' : '开始播放'"
        />
        <Md3eIconButton :default-selected="false" icon="favorite" aria-label="喜欢" @change="lastAction = $event ? '独立按钮：已喜欢' : '独立按钮：取消喜欢'" />
      </view>
      <text class="component-demo__note">左侧按状态替换图标；右侧通过 default-selected 管理独立切换状态。</text>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">自定义图标</text>
      <Md3eIconButton v-slot="{ selected, size }" :default-selected="false" variant="outlined" aria-label="星标">
        <Md3eIcon name="star" :fill="selected" :size="size" :weight="700" />
      </Md3eIconButton>
      <text class="component-demo__note">插槽接收 selected 和 size，使自定义图标跟随状态和尺寸。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">禁用状态</text>
      <Md3eSwitch v-model="disabled" label="禁用下方按钮" />
      <view class="icon-button-demo__row">
        <Md3eIconButton v-for="variant in variants" :key="variant" :variant="variant" :disabled="disabled" icon="delete" aria-label="删除项目" @tap="lastAction = `删除项目：${variant}`" />
        <Md3eIconButton :disabled="disabled" :default-selected="true" variant="filled" icon="bookmark" aria-label="收藏" />
        <Md3eIconButton :disabled="disabled" :default-selected="false" variant="filled" icon="bookmark" aria-label="收藏" />
      </view>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section md3e-theme--dark icon-button-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <view class="icon-button-demo__row">
        <Md3eIconButton v-for="variant in variants" :key="variant" :variant="variant" :default-selected="false" icon="favorite" aria-label="喜欢" />
      </view>
      <view class="icon-button-demo__row">
        <Md3eIconButton v-for="variant in variants" :key="variant" :variant="variant" :default-selected="true" icon="favorite" aria-label="喜欢" />
      </view>
      <view class="icon-button-demo__row">
        <Md3eIconButton v-for="variant in variants" :key="variant" :variant="variant" disabled icon="delete" aria-label="删除项目" />
      </view>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.icon-button-demo__variants,
.icon-button-demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.icon-button-demo__row {
  padding: 8px 0;
}

.icon-button-demo__variants {
  justify-content: space-around;
}

.icon-button-demo__example {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: center;
  padding: 4px 0;
}

.icon-button-demo__width-scroll {
  width: 100%;
}

.icon-button-demo__width-row {
  display: inline-flex;
  gap: 16px;
  padding: 4px 0;
  white-space: nowrap;
}

.icon-button-demo__inherited-color {
  color: var(--md3e-color-tertiary);
}

.icon-button-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
