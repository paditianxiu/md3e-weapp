---
family: navigation-bar
title: NavigationBar 导航栏
components:
  - name: Md3eNavigationBar
    source: src/md3e/navigation-bar/NavigationBar.vue
  - name: Md3eShortNavigationBar
    source: src/pages/components/short-navigation-bar/ShortNavigationBar.vue
  - name: Md3eNavigationBarBase
    source: src/md3e/navigation/NavigationBarBase.vue
    internal: true
demo: src/pages/navigation-bar/index.vue
screenshot: docs/images/components/navigation-bar.png
pageContainer: false
---

# NavigationBar 导航栏

> 底部主导航：80px 的标准 `Md3eNavigationBar` 与 64px、支持横向布局的 `Md3eShortNavigationBar`，共用同一套目的地、单值选中与徽标逻辑。

## 用途

用于在少量主要目的地之间切换，用选中胶囊、图标、标签和徽标表达当前位置与未读信息。两个公开组件都是薄封装，条目渲染、受控 / 非受控选中、事件与无障碍全部由内部组件 `Md3eNavigationBarBase` 实现（侧边导航 `Md3eNavigationRail` 系列复用同一实现，见 [`navigation-rail.md`](./navigation-rail.md)）。组件按正常文档流布局，是否固定在页面底部由业务决定。示例页提供双向绑定、横向布局、独立默认值、禁用、徽标、仅图标和深色主题示例。

## 导入

```vue
<script setup lang="ts">
import type { NavigationBadgeValue, NavigationBarLayout, NavigationDestination, NavigationKey } from '../../md3e'
import { Md3eNavigationBar, Md3eShortNavigationBar } from '../../md3e'
</script>
```

## 组件一览

| 组件                     | 源文件                                                                                                                                          | 说明                                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `Md3eNavigationBar`      | [`src/md3e/navigation-bar/NavigationBar.vue`](../../../src/md3e/navigation-bar/NavigationBar.vue)                                               | 公开组件，标准导航栏（`variant="legacy"`，高 80px）                                   |
| `Md3eShortNavigationBar` | [`src/pages/components/short-navigation-bar/ShortNavigationBar.vue`](../../../src/pages/components/short-navigation-bar/ShortNavigationBar.vue) | 公开组件，矮导航栏（高 64px，支持横向布局）                                           |
| `Md3eNavigationBarBase`  | [`src/md3e/navigation/NavigationBarBase.vue`](../../../src/md3e/navigation/NavigationBarBase.vue)                                               | 内部实现组件，不对外导出；`variant` 为 `'short' \| 'legacy' \| 'rail' \| 'wide-rail'` |

共享模块（非组件）：[`src/md3e/navigation/types.ts`](../../../src/md3e/navigation/types.ts)（`NavigationDestination`、`NavigationKey`、`NavigationBadgeValue`、`NavigationBarLayout` 及轨道用的 `NavigationRailDirection`、`NavigationRailDismissReason`）、[`src/md3e/navigation/navigation.ts`](../../../src/md3e/navigation/navigation.ts)（徽标解析与横向居中宽度）、[`src/md3e/navigation/navigation-bar.css`](../../../src/md3e/navigation/navigation-bar.css)（导航栏样式，也含轨道条目的基础样式）、[`src/md3e/navigation/navigation-rail.css`](../../../src/md3e/navigation/navigation-rail.css)（仅轨道变体使用）。

设计出处：尺寸与配色改编自 `m3exp-web` 的 `ShortNavigationBar.tsx`、`NavigationBar.tsx`、`NavigationItem.tsx` 及 CSS tokens：56×32px 纵向选中胶囊、40px 高横向胶囊、24px 图标、12/16px 标签，以及 `surface-container` / `secondary-container` 色板。动画使用 CSS 缩放与弹性缓动近似参考效果，支持减少动态效果的系统偏好。

## API

### Md3eNavigationBar

