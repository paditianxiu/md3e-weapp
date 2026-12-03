<script setup lang="ts">
import type { ButtonGroupValue, CarouselEntry, FabMenuItem, IconName, NavigationDestination, NavigationKey, SegmentedButtonValue, TabValue } from '../../../md3e'
import { ref } from 'wevu'
import {
  Md3eAlertDialog,
  Md3eAssistChip,
  Md3eBadge,
  Md3eBadgedBox,
  Md3eButton,
  Md3eButtonGroup,
  Md3eButtonGroupItem,
  Md3eCard,
  Md3eCarousel,
  Md3eCarouselItem,
  Md3eCheckbox,
  Md3eChipSet,
  Md3eCircularProgress,
  Md3eDatePicker,
  Md3eDatePickerDialog,
  Md3eDivider,
  Md3eExtendedFab,
  Md3eFab,
  Md3eFabMenu,
  Md3eFilterChip,
  Md3eFullScreenDialog,
  Md3eIcon,
  Md3eIconButton,
  Md3eInputChip,
  Md3eInputChipGroup,
  Md3eLinearProgress,
  Md3eLoadingIndicator,
  Md3eMenu,
  Md3eMenuItem,
  Md3eMenuSection,
  Md3eMenuTrigger,
  Md3eModalBottomSheet,
  Md3eModalWideNavigationRail,
  Md3eMultiChoiceSegmentedButtonRow,
  Md3eNavigationBar,
  Md3eNavigationRail,
  Md3ePlainTooltip,
  Md3eRadio,
  Md3eRadioGroup,
  Md3eRichTooltip,
  Md3eSegmentedButton,
  Md3eShortNavigationBar,
  Md3eSideSheet,
  Md3eSingleChoiceSegmentedButtonRow,
  Md3eSlider,
  Md3eSnackbar,
  Md3eSplitButton,
  Md3eSuggestionChip,
  Md3eSwitch,
  Md3eTab,
  Md3eTabPanel,
  Md3eTabs,
  Md3eTextField,
  Md3eTimeInput,
  Md3eTimePicker,
  Md3eTimePickerDialog,
  Md3eTooltipTrigger,
  Md3eTopAppBar,
  Md3eWideNavigationRail,
} from '../../../md3e'
import PullToRefreshDemo from '../../pull-to-refresh/PullToRefreshDemo.vue'

defineComponentJson({ component: true })

const favorite = ref(false)
const period = ref<ButtonGroupValue[]>(['week'])
const chipSelected = ref(false)
const people = ref(['alex'])
const notice = ref(true)
const checked = ref(false)
const notification = ref('all')
const single = ref<SegmentedButtonValue>('all')
const multiple = ref<SegmentedButtonValue[]>(['image'])
const tab = ref<TabValue>('recent')
const progress = ref(64)
const title = ref('')
const activeDestination = ref<NavigationKey>('inbox')
const expandedRail = ref(false)
const modalRail = ref(false)
// Keep only one of the always-rendered native page containers mounted.
type Dialog = 'alert' | 'full-screen' | 'bottom-sheet' | 'date-picker' | 'time-picker'
const activeDialog = ref<Dialog | null>(null)
const dialogOpen = ref(false)
const inlineDate = ref('')
const confirmedDate = ref('')
const inlineTime = ref('14:35')
const confirmedTime = ref('08:30')
const sideSheetOpen = ref(false)
const snackbarOpen = ref(false)
const snackbarMessage = ref('')
const carouselIndex = ref(0)

const destinations: NavigationDestination[] = [
  { key: 'inbox', icon: 'inbox', label: '收件箱' },
  { key: 'starred', icon: 'star', label: '星标' },
  { key: 'archive', icon: 'archive', label: '归档' },
]
const carouselItems: (CarouselEntry & { title: string, icon: IconName })[] = [
  { id: 'one', title: '设计', icon: 'palette' },
  { id: 'two', title: '开发', icon: 'code' },
  { id: 'three', title: '交付', icon: 'send' },
]
const fabItems: FabMenuItem[] = [
  { key: 'note', label: '新建笔记', icon: 'edit' },
  { key: 'folder', label: '新建文件夹', icon: 'create_new_folder' },
]

