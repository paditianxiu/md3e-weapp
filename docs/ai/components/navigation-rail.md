---
family: navigation-rail
title: NavigationRail 导航轨道
components:
  - name: Md3eNavigationRail
    source: src/pages/components/navigation-rail/NavigationRail.vue
  - name: Md3eWideNavigationRail
    source: src/pages/components/wide-navigation-rail/WideNavigationRail.vue
  - name: Md3eModalWideNavigationRail
    source: src/pages/components/modal-wide-navigation-rail/ModalWideNavigationRail.vue
demo: src/pages/navigation-rail/index.vue
screenshot: docs/images/components/navigation-rail.png
pageContainer: true
---

# NavigationRail 导航轨道

> 页面侧边的主导航：固定 80px 的 `Md3eNavigationRail`、可收起 / 展开的 `Md3eWideNavigationRail`，以及以原生 `page-container` 覆盖页面的 `Md3eModalWideNavigationRail`。

## 用途

在平板、横屏或宽屏布局中把主要目的地放在页面侧边，为内容区留出更多宽度。`Md3eNavigationRail` 始终保持图标在标签上方的窄轨道；`Md3eWideNavigationRail` 在 96px 窄轨道与 220px 以上的展开轨道之间切换；`Md3eModalWideNavigationRail` 在空间不足时以模态弹层展开，收起后保留一条可点击的窄侧栏。三者复用导航栏的 `NavigationDestination[]`、单值 `v-model` 与事件（见 [`navigation-bar.md`](./navigation-bar.md)），`#header` 插槽可放置菜单按钮或 FAB。示例页包含展开切换、模态覆盖、长列表、右侧展开、禁用、顶部按钮 / FAB、徽标和深色主题示例。