#### Props

| 属性           | 类型                      | 默认值     | 说明                                                                  |
| -------------- | ------------------------- | ---------- | --------------------------------------------------------------------- |
| `items`        | `NavigationDestination[]` | 必填       | 目的地列表，条目的 `key` 必须唯一                                     |
| `modelValue`   | `NavigationKey \| null`   | `null`     | 受控的单个选中值；`null` 表示非受控模式，由组件管理                   |
| `defaultValue` | `NavigationKey \| null`   | `null`     | 非受控模式的初始值，只在挂载时读取；`null` 表示无选择                 |
| `disabled`     | `boolean`                 | `—`        | 禁用所有条目，保留当前选择；未传入时为 `undefined`（按 `false` 处理） |
| `safeArea`     | `boolean`                 | `true`     | 为底部及左右安全区增加内边距；放进展示卡片时可设为 `false`            |
| `ariaLabel`    | `string`                  | `'主导航'` | 导航区域的读屏名称                                                    |

`NavigationKey = string | number`。

#### Emits

| 事件                | 参数                   | 触发时机                               |
| ------------------- | ---------------------- | -------------------------------------- |
| `update:modelValue` | `(key: NavigationKey)` | 点按与当前选中项不同的可用条目时       |
| `selection-change`  | `(key: NavigationKey)` | 紧随 `update:modelValue`，参数相同     |
| `action`            | `(key: NavigationKey)` | 点按任意可用条目时，包括重复点击当前项 |

#### Slots

无。

#### CSS 变量与尺寸

组件没有要求业务覆盖的专属变量；下列变量由组件样式表在根节点 `.md3e-navigation--legacy` 上定义，供内部规则使用：

| 变量                                                                                                         | 作用                                     | 默认值 / 说明                                            |
| ------------------------------------------------------------------------------------------------------------ | ---------------------------------------- | -------------------------------------------------------- |
| `--md3e-navigation-height`                                                                                   | 组件与条目的最小高度                     | `80px`（矮导航栏为 `64px`）                              |
| `--md3e-navigation-padding-top` / `--md3e-navigation-padding-bottom`                                         | 条目上下内边距                           | `0px` / `4px`（矮导航栏为 `6px` / `6px`）                |
| `--md3e-navigation-width-duration` / `--md3e-navigation-alpha-duration` / `--md3e-navigation-spatial-easing` | 选中胶囊的缩放时长、透明度时长与弹性缓动 | `300ms` / `200ms` / `cubic-bezier(0.18, 0.9, 0.3, 1.14)` |
| `--md3e-color-surface-container`                                                                             | 组件背景                                 | 取自主题 token                                           |
| `--md3e-color-on-surface`                                                                                    | 文字颜色、按压层                         | 取自主题 token                                           |
| `--md3e-color-on-surface-variant`                                                                            | 未选中的图标与标签                       | 取自主题 token                                           |
| `--md3e-color-secondary-container` / `--md3e-color-secondary`                                                | 选中胶囊背景 / 选中标签文字              | 取自主题 token                                           |
| `--md3e-color-on-secondary-container`                                                                        | 选中图标                                 | 取自主题 token                                           |

尺寸（[`navigation-bar.css`](../../../src/md3e/navigation/navigation-bar.css)）：高 80px，条目等宽（`flex: 1 1 0`，最小宽 48px），条目间隔 8px；选中胶囊 56×32px，图标 24px；标签 12/16px、字重 500、字间距 0.5px，与图标间距 4px；按压层为同尺寸的 `on-surface` 10% 透明度；禁用时图标与标签透明度 0.38，原生按钮背景保持透明。安全区内边距另计。

### Md3eShortNavigationBar

#### Props

