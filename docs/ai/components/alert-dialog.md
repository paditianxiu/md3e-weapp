---
family: alert-dialog
title: AlertDialog 提示对话框
components:
  - name: Md3eAlertDialog
    source: src/pages/components/alert-dialog/AlertDialog.vue
demo: src/pages/alert-dialog/index.vue
screenshot: docs/images/components/alert-dialog.png
pageContainer: true
---

# AlertDialog 提示对话框

> 页面中央的模态对话框：标题、可选图标、可滚动正文与由页面提供的操作按钮，基于微信原生 `<page-container>`。

## 用途

在当前页面上方展示重要信息并等待用户作出决定，例如确认删除、开启通知或阅读较长的说明。组件只负责容器、标题、图标与正文的排版，确认 / 取消等按钮由页面通过插槽提供，组件不会自动提交或关闭。与 `Md3eFullScreenDialog` 共用 `DialogStateProps`、`DialogDismissReason` 与样式文件 `dialog.css`（全屏对话框见 `full-screen-dialog.md`）。

## 导入

```vue
<script setup lang="ts">
import type { DialogDismissReason } from '../../md3e'
import { Md3eAlertDialog } from '../../md3e'
</script>
```

## 组件一览

| 组件              | 源文件                                                                                                            | 说明                                                                                                                                                                                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eAlertDialog` | [`src/pages/components/alert-dialog/AlertDialog.vue`](../../../src/pages/components/alert-dialog/AlertDialog.vue) | 公开组件，由 `src/md3e/index.ts` 导出；源码位于 `src/pages/components/` 下，随示例页分包打包。类型见 [`src/md3e/dialog/types.ts`](../../../src/md3e/dialog/types.ts)，样式见 [`src/md3e/dialog/dialog.css`](../../../src/md3e/dialog/dialog.css)（与 `Md3eFullScreenDialog` 共用） |

## API

### Md3eAlertDialog

#### Props

前五个属性来自共用接口 `DialogStateProps`（定义于 [`src/md3e/dialog/types.ts`](../../../src/md3e/dialog/types.ts)）。

| 属性             | 类型              | 默认值  | 说明                                                                                                                                               |
| ---------------- | ----------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue`     | `boolean \| null` | `null`  | 显隐状态，通过 `v-model` 绑定。`null` 表示非受控：初始状态取 `defaultOpen`，之后由组件自行维护；传入 `true` / `false` 时每次变更都会同步到内部状态 |
| `defaultOpen`    | `boolean`         | `false` | 非受控时的初始显隐，仅在 `modelValue` 为 `null` 时生效                                                                                             |
| `dismissOnScrim` | `boolean`         | `true`  | 点按遮罩是否关闭，只影响 `scrim` 原因；系统返回键不受限制                                                                                          |
| `ariaLabel`      | `string`          | —       | 对话框（`aria-role="alertdialog"`）的读屏名称。未传入时为 `undefined`，回退到 `headline`，再回退到 `'对话框'`                                      |
| `zIndex`         | `number`          | `1000`  | 传给原生 `page-container` 的层级                                                                                                                   |
| `headline`       | `string`          | —       | 标题。未传入时为 `undefined`，不渲染标题                                                                                                           |
| `icon`           | `IconName`        | —       | 标题上方的装饰图标（24px，`aria-hidden="true"`，颜色 `--md3e-color-secondary`）。未传入时为 `undefined`；设置后标题居中                            |
| `supportingText` | `string`          | —       | 正文文本，仅在未提供默认插槽内容时显示。未传入时为 `undefined`                                                                                     |

#### Emits

| 事件                | 参数                            | 触发时机                                                     |
| ------------------- | ------------------------------- | ------------------------------------------------------------ |
| `update:modelValue` | `(open: boolean)`               | 组件关闭时发出 `false`，先于 `dismiss`                       |
| `dismiss`           | `(reason: DialogDismissReason)` | 用户通过遮罩或系统返回键关闭之后；页面直接修改绑定值不会触发 |
| `opened`            | 无参数                          | 原生容器进入动画结束（`afterenter`）且仍为打开状态时         |
| `closed`            | 无参数                          | 原生容器离开动画结束（`afterleave`）且已关闭时               |