function openDialog(dialog: Dialog) {
  if (activeDialog.value !== null) {
    return
  }
  activeDialog.value = dialog
  dialogOpen.value = true
}

function onDialogClosed() {
  activeDialog.value = null
}

function showSnackbar(message: string) {
  snackbarMessage.value = message
  snackbarOpen.value = true
}
</script>

<template>
  <view class="component-gallery">
    <view class="component-gallery__section">
      <text class="component-gallery__heading">按钮与图标</text>
      <view class="component-gallery__row">
        <Md3eButton @tap="showSnackbar('已点按按钮')">保存</Md3eButton>
        <Md3eButton variant="outlined" @tap="showSnackbar('已点按描边按钮')">编辑</Md3eButton>
        <Md3eIconButton v-model:selected="favorite" icon="favorite" variant="tonal" aria-label="喜欢" />
        <Md3eBadgedBox>
          <Md3eIcon name="notifications" :size="24" />
          <template #badge><Md3eBadge :count="3" /></template>
        </Md3eBadgedBox>
      </view>
      <Md3eButtonGroup v-model="period" variant="connected" selection-mode="single" aria-label="统计周期">
        <Md3eButtonGroupItem value="day">天</Md3eButtonGroupItem>
        <Md3eButtonGroupItem value="week">周</Md3eButtonGroupItem>
        <Md3eButtonGroupItem value="month">月</Md3eButtonGroupItem>
      </Md3eButtonGroup>
      <view class="component-gallery__row">
        <Md3eFab icon="add" size="small" aria-label="新建" @tap="showSnackbar('新建')" />
        <Md3eExtendedFab icon="edit" label="写笔记" @tap="showSnackbar('写笔记')" />
        <Md3eFabMenu :items="fabItems" aria-label="新建菜单" @select="showSnackbar($event.label)" />
      </view>
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">分段按钮与标签页</text>
      <Md3eSingleChoiceSegmentedButtonRow v-model="single" aria-label="查看范围">
        <Md3eSegmentedButton value="all" label="全部" />
        <Md3eSegmentedButton value="recent" label="最近" />
      </Md3eSingleChoiceSegmentedButtonRow>
      <Md3eMultiChoiceSegmentedButtonRow v-model="multiple" aria-label="内容类型">
        <Md3eSegmentedButton value="image" label="图片" />
        <Md3eSegmentedButton value="video" label="视频" />
      </Md3eMultiChoiceSegmentedButtonRow>
      <Md3eTabs v-model="tab" aria-label="文件">
        <template #tabs>
          <Md3eTab value="recent" label="最近" />
          <Md3eTab value="saved" label="收藏" />
        </template>
        <Md3eTabPanel value="recent"><text class="component-gallery__panel">最近打开的文件</text></Md3eTabPanel>
        <Md3eTabPanel value="saved"><text class="component-gallery__panel">已收藏的文件</text></Md3eTabPanel>
      </Md3eTabs>
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">标签与表单</text>
      <Md3eChipSet aria-label="筛选与快捷操作">
        <Md3eAssistChip leading-icon="event" @tap="showSnackbar('已添加到日历')">日历</Md3eAssistChip>
        <Md3eSuggestionChip @tap="showSnackbar('已使用建议回复')">好的</Md3eSuggestionChip>
        <Md3eFilterChip v-model="chipSelected">仅看图片</Md3eFilterChip>
      </Md3eChipSet>
      <Md3eInputChipGroup v-model="people" selection-mode="multiple" aria-label="收件人">
        <Md3eInputChip value="alex" label="Alex" avatar-text="A" />
        <Md3eInputChip value="sam" label="Sam" avatar-text="S" />
      </Md3eInputChipGroup>
      <Md3eDivider />
      <Md3eTextField v-model="title" label="笔记标题" variant="outlined" />
      <view class="component-gallery__row">
        <Md3eSwitch v-model="notice" label="接收通知" />
        <Md3eCheckbox v-model="checked" label="已读" />
      </view>
      <Md3eRadioGroup v-model="notification" aria-label="通知范围">
        <Md3eRadio value="all" label="全部动态" />
        <Md3eRadio value="mentions" label="仅提及我" />
      </Md3eRadioGroup>
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">日期选择</text>
      <Md3eDatePicker v-model="inlineDate" />
      <view class="component-gallery__row">
        <Md3eButton variant="tonal" @tap="openDialog('date-picker')">{{ confirmedDate || '打开日期弹窗' }}</Md3eButton>
      </view>
      <Md3eDatePickerDialog v-if="activeDialog === 'date-picker'" v-model="dialogOpen" v-model:date="confirmedDate" @closed="onDialogClosed" />
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">时间选择</text>
      <Md3eTimePicker v-model="inlineTime" />
      <Md3eTimeInput v-model="inlineTime" />
      <view class="component-gallery__row">
        <Md3eButton variant="tonal" @tap="openDialog('time-picker')">修改提醒时间 {{ confirmedTime }}</Md3eButton>
      </view>
      <Md3eTimePickerDialog v-if="activeDialog === 'time-picker'" v-model="dialogOpen" v-model:time="confirmedTime" @closed="onDialogClosed" />
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">卡片与轮播</text>
      <Md3eCard variant="outlined">
        <view class="component-gallery__tile">
          <Md3eIcon name="description" :size="24" />
          <text>{{ title || '项目笔记' }}</text>
        </view>
      </Md3eCard>
      <Md3eCarousel v-model="carouselIndex" :items="carouselItems" layout="multi-browse" :height="112" :item-width="132" aria-label="项目阶段">
        <template #item="{ item }">
          <Md3eCarouselItem interactive :aria-label="item.title" @action="showSnackbar(item.title)">
            <view class="component-gallery__tile component-gallery__tile--carousel">
              <Md3eIcon :name="item.icon" :size="24" />
              <text>{{ item.title }}</text>
            </view>
          </Md3eCarouselItem>
        </template>
      </Md3eCarousel>
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">进度与滑块</text>
      <Md3eSlider v-model="progress" :max="100" :step="1" aria-label="进度" />
      <Md3eLinearProgress :value="progress / 100" shape="wavy" aria-label="线性进度" />
      <view class="component-gallery__row">
        <Md3eCircularProgress :value="progress / 100" aria-label="圆形进度" />
        <Md3eLoadingIndicator :progress="progress / 100" aria-label="加载指示" />
        <text>{{ progress }}%</text>
      </view>
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">下拉刷新</text>
      <PullToRefreshDemo />
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">菜单与提示</text>
      <view class="component-gallery__row">
        <Md3eMenuTrigger aria-label="文件操作">
          <template #trigger><Md3eButton variant="tonal">菜单</Md3eButton></template>
          <Md3eMenu @action="showSnackbar(String($event))">
            <Md3eMenuSection title="文件">
              <Md3eMenuItem value="编辑" label="编辑" icon="edit" />
              <Md3eMenuItem value="归档" label="归档" icon="archive" />
            </Md3eMenuSection>
          </Md3eMenu>
        </Md3eMenuTrigger>
        <Md3eSplitButton label="发送" icon="send" menu-label="更多发送选项" @tap="showSnackbar('已发送')">
          <template #menu>
            <Md3eMenu @action="showSnackbar(String($event))">
              <Md3eMenuItem value="定时发送" label="定时发送" icon="schedule" />
            </Md3eMenu>
          </template>
        </Md3eSplitButton>
      </view>
      <view class="component-gallery__row">
        <Md3eTooltipTrigger>
          <template #trigger><Md3eButton variant="outlined">长按提示</Md3eButton></template>
          <Md3ePlainTooltip text="这是一条简短提示" />
        </Md3eTooltipTrigger>
        <Md3eTooltipTrigger trigger="tap">
          <template #trigger><Md3eButton variant="outlined">操作提示</Md3eButton></template>
          <Md3eRichTooltip subhead="文件权限" text="你可以查看此文件。" action-label="知道了" />
        </Md3eTooltipTrigger>
        <Md3eButton variant="text" @tap="showSnackbar('已保存到草稿')">显示 Snackbar</Md3eButton>
      </view>
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">对话框与面板</text>
      <view class="component-gallery__row">
        <Md3eButton variant="tonal" @tap="openDialog('alert')">对话框</Md3eButton>
        <Md3eButton variant="tonal" @tap="openDialog('full-screen')">全屏对话框</Md3eButton>
        <Md3eButton variant="outlined" @tap="openDialog('bottom-sheet')">底部面板</Md3eButton>
        <Md3eButton variant="outlined" @tap="sideSheetOpen = true">侧边面板</Md3eButton>
      </view>
      <Md3eAlertDialog v-if="activeDialog === 'alert'" v-model="dialogOpen" headline="保存笔记？" supporting-text="保存后可以在草稿中继续编辑。" @closed="onDialogClosed">
        <template #dismiss-button><Md3eButton variant="text" @tap="dialogOpen = false">取消</Md3eButton></template>
        <template #confirm-button><Md3eButton variant="text" @tap="dialogOpen = false">保存</Md3eButton></template>
      </Md3eAlertDialog>
      <Md3eFullScreenDialog v-if="activeDialog === 'full-screen'" v-model="dialogOpen" headline="编辑笔记" @closed="onDialogClosed">
        <view class="component-gallery__panel"><Md3eTextField v-model="title" label="标题" /></view>
        <template #action><Md3eButton variant="text" @tap="dialogOpen = false">完成</Md3eButton></template>
      </Md3eFullScreenDialog>
      <Md3eModalBottomSheet v-if="activeDialog === 'bottom-sheet'" v-model="dialogOpen" aria-label="底部面板" @closed="onDialogClosed">
        <view class="component-gallery__panel"><Md3eButton @tap="dialogOpen = false">关闭底部面板</Md3eButton></view>
      </Md3eModalBottomSheet>
      <Md3eSideSheet v-model="sideSheetOpen" variant="modal" headline="筛选">
        <Md3eCheckbox v-model="checked" label="已读" />
        <template #actions><Md3eButton @tap="sideSheetOpen = false">应用</Md3eButton></template>
      </Md3eSideSheet>
    </view>

    <view class="component-gallery__section">
      <text class="component-gallery__heading">应用栏与导航</text>
      <Md3eTopAppBar title="笔记">
        <template #navigation><Md3eIconButton icon="menu" aria-label="打开侧栏" @tap="modalRail = true" /></template>
        <template #actions><Md3eIconButton icon="search" aria-label="搜索" @tap="showSnackbar('搜索笔记')" /></template>
      </Md3eTopAppBar>
      <Md3eNavigationBar v-model="activeDestination" :items="destinations" :safe-area="false" aria-label="标准导航栏示例" />
      <Md3eShortNavigationBar v-model="activeDestination" :items="destinations" :safe-area="false" aria-label="短导航栏示例" />
      <view class="component-gallery__row">
        <Md3eButton variant="tonal" @tap="expandedRail = !expandedRail">展开侧栏</Md3eButton>
        <Md3eButton variant="outlined" @tap="modalRail = true">模态侧栏</Md3eButton>
      </view>
      <view class="component-gallery__rails">
        <Md3eNavigationRail v-if="!expandedRail" v-model="activeDestination" :items="destinations" :safe-area="false" aria-label="标准侧栏示例" />
        <Md3eWideNavigationRail v-model="activeDestination" :items="destinations" :expanded="expandedRail" :safe-area="false" aria-label="可展开侧栏示例" />
        <Md3eModalWideNavigationRail v-model="activeDestination" v-model:expanded="modalRail" :items="destinations" :safe-area="false" hide-on-collapse dialog-label="模态侧栏示例" />
      </view>
    </view>

    <Md3eSnackbar v-model="snackbarOpen" :message="snackbarMessage" :bottom-offset="88" />
  </view>
</template>

<style>
.component-gallery {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
}

.component-gallery__section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  padding: 16px;
  background: var(--md3e-color-surface-container-low);
  border-radius: 24px;
}

.component-gallery__heading {
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  color: var(--md3e-color-on-surface);
}

.component-gallery__row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.component-gallery__panel {
  display: block;
  padding: 16px;
  color: var(--md3e-color-on-surface);
}

.component-gallery__tile {
  box-sizing: border-box;
  display: flex;
  gap: 12px;
  align-items: center;
  min-height: 72px;
  padding: 16px;
  color: var(--md3e-color-on-surface);
}

.component-gallery__tile--carousel {
  flex-direction: column;
  justify-content: center;
  height: 100%;
  color: var(--md3e-color-on-secondary-container);
  background: var(--md3e-color-secondary-container);
}

.component-gallery__rails {
  display: flex;
  align-items: stretch;
  min-height: 240px;
}
</style>
