<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../md3e/navigation/types'
import { ref } from 'wevu'
import Md3eNavigationBar from '../md3e/navigation-bar/NavigationBar.vue'
import ComponentGallery from '../pages/components/gallery/ComponentGallery.vue'

definePageJson({
  navigationBarTitleText: 'md3e',
  disableScroll: true,
  componentPlaceholder: { 'component-gallery': 'view' },
})

const selected = ref<NavigationKey>('home')
const destinations: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'components', icon: 'widgets', label: '组件' },
]

const examples = [
  { names: ['Button'], description: '外观、尺寸和按压反馈', url: '/pages/button/index' },
  { names: ['ButtonGroup', 'ButtonGroupItem'], description: '标准式、连接式和选择状态', url: '/pages/button-group/index' },
  { names: ['SegmentedButton', 'SingleChoiceSegmentedButtonRow', 'MultiChoiceSegmentedButtonRow'], description: '连接描边、互斥单选和多选切换', url: '/pages/segmented-button/index' },
  { names: ['Tabs', 'Tab', 'TabPanel'], description: '主次标签、横向滚动和内容联动', url: '/pages/tabs/index' },
  { names: ['PlainTooltip', 'RichTooltip', 'TooltipTrigger'], description: '长按提示、操作气泡和边缘翻转', url: '/pages/tooltip/index' },
  { names: ['SplitButton'], description: '主操作与下拉菜单', url: '/pages/split-button/index' },
  { names: ['Icon'], description: '完整图标目录、搜索和复制名称', url: '/pages/icon/index' },
  { names: ['IconButton'], description: '图标操作、尺寸、宽度和切换状态', url: '/pages/icon-button/index' },
  { names: ['Badge', 'BadgedBox'], description: '圆点、计数和短文本徽标', url: '/pages/badged-box/index' },
  { names: ['ModalBottomSheet'], description: '半屏、展开和拖动关闭', url: '/pages/modal-bottom-sheet/index' },
  { names: ['SideSheet'], description: '同行详情、模态筛选和悬浮样式', url: '/pages/side-sheet/index' },
  { names: ['Card'], description: '填充、阴影、描边和卡片操作', url: '/pages/card/index' },
  { names: ['Carousel', 'CarouselItem'], description: '横向浏览、主视觉和全屏翻页', url: '/pages/carousel/index' },
  { names: ['Checkbox'], description: '选中、半选、全选联动和错误提示', url: '/pages/checkbox/index' },
  { names: ['Radio', 'RadioGroup'], description: '互斥单选、横向排列和禁用状态', url: '/pages/radio/index' },
  { names: ['TopAppBar'], description: '顶部标题、导航操作和滚动折叠', url: '/pages/top-app-bar/index' },
  { names: ['NavigationBar', 'ShortNavigationBar'], description: '标准导航栏、短导航栏和徽标', url: '/pages/navigation-bar/index' },
  { names: ['NavigationRail', 'WideNavigationRail', 'ModalWideNavigationRail'], description: '标准轨道、可展开侧栏和模态导航', url: '/pages/navigation-rail/index' },
  { names: ['AssistChip'], description: '快捷操作、图标和阴影', url: '/pages/assist-chip/index' },
  { names: ['ChipSet', 'SuggestionChip', 'FilterChip', 'InputChip', 'InputChipGroup'], description: '建议、筛选和可移除输入项', url: '/pages/chips/index' },
  { names: ['AlertDialog'], description: '提示、确认和长正文滚动', url: '/pages/alert-dialog/index' },
  { names: ['DatePicker', 'DatePickerDialog'], description: '日历、手动输入和日期确认', url: '/pages/date-picker/index' },
  { names: ['TimePicker', 'TimeInput', 'TimePickerDialog'], description: '时钟拨盘、数字输入和时间确认', url: '/pages/time-picker/index' },
  { names: ['FullScreenDialog'], description: '全屏编辑、顶部操作和滚动标题栏', url: '/pages/full-screen-dialog/index' },
  { names: ['Divider'], description: '横向、纵向、缩进和主题分隔线', url: '/pages/divider/index' },
  { names: ['Fab', 'ExtendedFab'], description: '悬浮操作、尺寸、配色和展开收起', url: '/pages/fab/index' },
  { names: ['FabMenu'], description: '悬浮菜单、逐项展开和关闭动画', url: '/pages/fab-menu/index' },
  { names: ['PullToRefresh'], description: '下拉刷新、回弹和加载指示器', url: '/pages/pull-to-refresh/index' },
  { names: ['LoadingIndicator'], description: '形状变换、加载进度和容器样式', url: '/pages/loading-indicator/index' },
  { names: ['LinearProgress', 'CircularProgress'], description: '确定进度、循环加载和波浪样式', url: '/pages/progress/index' },
  { names: ['Slider'], description: '连续、步进、居中和纵向数值调整', url: '/pages/slider/index' },
  { names: ['Menu', 'MenuItem', 'MenuSection', 'MenuTrigger'], description: '弹出菜单、分组、单选和多选', url: '/pages/menu/index' },
  { names: ['Snackbar'], description: '底部提示、撤销与自动关闭', url: '/pages/snackbar/index' },
  { names: ['Switch'], description: '开关状态、图标和标签', url: '/pages/switch/index' },
  { names: ['TextField'], description: '填充、描边和多行文本输入', url: '/pages/text-field/index' },
]
const componentCount = examples.reduce((count, example) => count + example.names.length, 0)
</script>