`DialogDismissReason` 的取值（定义于 [`types.ts`](../../../src/md3e/dialog/types.ts)，与 `Md3eFullScreenDialog` 共用）：

- `'scrim'`：点按遮罩，或点按对话框四周的留白区。
- `'back'`：系统返回键。
- `'close-button'`：类型中存在，但 `Md3eAlertDialog` 没有关闭按钮，不会发出该值（只有 `Md3eFullScreenDialog` 会发出）。

#### Slots

| 插槽             | 作用域参数 | 说明                                                                             |
| ---------------- | ---------- | -------------------------------------------------------------------------------- |
| `default`        | —          | 正文，渲染在可纵向滚动的 `scroll-view` 内；未提供插槽内容时显示 `supportingText` |
| `dismiss-button` | —          | 操作区前部的次要操作（如「取消」）                                               |
| `confirm-button` | —          | 操作区后部的主要操作（如「确定」「删除」）                                       |

#### CSS 变量与尺寸

| 变量                                  | 作用               | 默认值 / 说明  |
| ------------------------------------- | ------------------ | -------------- |
| `--md3e-color-surface-container-high` | 对话框背景         | 取自主题 token |
| `--md3e-color-on-surface-variant`     | 对话框默认文字颜色 | 取自主题 token |
| `--md3e-color-on-surface`             | 标题文字颜色       | 取自主题 token |
| `--md3e-color-secondary`              | 图标颜色           | 取自主题 token |
| `--md3e-color-primary`                | 操作区默认文字颜色 | 取自主题 token |

关键尺寸（来自 [`dialog.css`](../../../src/md3e/dialog/dialog.css) 与组件内传给 `page-container` 的 `custom-style`）：

- 对话框最大宽度 `560px`，最大高度 `calc(100vh - 48px)`，内边距 `24px`，圆角 `28px`；外层窗口四周留白 `24px`。
- 标题 `24px / 32px`、字重 400、下边距 `16px`；图标下边距 `16px`；正文 `14px / 20px`、字距 `0.25px`、下内边距 `24px`。
- 操作区 `flex-wrap: wrap-reverse`、列间距 `8px`、右对齐，空间不足时操作向上换行。
- 滚动区 `max-height` 由组件运行时写入：`calc(100vh - (144 + 有图标时 40 + 有标题时 48)px)`。
- 原生容器 `position="center"`、`duration` 280ms、`custom-style` 为 `width: 100%; height: 100%; background: transparent`，遮罩 `rgba(0, 0, 0, 0.32)`。

## 行为与约束

- 受控 / 非受控：`modelValue` 为 `null`（默认）时非受控，初始显隐取 `defaultOpen`，之后忽略 `modelValue` 的变化；传入 `true` / `false` 时受控，每次变更同步到内部显隐。两种模式下组件关闭都会发出 `update:modelValue(false)` 与 `dismiss(reason)`；页面直接修改绑定值只改变显示，不触发 `dismiss`，但 `opened` / `closed` 仍随原生动画触发。
- 关闭守卫：未打开时所有关闭请求都被忽略；`scrim` 原因受 `dismiss-on-scrim` 限制，`back` 不受限制。
- 按钮插槽由页面处理，组件不自动提交或关闭；完成校验、保存或取消后自行修改 `v-model`。
- 事件顺序：`update:modelValue(false)` → `dismiss(reason)`；`opened` / `closed` 分别对应原生 `afterenter` / `afterleave`。
- 正文高度随内容变化，超过 `max-height` 后才在滚动区内单独滚动。
- 无障碍：对话框容器 `aria-role="alertdialog"`，`aria-label` 取 `ariaLabel` → `headline` → `'对话框'`，建议始终提供 `headline` 或 `aria-label`；图标为纯装饰，`aria-hidden="true"`；按钮的读屏名称由插槽内的按钮自身提供。
- 平台限制（`page-container`）：弹层宿主为微信原生 `<page-container>`（`position="center"`、`duration` 280ms、`z-index` 默认 `1000`、`overlay-style` 为 `rgba(0, 0, 0, 0.32)`），沿用原生进出动画。微信小程序同一页面同时只能有一个 `<page-container>` 处于展开状态，因此每页只使用一个此类原生弹层实例（也包括本库其他基于 `page-container` 的组件）；需要多种提示时复用同一实例并切换内容。系统返回键会先关闭原生容器，组件在 `beforeleave` 中把仍处于打开状态的实例以 `back` 原因关闭并同步发出 `update:modelValue(false)`。
- 组件启用了 `virtualHost: true`。对话框内容随组件一起渲染（模板没有 `v-if`），关闭时只是隐藏，不会卸载；操作区容器始终渲染。

