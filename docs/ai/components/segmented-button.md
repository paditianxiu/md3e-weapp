---
family: segmented-button
title: SegmentedButton 分段按钮
components:
  - name: Md3eSegmentedButton
    source: src/md3e/segmented-button/SegmentedButton.vue
  - name: Md3eSingleChoiceSegmentedButtonRow
    source: src/md3e/segmented-button/SingleChoiceSegmentedButtonRow.vue
  - name: Md3eMultiChoiceSegmentedButtonRow
    source: src/md3e/segmented-button/MultiChoiceSegmentedButtonRow.vue
demo: src/pages/segmented-button/index.vue
screenshot: docs/images/components/segmented-button.png
pageContainer: false
---

# SegmentedButton 分段按钮

> `Md3eSegmentedButton` 是连接成组的描边按钮，必须放在 `Md3eSingleChoiceSegmentedButtonRow`（互斥单选）或 `Md3eMultiChoiceSegmentedButtonRow`（多选）中；选中时显示勾号，并保留完整的 48px 点击区域。

## 用途

分段按钮用于 2–5 个并列选项的切换，例如时间范围、视图方式、内容筛选。单选行用于互斥选择，多选行用于可叠加的筛选条件。首页的 SegmentedButton 入口展示单选、多选、默认值、禁用、只读、RTL 和深色主题。

## 导入

```vue
<script setup lang="ts">
import type { SegmentedButtonDirection, SegmentedButtonValue } from '../../md3e'
import {
  Md3eMultiChoiceSegmentedButtonRow,
  Md3eSegmentedButton,
  Md3eSingleChoiceSegmentedButtonRow,
} from '../../md3e'
</script>
```

`SegmentedButtonValue` 为 `string | number`，`SegmentedButtonDirection` 为 `'ltr' | 'rtl'`。

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)；`segmented-demo__*` 为示例页私有类，定义在示例页底部的 `<style>` 中。示例页没有引用私有子组件。

### 单选行

来源：[`src/pages/segmented-button/index.vue`](../../../src/pages/segmented-button/index.vue)

```vue
<script setup lang="ts">
import type { SegmentedButtonValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eSegmentedButton, Md3eSingleChoiceSegmentedButtonRow } from '../../md3e'

const range = ref<SegmentedButtonValue>('day')
const ranges = [
  { value: 'day', label: '日' },
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
]
const singleChanges = ref(0)
</script>

<template>
  <Md3eSingleChoiceSegmentedButtonRow v-model="range" aria-label="时间范围" @change="singleChanges++">
    <Md3eSegmentedButton
      v-for="option in ranges"
      :key="option.value"
      :value="option.value"
      :label="option.label"
    />
  </Md3eSingleChoiceSegmentedButtonRow>
  <text class="component-demo__note">分组变更 {{ singleChanges }} 次。再次点击已选项仍保持选中。</text>
</template>
```

### 多选行与图标

来源：[`src/pages/segmented-button/index.vue`](../../../src/pages/segmented-button/index.vue)

```vue
<script setup lang="ts">
import type { IconName, SegmentedButtonValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eMultiChoiceSegmentedButtonRow, Md3eSegmentedButton } from '../../md3e'

const filters = ref<SegmentedButtonValue[]>(['saved'])
const filterOptions: { value: string, label: string, icon: IconName }[] = [
  { value: 'favorites', label: '收藏', icon: 'star' },
  { value: 'trending', label: '热门', icon: 'trending_up' },
  { value: 'saved', label: '已存', icon: 'bookmark' },
]
</script>

<template>
  <Md3eMultiChoiceSegmentedButtonRow v-model="filters" aria-label="内容筛选">
    <Md3eSegmentedButton
      v-for="option in filterOptions"
      :key="option.value"
      :value="option.value"
      :label="option.label"
      :icon="option.icon"
    />
  </Md3eMultiChoiceSegmentedButtonRow>
  <text class="component-demo__note">{{ filters.length ? filters.join('、') : '未选择，可全部取消' }}</text>
</template>
```