## 导入

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey, NavigationRailDirection, NavigationRailDismissReason } from '../../md3e'
import { Md3eModalWideNavigationRail, Md3eNavigationRail, Md3eWideNavigationRail } from '../../md3e'
</script>
```

## 组件一览

| 组件                          | 源文件                                                                                                                                                                | 说明                                            |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `Md3eNavigationRail`          | [`src/pages/components/navigation-rail/NavigationRail.vue`](../../../src/pages/components/navigation-rail/NavigationRail.vue)                                         | 公开组件，固定窄轨道（`variant="rail"`）        |
| `Md3eWideNavigationRail`      | [`src/pages/components/wide-navigation-rail/WideNavigationRail.vue`](../../../src/pages/components/wide-navigation-rail/WideNavigationRail.vue)                       | 公开组件，可展开宽轨道（`variant="wide-rail"`） |
| `Md3eModalWideNavigationRail` | [`src/pages/components/modal-wide-navigation-rail/ModalWideNavigationRail.vue`](../../../src/pages/components/modal-wide-navigation-rail/ModalWideNavigationRail.vue) | 公开组件，模态宽轨道，使用 `<page-container>`   |

三者都基于内部组件 `Md3eNavigationBarBase`（未从 `src/md3e/index.ts` 导出，API 见 [`navigation-bar.md`](./navigation-bar.md)）；共用类型在 [`src/md3e/navigation/types.ts`](../../../src/md3e/navigation/types.ts)，条目样式在 [`navigation-bar.css`](../../../src/md3e/navigation/navigation-bar.css)，轨道布局在 [`navigation-rail.css`](../../../src/md3e/navigation/navigation-rail.css)，模态容器样式在 [`modal-wide-navigation-rail.css`](../../../src/pages/components/modal-wide-navigation-rail/modal-wide-navigation-rail.css)。

设计出处：布局、尺寸、配色参考 `m3exp-web` 的 WideNavigationRail / ModalWideNavigationRail / NavigationRail、`wide-navigation-rail.css`、`navigation-rail.css` 及生成 tokens（Kyra Labs / AndroidX Compose Material3，Apache-2.0）。使用 `surface` 侧栏、`surface-container` 模态表面、16px 模态圆角和 56×32px 纵向胶囊；仅图标条目使用 56px 圆形指示器。展开宽度使用 CSS 弹性缓动，模态使用原生滑入 / 滑出；动画不依赖 Web 的逐帧布局、DOM 焦点或 Popover API。

## API

### Md3eNavigationRail

#### Props

| 属性           | 类型                      | 默认值     | 说明                                                                          |
| -------------- | ------------------------- | ---------- | ----------------------------------------------------------------------------- |
| `items`        | `NavigationDestination[]` | 必填       | 目的地列表，字段与导航栏相同（见 [`navigation-bar.md`](./navigation-bar.md)） |
| `modelValue`   | `NavigationKey \| null`   | `null`     | 受控的单个选中值；`null` 表示非受控模式                                       |
| `defaultValue` | `NavigationKey \| null`   | `null`     | 非受控模式的初始值，只在挂载时读取                                            |
| `disabled`     | `boolean`                 | `—`        | 禁用所有目的地；未传入时为 `undefined`（按 `false` 处理）                     |
| `safeArea`     | `boolean`                 | `true`     | 为顶部、底部及起始侧安全区预留空间                                            |
| `direction`    | `NavigationRailDirection` | `'ltr'`    | 轨道方向；`'rtl'` 时轨道使用 `direction: rtl`，安全区内边距改到右侧           |
| `ariaLabel`    | `string`                  | `'主导航'` | 导航区域的读屏名称                                                            |

`NavigationKey = string | number`，`NavigationRailDirection = 'ltr' | 'rtl'`。

#### Emits

| 事件                | 参数                   | 触发时机                                 |
| ------------------- | ---------------------- | ---------------------------------------- |
| `update:modelValue` | `(key: NavigationKey)` | 点按与当前选中项不同的可用目的地时       |
| `selection-change`  | `(key: NavigationKey)` | 紧随 `update:modelValue`，参数相同       |
| `action`            | `(key: NavigationKey)` | 点按任意可用目的地时，包括重复点击当前项 |

#### Slots

| 插槽     | 作用域参数 | 说明                                                                   |
| -------- | ---------- | ---------------------------------------------------------------------- |
| `header` | —          | 顶部区域，放置菜单按钮、FAB 等；未提供插槽时不渲染，也不保留标题区间距 |

#### CSS 变量与尺寸

| 变量                                                                    | 作用                                                                                                                                                              | 默认值 / 说明                                               |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `--md3e-rail-top-space` / `--md3e-rail-bottom-space`                    | 轨道上下留白（安全区内边距另加）                                                                                                                                  | `4px` / `4px`                                               |
| `--md3e-navigation-width-duration` / `--md3e-navigation-alpha-duration` | 选中胶囊过渡时长                                                                                                                                                  | `300ms` / `200ms`                                           |
| `--md3e-color-surface`                                                  | 轨道背景                                                                                                                                                          | 取自主题 token                                              |
| 条目 token                                                              | `--md3e-color-on-surface`、`--md3e-color-on-surface-variant`、`--md3e-color-secondary-container`、`--md3e-color-secondary`、`--md3e-color-on-secondary-container` | 与导航栏相同，见 [`navigation-bar.md`](./navigation-bar.md) |

尺寸（[`navigation-rail.css`](../../../src/md3e/navigation/navigation-rail.css)）：宽 80px、`min-height: 100%`（高度由父容器决定），纵向排列、条目间隔 4px；条目最小高度 56px，图标在标签上方，标签单行省略；仅图标条目的指示器与按压层为 56×56px 圆形；`#header` 为纵向弹性容器，间距 8px，下边距 12px。

### Md3eWideNavigationRail

#### Props