| 属性           | 类型                      | 默认值       | 说明                                                                                                     |
| -------------- | ------------------------- | ------------ | -------------------------------------------------------------------------------------------------------- |
| `items`        | `NavigationDestination[]` | 必填         | 同 `Md3eNavigationBar`                                                                                   |
| `modelValue`   | `NavigationKey \| null`   | `null`       | 同 `Md3eNavigationBar`                                                                                   |
| `defaultValue` | `NavigationKey \| null`   | `null`       | 同 `Md3eNavigationBar`                                                                                   |
| `layout`       | `NavigationBarLayout`     | `'vertical'` | `'vertical'` 图标在标签上方、各项等宽；`'horizontal'` 图标在标签前方、条目居中，适合较宽空间或较少目的地 |
| `disabled`     | `boolean`                 | `—`          | 同 `Md3eNavigationBar`；未传入时为 `undefined`（按 `false` 处理）                                        |
| `safeArea`     | `boolean`                 | `true`       | 同 `Md3eNavigationBar`                                                                                   |
| `ariaLabel`    | `string`                  | `'主导航'`   | 同 `Md3eNavigationBar`                                                                                   |

`NavigationBarLayout = 'vertical' | 'horizontal'`。

#### Emits

与 `Md3eNavigationBar` 相同：`update:modelValue`、`selection-change`、`action`，参数均为 `NavigationKey`。

#### Slots

无。

#### CSS 变量与尺寸

主题 token 与 `Md3eNavigationBar` 相同；差异如下：

| 变量                                                                    | 作用                             | 默认值 / 说明                                                                                                                   |
| ----------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `--md3e-navigation-height`                                              | 组件与条目的最小高度             | `64px`                                                                                                                          |
| `--md3e-navigation-padding-top` / `--md3e-navigation-padding-bottom`    | 条目上下内边距                   | `6px` / `6px`（横向布局为 `0px` / `0px`）                                                                                       |
| `--md3e-navigation-width-duration` / `--md3e-navigation-alpha-duration` | 选中胶囊过渡时长                 | `350ms` / `350ms`                                                                                                               |
| `--md3e-navigation-item-min-width` / `--md3e-navigation-item-max-width` | 横向布局居中时每个条目的宽度范围 | 由组件以内联样式设置：`min-width` 为 `[40, 25, 20, 17.5, 16, 15][条目数 - 1]%`（且不小于 48px），`max-width` 为 `100 / 条目数%` |

尺寸：高 64px；纵向布局与标准导航栏一致（56×32px 胶囊、24px 图标、12/16px 标签）；横向布局条目内容为行方向，图标与标签间距 4px，内容最小高度 40px、内边距 `8px 16px`，胶囊铺满条目，选中标签使用 `on-secondary-container`。

### Md3eNavigationBarBase（内部）

#### Props

| 属性            | 类型                                           | 默认值       | 说明                                                                                          |
| --------------- | ---------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------- |
| `items`         | `NavigationDestination[]`                      | 必填         | 同 `Md3eNavigationBar`                                                                        |
| `modelValue`    | `NavigationKey \| null`                        | `null`       | 同 `Md3eNavigationBar`                                                                        |
| `defaultValue`  | `NavigationKey \| null`                        | `null`       | 同 `Md3eNavigationBar`                                                                        |
| `variant`       | `'short' \| 'legacy' \| 'rail' \| 'wide-rail'` | `'short'`    | 决定根类名与布局；后两者为侧边导航轨道                                                        |
| `layout`        | `NavigationBarLayout`                          | `'vertical'` | 仅 `variant="short"` 时生效                                                                   |
| `expanded`      | `boolean`                                      | `—`          | 宽轨道展开状态；未传入时为 `undefined`（按 `false` 处理）                                     |
| `expandedWidth` | `number`                                       | `220`        | 宽轨道展开宽度，限制在 220–360px                                                              |
| `headerVisible` | `boolean`                                      | `—`          | 是否渲染 `header` 插槽容器；未传入时为 `undefined`（按 `false` 处理）                         |
| `modalSurface`  | `boolean`                                      | `—`          | 使用模态侧栏表面（`surface-container`、16px 圆角）；未传入时为 `undefined`（按 `false` 处理） |
| `direction`     | `NavigationRailDirection`                      | `'ltr'`      | 轨道方向                                                                                      |
| `disabled`      | `boolean`                                      | `—`          | 同 `Md3eNavigationBar`；未传入时为 `undefined`（按 `false` 处理）                             |
| `safeArea`      | `boolean`                                      | `true`       | 同 `Md3eNavigationBar`                                                                        |
| `ariaLabel`     | `string`                                       | `'主导航'`   | 同 `Md3eNavigationBar`                                                                        |

