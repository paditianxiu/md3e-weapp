---
family: top-app-bar
title: TopAppBar 顶部应用栏
components:
  - name: Md3eTopAppBar
    source: src/md3e/top-app-bar/TopAppBar.vue
demo: src/pages/top-app-bar/index.vue
screenshot: docs/images/components/top-app-bar.png
pageContainer: false
---

# TopAppBar 顶部应用栏

> Material 3 顶部应用栏 `Md3eTopAppBar`：五种变体、可选的滚动联动与吸附，`#navigation` 放导航按钮，`#actions` 放尾部操作。

## 用途

为页面提供标题、副标题、导航按钮与尾部操作。小型与居中变体只有一行；`medium-flexible`、`large-flexible`、`two-rows` 在下方多出一块可折叠的展开区域，用于更大的标题。把页面或 `scroll-view` 的滚动距离传给 `scroll-top` 并选择 `scroll-behavior`，即可获得「滚动变色」「回滚即展开」「折叠到紧凑行」等联动效果；`sticky` 让组件吸附在滚动容器顶部。应用栏默认在小程序页面内容区内使用。示例页展示五种布局变体与三种滚动联动。

## 导入

```vue
<script setup lang="ts">
import type { TopAppBarScrollBehavior, TopAppBarTitleAlignment, TopAppBarVariant } from '../../md3e'
import { Md3eTopAppBar } from '../../md3e'
</script>
```

## 示例（摘自示例页）

示例页使用 `src/styles/component-demo.css` 中的 `component-demo__*` 展示类名，下列片段已省略这些包装，可独立复制使用。

### 五种布局变体

来源：[`src/pages/top-app-bar/index.vue`](../../../src/pages/top-app-bar/index.vue)

```vue
<script setup lang="ts">
import type { TopAppBarVariant } from '../../md3e'
import { ref } from 'wevu'
import { Md3eIconButton, Md3eTopAppBar } from '../../md3e'

const variants: { variant: TopAppBarVariant, label: string, subtitle?: string, expandedTitle?: string }[] = [
  { variant: 'small', label: '最近文件' },
  { variant: 'center-aligned', label: '工作台' },
  { variant: 'medium-flexible', label: '文件夹', subtitle: '按名称排序' },
  { variant: 'large-flexible', label: '照片和视频' },
  { variant: 'two-rows', label: '联系人', expandedTitle: '通讯录', subtitle: '我的联系人' },
]
const lastAction = ref('请选择导航或操作按钮。')
</script>

<template>
  <view>
    <view v-for="item in variants" :key="item.variant">
      <text>{{ item.variant }}</text>
      <Md3eTopAppBar :variant="item.variant" :title="item.label" :subtitle="item.subtitle" :expanded-title="item.expandedTitle ?? null">
        <template #navigation>
          <Md3eIconButton icon="menu" aria-label="打开导航" @tap="lastAction = '打开导航'" />
        </template>
        <template #actions>
          <Md3eIconButton icon="search" aria-label="搜索" @tap="lastAction = `搜索${item.label}`" />
          <Md3eIconButton icon="more_vert" aria-label="更多选项" @tap="lastAction = `${item.label}的更多选项`" />
        </template>
      </Md3eTopAppBar>
    </view>
    <text>{{ lastAction }}</text>
  </view>
</template>
```

### 滚动联动（scroll-view 传入 scrollTop）

来源：[`src/pages/top-app-bar/index.vue`](../../../src/pages/top-app-bar/index.vue)

```vue
<script setup lang="ts">
import type { TopAppBarScrollBehavior } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eIconButton, Md3eTopAppBar } from '../../md3e'

const behaviors: { value: TopAppBarScrollBehavior, label: string }[] = [
  { value: 'pinned', label: '固定' },
  { value: 'enter-always', label: '回滚即展开' },
  { value: 'exit-until-collapsed', label: '回到顶部展开' },
]
const messages = [
  '设计评审邀请',
  '本周日程',
  '组件交付清单',
  '首页改版反馈',
  '导航方案草稿',
  '图标资源更新',
  '交互动效评审',
  '下次会议安排',
]
const behavior = ref<TopAppBarScrollBehavior>('exit-until-collapsed')
const scrollTop = ref(0)

function onScroll(event: WechatMiniprogram.CustomEvent<{ scrollTop: number }>) {
  scrollTop.value = event.detail.scrollTop
}
</script>

<template>
  <view class="md3e-theme--dark">
    <view style="display: flex; flex-wrap: wrap; gap: 4px 8px;">
      <Md3eButton
        v-for="item in behaviors"
        :key="item.value"
        :variant="behavior === item.value ? 'tonal' : 'text'"
        size="xs"
        @tap="behavior = item.value"
      >
        {{ item.label }}
      </Md3eButton>
    </view>
    <view style="display: flex; flex-direction: column; height: 336px; overflow: hidden; border-radius: 16px;">
      <Md3eTopAppBar variant="large-flexible" title="收件箱" subtitle="8 条消息" :scroll-behavior="behavior" :scroll-top="scrollTop">
        <template #navigation>
          <Md3eIconButton icon="inbox" aria-label="收件箱" />
        </template>
      </Md3eTopAppBar>
      <scroll-view style="flex: 1; height: 0;" scroll-y @scroll="onScroll">
        <view v-for="message in messages" :key="message" style="padding: 14px 16px; font-size: 14px; line-height: 22px; border-bottom: 1px solid var(--md3e-color-outline-variant);">
          {{ message }}
        </view>
      </scroll-view>
    </view>
  </view>
</template>
```