| 属性            | 类型                      | 默认值     | 说明                                                               |
| --------------- | ------------------------- | ---------- | ------------------------------------------------------------------ |
| `items`         | `NavigationDestination[]` | 必填       | 同 `Md3eNavigationRail`                                            |
| `modelValue`    | `NavigationKey \| null`   | `null`     | 同 `Md3eNavigationRail`                                            |
| `defaultValue`  | `NavigationKey \| null`   | `null`     | 同 `Md3eNavigationRail`                                            |
| `expanded`      | `boolean`                 | `—`        | 展开状态；未传入时为 `undefined`（按 `false` 处理，收起）          |
| `expandedWidth` | `number`                  | `220`      | 展开时的宽度（px），限制在 220–360px；负数或非有限值回退为 220     |
| `disabled`      | `boolean`                 | `—`        | 同 `Md3eNavigationRail`；未传入时为 `undefined`（按 `false` 处理） |
| `safeArea`      | `boolean`                 | `true`     | 同 `Md3eNavigationRail`                                            |
| `direction`     | `NavigationRailDirection` | `'ltr'`    | 同 `Md3eNavigationRail`                                            |
| `ariaLabel`     | `string`                  | `'主导航'` | 同 `Md3eNavigationRail`                                            |

#### Emits

与 `Md3eNavigationRail` 相同：`update:modelValue`、`selection-change`、`action`。展开状态完全由 `expanded` 属性驱动，没有对应的事件。

#### Slots

| 插槽     | 作用域参数 | 说明                                                               |
| -------- | ---------- | ------------------------------------------------------------------ |
| `header` | —          | 顶部区域；收起时靠左对齐，展开后随轨道宽度变化。未提供插槽时不渲染 |

#### CSS 变量与尺寸

| 变量                                                                    | 作用             | 默认值 / 说明                                                                  |
| ----------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------ |
| `--md3e-rail-top-space` / `--md3e-rail-bottom-space`                    | 轨道上下留白     | `44px` / `0px`                                                                 |
| `--md3e-rail-expanded-width`                                            | 展开宽度         | 由 `Md3eNavigationBarBase` 以内联样式设置为 `clamp(220, expandedWidth, 360)px` |
| `--md3e-navigation-width-duration` / `--md3e-navigation-alpha-duration` | 选中胶囊过渡时长 | `350ms` / `350ms`                                                              |
| `--md3e-color-surface`                                                  | 轨道背景         | 取自主题 token                                                                 |

尺寸：收起时宽 96px，条目最小高度 64px、间隔 4px，顶部留白 44px；宽度过渡 350ms `cubic-bezier(0.18, 0.9, 0.3, 1.04)`。展开后宽 `--md3e-rail-expanded-width`，条目间隔 0、宽度为轨道减 40px、最小高度 56px，内容为行方向（图标在标签前方，间距 8px，内边距 16px），标签 14/20px；`#header` 左右外边距 20px，收起时下边距 36px、展开后 40px。过长标签省略。可以自行设置 `expanded-width`（或 `expanded`）响应窗口大小。

### Md3eModalWideNavigationRail

#### Props

| 属性              | 类型                      | 默认值       | 说明                                                                                           |
| ----------------- | ------------------------- | ------------ | ---------------------------------------------------------------------------------------------- |
| `items`           | `NavigationDestination[]` | 必填         | 同 `Md3eNavigationRail`                                                                        |
| `modelValue`      | `NavigationKey \| null`   | `null`       | 同 `Md3eNavigationRail`                                                                        |
| `defaultValue`    | `NavigationKey \| null`   | `null`       | 同 `Md3eNavigationRail`                                                                        |
| `expanded`        | `boolean \| null`         | `null`       | 展开状态；`null` 表示非受控模式，由组件管理；可用 `v-model:expanded` 受控                      |
| `defaultExpanded` | `boolean`                 | `false`      | 非受控模式的初始展开状态，只在挂载时读取                                                       |
| `expandedWidth`   | `number`                  | `220`        | 模态展开宽度（px），限制在 220–360px，另受 `calc(100vw - 56px)` 限制；负数或非有限值回退为 220 |
| `hideOnCollapse`  | `boolean`                 | `—`          | 收起时隐藏侧栏且不占宽度；未传入时为 `undefined`（按 `false` 处理，保留 96px 侧栏）            |
| `disabled`        | `boolean`                 | `—`          | 禁用所有目的地；变为 `true` 时立即关闭弹层；未传入时为 `undefined`（按 `false` 处理）          |
| `safeArea`        | `boolean`                 | `true`       | 同 `Md3eNavigationRail`，收起侧栏与模态侧栏都应用                                              |
| `direction`       | `NavigationRailDirection` | `'ltr'`      | 弹层从左侧（`'ltr'`）或右侧（`'rtl'`）出现                                                     |
| `dismissOnScrim`  | `boolean`                 | `true`       | 允许点击遮罩关闭                                                                               |
| `closeOnSelect`   | `boolean`                 | `—`          | 点按任意可用目的地后请求关闭，包含重复点按；未传入时为 `undefined`（按 `false` 处理）          |
| `zIndex`          | `number`                  | `1000`       | 原生弹层层级                                                                                   |
| `ariaLabel`       | `string`                  | `'主导航'`   | 收起侧栏与模态内导航区域的读屏名称                                                             |
| `dialogLabel`     | `string`                  | `'导航菜单'` | 模态窗口（`dialog` 角色）的读屏名称                                                            |