## 示例（摘自示例页）

### 复用同一实例切换内容：基础 / 图标 / 长正文 / 禁止遮罩关闭 / 深色主题

来源：[`src/pages/alert-dialog/index.vue`](../../../src/pages/alert-dialog/index.vue)。`component-demo__*` 类来自示例页共用样式 `src/styles/component-demo.css`，`alert-dialog-demo__paragraph` 为示例页私有样式。示例页只用一个 `Md3eAlertDialog` 实例，通过 `example` 切换标题、图标、正文、遮罩行为与主题。

```vue
<script setup lang="ts">
import type { DialogDismissReason, IconName } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eAlertDialog, Md3eButton } from '../../md3e'

type Example = 'basic' | 'icon' | 'long' | 'critical' | 'dark'
const open = ref(false)
const example = ref<Example>('basic')
const result = ref('尚未操作')
const lifecycle = ref('已关闭')
const headline = computed(() => example.value === 'long' ? '使用位置信息？' : example.value === 'critical' ? '删除草稿？' : '开启通知？')
const icon = computed<IconName | undefined>(() => example.value === 'basic' || example.value === 'long' ? undefined : example.value === 'critical' ? 'delete' : 'notifications')
const supportingText = computed(() => example.value === 'critical' ? '删除后无法恢复。请确认是否删除这份草稿。' : '开启后，你将收到活动提醒。你可以随时在设置中关闭通知。')
const paragraphs = Array.from({ length: 10 }, (_, index) => `说明 ${index + 1}：位置信息用于展示附近的地点、提供路线和标记照片。你可以随时在设置中调整授权。`)

function showDialog(value: Example) {
  example.value = value
  open.value = true
}

function decide(confirmed: boolean) {
  result.value = confirmed ? '已确认' : '已取消'
  open.value = false
}

function onDismiss(reason: DialogDismissReason) {
  result.value = reason === 'scrim' ? '点击遮罩关闭' : '系统返回关闭'
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__section">
      <text class="component-demo__heading">标题、图标和操作</text>
      <view class="component-demo__row">
        <Md3eButton @tap="showDialog('basic')">基础提示</Md3eButton>
        <Md3eButton variant="tonal" @tap="showDialog('icon')">带图标</Md3eButton>
        <Md3eButton variant="outlined" @tap="showDialog('long')">长正文</Md3eButton>
      </view>
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">关闭方式与主题</text>
      <view class="component-demo__row">
        <Md3eButton variant="tonal" @tap="showDialog('critical')">禁止遮罩关闭</Md3eButton>
        <Md3eButton variant="outlined" @tap="showDialog('dark')">深色主题</Md3eButton>
      </view>
      <text class="component-demo__note">确认和取消按钮由页面处理，长正文可以单独滚动。</text>
      <text class="component-demo__note">最近操作：{{ result }}；弹层：{{ lifecycle }}</text>
    </view>

    <view :class="{ 'md3e-theme--dark': example === 'dark' }">
      <Md3eAlertDialog
        v-model="open"
        :headline="headline"
        :icon="icon"
        :supporting-text="supportingText"
        :dismiss-on-scrim="example !== 'critical'"
        @dismiss="onDismiss"
        @opened="lifecycle = '已打开'"
        @closed="lifecycle = '已关闭'"
      >
        <view v-if="example === 'long'">
          <text v-for="paragraph in paragraphs" :key="paragraph" class="alert-dialog-demo__paragraph">{{ paragraph }}</text>
        </view>
        <text v-else>{{ supportingText }}</text>
        <template #dismiss-button>
          <Md3eButton variant="text" @tap="decide(false)">取消</Md3eButton>
        </template>
        <template #confirm-button>
          <Md3eButton variant="text" @tap="decide(true)">{{ example === 'critical' ? '删除' : '确定' }}</Md3eButton>
        </template>
      </Md3eAlertDialog>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.alert-dialog-demo__paragraph {
  display: block;
  margin-bottom: 16px;
}
</style>
```