## 组件一览

| 组件            | 源文件                                                                              | 说明                 |
| --------------- | ----------------------------------------------------------------------------------- | -------------------- |
| `Md3eTopAppBar` | [`src/md3e/top-app-bar/TopAppBar.vue`](../../../src/md3e/top-app-bar/TopAppBar.vue) | 公开组件，顶部应用栏 |

辅助文件（非组件）：[`types.ts`](../../../src/md3e/top-app-bar/types.ts)（`TopAppBarVariant`、`TopAppBarScrollBehavior`、`TopAppBarTitleAlignment`）、[`top-app-bar.css`](../../../src/md3e/top-app-bar/top-app-bar.css)。

## API

### Md3eTopAppBar

#### Props

| 属性                       | 类型                      | 默认值    | 说明                                                                                                 |
| -------------------------- | ------------------------- | --------- | ---------------------------------------------------------------------------------------------------- |
| `title`                    | `string`                  | 必填      | 标题，单行省略                                                                                       |
| `subtitle`                 | `string`                  | `—`       | 紧凑行副标题；未传入时为 `undefined`，不渲染                                                         |
| `expandedTitle`            | `string \| null`          | `null`    | 双行变体展开区域的标题；`null` 时回退到 `title`                                                      |
| `expandedSubtitle`         | `string \| null`          | `null`    | 双行变体展开区域的副标题；`null` 时回退到 `subtitle`                                                 |
| `variant`                  | `TopAppBarVariant`        | `'small'` | `'small'`、`'center-aligned'`、`'medium-flexible'`、`'large-flexible'`、`'two-rows'`                 |
| `titleHorizontalAlignment` | `TopAppBarTitleAlignment` | `'start'` | 标题水平对齐：`'start'` 或 `'center'`；`'center'` 与居中变体使用同一套三列网格布局                   |
| `collapsedHeight`          | `number`                  | `—`       | 紧凑行高度（px）；未传入时为 `undefined`，非正数或非有限值同样使用 64                                |
| `expandedHeight`           | `number`                  | `—`       | 双行变体的总高度（px）；未传入时为 `undefined`，按变体自动计算；仅当为大于紧凑行高度的正有限数时生效 |
| `scrollBehavior`           | `TopAppBarScrollBehavior` | `'none'`  | `'none'`、`'pinned'`、`'enter-always'`、`'exit-until-collapsed'`                                     |
| `scrollTop`                | `number`                  | `0`       | 滚动距离（px），从页面滚动事件或 `scroll-view` 的 `@scroll` 取得；负数或非有限值按 0 处理            |
| `sticky`                   | `boolean`                 | `—`       | 吸附在滚动容器顶部；未传入时为 `undefined`（按 `false` 处理）                                        |

`TopAppBarVariant = 'small' | 'center-aligned' | 'medium-flexible' | 'large-flexible' | 'two-rows'`，`TopAppBarScrollBehavior = 'none' | 'pinned' | 'enter-always' | 'exit-until-collapsed'`，`TopAppBarTitleAlignment = 'start' | 'center'`。

#### Emits

无。

#### Slots

| 插槽         | 作用域参数 | 说明                                                                                 |
| ------------ | ---------- | ------------------------------------------------------------------------------------ |
| `navigation` | —          | 前导区域，通常放一个 `Md3eIconButton`；未提供时标题左侧内边距由 4px 改为 12px        |
| `actions`    | —          | 尾部操作区域，靠右排列，通常放若干 `Md3eIconButton`；文字颜色为 `on-surface-variant` |

#### CSS 变量与尺寸

| 变量                              | 作用                                                               | 默认值 / 说明         |
| --------------------------------- | ------------------------------------------------------------------ | --------------------- |
| `--md3e-top-app-bar-sticky-top`   | `sticky` 时的吸附位置                                              | `0`，可在祖先容器覆盖 |
| `--md3e-color-surface`            | 默认背景                                                           | 取自主题 token        |
| `--md3e-color-surface-container`  | 滚动后（`scroll-behavior` 不为 `'none'` 且 `scrollTop > 0`）的背景 | 取自主题 token        |
| `--md3e-color-on-surface`         | 标题颜色                                                           | 取自主题 token        |
| `--md3e-color-on-surface-variant` | 副标题与尾部操作颜色                                               | 取自主题 token        |

