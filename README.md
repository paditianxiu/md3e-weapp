简体中文 | [English](README.en.md)

<div align="center">

<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/icons/header-dark.svg">
    <img width="760" src="docs/images/icons/header-light.svg" alt="md3e-weapp：面向微信小程序的 Material 3 Expressive 组件库">
  </picture>
</h1>

基于 [weapp-vite](https://vite.weapp.dev/) 与 [wevu](https://vite.weapp.dev/wevu/) · 35 个组件族 · 60 个组件

<p>
  <a href="#快速开始"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/icons/button-quick-start-dark.svg"><img height="52" src="docs/images/icons/button-quick-start-light.svg" alt="快速开始"></picture></a>
  &nbsp;
  <a href="docs/ai/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/icons/button-docs-dark.svg"><img height="52" src="docs/images/icons/button-docs-light.svg" alt="组件文档"></picture></a>
</p>

<p align="center">
<img src="docs/images/showcase.png" width="100%" alt="组件特写集锦：导航栏、按钮组、侧边面板与轮播" />
</p>

</div>

## <img src="docs/images/icons/shape-SoftBurst.svg" height="22" alt=""> 简介

md3e-weapp 将 Material 3 Expressive 的视觉语言带到微信小程序：完整的色彩角色 token、五档尺寸体系、表达力十足的运动与形状变化，以及经过适配的触摸反馈与无障碍语义。所有组件以 Vue 单文件组件编写、运行在小程序原生组件体系之上，不依赖 WebView 之外的任何渲染能力。

设计与尺寸参考开源项目 `m3exp-web`（Kyra Labs / AndroidX Compose Material3，Apache-2.0），图标为 Material Symbols Rounded。

## <img src="docs/images/icons/shape-Cookie7Sided.svg" height="22" alt=""> 特性

- **35 个组件族、60 个组件**：按钮、图标、Chip、选择控件、输入、弹层、导航、反馈、进度一应俱全，开箱即用。
- **统一的主题系统**：`src/md3e/theme.css` 以 CSS 变量提供全部 Material 3 色彩角色，给任意容器加 `md3e-theme--dark` 即可切换深色主题。
- **内置完整图标字体**：4,301 个 Material Symbols Rounded 名称离线可用，支持 `fill` 切换填充。
- **一致的 `v-model` 约定**：受控 / 非受控用法、事件顺序、禁用与只读语义在全库保持一致。
- **无障碍优先**：交互组件提供 `aria-label`、`aria-role` 与状态属性，触控区域不小于 48px。
- **体积可控**：体积较大的组件随示例页分包打包，主包保持在微信体积限制之内。

## <img src="docs/images/icons/shape-Cookie12Sided.svg" height="22" alt=""> 组件总览

| 分类 | 组件 |
| --- | --- |
| 操作 | Button · IconButton · ButtonGroup · SplitButton · SegmentedButton · Fab · ExtendedFab · FabMenu |
| 图标与标识 | Icon · Badge · BadgedBox |
| 容器与布局 | Card · Divider · Carousel · ModalBottomSheet · SideSheet |
| 选择与输入 | Checkbox · Radio · Switch · Slider · TextField · DatePicker · TimePicker · AssistChip · SuggestionChip · FilterChip · InputChip · InputChipGroup · ChipSet · Menu |
| 反馈 | AlertDialog · FullScreenDialog · Snackbar · Tooltip · LinearProgress · CircularProgress · LoadingIndicator · PullToRefresh |
| 导航 | Tabs · TopAppBar · NavigationBar · NavigationRail · WideNavigationRail · ModalWideNavigationRail |

每个组件族都有一个示例页，截图取自微信开发者工具的真实渲染结果。

### <img src="docs/images/icons/shape-Clover4Leaf.svg" height="18" alt=""> 操作

<p align="center">
<img src="docs/images/components/button.png" width="63%" alt="" />
</p>

**Button** `Md3eButton` — 五种外观、五档尺寸、圆形 / 方形，支持切换按钮

<p align="center">
<img src="docs/images/components/icon-button.png" width="54%" alt="" />
</p>

**IconButton** `Md3eIconButton` — 图标操作按钮，四档宽度、切换状态

<p align="center">
<img src="docs/images/components/button-group.png" width="83%" alt="" />
</p>

**ButtonGroup** `Md3eButtonGroup` · `Md3eButtonGroupItem` — 标准式与连接式按钮组，单选 / 多选

<p align="center">
<img src="docs/images/components/split-button.png" width="83%" alt="" />
</p>

**SplitButton** `Md3eSplitButton` — 主操作加下拉菜单

<p align="center">
<img src="docs/images/components/segmented-button.png" width="60%" alt="" />
</p>

**SegmentedButton** `Md3eSegmentedButton` + 单选 / 多选行 — 连接描边的分段按钮

<p align="center">
<img src="docs/images/components/fab.png" width="57%" alt="" />
</p>

**Fab / ExtendedFab** `Md3eFab` · `Md3eExtendedFab` — 悬浮操作按钮与可展开的扩展 FAB

<p align="center">
<img src="docs/images/components/fab-menu.png" width="88%" alt="" />
</p>

**FabMenu** `Md3eFabMenu` — 由 FAB 触发的逐项展开菜单


### <img src="docs/images/icons/shape-Sunny.svg" height="18" alt=""> 图标与标识

<p align="center">
<img src="docs/images/components/icon.png" width="90%" alt="" />
</p>

**Icon** `Md3eIcon` — 完整 Material Symbols 图标目录

<p align="center">
<img src="docs/images/components/badged-box.png" width="20%" alt="" />
</p>

**Badge / BadgedBox** `Md3eBadge` · `Md3eBadgedBox` — 圆点、计数与短文本徽标


### <img src="docs/images/icons/shape-Cookie4Sided.svg" height="18" alt=""> 容器与布局

<p align="center">
<img src="docs/images/components/card.png" width="86%" alt="" />
</p>

**Card** `Md3eCard` — 填充、阴影、描边三种卡片

<p align="center">
<img src="docs/images/components/divider.png" width="83%" alt="" />
</p>

**Divider** `Md3eDivider` — 横向与纵向分隔线

<p align="center">
<img src="docs/images/components/carousel.png" width="90%" alt="" />
</p>

**Carousel** `Md3eCarousel` · `Md3eCarouselItem` — 多卡布局、主视觉、自由横滑与整页翻页

<p align="center">
<img src="docs/images/components/modal-bottom-sheet.png" width="49%" alt="" />
</p>

**ModalBottomSheet** `Md3eModalBottomSheet` — 可拖动、可展开的模态底部弹层

<p align="center">
<img src="docs/images/components/side-sheet.png" width="83%" alt="" />
</p>

**SideSheet** `Md3eSideSheet` — 标准式与模态式侧边栏


### <img src="docs/images/icons/shape-Flower.svg" height="18" alt=""> 选择与输入

<p align="center">
<img src="docs/images/components/checkbox.png" width="90%" alt="" />
</p>

**Checkbox** `Md3eCheckbox` — 选中、半选、全选联动

<p align="center">
<img src="docs/images/components/radio.png" width="58%" alt="" />
</p>

**Radio / RadioGroup** `Md3eRadio` · `Md3eRadioGroup` — 互斥单选，纵向 / 横向排列

<p align="center">
<img src="docs/images/components/switch.png" width="72%" alt="" />
</p>

**Switch** `Md3eSwitch` — 带图标与标签的开关

<p align="center">
<img src="docs/images/components/slider.png" width="79%" alt="" />
</p>

**Slider** `Md3eSlider` — 连续 / 步进、居中轨道、纵向滑块

<p align="center">
<img src="docs/images/components/text-field.png" width="83%" alt="" />
</p>

**TextField** `Md3eTextField` — 填充式与描边式文本输入

<p align="center">
<img src="docs/images/components/date-picker.png" width="84%" alt="" />
</p>

**DatePicker** `Md3eDatePicker` · `Md3eDatePickerDialog` — 日历选择、手动输入与对话框

<p align="center">
<img src="docs/images/components/time-picker.png" width="83%" alt="" />
</p>

**TimePicker** `Md3eTimePicker` · `Md3eTimeInput` · `Md3eTimePickerDialog` — 时钟拨盘、数字输入与对话框

<p align="center">
<img src="docs/images/components/assist-chip.png" width="62%" alt="" />
</p>

**AssistChip** `Md3eAssistChip` — 快捷操作 Chip

<p align="center">
<img src="docs/images/components/chips.png" width="66%" alt="" />
</p>

**Chips** `Md3eChipSet` · `Md3eSuggestionChip` · `Md3eFilterChip` · `Md3eInputChip` · `Md3eInputChipGroup` — 建议、筛选、可移除的输入项与分组容器

<p align="center">
<img src="docs/images/components/menu.png" width="64%" alt="" />
</p>

**Menu** `Md3eMenu` · `Md3eMenuItem` · `Md3eMenuSection` · `Md3eMenuTrigger` — 弹出菜单、分组、单选与多选


### <img src="docs/images/icons/shape-Burst.svg" height="18" alt=""> 反馈

<p align="center">
<img src="docs/images/components/alert-dialog.png" width="65%" alt="" />
</p>

**AlertDialog** `Md3eAlertDialog` — 提示与确认对话框

<p align="center">
<img src="docs/images/components/full-screen-dialog.png" width="59%" alt="" />
</p>

**FullScreenDialog** `Md3eFullScreenDialog` — 全屏编辑对话框

<p align="center">
<img src="docs/images/components/snackbar.png" width="82%" alt="" />
</p>

**Snackbar** `Md3eSnackbar` — 底部提示，可带撤销操作

<p align="center">
<img src="docs/images/components/tooltip.png" width="26%" alt="" />
</p>

**Tooltip** `Md3eTooltipTrigger` · `Md3ePlainTooltip` · `Md3eRichTooltip` — 长按 / 点击提示与富文本气泡

<p align="center">
<img src="docs/images/components/progress.png" width="80%" alt="" />
</p>

**Progress** `Md3eLinearProgress` · `Md3eCircularProgress` — 确定 / 不确定进度，直线与波浪形状

<p align="center">
<img src="docs/images/components/loading-indicator.png" width="81%" alt="" />
</p>

**LoadingIndicator** `Md3eLoadingIndicator` — 形状变换的加载指示器

<p align="center">
<img src="docs/images/components/pull-to-refresh.png" width="83%" alt="" />
</p>

**PullToRefresh** `Md3ePullToRefresh` — 下拉刷新容器


### <img src="docs/images/icons/shape-Pentagon.svg" height="18" alt=""> 导航

<p align="center">
<img src="docs/images/components/tabs.png" width="83%" alt="" />
</p>

**Tabs** `Md3eTabs` · `Md3eTab` · `Md3eTabPanel` — 主次标签页，内容联动

<p align="center">
<img src="docs/images/components/top-app-bar.png" width="80%" alt="" />
</p>

**TopAppBar** `Md3eTopAppBar` — 五种变体的应用栏，支持滚动折叠

<p align="center">
<img src="docs/images/components/navigation-bar.png" width="88%" alt="" />
</p>

**NavigationBar** `Md3eNavigationBar` · `Md3eShortNavigationBar` — 底部导航栏，支持徽标

<p align="center">
<img src="docs/images/components/navigation-rail.png" width="88%" alt="" />
</p>

**NavigationRail** `Md3eNavigationRail` · `Md3eWideNavigationRail` · `Md3eModalWideNavigationRail` — 导航轨道、可展开侧栏与模态导航


## <img src="docs/images/icons/shape-Arrow.svg" height="22" alt=""> 快速开始

### 环境要求

- Node.js `^22.23.4 || ^24.22.1 || >=26.12.1`
- pnpm（`pnpm-workspace.yaml` 使用了 pnpm ≥ 12.11.0 的 `skills` 配置）
- [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)，已登录并开启服务端口

### 安装与运行

```bash
pnpm install          # 安装依赖；postinstall 会自动执行 weapp-vite prepare
pnpm approve          # 可选：审阅并批准依赖包附带的 AI skills，保持手动审批

pnpm dev              # 开发构建并监听
pnpm dev:open         # 构建并打开微信开发者工具
pnpm build            # 生产构建到 dist/，并输出主包 / 分包体积
pnpm open             # 打开微信开发者工具（导入根目录的 project.config.json）
```

开发者工具使用游客模式（`appid` 为 `touristappid`），无需额外配置即可预览示例应用。

### 在项目中使用组件

本仓库尚未发布为 npm 包，以源码方式引入：

1. 你的项目需要基于 `weapp-vite` + `wevu`（Vue 单文件组件写法）。
2. 将 [`src/md3e/`](src/md3e/) 复制到你的 `src/` 下。若需要随示例页分包的组件（Slider、Progress、LoadingIndicator、Menu、SplitButton、Carousel、PullToRefresh、DatePicker、TimePicker、AlertDialog、FullScreenDialog、NavigationRail 系列、ShortNavigationBar），同时复制 [`src/pages/components/`](src/pages/components/) 中对应的目录，并保持 [`src/md3e/index.ts`](src/md3e/index.ts) 中的相对路径成立。
3. 在应用入口引入主题。

```vue
<!-- app.vue -->
<script setup lang="ts">
import autoRoutes from 'weapp-vite/auto-routes'

defineAppJson({
  pages: autoRoutes.pages,
  subPackages: autoRoutes.subPackages,
  window: {
    navigationBarTitleText: 'md3e',
    navigationBarBackgroundColor: '#fdf7ff',
    navigationBarTextStyle: 'black',
  },
})
</script>

<style>
@import './md3e/theme.css';

page {
  color: #1d1b20;
  background: #fdf7ff;
}
</style>
```

所有组件与类型统一从 `md3e` 导入：

```vue
<script setup lang="ts">
import type { IconName } from '../md3e'
import { Md3eButton, Md3eIcon } from '../md3e'
</script>
```

### 主题

主题变量定义在 [`src/md3e/theme.css`](src/md3e/theme.css)。给任意容器添加 `md3e-theme--dark`，即可切换该容器内所有组件的主题；组件级变量（如 `--md3e-button-icon-size`、`--md3e-progress-color`）可在祖先容器上覆盖。

```vue
<view class="md3e-theme--dark" style="padding: 16px;">
  <Md3eButton variant="tonal">深色主题中的按钮</Md3eButton>
</view>
```

## <img src="docs/images/icons/shape-Cookie9Sided.svg" height="22" alt=""> 组件用法

以下示例摘自各示例页，完整 API（属性、事件、插槽、CSS 变量、行为约束）见 [组件文档](docs/ai/README.md#组件索引)。

### <img src="docs/images/icons/shape-Clover4Leaf.svg" height="18" alt=""> 操作

#### Button

<p align="center">
<img src="docs/images/components/button.png" width="400" alt="Button 控件特写" />
</p>

五种外观、五档尺寸、圆形 / 方形；提供 `v-model:selected` 即成为切换按钮。按压时使用状态层反馈，两个方向的触控区域均不小于 48px。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton } from '../md3e'

const saved = ref(false)
</script>

<template>
  <Md3eButton variant="tonal" v-model:selected="saved">
    {{ saved ? '已收藏' : '收藏' }}
  </Md3eButton>
</template>
```

| 属性 | 取值 | 默认值 |
| --- | --- | --- |
| `variant` | `filled`、`tonal`、`elevated`、`outlined`、`text` | `filled` |
| `size` | `xs`、`s`、`m`、`l`、`xl` | `s` |
| `shape` | `round`、`square` | `round` |
| `disabled` | 禁止点按与状态切换 | `false` |
| `v-model:selected` | 布尔值，开启切换行为 | 常规按钮 |

`#icon` 插槽放置前缀图标，默认插槽放置文案。→ [`docs/ai/components/button.md`](docs/ai/components/button.md)

#### IconButton

<p align="center">
<img src="docs/images/components/icon-button.png" width="400" alt="IconButton 控件特写" />
</p>

通过 `icon` 指定 Material Symbols 名称，并提供 `aria-label` 作为操作名称。

```vue
<Md3eIconButton icon="settings" aria-label="打开设置" @tap="openSettings" />
<Md3eIconButton v-model:selected="saved" icon="bookmark" variant="tonal" aria-label="收藏" />
```

`variant` 支持 `standard`、`filled`、`tonal`、`outlined`；`size` 为 `xs`–`xl`；选中时圆形与方形互换。→ [`docs/ai/components/icon-button.md`](docs/ai/components/icon-button.md)

#### ButtonGroup

<p align="center">
<img src="docs/images/components/button-group.png" width="400" alt="ButtonGroup 控件特写" />
</p>

每个 `Md3eButtonGroupItem` 使用组内唯一的 `value`。

```vue
<Md3eButtonGroup
  v-model="period"
  variant="connected"
  selection-mode="single"
  disallow-empty-selection
  aria-label="时间范围"
>
  <Md3eButtonGroupItem value="day">日</Md3eButtonGroupItem>
  <Md3eButtonGroupItem value="week">周</Md3eButtonGroupItem>
  <Md3eButtonGroupItem value="month">月</Md3eButtonGroupItem>
</Md3eButtonGroup>
```

`variant` 默认 `standard`，`connected` 为等宽连接式；`selection-mode` 支持 `none`、`single`、`multiple`。→ [`docs/ai/components/button-group.md`](docs/ai/components/button-group.md)

#### SplitButton

<p align="center">
<img src="docs/images/components/split-button.png" width="400" alt="SplitButton 控件特写" />
</p>

`@tap` 监听主按钮，`#menu` 放置 `Md3eMenu`。

```vue
<Md3eSplitButton v-model="menuOpen" label="发送" icon="send" menu-label="更多发送选项" @tap="send">
  <template #menu>
    <Md3eMenu @action="handleSendOption">
      <Md3eMenuItem value="schedule" label="定时发送" icon="schedule" />
      <Md3eMenuItem value="draft" label="保存草稿" icon="draft" />
    </Md3eMenu>
  </template>
</Md3eSplitButton>
```

→ [`docs/ai/components/split-button.md`](docs/ai/components/split-button.md)

#### SegmentedButton

<p align="center">
<img src="docs/images/components/segmented-button.png" width="400" alt="SegmentedButton 控件特写" />
</p>

按钮必须置于单选行或多选行内。

```vue
<Md3eSingleChoiceSegmentedButtonRow v-model="range" aria-label="时间范围">
  <Md3eSegmentedButton value="day" label="日" />
  <Md3eSegmentedButton value="week" label="周" />
  <Md3eSegmentedButton value="month" label="月" />
</Md3eSingleChoiceSegmentedButtonRow>
```

→ [`docs/ai/components/segmented-button.md`](docs/ai/components/segmented-button.md)

#### Fab / ExtendedFab

<p align="center">
<img src="docs/images/components/fab.png" width="400" alt="Fab  /  ExtendedFab 控件特写" />
</p>

```vue
<Md3eFab icon="add" aria-label="新建文件" @tap="createFile" />
<Md3eExtendedFab icon="edit" label="撰写消息" color="tertiary-container" :is-expanded="expanded" @tap="composeMessage" />
```

`size` 支持 `baseline`、`medium`、`large`；`color` 支持 `primary-container`、`secondary-container`、`tertiary-container`、`primary`、`secondary`、`tertiary`。布局与悬浮定位由页面控制。→ [`docs/ai/components/fab.md`](docs/ai/components/fab.md)

#### FabMenu

<p align="center">
<img src="docs/images/components/fab-menu.png" width="400" alt="FabMenu 控件特写" />
</p>

```vue
<Md3eFabMenu v-model="open" :items="actions" aria-label="新建" fixed @select="handleAction" />
```

`items` 中每项包含唯一的 `key`、`label`，可选 `icon` 与 `disabled`。→ [`docs/ai/components/fab-menu.md`](docs/ai/components/fab-menu.md)

### <img src="docs/images/icons/shape-Sunny.svg" height="18" alt=""> 图标与标识

#### Icon

<p align="center">
<img src="docs/images/components/icon.png" width="400" alt="Icon 控件特写" />
</p>

内置 Material Symbols Rounded 2.975 的全部 4,301 个名称，离线可用。

```vue
<Md3eIcon name="search" :size="24" label="搜索" />
```

在按钮的 `#icon` 插槽中，图标默认继承按钮的图标尺寸与颜色。→ [`docs/ai/components/icon.md`](docs/ai/components/icon.md)

#### Badge / BadgedBox

<p align="center">
<img src="docs/images/components/badged-box.png" width="400" alt="Badge  /  BadgedBox 控件特写" />
</p>

```vue
<Md3eBadgedBox>
  <Md3eIcon name="inbox" label="收件箱" />
  <template #badge>
    <Md3eBadge :count="1200" label="1200 条未读" />
  </template>
</Md3eBadgedBox>
```

`Md3eBadge` 省略 `count` 与 `text` 时显示圆点；超过 `max`（默认 999）显示 `999+`。→ [`docs/ai/components/badged-box.md`](docs/ai/components/badged-box.md)

### <img src="docs/images/icons/shape-Cookie4Sided.svg" height="18" alt=""> 容器与布局

#### Card

<p align="center">
<img src="docs/images/components/card.png" width="400" alt="Card 控件特写" />
</p>

```vue
<Md3eCard variant="outlined" interactive aria-label="打开旅行计划" @action="openPlan">
  <view>旅行计划</view>
  <template #actions>
    <Md3eButton variant="text" @tap="savePlan">收藏</Md3eButton>
  </template>
</Md3eCard>
```

→ [`docs/ai/components/card.md`](docs/ai/components/card.md)

#### Divider

<p align="center">
<img src="docs/images/components/divider.png" width="400" alt="Divider 控件特写" />
</p>

```vue
<Md3eDivider />
<view style="display: flex; align-items: center; gap: 16px; height: 48px;">
  <text>左侧</text>
  <Md3eDivider orientation="vertical" />
  <text>右侧</text>
</view>
```

容器上的 `--md3e-divider-thickness` 与 `--md3e-divider-color` 可覆盖厚度与颜色。→ [`docs/ai/components/divider.md`](docs/ai/components/divider.md)

#### Carousel

<p align="center">
<img src="docs/images/components/carousel.png" width="400" alt="Carousel 控件特写" />
</p>

```vue
<Md3eCarousel v-model="current" :items="destinations" layout="hero" aria-label="旅行目的地">
  <template #item="{ item }">
    <Md3eCarouselItem interactive :aria-label="item.title" @action="openDestination(item)">
      <view>{{ item.title }}</view>
    </Md3eCarouselItem>
  </template>
</Md3eCarousel>
```

`layout` 支持 `multi-browse`、`hero`、`centered-hero`、`uncontained` 与 `full-screen`。→ [`docs/ai/components/carousel.md`](docs/ai/components/carousel.md)

#### ModalBottomSheet

<p align="center">
<img src="docs/images/components/modal-bottom-sheet.png" width="400" alt="ModalBottomSheet 控件特写" />
</p>

```vue
<Md3eButton @tap="open = true">打开弹层</Md3eButton>
<Md3eModalBottomSheet v-model="open" aria-label="分享文件">
  <Md3eButton variant="text" @tap="open = false">关闭</Md3eButton>
</Md3eModalBottomSheet>
```

点击遮罩、下拖或系统返回可关闭；`@dismiss` 接收 `scrim`、`swipe`、`back`、`handle`。→ [`docs/ai/components/modal-bottom-sheet.md`](docs/ai/components/modal-bottom-sheet.md)

#### SideSheet

<p align="center">
<img src="docs/images/components/side-sheet.png" width="400" alt="SideSheet 控件特写" />
</p>

```vue
<Md3eSideSheet v-model="filtersOpen" variant="modal" headline="筛选" divider>
  <Md3eCheckbox v-model="inStock" label="有现货" />
  <template #actions>
    <Md3eButton @tap="filtersOpen = false">应用</Md3eButton>
  </template>
</Md3eSideSheet>
```

→ [`docs/ai/components/side-sheet.md`](docs/ai/components/side-sheet.md)

### <img src="docs/images/icons/shape-Flower.svg" height="18" alt=""> 选择与输入

#### Checkbox

<p align="center">
<img src="docs/images/components/checkbox.png" width="400" alt="Checkbox 控件特写" />
</p>

```vue
<Md3eCheckbox v-model="accepted" label="同意条款" :invalid="!accepted" required />
<Md3eCheckbox :model-value="all" :indeterminate="some" label="全选" @change="toggleAll" />
```

→ [`docs/ai/components/checkbox.md`](docs/ai/components/checkbox.md)

#### Radio / RadioGroup

<p align="center">
<img src="docs/images/components/radio.png" width="400" alt="Radio  /  RadioGroup 控件特写" />
</p>

```vue
<script setup lang="ts">
import type { RadioValue } from '../md3e'
import { ref } from 'wevu'
import { Md3eRadio, Md3eRadioGroup } from '../md3e'

const channel = ref<RadioValue>('email')
</script>

<template>
  <Md3eRadioGroup v-model="channel" aria-label="联系渠道">
    <Md3eRadio value="email" label="电子邮件" />
    <Md3eRadio value="sms">短信</Md3eRadio>
    <Md3eRadio value="phone" label="电话（暂不可用）" disabled />
  </Md3eRadioGroup>
</template>
```

→ [`docs/ai/components/radio.md`](docs/ai/components/radio.md)

#### Switch

<p align="center">
<img src="docs/images/components/switch.png" width="400" alt="Switch 控件特写" />
</p>

```vue
<Md3eSwitch
  v-model="notifications"
  label="消息通知"
  label-position="start"
  checked-icon="check"
  unchecked-icon="close"
/>
```

→ [`docs/ai/components/switch.md`](docs/ai/components/switch.md)

#### Slider

<p align="center">
<img src="docs/images/components/slider.png" width="400" alt="Slider 控件特写" />
</p>

```vue
<Md3eSlider v-model="volume" aria-label="音量" />
<Md3eSlider v-model="percentage" :max="100" :step="10" aria-label="百分比" />
<Md3eSlider v-model="balance" variant="centered" :min="-50" :max="50" aria-label="声道平衡" />
<Md3eSlider v-model="brightness" orientation="vertical" :length="240" aria-label="亮度" />
```

| 属性 | 用途 | 默认值 |
| --- | --- | --- |
| `min` / `max` / `step` | 范围与步进；`step` 省略或 0 为连续调整 | 0 / 1 / 0 |
| `size` | `xs`、`s`、`m`、`l`、`xl` | `xs` |
| `variant` | `standard` 或 `centered` | `standard` |
| `orientation` | `horizontal` 或 `vertical` | `horizontal` |

→ [`docs/ai/components/slider.md`](docs/ai/components/slider.md)

#### TextField

<p align="center">
<img src="docs/images/components/text-field.png" width="400" alt="TextField 控件特写" />
</p>

```vue
<Md3eTextField
  v-model="bio"
  variant="outlined"
  label="个人简介"
  supporting-text="向大家介绍自己"
  :max-length="120"
  multiline
/>
```

→ [`docs/ai/components/text-field.md`](docs/ai/components/text-field.md)

#### DatePicker

<p align="center">
<img src="docs/images/components/date-picker.png" width="400" alt="DatePicker 控件特写" />
</p>

日期使用 `YYYY-MM-DD` 字符串。

```vue
<Md3eDatePicker v-model="date" min-date="2026-01-01" max-date="2027-12-31" />
<Md3eDatePickerDialog v-model="open" v-model:date="confirmedDate" @confirm="onConfirm" />
```

→ [`docs/ai/components/date-picker.md`](docs/ai/components/date-picker.md)

#### TimePicker

<p align="center">
<img src="docs/images/components/time-picker.png" width="400" alt="TimePicker 控件特写" />
</p>

时间使用 24 小时制 `HH:mm` 字符串。

```vue
<Md3eTimePicker v-model="time" />
<Md3eTimeInput v-model="time" :is24-hour="false" />
<Md3eTimePickerDialog v-model="open" v-model:time="confirmedTime" @confirm="onConfirm" />
```

→ [`docs/ai/components/time-picker.md`](docs/ai/components/time-picker.md)

#### Chips

<p align="center">
<img src="docs/images/components/chips.png" width="400" alt="Chips 控件特写" />
</p>

四种 Chip 的可见表面高 32px，触控区域高 48px。

```vue
<Md3eChipSet aria-label="快捷操作">
  <Md3eAssistChip leading-icon="event" @tap="addToCalendar">添加到日历</Md3eAssistChip>
  <Md3eSuggestionChip variant="elevated" icon="chat" @tap="reply">稍后回复</Md3eSuggestionChip>
  <Md3eFilterChip v-model="saved" expressive leading-icon="bookmark">已收藏</Md3eFilterChip>
</Md3eChipSet>
```

| `Md3eChipSet` | 默认自动换行，`single-line` 横向滚动 |
| `Md3eAssistChip` | `leading-icon`、`trailing-icon`、`disabled`、`@tap` |
| `Md3eSuggestionChip` | `icon`、`variant`、`disabled`、`@tap` |
| `Md3eFilterChip` | `v-model`、`expressive`、`leading-icon`、`@change` |
| `Md3eInputChip` | `value`、`avatar`、`removable`、`@remove(value)` |
| `Md3eInputChipGroup` | `v-model` 数组、`selection-mode`、`removable`、`@action(value)` |

→ [`docs/ai/components/assist-chip.md`](docs/ai/components/assist-chip.md) · [`docs/ai/components/chips.md`](docs/ai/components/chips.md)

#### Menu

<p align="center">
<img src="docs/images/components/menu.png" width="400" alt="Menu 控件特写" />
</p>

```vue
<Md3eMenuTrigger v-model="menuOpen" aria-label="文件操作">
  <template #trigger>
    <Md3eButton>文件操作</Md3eButton>
  </template>
  <Md3eMenu aria-label="文件操作" @action="onAction">
    <Md3eMenuSection title="文件" divider>
      <Md3eMenuItem value="edit" icon="edit" label="编辑" />
      <Md3eMenuItem value="share" icon="share" label="分享" supporting-text="发送给其他人" />
    </Md3eMenuSection>
  </Md3eMenu>
</Md3eMenuTrigger>
```

`Md3eMenu` 的 `selection-mode` 支持 `none`、`single`、`multiple`；`variant` 支持 `standard`、`vibrant`、`baseline`。→ [`docs/ai/components/menu.md`](docs/ai/components/menu.md)

### <img src="docs/images/icons/shape-Burst.svg" height="18" alt=""> 反馈

#### AlertDialog

<p align="center">
<img src="docs/images/components/alert-dialog.png" width="400" alt="AlertDialog 控件特写" />
</p>

```vue
<Md3eAlertDialog v-model="confirmOpen" headline="删除草稿？" icon="delete">
  删除后无法恢复。
  <template #dismiss-button>
    <Md3eButton variant="text" @tap="confirmOpen = false">取消</Md3eButton>
  </template>
  <template #confirm-button>
    <Md3eButton variant="text" @tap="deleteDraft">删除</Md3eButton>
  </template>
</Md3eAlertDialog>
```

按钮插槽由页面处理，不自动关闭；`@dismiss` 接收 `scrim`、`back`。→ [`docs/ai/components/alert-dialog.md`](docs/ai/components/alert-dialog.md)

#### FullScreenDialog

<p align="center">
<img src="docs/images/components/full-screen-dialog.png" width="400" alt="FullScreenDialog 控件特写" />
</p>

```vue
<Md3eFullScreenDialog v-model="editorOpen" headline="新建活动">
  <Md3eTextField v-model="eventTitle" label="活动名称" />
  <template #action>
    <Md3eButton variant="text" @tap="saveEvent">保存</Md3eButton>
  </template>
</Md3eFullScreenDialog>
```

窄屏使用 56px 标题栏，关闭按钮的读屏名称通过 `close-label` 设置；`@dismiss` 接收 `scrim`、`back`、`close-button`。→ [`docs/ai/components/full-screen-dialog.md`](docs/ai/components/full-screen-dialog.md)

> 模态弹层基于微信原生 `page-container`。同一页面同时只能展开一个此类弹层，每页放置一个实例并复用。

#### Snackbar

<p align="center">
<img src="docs/images/components/snackbar.png" width="400" alt="Snackbar 控件特写" />
</p>

```vue
<Md3eSnackbar v-model="showFeedback" message="邮件已归档" action-label="撤销" @action="undoArchive" />
```

`duration` 支持 `short`（4 秒）、`long`（10 秒）、`indefinite`。→ [`docs/ai/components/snackbar.md`](docs/ai/components/snackbar.md)

#### Tooltip

<p align="center">
<img src="docs/images/components/tooltip.png" width="400" alt="Tooltip 控件特写" />
</p>

```vue
<Md3eTooltipTrigger trigger="tap" position="below">
  <template #trigger><Md3eButton>权限说明</Md3eButton></template>
  <Md3eRichTooltip subhead="管理权限" action-label="申请访问" caret @action="requestAccess">
    访问共享文件前，请先向管理员申请权限。
  </Md3eRichTooltip>
</Md3eTooltipTrigger>
```

默认长按显示；`position` 支持 `above`、`below`、`left`、`right`、`start`、`end`。→ [`docs/ai/components/tooltip.md`](docs/ai/components/tooltip.md)

#### LinearProgress / CircularProgress

<p align="center">
<img src="docs/images/components/progress.png" width="400" alt="LinearProgress  /  CircularProgress 控件特写" />
</p>

`value` 为 0–1 的确定进度，省略或 `null` 时循环加载。

```vue
<Md3eLinearProgress :value="0.4" aria-label="下载进度" />
<Md3eCircularProgress shape="wavy" aria-label="正在同步" />
```

→ [`docs/ai/components/progress.md`](docs/ai/components/progress.md)

#### LoadingIndicator

<p align="center">
<img src="docs/images/components/loading-indicator.png" width="400" alt="LoadingIndicator 控件特写" />
</p>

```vue
<Md3eLoadingIndicator aria-label="正在加载内容" />
<Md3eLoadingIndicator contained :progress="0.4" aria-label="文件上传进度" />
```

→ [`docs/ai/components/loading-indicator.md`](docs/ai/components/loading-indicator.md)

#### PullToRefresh

<p align="center">
<img src="docs/images/components/pull-to-refresh.png" width="400" alt="PullToRefresh 控件特写" />
</p>

将列表放进默认插槽，请求结束后在 `finally` 里把状态设回 `false`。

```vue
<Md3ePullToRefresh v-model="refreshing" :height="320" @refresh="reload">
  <view v-for="item in items" :key="item.id">{{ item.title }}</view>
</Md3ePullToRefresh>
```

→ [`docs/ai/components/pull-to-refresh.md`](docs/ai/components/pull-to-refresh.md)

### <img src="docs/images/icons/shape-Pentagon.svg" height="18" alt=""> 导航

#### Tabs

<p align="center">
<img src="docs/images/components/tabs.png" width="400" alt="Tabs 控件特写" />
</p>

```vue
<Md3eTabs v-model="currentTab" aria-label="旅行">
  <template #tabs>
    <Md3eTab value="flights" label="航班" icon="flight" />
    <Md3eTab value="trips" label="行程" icon="luggage" :badge="3" />
  </template>
  <Md3eTabPanel value="flights"><text>暂无即将出发的航班。</text></Md3eTabPanel>
  <Md3eTabPanel value="trips"><text>已规划三段行程。</text></Md3eTabPanel>
</Md3eTabs>
```

→ [`docs/ai/components/tabs.md`](docs/ai/components/tabs.md)

#### TopAppBar

<p align="center">
<img src="docs/images/components/top-app-bar.png" width="400" alt="TopAppBar 控件特写" />
</p>

```vue
<Md3eTopAppBar variant="large-flexible" title="收件箱" subtitle="8 条消息"
  scroll-behavior="exit-until-collapsed" :scroll-top="scrollTop">
  <template #navigation><Md3eIconButton icon="arrow_back" aria-label="返回" @tap="goBack" /></template>
  <template #actions><Md3eIconButton icon="search" aria-label="搜索" @tap="openSearch" /></template>
</Md3eTopAppBar>
```

→ [`docs/ai/components/top-app-bar.md`](docs/ai/components/top-app-bar.md)

#### NavigationBar / ShortNavigationBar

<p align="center">
<img src="docs/images/components/navigation-bar.png" width="400" alt="NavigationBar  /  ShortNavigationBar 控件特写" />
</p>

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../md3e'
import { ref } from 'wevu'
import { Md3eNavigationBar, Md3eShortNavigationBar } from '../md3e'

const destination = ref<NavigationKey>('home')
const destinations: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '消息', badge: 12, badgeLabel: '12 条未读消息' },
  { key: 'person', icon: 'person', label: '我的' },
]
</script>