<template>
  <view class="showcase">
    <scroll-view v-if="selected === 'home'" class="showcase__scroll" scroll-y>
      <view class="showcase__content">
        <ComponentGallery />
      </view>
    </scroll-view>

    <scroll-view v-else class="showcase__scroll" scroll-y>
      <view class="showcase__content">
        <view class="showcase__heading">
          <text class="showcase__title">组件</text>
          <text class="showcase__count">{{ componentCount }} 个组件</text>
        </view>
        <view class="showcase__list">
          <navigator
            v-for="example in examples"
            :key="example.url"
            :url="example.url"
            hover-class="showcase__entry--pressed"
            class="showcase__entry"
          >
            <view class="showcase__entry-body">
              <view class="showcase__names">
                <text v-for="name in example.names" :key="name" class="showcase__name">{{ name }}</text>
              </view>
              <text class="showcase__description">{{ example.description }}</text>
            </view>
            <view class="showcase__arrow" aria-hidden="true" />
          </navigator>
        </view>
      </view>
    </scroll-view>

    <view class="showcase__navigation">
      <Md3eNavigationBar v-model="selected" :items="destinations" />
    </view>
  </view>
</template>

<style>
.showcase {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface);
}

.showcase__scroll {
  flex: 1 1 0;
  width: 100%;
  height: 0;
}

.showcase__content {
  box-sizing: border-box;
  max-width: 640px;
  padding: 16px 16px 24px;
  margin: 0 auto;
}

.showcase__hero {
  padding: 28px 24px 24px;
  color: var(--md3e-color-on-primary-container);
  background: var(--md3e-color-primary-container);
  border-radius: 32px;
}

.showcase__brand,
.showcase__subtitle,
.showcase__title,
.showcase__count,
.showcase__description {
  display: block;
}

.showcase__brand {
  font-size: 52px;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -1.5px;
}

.showcase__subtitle {
  margin-top: 10px;
  font-size: 15px;
  line-height: 22px;
}

.showcase__cta {
  display: flex;
  margin-top: 24px;
}

.showcase__heading {
  display: flex;
  gap: 12px;
  align-items: baseline;
  padding: 12px 8px 18px;
}

.showcase__title {
  font-size: 32px;
  font-weight: 600;
  line-height: 40px;
}

.showcase__count,
.showcase__description {
  font-size: 13px;
  line-height: 20px;
  color: var(--md3e-color-on-surface-variant);
}

.showcase__list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.showcase__entry {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
  border-radius: 12px;
}

.showcase__entry:first-child {
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
}

.showcase__entry:last-child {
  border-bottom-right-radius: 24px;
  border-bottom-left-radius: 24px;
}

.showcase__entry--pressed {
  background: var(--md3e-color-secondary-container);
}

.showcase__entry-body {
  min-width: 0;
}

.showcase__names {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 10px;
}

.showcase__name {
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
  overflow-wrap: anywhere;
}

.showcase__description {
  margin-top: 3px;
}

.showcase__arrow {
  flex: 0 0 7px;
  height: 7px;
  margin: 0 3px;
  border-top: 2px solid var(--md3e-color-on-surface-variant);
  border-right: 2px solid var(--md3e-color-on-surface-variant);
  transform: rotate(45deg);
}

.showcase__navigation {
  flex: none;
}
</style>