`NavigationRailDismissReason = 'scrim' | 'back' | 'selection' | 'disabled' | 'hide'`。

#### Emits

| 事件                | 参数                                    | 触发时机                                                                      |
| ------------------- | --------------------------------------- | ----------------------------------------------------------------------------- |
| `update:modelValue` | `(key: NavigationKey)`                  | 点按与当前选中项不同的可用目的地时                                            |
| `selection-change`  | `(key: NavigationKey)`                  | 紧随 `update:modelValue`，参数相同                                            |
| `action`            | `(key: NavigationKey)`                  | 点按任意可用目的地时，包括重复点击当前项；在 `closeOnSelect` 关闭请求之前触发 |
| `update:expanded`   | `(expanded: boolean)`                   | 任意关闭请求时，参数恒为 `false`                                              |
| `expanded-change`   | `(expanded: boolean)`                   | 紧随 `update:expanded`，参数恒为 `false`                                      |
| `dismiss`           | `(reason: NavigationRailDismissReason)` | 紧随 `expanded-change`，参数为关闭原因                                        |
| `opened`            | `()`                                    | 原生弹层进入动画完成后                                                        |
| `closed`            | `()`                                    | 原生弹层离开动画完成、弹层已卸载后；页面隐藏时立即触发                        |

#### Slots

| 插槽     | 作用域参数 | 说明                                                                                                                               |
| -------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `header` | —          | 同时渲染在收起的窄侧栏与模态侧栏中；未提供插槽时不渲染。`hideOnCollapse` 为真且没有顶部侧栏时，应由页面上的外部按钮控制 `expanded` |

#### CSS 变量与尺寸

| 变量                             | 作用                 | 默认值 / 说明                                             |
| -------------------------------- | -------------------- | --------------------------------------------------------- |
| `--md3e-modal-rail-width`        | 模态滚动区域的宽度   | 由组件以内联样式设置为 `clamp(220, expandedWidth, 360)px` |
| `--md3e-rail-expanded-width`     | 展开宽度             | 同 `Md3eWideNavigationRail`                               |
| `--md3e-color-surface`           | 收起侧栏（占位）背景 | 取自主题 token                                            |
| `--md3e-color-surface-container` | 模态侧栏表面         | 取自主题 token（`modalSurface`）                          |

尺寸（[`modal-wide-navigation-rail.css`](../../../src/pages/components/modal-wide-navigation-rail/modal-wide-navigation-rail.css)）：根节点 `flex: none; height: 100%`；收起时的占位侧栏宽 96px；模态窗口高 100vh，内部 `scroll-view` 宽 `--md3e-modal-rail-width`、`max-width: calc(100vw - 56px)`、高 100%、圆角 16px；模态侧栏 `min-height: 100vh`、圆角 16px。`page-container` 动画时长 280ms，`position` 为 `left` / `right`，遮罩固定为 `rgba(0, 0, 0, 0.32)`。

## 行为与约束