<template>
  <Md3eShortNavigationBar v-model="destination" :items="destinations" aria-label="主导航" />
  <Md3eNavigationBar :items="destinations" default-value="home" :safe-area="false" />
</template>
```

→ [`docs/ai/components/navigation-bar.md`](docs/ai/components/navigation-bar.md)

#### NavigationRail / WideNavigationRail / ModalWideNavigationRail

<p align="center">
<img src="docs/images/components/navigation-rail.png" width="400" alt="NavigationRail  /  WideNavigationRail  /  ModalWideNavigationRail 控件特写" />
</p>

三者复用导航栏的 `NavigationDestination[]` 与单值 `v-model`。

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../md3e'
import { ref } from 'wevu'
import { Md3eIconButton, Md3eModalWideNavigationRail, Md3eWideNavigationRail } from '../md3e'

const destination = ref<NavigationKey>('home')
const expanded = ref(false)
const modalExpanded = ref(false)
const destinations: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '邮件', badge: 12 },
]
</script>

<template>
  <Md3eWideNavigationRail v-model="destination" :items="destinations" :expanded="expanded">
    <template #header>
      <Md3eIconButton icon="menu" aria-label="切换导航展开状态" @tap="expanded = !expanded" />
    </template>
  </Md3eWideNavigationRail>
  <Md3eModalWideNavigationRail v-model="destination" v-model:expanded="modalExpanded" :items="destinations" close-on-select>
    <template #header>
      <Md3eIconButton icon="menu" aria-label="切换导航菜单" @tap="modalExpanded = !modalExpanded" />
    </template>
  </Md3eModalWideNavigationRail>
</template>
```