以下变量由组件以内联样式设置，随 `scrollTop` 实时变化，供样式表使用，一般不需要覆盖：`--md3e-top-app-bar-compact-height`（紧凑行高度）、`--md3e-top-app-bar-visible-compact-height`（可见紧凑高度）、`--md3e-top-app-bar-compact-shift`（紧凑行位移）、`--md3e-top-app-bar-expanded-height`（展开区域高度）、`--md3e-top-app-bar-visible-expanded-height`（可见展开高度）、`--md3e-top-app-bar-compact-opacity` 与 `--md3e-top-app-bar-expanded-opacity`（两块标题的交叉淡化）。

尺寸（[`top-app-bar.css`](../../../src/md3e/top-app-bar/top-app-bar.css) 与组件源码）：紧凑行高 64px（`collapsedHeight`），行内边距 `0 4px`，标题区左右内边距 4px；标题 22/28px，副标题 12/16px、字重 500、字间距 0.5px。双行变体的展开区域高度自动计算：`medium-flexible` 与 `two-rows` 为 48px、`large-flexible` 为 56px，存在展开副标题时再加 24px（`large-flexible` 为 32px），即默认总高度 112 / 136 / 120 / 152px。展开标题 28/36px、副标题 14/20px，内边距 `0 16px 10px`；`large-flexible` 为 36/44px、16/24px、下内边距 12px；`two-rows` 下内边距为 0。背景色过渡 200ms，系统「减少动态效果」下取消。

## 行为与约束

- **变体与对齐**：`center-aligned` 变体或 `titleHorizontalAlignment="center"` 任一成立即使用三列网格（`1fr auto 1fr`）让标题居中。`medium-flexible`、`large-flexible`、`two-rows` 共用「紧凑行 + 展开区域」结构，展开区域可用 `expanded-title` / `expanded-subtitle` 单独设置内容。
- **滚动联动**：`scroll-behavior="none"`（默认）完全忽略 `scroll-top`，也不变色。`pinned` 保持完整高度，`scroll-top > 0` 时只把背景切换为 `surface-container`。`enter-always` 随向下滚动折叠（偏移量为 `min(scrollTop, 折叠范围)`），任何回滚都立即按回滚量展开，并在回到顶部时归零。`exit-until-collapsed` 的偏移量为 `min(scrollTop, 折叠范围)`：双行变体只折叠展开区域、保留顶部操作行；`small` / `center-aligned` 的折叠范围等于整个紧凑行高度，因此会整体上移直到完全隐藏（此时根节点带 `aria-hidden`），回到顶部时恢复完整高度。
- **交叉淡化**：折叠比例小于 0.5 时紧凑行标题对读屏隐藏、展开标题可见；大于等于 0.5 时相反。双行变体的紧凑标题透明度为比例的平方，展开标题为 `1 - 比例`。
- **吸附与布局**：`sticky` 使用 `position: sticky`（`z-index: 10`，顶部偏移 `--md3e-top-app-bar-sticky-top`），让组件吸附在滚动容器顶部；也可以把它放在独立的 `scroll-view` 上方并把该 `scroll-view` 的 `@scroll` 传给 `scroll-top`。组件不使用固定定位，默认在小程序页面内容区内使用。紧凑行只在发生折叠时才应用 `overflow: hidden` 与 `transform`，以避免为插槽内的弹出层（提示、菜单）创建 transform 包含块。
- **无障碍**：根节点 `aria-role="banner"`；紧凑标题与展开标题均为 `aria-role="heading"`；完全隐藏时根节点 `aria-hidden="true"`。插槽内按钮的 `aria-label` 由调用方提供。
- **平台限制**：组件启用 `virtualHost` 与 `multipleSlots`，不使用 `page-container`。`scroll-top` 必须由业务从滚动事件中取得并传入，组件不自行监听页面滚动。

## 主题

颜色继承主题，全部取自 `src/md3e/theme.css` 的 token：背景 `surface`，滚动后 `surface-container`，标题 `on-surface`，副标题与尾部操作 `on-surface-variant`。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的深色配色；示例页的「滚动联动」一节在 `md3e-theme--dark` 容器中演示。吸附位置可通过 `--md3e-top-app-bar-sticky-top` 调整。

## 已知限制

- 组件不自行监听滚动，`scroll-top` 必须由业务从页面滚动事件或 `scroll-view` 的 `@scroll` 中取得并传入。
- 没有滚动位置指示器、`elevate` 阴影或搜索框内嵌变体；尾部操作的数量与溢出处理由业务决定。