#### Emits

与 `Md3eNavigationBar` 相同：`update:modelValue`、`selection-change`、`action`。

#### Slots

| 插槽     | 作用域参数 | 说明                                                                                           |
| -------- | ---------- | ---------------------------------------------------------------------------------------------- |
| `header` | —          | 仅 `variant` 为 `'rail'` / `'wide-rail'` 且 `headerVisible` 为真时渲染；导航栏变体不渲染该插槽 |

#### CSS 变量与尺寸

同时引入 `navigation-bar.css` 与 `navigation-rail.css`；轨道相关的 `--md3e-rail-*` 变量见 [`navigation-rail.md`](./navigation-rail.md)。

### `NavigationDestination` 条目

| 字段           | 类型                   | 必填 | 说明                                                                                                                                 |
| -------------- | ---------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `key`          | `NavigationKey`        | 是   | 条目键，`string` 或 `number`，组内必须唯一；数字 `0` 与字符串 `'0'` 是不同的值                                                       |
| `icon`         | `IconName`             | 是   | Material Symbols 图标名（见 [`src/md3e/icon/glyphs.ts`](../../../src/md3e/icon/glyphs.ts)）                                          |
| `selectedIcon` | `IconName`             | 否   | 选中时使用的图标；未提供时沿用 `icon`。选中项始终以填充样式渲染                                                                      |
| `label`        | `string`               | 是   | 可见标签，也是默认读屏名称                                                                                                           |
| `disabled`     | `boolean`              | 否   | 单项禁用                                                                                                                             |
| `labelHidden`  | `boolean`              | 否   | 隐藏可见标签，仅显示图标；读屏仍读取 `label`                                                                                         |
| `badge`        | `NavigationBadgeValue` | 否   | 徽标：`true` 或 `''` 显示圆点；非负数字或纯数字字符串显示计数，超过 999 显示 `999+`；其他短文字原样显示；`null` / `false` / 省略隐藏 |
| `badgeLabel`   | `string`               | 否   | 徽标读屏说明；省略时使用可见文字，圆点默认「新通知」；传 `''` 可省略徽标读屏说明                                                     |
| `ariaLabel`    | `string`               | 否   | 覆盖条目读屏名称；省略时取 `label`                                                                                                   |

`NavigationBadgeValue = boolean | number | string | null`。徽标由 `navigation.ts` 的 `navigationBadge` 解析：负数、`NaN`、`Infinity` 视为隐藏；数字与纯数字字符串向下取整后显示。

## 行为与约束