→ [`docs/ai/components/navigation-rail.md`](docs/ai/components/navigation-rail.md)

## <img src="docs/images/icons/shape-Slanted.svg" height="22" alt=""> 项目结构

```text
md3e-weapp/
├── apps/site/                   # VitePress 组件库官网
├── src/
│   ├── app.vue                  # 应用入口与全局样式
│   ├── home/index.vue           # 首页：组件画廊、组件列表、底部导航
│   ├── md3e/                    # 组件库（主包）：index.ts 为唯一出口，theme.css 为设计 token
│   ├── pages/<family>/          # 每个组件族一个示例页（分包）
│   └── pages/components/        # 随示例页分包打包的组件与首页画廊
├── scripts/                     # 校验、截图与字体生成脚本
├── docs/
│   ├── ai/                      # AI 文档体系：组件索引、约定、每个组件族的完整 API
│   ├── images/                  # README 截图
│   └── legacy/README.md         # 改版前的 README
├── weapp-vite.config.ts         # 构建配置
└── AGENTS.md                    # AI 工作流契约
```

## <img src="docs/images/icons/shape-Clover8Leaf.svg" height="22" alt=""> 开发

推荐写法：

- 页面与组件使用 Vue `<script setup lang="ts">`（编译宏）写法，配置通过 `defineAppJson` / `definePageJson` / `defineComponentJson` 声明。
- `weapp-vite/auto-routes` 将 `src/home/` 下的首页登记到主包，将 `src/pages/` 下的示例页登记到分包。
- 示例页统一从 `src/md3e` 导入组件；新增示例页时在 `src/home/index.vue` 的 `examples` 数组中登记。
- layout、分包、router 等验证性示例位于 weapp-vite 模板仓库的 `e2e-apps/template-wevu-regression`，不在本仓库内。