### 禁用、只读与非受控默认值

来源：[`src/pages/segmented-button/index.vue`](../../../src/pages/segmented-button/index.vue)（示例页用 `Md3eSwitch` 切换 `disabled` / `readOnly`，此处只保留状态）

```vue
<script setup lang="ts">
import type { SegmentedButtonValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eSegmentedButton, Md3eSingleChoiceSegmentedButtonRow } from '../../md3e'

const mode = ref<SegmentedButtonValue>('list')
const disabled = ref(false)
const readOnly = ref(false)
const defaultChoice = ref<SegmentedButtonValue>(0)
</script>

<template>
  <Md3eSingleChoiceSegmentedButtonRow v-model="mode" :disabled="disabled" :read-only="readOnly" aria-label="浏览方式">
    <Md3eSegmentedButton value="list" label="列表" />
    <Md3eSegmentedButton value="grid" label="网格" />
    <Md3eSegmentedButton value="map" label="地图" disabled />
  </Md3eSingleChoiceSegmentedButtonRow>
  <Md3eSingleChoiceSegmentedButtonRow :default-value="0" aria-label="初始数字选项" @change="defaultChoice = $event">
    <Md3eSegmentedButton :value="0" label="数字 0" />
    <Md3eSegmentedButton value="0" label="文本 0" />
  </Md3eSingleChoiceSegmentedButtonRow>
</template>
```

`地图` 一项始终禁用；第二行不传 `v-model`，分组自行保存选择，初始为数字 `0`（与文本 `'0'` 是不同选项）。

### 自定义内容与从右向左

来源：[`src/pages/segmented-button/index.vue`](../../../src/pages/segmented-button/index.vue)

```vue
<script setup lang="ts">
import type { SegmentedButtonValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eIcon, Md3eSegmentedButton, Md3eSingleChoiceSegmentedButtonRow } from '../../md3e'

const customChoice = ref<SegmentedButtonValue>('star')
const rtlChoice = ref<SegmentedButtonValue>('first')
</script>

<template>
  <Md3eSingleChoiceSegmentedButtonRow v-model="customChoice" aria-label="自定义选项">
    <Md3eSegmentedButton value="star" label="星标">
      <template #icon><Md3eIcon name="star" /></template>
    </Md3eSegmentedButton>
    <Md3eSegmentedButton value="bookmark"><text>书签</text></Md3eSegmentedButton>
  </Md3eSingleChoiceSegmentedButtonRow>
  <Md3eSingleChoiceSegmentedButtonRow v-model="rtlChoice" direction="rtl" aria-label="从右向左排列">
    <Md3eSegmentedButton value="first" label="第一项" />
    <Md3eSegmentedButton value="last" label="第二项" />
  </Md3eSingleChoiceSegmentedButtonRow>
</template>
```

RTL 同时翻转端部圆角、图标位置和标签滑动方向。

## 组件一览