- **选中值（三者共用）**：`modelValue` 为 `null` 时是非受控模式，初始值取自 `defaultValue`（只在挂载时读取），组件自行保存；传入 `string` / `number` 即为受控，显示等待父级回写。受控时可传入不匹配条目的值清空选择；没有默认值时不会自动选中第一项。数字 `0` 与字符串 `'0'` 是不同的值。条目禁用、选中图标、隐藏标签、徽标及无障碍名称的规则与导航栏相同。
- **选择事件（三者共用）**：点按可用目的地时，若它与当前选中项不同，依次触发 `update:modelValue`、`selection-change`，随后无论是否变化都触发 `action`；重复点击当前项只触发 `action`。父级更新选中值不触发这些事件。
- **`Md3eWideNavigationRail` 的展开**：完全由 `expanded` 属性驱动，通常在 `#header` 的菜单按钮中切换；展开前后选中状态保留。
- **模态展开状态**：`expanded` 为 `null` 时非受控，初始值取自 `defaultExpanded`；传入布尔值即受控。弹层使用条件挂载的 `<page-container v-if="mounted">`：展开时才创建原生宿主，离开动画结束后卸载，因此多个收起的实例不会抢占该宿主。
- **关闭请求**：依次发出 `update:expanded(false)`、`expanded-change(false)` 和 `dismiss(reason)`。原因包括 `scrim`（遮罩）、`back`（系统返回）、`selection`（`closeOnSelect`）、`disabled`（整组禁用）、`hide`（页面隐藏）。非受控模式自行关闭；受控模式下遮罩与选择关闭只发出请求、等待父级回写，而系统返回、整组禁用和页面隐藏会立即关闭原生宿主并通知父级。`dismissOnScrim` 为 `false` 时点击遮罩不关闭。外部直接修改 `expanded` 不发出请求事件。
- **进入 / 离开**：`opened` 对应原生进入动画完成；`closed` 对应原生离开动画完成且弹层已卸载，页面隐藏时立即触发。页面隐藏不会在重新显示后自动恢复展开。
- **收起侧栏**：默认（`hideOnCollapse` 为假）保留 96px 的窄侧栏，`hideOnCollapse` 为真则完全隐藏、不占宽度。`#header` 随当前侧栏渲染，选中状态在收起与模态之间保留。
- **布局**：普通轨道按文档流布局，`min-height: 100%`，业务决定高度、固定位置及内容滚动方式；模态内容区为全高 `scroll-view`，长列表可滚动（不显示滚动条）。
- **无障碍**：导航区域 `aria-role="navigation"`，`aria-label` 默认「主导航」；模态窗口 `aria-role="dialog"`、`aria-modal="true"`，`aria-label` 取 `dialogLabel`；收起侧栏在弹层挂载期间 `aria-hidden`。条目的 `aria-current` / `aria-disabled` 与导航栏相同。
- **平台限制**：`Md3eModalWideNavigationRail` 使用微信原生弹层宿主 `<page-container>`，每页同时只能存在一个展开实例。所有组件启用 `virtualHost` 与 `multipleSlots`。触控区域：条目最小高度 56 / 64px，仅图标条目 56×56px。`page-container` 的 `beforeleave` 事件被用作系统返回的关闭来源。

## 示例（摘自示例页）

示例页使用 `src/styles/component-demo.css` 中的 `component-demo__*` 展示类名与页面私有的 `rail-demo__*` 类名，下列片段已省略这些包装，可独立复制使用。

### WideNavigationRail 展开切换

来源：[`src/pages/navigation-rail/index.vue`](../../../src/pages/navigation-rail/index.vue)

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { ref } from 'wevu'
import { Md3eIconButton, Md3eSwitch, Md3eWideNavigationRail } from '../../md3e'

const items: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '收件箱', badge: 12, badgeLabel: '12 条未读消息' },
  { key: 'favorite', icon: 'favorite', label: '收藏', badge: true },
  { key: 'settings', icon: 'settings', label: '设置', disabled: true },
]
const selected = ref<NavigationKey>('home')
const expanded = ref(false)
const disabled = ref(false)
</script>