常用命令：

| 命令 | 作用 |
| --- | --- |
| `pnpm lint` / `pnpm lint:fix` | ESLint |
| `pnpm typecheck` | `vue-tsc` 类型检查 |
| `pnpm stylelint` / `pnpm stylelint:fix` | 样式检查 |
| `pnpm build` | 生产构建，并输出主包 / 分包体积 |
| `pnpm dev:web` / `pnpm build:web` | Web 运行时预览 / 构建（实验性） |
| `node scripts/check-<name>.mjs dist` | 在构建产物上验证组件行为 |
| `node scripts/check-docs.mjs` | 校验文档覆盖与引用 |
| `node scripts/capture-docs-screenshots.mjs` | 采集整页截图到 docs/images/pages/ |
| `node scripts/crop-component-shots.mjs` | 从整页截图裁出 README 用的组件特写图 |
| `node scripts/compose-showcase.mjs` | 把四张特写拼成 README 头部的展示横幅 |
| `node scripts/generate-readme-icons.mjs` | 重新生成 README 的头图、按钮与章节形状图标 |

组件编写规范、受控 / 非受控约定、平台约束与已知陷阱见 [`docs/ai/CONVENTIONS.md`](docs/ai/CONVENTIONS.md)。修改组件 API 时，请在同一提交内更新 [`docs/ai/components/`](docs/ai/components/) 中对应的文档。

