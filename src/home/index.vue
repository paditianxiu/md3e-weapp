<script setup lang="ts">
definePageJson({
  navigationBarTitleText: 'md3e',
})

const components = [
  { name: 'Button', description: '外观、尺寸和按压反馈', url: '/pages/button/index' },
  { name: 'Button Group', description: '标准式、连接式和选择状态', url: '/pages/button-group/index' },
  { name: 'SegmentedButton', description: '连接描边、互斥单选和多选切换', url: '/pages/segmented-button/index' },
  { name: 'Tabs', description: '主次标签、横向滚动和内容联动', url: '/pages/tabs/index' },
  { name: 'Tooltip', description: '长按提示、操作气泡和边缘翻转', url: '/pages/tooltip/index' },
  { name: 'SplitButton', description: '主操作与下拉菜单', url: '/pages/split-button/index' },
  { name: 'Icon', description: '默认、实心和 700 字重', url: '/pages/icon/index' },
  { name: 'IconButton', description: '图标操作、尺寸、宽度和切换状态', url: '/pages/icon-button/index' },
  { name: 'BadgedBox', description: '圆点、计数和短文本徽标', url: '/pages/badged-box/index' },
  { name: 'Modal Bottom Sheet', description: '半屏、展开和拖动关闭', url: '/pages/modal-bottom-sheet/index' },
  { name: 'SideSheet', description: '同行详情、模态筛选和悬浮样式', url: '/pages/side-sheet/index' },
  { name: 'Card', description: '填充、阴影、描边和卡片操作', url: '/pages/card/index' },
  { name: 'Carousel', description: '横向浏览、主视觉和全屏翻页', url: '/pages/carousel/index' },
  { name: 'Checkbox', description: '选中、半选、全选联动和错误提示', url: '/pages/checkbox/index' },
  { name: 'Radio / RadioGroup', description: '互斥单选、横向排列和禁用状态', url: '/pages/radio/index' },
  { name: 'TopAppBar', description: '顶部标题、导航操作和滚动折叠', url: '/pages/top-app-bar/index' },
  { name: 'Navigation Bar', description: '短导航栏、标准导航栏和徽标', url: '/pages/navigation-bar/index' },
  { name: 'Navigation Rail', description: '可展开侧栏、模态导航和标准轨道', url: '/pages/navigation-rail/index' },
  { name: 'AssistChip', description: '快捷操作、图标和阴影', url: '/pages/assist-chip/index' },
  { name: 'Chips', description: 'ChipSet、建议、筛选和可移除输入项', url: '/pages/chips/index' },
  { name: 'AlertDialog', description: '提示、确认和长正文滚动', url: '/pages/alert-dialog/index' },
  { name: 'FullScreenDialog', description: '全屏编辑、顶部操作和滚动标题栏', url: '/pages/full-screen-dialog/index' },
  { name: 'Divider', description: '横向、纵向、缩进和主题分隔线', url: '/pages/divider/index' },
  { name: 'Fab / ExtendedFab', description: '悬浮操作、尺寸、配色和展开收起', url: '/pages/fab/index' },
  { name: 'FabMenu', description: '悬浮菜单、逐项展开和关闭动画', url: '/pages/fab-menu/index' },
  { name: 'LoadingIndicator', description: '形状变换、加载进度和容器样式', url: '/pages/loading-indicator/index' },
  { name: 'LinearProgress / CircularProgress', description: '确定进度、循环加载和波浪样式', url: '/pages/progress/index' },
  { name: 'Slider', description: '连续、步进、居中和纵向数值调整', url: '/pages/slider/index' },
  { name: 'Menu', description: '弹出菜单、分组、单选和多选', url: '/pages/menu/index' },
  { name: 'Snackbar', description: '底部提示、撤销与自动关闭', url: '/pages/snackbar/index' },
  { name: 'Switch', description: '开关状态、图标和标签', url: '/pages/switch/index' },
  { name: 'TextField', description: '填充、描边和多行文本输入', url: '/pages/text-field/index' },
]
</script>

<template>
  <view class="component-index">
    <view class="component-index__header">
      <text class="component-index__name">md3e</text>
      <text class="component-index__subtitle">Material 3 Expressive 组件</text>
    </view>

    <view class="component-index__list">
      <navigator
        v-for="component in components"
        :key="component.url"
        :url="component.url"
        hover-class="component-index__entry--pressed"
        class="component-index__entry"
      >
        <view>
          <text class="component-index__title">{{ component.name }}</text>
          <text class="component-index__description">{{ component.description }}</text>
        </view>
        <view class="component-index__arrow" aria-hidden="true" />
      </navigator>
    </view>
  </view>
</template>

<style>
.component-index {
  box-sizing: border-box;
  max-width: 640px;
  padding: 16px 16px 40px;
  margin: 0 auto;
  color: var(--md3e-color-on-surface);
}

.component-index__header {
  padding: 24px;
  color: var(--md3e-color-on-primary-container);
  background: var(--md3e-color-primary-container);
  border-radius: 32px;
}

.component-index__name,
.component-index__subtitle,
.component-index__title,
.component-index__description {
  display: block;
}

.component-index__name {
  font-size: 48px;
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -1px;
}

.component-index__subtitle {
  margin-top: 8px;
  font-size: 14px;
  line-height: 20px;
}

.component-index__list {
  margin-top: 12px;
  overflow: hidden;
  background: var(--md3e-color-surface-container-low);
  border-radius: 24px;
}

.component-index__entry {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
}

.component-index__entry + .component-index__entry {
  border-top: 1px solid var(--md3e-color-outline-variant);
}

.component-index__entry--pressed {
  background: var(--md3e-color-surface-container);
}

.component-index__title {
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
}

.component-index__description {
  margin-top: 2px;
  font-size: 13px;
  line-height: 18px;
  color: var(--md3e-color-on-surface-variant);
}

.component-index__arrow {
  flex: none;
  width: 8px;
  height: 8px;
  margin-right: 3px;
  border-top: 2px solid var(--md3e-color-primary);
  border-right: 2px solid var(--md3e-color-primary);
  transform: rotate(45deg);
}
</style>