<template>
  <view style="display: flex; min-height: 416px;">
    <Md3eWideNavigationRail v-model="selected" :items="items" :expanded="expanded" :disabled="disabled" :safe-area="false" aria-label="可展开侧边导航">
      <template #header>
        <Md3eIconButton :icon="expanded ? 'menu_open' : 'menu'" :aria-label="expanded ? '收起导航' : '展开导航'" @tap="expanded = !expanded" />
      </template>
    </Md3eWideNavigationRail>
    <view style="flex: 1; min-width: 0; padding: 16px 12px;">
      <text>{{ items.find(item => item.key === selected)?.label || '未选择' }}</text>
    </view>
  </view>
  <Md3eSwitch v-model="expanded" label="展开导航轨道" />
  <Md3eSwitch v-model="disabled" label="禁用目的地" />
</template>
```

### ModalWideNavigationRail（受控展开与关闭原因）

来源：[`src/pages/navigation-rail/index.vue`](../../../src/pages/navigation-rail/index.vue)

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { ref } from 'wevu'
import { Md3eIconButton, Md3eModalWideNavigationRail } from '../../md3e'

const items: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '收件箱', badge: 12, badgeLabel: '12 条未读消息' },
  { key: 'favorite', icon: 'favorite', label: '收藏', badge: true },
  { key: 'settings', icon: 'settings', label: '设置', disabled: true },
]
const selected = ref<NavigationKey>('home')
const modalExpanded = ref(false)
const lastDismiss = ref('尚未关闭')
</script>

<template>
  <view style="display: flex; min-height: 416px;">
    <Md3eModalWideNavigationRail v-model="selected" v-model:expanded="modalExpanded" :items="items" :safe-area="false" aria-label="邮件导航" dialog-label="邮件导航菜单" @dismiss="lastDismiss = $event">
      <template #header>
        <Md3eIconButton :icon="modalExpanded ? 'menu_open' : 'menu'" :aria-label="modalExpanded ? '收起导航菜单' : '展开导航菜单'" @tap="modalExpanded = !modalExpanded" />
      </template>
    </Md3eModalWideNavigationRail>
    <view style="flex: 1; min-width: 0; padding: 16px 12px;">
      <text>展开时覆盖页面，收起后保留侧栏。</text>
    </view>
  </view>
  <text>默认选中后保持打开。关闭原因：{{ lastDismiss }}。</text>
</template>
```

### 隐藏收起态、长列表与选中后关闭

来源：[`src/pages/navigation-rail/index.vue`](../../../src/pages/navigation-rail/index.vue)

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eIconButton, Md3eModalWideNavigationRail, Md3eSwitch } from '../../md3e'

const hiddenExpanded = ref(false)
const hiddenSelection = ref<NavigationKey>(0)
const dismissOnScrim = ref(true)
const rtl = ref(false)
const lastDismiss = ref('尚未关闭')
const longItems: NavigationDestination[] = Array.from({ length: 16 }, (_, key) => ({
  key,
  icon: key % 2 === 0 ? 'mail' : 'folder',
  label: key === 0 ? '全部邮件' : `项目文件夹 ${key}`,
  badge: key === 0 ? 1200 : key === 1 ? '新' : null,
  disabled: key === 3,
}))
</script>

<template>
  <view>
    <Md3eSwitch v-model="dismissOnScrim" label="允许点击遮罩关闭" />
    <Md3eSwitch v-model="rtl" label="从右侧展开" />
    <Md3eButton @tap="hiddenExpanded = true">打开导航菜单</Md3eButton>
    <Md3eModalWideNavigationRail
      v-model="hiddenSelection"
      v-model:expanded="hiddenExpanded"
      :items="longItems"
      hide-on-collapse
      close-on-select
      :expanded-width="280"
      :direction="rtl ? 'rtl' : 'ltr'"
      :dismiss-on-scrim="dismissOnScrim"
      dialog-label="项目文件夹导航"
      @dismiss="lastDismiss = $event"
    >
      <template #header><Md3eIconButton icon="close" aria-label="关闭文件夹导航" @tap="hiddenExpanded = false" /></template>
    </Md3eModalWideNavigationRail>
    <text>当前：{{ hiddenSelection === 0 ? '全部邮件' : `项目文件夹 ${hiddenSelection}` }}</text>
  </view>