- **受控 / 非受控**：`modelValue` 为 `null` 时是非受控模式，初始值取自 `defaultValue`（只在挂载时读取），组件自行保存选择；传入 `string` / `number` 即为受控，显示等待父级回写。受控时可传入不匹配任何条目的值（例如 `''`）清空选择。没有初始值时不会自动选择第一项。
- **事件顺序**：点按可用条目时，若它与当前选中项不同，依次触发 `update:modelValue`、`selection-change`，随后无论是否变化都触发 `action`；重复点击已选项只触发 `action`。三个事件参数均为条目 `key`。父级更新选中值不触发任何事件；多个导航栏各自独立。
- **禁用**：`disabled` 属性禁用全部条目，条目的 `disabled` 禁用单项，两者任一为真即禁用；禁用条目不触发任何事件，整组禁用时保留当前选择。按压反馈在条目变为禁用时立即取消；页面隐藏与组件卸载时取消按压状态。
- **徽标与读屏**：条目读屏名称按「`ariaLabel` 或 `label`、徽标说明」顺序组合（徽标说明非空时以空格连接）。选择不会自动清除徽标，由业务决定何时清除。
- **布局**：横向布局仅在条目数为 1–6 时居中并按比例限制宽度；超过 6 个时与纵向一样等宽铺开。`labelHidden` 条目不渲染标签。组件按正常文档流布局，业务通过 `v-model` 切换内容，或在 `@action` 中执行跳转、刷新、回到顶部等操作，并自行决定页面固定定位与内容滚动方式。
- **无障碍**：根节点 `aria-role="navigation"`，`aria-label` 默认「主导航」，整组禁用时带 `aria-disabled`；条目为原生 `<button>` 并声明 `aria-role="button"`，`aria-label` 为组合后的读屏名称，选中项带 `aria-current="page"`，禁用项带 `aria-disabled`；条目内部的图标与标签容器 `aria-hidden`。
- **平台限制**：所有组件启用 `virtualHost`（`Md3eNavigationBarBase` 另启用 `multipleSlots`）；不使用 `page-container`。触控区域：条目最小高度等于组件高度（64 / 80px），最小宽度 48px。原生按钮通过 `hover-class` 提供按压反馈（`hover-start-time="0"`、`hover-stay-time="80"`），背景保持透明以兼容原生 style v2。

## 示例（摘自示例页）

示例页使用 `src/styles/component-demo.css` 中的 `component-demo__*` 展示类名，下列片段已省略这些包装，可独立复制使用。

### 双向绑定与事件计数

来源：[`src/pages/navigation-bar/index.vue`](../../../src/pages/navigation-bar/index.vue)

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { ref } from 'wevu'
import { Md3eShortNavigationBar } from '../../md3e'

const items: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'explore', icon: 'explore', label: '发现' },
  { key: 'favorite', icon: 'favorite', label: '收藏', badge: true },
  { key: 'person', icon: 'person', label: '我的', badge: 12, badgeLabel: '12 条未读消息' },
]
const selected = ref<NavigationKey>('home')
const changes = ref(0)
const actions = ref(0)
const lastAction = ref('尚未点击')

function onAction(key: NavigationKey) {
  actions.value++
  lastAction.value = items.find(item => item.key === key)?.label || String(key)
}
</script>

<template>
  <view>
    <text>当前：{{ items.find(item => item.key === selected)?.label }}</text>
    <Md3eShortNavigationBar v-model="selected" :items="items" :safe-area="false" aria-label="短导航示例" @selection-change="changes++" @action="onAction" />
    <text>选中变化 {{ changes }} 次 · 点击 {{ actions }} 次 · 最近点击：{{ lastAction }}</text>
  </view>
</template>
```

### 横向布局与独立默认值

来源：[`src/pages/navigation-bar/index.vue`](../../../src/pages/navigation-bar/index.vue)

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { ref } from 'wevu'
import { Md3eShortNavigationBar } from '../../md3e'

const horizontalItems: NavigationDestination[] = [
  { key: 'mail', icon: 'mail', label: '邮件', badge: 8 },
  { key: 'search', icon: 'search', label: '搜索' },
]
const horizontal = ref<NavigationKey>('mail')
// 非受控：组件自行保存选择，只通过事件获知变化
const independent = ref<NavigationKey>('search')
</script>

<template>
  <view>
    <Md3eShortNavigationBar v-model="horizontal" :items="horizontalItems" layout="horizontal" :safe-area="false" aria-label="横向导航示例" />
    <Md3eShortNavigationBar :items="horizontalItems" default-value="search" :safe-area="false" aria-label="独立导航示例" @selection-change="independent = $event" />
    <text>当前：{{ independent === 'mail' ? '邮件' : '搜索' }}</text>
  </view>
</template>
```