### 带图标的确认对话框：禁止遮罩关闭并区分关闭原因

来源：同上（裁剪自「禁止遮罩关闭」分支）。

```vue
<script setup lang="ts">
import type { DialogDismissReason } from '../../md3e'
import { ref } from 'wevu'
import { Md3eAlertDialog, Md3eButton } from '../../md3e'

const open = ref(false)
const result = ref('尚未操作')
const supportingText = '删除后无法恢复。请确认是否删除这份草稿。'

function decide(confirmed: boolean) {
  result.value = confirmed ? '已确认' : '已取消'
  open.value = false
}

function onDismiss(reason: DialogDismissReason) {
  result.value = reason === 'scrim' ? '点击遮罩关闭' : '系统返回关闭'
}
</script>

<template>
  <Md3eButton variant="tonal" @tap="open = true">
    禁止遮罩关闭
  </Md3eButton>
  <text class="component-demo__note">最近操作：{{ result }}</text>

  <Md3eAlertDialog
    v-model="open"
    headline="删除草稿？"
    icon="delete"
    :supporting-text="supportingText"
    :dismiss-on-scrim="false"
    @dismiss="onDismiss"
  >
    <text>{{ supportingText }}</text>
    <template #dismiss-button>
      <Md3eButton variant="text" @tap="decide(false)">取消</Md3eButton>
    </template>
    <template #confirm-button>
      <Md3eButton variant="text" @tap="decide(true)">删除</Md3eButton>
    </template>
  </Md3eAlertDialog>
</template>

<style src="../../styles/component-demo.css"></style>
```

## 主题

- 颜色全部取自 `src/md3e/theme.css` 的主题 token（见上表）。浅色为默认主题；在任意容器添加 `md3e-theme--dark` 可切换该容器内的组件主题——示例页把 `Md3eAlertDialog` 包在带该类的 `view` 中实现深色切换。遮罩颜色固定为 `rgba(0, 0, 0, 0.32)`，不随主题变化。
- 设计出处：[`dialog.css`](../../../src/md3e/dialog/dialog.css) 文件头注明对话框的尺寸与配色沿用 `m3exp-web` 的 dialog tokens。

## 已知限制

- 每页只能有一个展开的 `page-container`（见「行为与约束」）。
- 不会发出 `close-button` 原因；组件没有关闭按钮。
- 关闭后内容不卸载（模板没有 `v-if`）。
- `dismiss-on-scrim` 只拦截遮罩点按，系统返回键始终可以关闭。

## 与旧文档的差异

- 旧文档「md3e Dialog」节：「`@dismiss` 接收 `scrim`、`back` 或 `close-button`」。源码中 `DialogDismissReason` 类型确实包含这三个值，但 `Md3eAlertDialog` 没有关闭按钮，只会发出 `scrim` 与 `back`；`close-button` 只有 `Md3eFullScreenDialog` 会发出。