</template>
```

### NavigationRail 固定窄轨道（顶部 FAB）与仅图标深色主题

来源：[`src/pages/navigation-rail/index.vue`](../../../src/pages/navigation-rail/index.vue)

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { ref } from 'wevu'
import { Md3eFab, Md3eNavigationRail } from '../../md3e'

const items: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '收件箱', badge: 12, badgeLabel: '12 条未读消息' },
  { key: 'favorite', icon: 'favorite', label: '收藏', badge: true },
  { key: 'settings', icon: 'settings', label: '设置', disabled: true },
]
const selected = ref<NavigationKey>('home')
const lastAction = ref('尚未点击')
const iconItems: NavigationDestination[] = items.map(item => ({ ...item, labelHidden: true }))

function onAction(key: NavigationKey) {
  lastAction.value = items.find(item => item.key === key)?.label || String(key)
}
</script>

<template>
  <view style="display: flex; min-height: 320px;">
    <Md3eNavigationRail v-model="selected" :items="items" :safe-area="false" aria-label="标准侧边导航" @action="onAction">
      <template #header><Md3eFab icon="add" aria-label="新建项目" @tap="lastAction = '新建项目'" /></template>
    </Md3eNavigationRail>
    <view style="flex: 1; min-width: 0; padding: 16px 12px;">
      <text>固定窄轨道，顶部插槽可放置 FAB。</text>
    </view>
  </view>

  <view class="md3e-theme--dark" style="display: flex; min-height: 260px;">
    <Md3eNavigationRail :items="iconItems" default-value="mail" :safe-area="false" aria-label="深色仅图标导航" />
    <view style="flex: 1; min-width: 0; padding: 16px 12px;">
      <text>56px 圆形选中区域；隐藏可见标签后，仍保留目的地和徽标的读屏名称。</text>
    </view>
  </view>
</template>
```

## 主题

颜色继承主题，全部取自 `src/md3e/theme.css` 的 token：普通轨道与收起侧栏背景 `surface`，模态侧栏表面 `surface-container`，条目配色与导航栏相同。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的深色配色；模态弹层内的侧栏使用同一套 token，遮罩颜色由 `page-container` 的 `overlay-style` 固定为 `rgba(0, 0, 0, 0.32)`。示例页的「仅图标与深色主题」一节演示了深色下的窄轨道。

## 已知限制

- 普通轨道不含滚动区域，目的地过多时需由业务把轨道放进可滚动容器或自行限制高度。
- `Md3eWideNavigationRail` 的展开状态没有对应事件，也不会根据窗口宽度自动切换；需要响应式时请自行设置 `expanded` / `expanded-width`。
- `Md3eModalWideNavigationRail` 受 `page-container` 限制，每页同时只能有一个展开实例；页面隐藏会立即关闭并卸载弹层，重新显示后不自动恢复。

## 构建说明

生产构建启用 JavaScript 压缩，以将持续增加的组件展示页控制在微信主包体积限制内。显式设置 `build.cssMinify: false`，避免 CSS 压缩将逻辑定位属性转换为微信 WXSS 无法编译的 `:lang()` / `:is()` 选择器。

对应配置位于仓库根目录的 [`weapp-vite.config.ts`](../../../weapp-vite.config.ts)：`build.minify: true`、`build.cssMinify: false`。

## 与旧文档的差异

1. 旧文档属性表写 `expanded` 对 `WideNavigationRail`「普通 `false`」。源码 `WideNavigationRail.vue` 的 `withDefaults` 未设置该属性，未传入时为 `undefined`，按假值处理（收起，行为与 `false` 相同）；模态组件的 `null` 默认值与旧文档一致。
2. 旧文档写 `disabled`、`hide-on-collapse`、`close-on-select` 默认 `false`。源码 `withDefaults` 未设置这三个属性，未传入时为 `undefined`，按假值处理（行为与 `false` 相同）。