| 组件                                 | 源文件                                                                                                                                  | 说明                                                                                                                               |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eSegmentedButton`                | [`src/md3e/segmented-button/SegmentedButton.vue`](../../../src/md3e/segmented-button/SegmentedButton.vue)                               | 公开组件，单个分段；必须置于某一种分组内。样式见 [`segmented-button.css`](../../../src/md3e/segmented-button/segmented-button.css) |
| `Md3eSingleChoiceSegmentedButtonRow` | [`src/md3e/segmented-button/SingleChoiceSegmentedButtonRow.vue`](../../../src/md3e/segmented-button/SingleChoiceSegmentedButtonRow.vue) | 公开组件，单选行，`provide` 上下文                                                                                                 |
| `Md3eMultiChoiceSegmentedButtonRow`  | [`src/md3e/segmented-button/MultiChoiceSegmentedButtonRow.vue`](../../../src/md3e/segmented-button/MultiChoiceSegmentedButtonRow.vue)   | 公开组件，多选行，`provide` 上下文                                                                                                 |

两种分组共用 [`segmented-button-row.css`](../../../src/md3e/segmented-button/segmented-button-row.css)；父子通过 [`context.ts`](../../../src/md3e/segmented-button/context.ts) 的 `segmentedButtonRowKey`（`Symbol('md3e-segmented-button-row')`）联动，接口为 `SegmentedButtonRowContext`。

## API

### Md3eSegmentedButton

#### Props

| 属性        | 类型                                        | 默认值    | 说明                                                         |
| ----------- | ------------------------------------------- | --------- | ------------------------------------------------------------ |
| `value`     | `SegmentedButtonValue` = `string \| number` | —（必填） | 选项值。数字 `0` 与字符串 `'0'` 是不同选项                   |
| `label`     | `string`                                    | —         | 标签文字，默认插槽可替换。未传入时为 `undefined`             |
| `icon`      | `IconName`                                  | —         | 未选中时显示的图标，选中后替换为勾号。未传入时为 `undefined` |
| `disabled`  | `boolean`                                   | —         | 单个禁用。默认 `false`，未传入时为 `undefined`               |
| `ariaLabel` | `string`                                    | —         | 读屏标签。未传入时为 `undefined`，回退到 `label`             |

#### Emits

| 事件     | 参数                                    | 触发时机                                                                                                  |
| -------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `change` | `(selected: boolean)`                   | 分组接受了本次点按之后发出：单选行中恒为 `true`，多选行中为该项点按后的选中状态。再次点按单选已选项不发出 |
| `tap`    | `(event: WechatMiniprogram.TouchEvent)` | 每次有效点按最后发出，包括再次点按单选已选项；参数为微信触摸事件                                          |

#### Slots

| 插槽      | 作用域参数 | 说明                                 |
| --------- | ---------- | ------------------------------------ |
| `default` | —          | 替换标签文字                         |
| `icon`    | —          | 替换未选中时的图标；选中后仍显示勾号 |

#### CSS 变量与尺寸

| 变量                                                       | 作用                     | 默认值 / 说明                                                                                                                      |
| ---------------------------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `--md3e-segment-start-radius`、`--md3e-segment-end-radius` | 分段的起始 / 结束圆角    | `0px`；首项的起始、末项的结束为 `999px`                                                                                            |
| `--md3e-segment-container`                                 | 表面背景                 | 透明；选中时为 `--md3e-color-secondary-container`                                                                                  |
| `--md3e-segment-content`                                   | 内容、状态层与描边颜色   | `--md3e-color-on-surface`；选中时为 `--md3e-color-on-secondary-container`；禁用时为 `--md3e-color-on-surface`（内容不透明度 0.38） |
| `--md3e-segment-spatial-easing`                            | 勾号缩放与标签位移的缓动 | `cubic-bezier(0.42, 1.67, 0.21, 0.9)`                                                                                              |
| `--md3e-icon-size`                                         | 图标尺寸                 | `.md3e-segmented-button__icon` 内为 `18px`                                                                                         |
| `--md3e-color-outline`                                     | 描边颜色                 | 主题 token，描边 1px                                                                                                               |

| 元素                                          | 尺寸                                                                                                                             |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 原生 `<button>`                               | `min-width: 58px`、`min-height: 48px`，内边距 14px / 12px，字号 14px / 行高 20px，字重 500，字距 0.1px                           |
| 可见表面（`.md3e-segmented-button__surface`） | `inset: 4px 0`，即 40px 高                                                                                                       |
| 图标与勾号                                    | 18 × 18px                                                                                                                        |
| 标签                                          | 与图标间距 8px，不换行；未选中且无图标时向图标方向平移 13px，选中或有图标时回到原位                                              |
| 描边                                          | 1px，分段之间重叠 1px（`margin: 0 -1px 0 0`，RTL 为 `0 0 0 -1px`）                                                               |
| 过渡                                          | 标签位移 350ms（空间缓动）；勾号透明度 200ms、缩放 350ms；状态层 160ms，按压时 45ms；`prefers-reduced-motion: reduce` 时全部关闭 |

设计出处：布局和配色参考 `m3exp-web` 的 SegmentedButton、单选/多选行、`segmented-button.css` 及生成 tokens（Kyra Labs / AndroidX Compose Material3，Apache-2.0）：40px 表面、48px 点击区域、等宽分段、1px 重叠描边、18px 图标、选中 `secondary-container` 和禁用内容/描边的 0.38/0.12 透明度。小程序使用显式状态类与原生按钮事件，勾号和标签采用 CSS 过渡。源码注释标明对应的 `m3exp-web` `outlined-segmented-button` / `segmented-button-defaults` tokens；`m3exp-web` 是外部参考项目，本仓库不含其源码。

### Md3eSingleChoiceSegmentedButtonRow

#### Props

| 属性           | 类型                                          | 默认值  | 说明                                                                                         |
| -------------- | --------------------------------------------- | ------- | -------------------------------------------------------------------------------------------- |
| `modelValue`   | `SegmentedButtonValue \| null`                | `null`  | `v-model`，当前选中值。`null` / 省略时为非受控                                               |
| `defaultValue` | `SegmentedButtonValue \| null`                | `null`  | 非受控模式的初始值，仅挂载时读取                                                             |
| `disabled`     | `boolean`                                     | —       | 禁用整行。默认 `false`，未传入时为 `undefined`                                               |
| `readOnly`     | `boolean`                                     | —       | 只读，保留外观但不可点击。默认 `false`，未传入时为 `undefined`                               |
| `required`     | `boolean`                                     | —       | 必选语义，仅输出 `aria-required`，实际校验由调用方处理。默认 `false`，未传入时为 `undefined` |
| `direction`    | `SegmentedButtonDirection` = `'ltr' \| 'rtl'` | `'ltr'` | 排列方向                                                                                     |
| `ariaLabel`    | `string`                                      | —       | 读屏标签。未传入时为 `undefined`                                                             |

#### Emits

| 事件                | 参数                            | 触发时机                                 |
| ------------------- | ------------------------------- | ---------------------------------------- |
| `update:modelValue` | `(value: SegmentedButtonValue)` | 用户点按未选中项后最早发出               |
| `change`            | `(value: SegmentedButtonValue)` | 紧随 `update:modelValue`，接收更新后的值 |

#### Slots

| 插槽      | 作用域参数 | 说明                       |
| --------- | ---------- | -------------------------- |
| `default` | —          | 放置 `Md3eSegmentedButton` |

#### CSS 变量与尺寸

行容器 `.md3e-segmented-button-row`：`inline-grid`、`grid-auto-columns: 1fr`、`grid-auto-flow: column`，各分段等宽；`min-height: 48px`；`padding: 0 1px 0 0`（RTL 为 `0 0 0 1px`）。分段自身的变量见 `Md3eSegmentedButton`。

### Md3eMultiChoiceSegmentedButtonRow

#### Props

| 属性           | 类型                                          | 默认值     | 说明                                           |
| -------------- | --------------------------------------------- | ---------- | ---------------------------------------------- |
| `modelValue`   | `SegmentedButtonValue[] \| null`              | `null`     | `v-model`，选中值数组。`null` / 省略时为非受控 |
| `defaultValue` | `SegmentedButtonValue[]`                      | `() => []` | 非受控模式的初始值，仅挂载时读取               |
| `disabled`     | `boolean`                                     | —          | 禁用整行。默认 `false`，未传入时为 `undefined` |
| `readOnly`     | `boolean`                                     | —          | 只读。默认 `false`，未传入时为 `undefined`     |
| `direction`    | `SegmentedButtonDirection` = `'ltr' \| 'rtl'` | `'ltr'`    | 排列方向                                       |
| `ariaLabel`    | `string`                                      | —          | 读屏标签。未传入时为 `undefined`               |

#### Emits

| 事件                | 参数                               | 触发时机                                       |
| ------------------- | ---------------------------------- | ---------------------------------------------- |
| `update:modelValue` | `(values: SegmentedButtonValue[])` | 用户点按后最早发出，携带新数组的副本           |
| `change`            | `(values: SegmentedButtonValue[])` | 紧随 `update:modelValue`，携带另一份新数组副本 |

#### Slots

| 插槽      | 作用域参数 | 说明                       |
| --------- | ---------- | -------------------------- |
| `default` | —          | 放置 `Md3eSegmentedButton` |

#### CSS 变量与尺寸

与 `Md3eSingleChoiceSegmentedButtonRow` 共用 [`segmented-button-row.css`](../../../src/md3e/segmented-button/segmented-button-row.css)，尺寸相同。

## 行为与约束

- 按钮必须置于其中一种分组内；否则 `setup` 阶段抛出 `Error('Md3eSegmentedButton must be inside Md3eSingleChoiceSegmentedButtonRow or Md3eMultiChoiceSegmentedButtonRow')`。
- 受控 / 非受控：不传 `v-model`（或值为 `null`）时使用内部状态，`default-value` 只在挂载时读取。受控模式等待父级回写后更新外观；外部修改值不发出变更事件。
- 单选行：已选按钮再次点按保持选中，分组不发出事件，按钮只发出 `tap`。单选需要从外部清空时，可写入不匹配任何按钮的值，例如 `''`；写入 `null` 不是清空，而是切回非受控模式（显示 `default-value` 的值）。
- 多选行：允许全部取消，重复值去重且不修改传入数组；从外部清空写入 `[]`。两个事件各携带一份独立的数组副本。
- 数字 `0` 与字符串 `'0'` 是不同选项。
- 事件顺序：行的 `update:modelValue` → 行的 `change` → 按钮的 `change` → 按钮的 `tap`。
- 禁用、只读均阻止点击产生的选择和按钮事件（按钮的 `change` 与 `tap` 都不发出），外部仍可更新值。
- `tap` 以 `@tap.stop` 绑定，不向父节点冒泡。
- 按压反馈：原生 `hover-class="md3e-segmented-button--touching"`（`hover-start-time` 0、`hover-stay-time` 80），并在点按后保留按压态 105ms；页面隐藏（`onHide`）、卸载、变为禁用或只读时清除。
- RTL：`direction="rtl"` 同时翻转排列方向、端部圆角、图标位置（勾号缩放原点）和标签滑动方向。
- 无障碍：单选行 `aria-role="radiogroup"` 并带 `aria-orientation="horizontal"`，多选行 `aria-role="group"`；行按状态输出 `aria-disabled`、`aria-readonly`（单选行另有 `aria-required`）。按钮 `aria-role` 在单选行为 `radio`、多选行为 `checkbox`，`aria-label` 回退到 `label`，并输出 `aria-checked`、`aria-disabled`、`aria-readonly`、`aria-required`。
- 平台：三个组件均 `virtualHost: true`，不渲染额外宿主节点；`Md3eSegmentedButton` 另有 `multipleSlots: true`，根节点为原生 `<button size="mini">`；点击区域 48px；单位均为 `px`。

## 主题

- 颜色取自 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 的 `--md3e-color-on-surface`、`--md3e-color-secondary-container`、`--md3e-color-on-secondary-container`、`--md3e-color-outline`；浅色挂在 `page` 与 `.md3e-theme--light`，深色挂在 `.md3e-theme--dark`。
- 在任意容器添加 `md3e-theme--dark` 即可切换该容器内分段按钮的主题。示例页的深色小节写法为 `<view class="component-demo__section md3e-theme--dark segmented-demo__dark">`，私有样式 `.segmented-demo__dark { color: var(--md3e-color-on-surface); background: var(--md3e-color-surface-container-low); }`。
- 可覆盖的变量为「CSS 变量与尺寸」中的 `--md3e-segment-*`。

## 已知限制

- `Md3eSegmentedButton` 不能脱离两种分组单独使用。
- 单选行无法通过再次点按取消选中，只能由外部写入不匹配任何按钮的值（例如 `''`）来清空；写入 `null` 会切回非受控模式。
- 行是等宽列的 `inline-grid`，不提供横向滚动；分段过多时每段变窄，标签不换行。