### 禁用、徽标与仅图标

来源：[`src/pages/navigation-bar/index.vue`](../../../src/pages/navigation-bar/index.vue)

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { ref } from 'wevu'
import { Md3eNavigationBar, Md3eShortNavigationBar, Md3eSwitch } from '../../md3e'

const disabled = ref(false)
const disabledChoice = ref<NavigationKey>('home')
const items: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'explore', icon: 'explore', label: '发现' },
  { key: 'favorite', icon: 'favorite', label: '收藏', badge: true },
  { key: 'person', icon: 'person', label: '我的', badge: 12, badgeLabel: '12 条未读消息' },
]
const disabledItems: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '消息' },
  { key: 'lock', icon: 'lock', label: '未开放', disabled: true },
]
const badgeChoice = ref<NavigationKey>('count')
const badgeItems: NavigationDestination[] = [
  { key: 'dot', icon: 'home', label: '圆点', badge: true },
  { key: 'zero', icon: 'mail', label: '零值', badge: 0 },
  { key: 'count', icon: 'notifications', label: '计数', badge: 12 },
  { key: 'max', icon: 'favorite', label: '上限', badge: 1200 },
  { key: 'text', icon: 'person', label: '文字', badge: '新', badgeLabel: '有新功能' },
]
const iconChoice = ref<NavigationKey>('home')
// 示例页的「仅图标」一节把上面的四个目的地映射为隐藏标签
const iconItems: NavigationDestination[] = items.map(item => ({ ...item, labelHidden: true }))
</script>

<template>
  <view>
    <Md3eSwitch v-model="disabled" label="禁用整个导航栏" />
    <Md3eShortNavigationBar v-model="disabledChoice" :items="disabledItems" :disabled="disabled" :safe-area="false" aria-label="禁用导航示例" />
    <Md3eShortNavigationBar v-model="badgeChoice" :items="badgeItems" :safe-area="false" aria-label="徽标导航示例" />
    <Md3eShortNavigationBar v-model="iconChoice" :items="iconItems" :safe-area="false" aria-label="仅图标导航示例" />
    <view class="md3e-theme--dark">
      <Md3eNavigationBar :items="disabledItems" default-value="mail" :safe-area="false" aria-label="深色标准导航示例" />
    </view>
  </view>
</template>
```

## 主题

颜色继承主题，全部取自 `src/md3e/theme.css` 的 token：组件背景 `surface-container`，选中胶囊 `secondary-container`，选中图标 `on-secondary-container`，选中标签 `secondary`（纵向）或 `on-secondary-container`（横向），未选中图标与标签 `on-surface-variant`。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的深色配色；徽标配色由 `Md3eBadge` 决定。示例页的「深色主题」一节演示了深色下的两种导航栏。

## 已知限制

- 组件不提供固定定位、页面切换动画或与原生 `tabBar` 的联动；它按文档流布局，由业务决定定位与内容切换方式。
- 横向布局仅在条目数为 1–6 时居中，更多条目时与纵向一样等宽铺开。
- `safe-area` 只为底部及左右安全区增加内边距，不含顶部安全区。

## 与旧文档的差异

1. 旧文档写「横向布局图标在标签前方，条目居中」。源码 `NavigationBarBase.vue` 的 `centered` 仅在 `layout="horizontal"` 且条目数为 1–6 时成立，由 `navigation.ts` 的 `navigationCenteredStyle` 按条目数限制宽度；超过 6 个条目时不居中，退回等宽铺开。
2. 旧文档写 `disabled` 默认 `false`。源码 `withDefaults` 未设置该属性，未传入时为 `undefined`，按假值处理（行为与 `false` 相同）。