### 组件库官网

仓库使用 pnpm 工作区管理根目录的小程序和 `apps/site/` 中的官网。在仓库根目录执行一次 `pnpm install` 即可安装两个项目的依赖。

| 命令 | 作用 |
| --- | --- |
| `pnpm docs:dev` | 启动官网开发服务 |
| `pnpm docs:build` | 构建静态官网至 `apps/site/.vitepress/dist/` |
| `pnpm docs:preview` | 预览官网构建产物 |
| `pnpm docs:sync` | 重新生成官网的组件文档、截图和主题 |

开发服务和生产构建都会从仓库内同步官网资料。详见 [官网开发说明](apps/site/README.md)。

### Web 运行时

`pnpm dev:web` 与 `pnpm build:web` 使用 weapp-vite 的实验性 Web 运行时。它目前无法直接运行本仓库（存在导入解析、组件注册、图标字体、弹层等问题），详见 [`docs/ai/web-runtime.md`](docs/ai/web-runtime.md)。README 中的截图均来自微信开发者工具的真实渲染结果。

## <img src="docs/images/icons/shape-Gem.svg" height="22" alt=""> 文档

| 文档 | 内容 |
| --- | --- |
| [`docs/ai/README.md`](docs/ai/README.md) | 组件索引：35 个组件族的用法、源码位置与示例页 |
| [`docs/ai/components/`](docs/ai/components/) | 每个组件族的完整 API、行为约束与来自示例页的代码 |
| [`docs/ai/CONVENTIONS.md`](docs/ai/CONVENTIONS.md) | 目录结构、组件编写规范、验证方式、已知陷阱 |
| [`docs/ai/web-runtime.md`](docs/ai/web-runtime.md) | Web 运行时已知问题 |
| [`README.en.md`](README.en.md) | 英文版 README（顶部可切换语言） |
| [`docs/legacy/README.md`](docs/legacy/README.md) | 改版前的 README（历史参考） ||
| [`AGENTS.md`](AGENTS.md) | AI 工作流契约 |

## <img src="docs/images/icons/shape-PuffyDiamond.svg" height="22" alt=""> 相关链接

- weapp-vite：<https://vite.weapp.dev/>
- wevu：<https://vite.weapp.dev/wevu/>
- Material 3 Expressive：<https://m3.material.io/blog/building-with-m3-expressive>

## <img src="docs/images/icons/shape-Heart.svg" height="22" alt=""> 致谢与许可

- 设计、尺寸与运动参考 `m3exp-web`（Kyra Labs / AndroidX Compose Material3，Apache-2.0）。
- 图标字体为 Material Symbols Rounded 的子集（Google，Apache-2.0）。Progress 与 LoadingIndicator 的矢量字体由参考项目的路径离线生成，来源见 `src/pages/components/loading-indicator/NOTICE`。
- README 头图、按钮与章节标题中的形状来自 Material 3 Expressive 的 Material Shapes，轮廓数据经由 [starSchedule](https://github.com/lightStarrr/starSchedule) 导出（Apache-2.0），由 `node scripts/generate-readme-icons.mjs` 按本项目主题色生成。
- 本仓库 `package.json` 声明的许可证为 MIT。
