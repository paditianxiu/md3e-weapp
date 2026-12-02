---
family: full-screen-dialog
title: FullScreenDialog 全屏对话框
components:
  - name: Md3eFullScreenDialog
    source: src/pages/components/full-screen-dialog/FullScreenDialog.vue
demo: src/pages/full-screen-dialog/index.vue
screenshot: docs/images/components/full-screen-dialog.png
pageContainer: true
---

# FullScreenDialog 全屏对话框

> 铺满页面的模态对话框：固定标题栏（关闭按钮与主要操作）、可滚动正文，宽屏下自动变为居中面板，基于微信原生 `<page-container>`。

## 用途

在独立弹层中完成一项完整的任务，例如编辑表单、填写活动信息或阅读长文。正文可滚动，标题栏始终停留在顶部并提供关闭与保存等操作；窄屏铺满页面内容区，宽度达到 600px 后显示居中面板。与 `Md3eAlertDialog` 共用 `DialogStateProps`、`DialogDismissReason` 与样式文件 `dialog.css`（提示对话框见 `alert-dialog.md`）。

## 导入

```vue
<script setup lang="ts">
import type { DialogDismissReason } from '../../md3e'
import { Md3eFullScreenDialog } from '../../md3e'
</script>
```

## 组件一览

| 组件                   | 源文件                                                                                                                                  | 说明                                                                                                                                                                                                                                                                          |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eFullScreenDialog` | [`src/pages/components/full-screen-dialog/FullScreenDialog.vue`](../../../src/pages/components/full-screen-dialog/FullScreenDialog.vue) | 公开组件，由 `src/md3e/index.ts` 导出；源码位于 `src/pages/components/` 下，随示例页分包打包。类型见 [`src/md3e/dialog/types.ts`](../../../src/md3e/dialog/types.ts)，样式见 [`src/md3e/dialog/dialog.css`](../../../src/md3e/dialog/dialog.css)（与 `Md3eAlertDialog` 共用） |

## API

### Md3eFullScreenDialog

#### Props

前五个属性来自共用接口 `DialogStateProps`（定义于 [`src/md3e/dialog/types.ts`](../../../src/md3e/dialog/types.ts)）。

| 属性             | 类型              | 默认值         | 说明                                                                                                                                               |
| ---------------- | ----------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue`     | `boolean \| null` | `null`         | 显隐状态，通过 `v-model` 绑定。`null` 表示非受控：初始状态取 `defaultOpen`，之后由组件自行维护；传入 `true` / `false` 时每次变更都会同步到内部状态 |
| `defaultOpen`    | `boolean`         | `false`        | 非受控时的初始显隐，仅在 `modelValue` 为 `null` 时生效                                                                                             |
| `dismissOnScrim` | `boolean`         | `true`         | 点按遮罩是否关闭，只影响 `scrim` 原因；系统返回键与关闭按钮不受限制                                                                                |
| `ariaLabel`      | `string`          | —              | 对话框（`aria-role="dialog"`）的读屏名称。未传入时为 `undefined`，回退到 `headline`，再回退到 `'对话框'`                                           |
| `zIndex`         | `number`          | `1000`         | 传给原生 `page-container` 的层级                                                                                                                   |
| `headline`       | `string`          | —              | 标题栏标题。未传入时为 `undefined`，不渲染标题文字（关闭按钮仍显示）                                                                               |
| `closeLabel`     | `string`          | `'关闭对话框'` | 标题栏关闭按钮的读屏名称                                                                                                                           |

#### Emits

| 事件                | 参数                            | 触发时机                                                               |
| ------------------- | ------------------------------- | ---------------------------------------------------------------------- |
| `update:modelValue` | `(open: boolean)`               | 组件关闭时发出 `false`，先于 `dismiss`                                 |
| `dismiss`           | `(reason: DialogDismissReason)` | 用户通过关闭按钮、遮罩或系统返回键关闭之后；页面直接修改绑定值不会触发 |
| `opened`            | 无参数                          | 原生容器进入动画结束（`afterenter`）且仍为打开状态时                   |
| `closed`            | 无参数                          | 原生容器离开动画结束（`afterleave`）且已关闭时                         |

`DialogDismissReason` 的取值（定义于 [`types.ts`](../../../src/md3e/dialog/types.ts)，与 `Md3eAlertDialog` 共用）：

- `'close-button'`：点按标题栏的关闭按钮。
- `'scrim'`：点按遮罩，或点按宽屏面板四周的留白区。
- `'back'`：系统返回键。

#### Slots

| 插槽      | 作用域参数 | 说明                                                                                              |
| --------- | ---------- | ------------------------------------------------------------------------------------------------- |
| `default` | —          | 正文，渲染在可纵向滚动的 `scroll-view` 内；窄屏内边距 `24px`（底部叠加安全区），宽屏为 `0 0 24px` |
| `action`  | —          | 主要操作（如「保存」）；窄屏位于标题栏右侧，宽度 ≥ 600px 时移至面板底部                           |

#### CSS 变量与尺寸

| 变量                                  | 作用                                                    | 默认值 / 说明  |
| ------------------------------------- | ------------------------------------------------------- | -------------- |
| `--md3e-color-surface`                | 窄屏面板与标题栏初始背景                                | 取自主题 token |
| `--md3e-color-surface-container`      | 正文滚动后标题栏的背景                                  | 取自主题 token |
| `--md3e-color-surface-container-high` | 宽屏（≥ 600px）居中面板背景                             | 取自主题 token |
| `--md3e-color-on-surface`             | 关闭按钮与标题文字颜色；关闭按钮按压态使用其 10% 透明度 | 取自主题 token |
| `--md3e-color-on-surface-variant`     | 对话框默认文字颜色                                      | 取自主题 token |
| `--md3e-color-primary`                | 操作区默认文字颜色                                      | 取自主题 token |

关键尺寸（来自 [`dialog.css`](../../../src/md3e/dialog/dialog.css) 与组件内传给 `page-container` 的 `custom-style`）：

- 窄屏（宽度 < 600px）：对话框铺满原生容器（宽高 100%），无内边距、无圆角。标题栏最小高度 `56px`，起始侧内边距 `8px`，标题 `22px / 28px` 单行省略；关闭按钮 48 × 48px（图标 24px，按压态为 10% 透明度的圆形）。正文内边距 `24px`，底部为 `calc(24px + env(safe-area-inset-bottom, 0px))`。
- 标题栏背景层高 `56px`，正文 `scrollTop > 0` 时由 `--md3e-color-surface` 过渡为 `--md3e-color-surface-container`（`160ms ease-out`，`prefers-reduced-motion: reduce` 时无过渡）。
- 宽屏（`@media (min-width: 600px)`）：窗口四周留白 `24px`，对话框变为居中面板：宽 `560px`（最大 100%）、内边距 `24px`、圆角 `28px`，滚动区最大高度 `calc(100vh - 208px)`；标题栏无内边距、下边距 `16px`，标题 `24px / 32px` 可换行；操作区移至面板底部。
- 原生容器 `position="center"`、`duration` 280ms、`custom-style` 为 `width: 100%; height: 100%; background: transparent`，遮罩 `rgba(0, 0, 0, 0.32)`。

## 行为与约束

- 受控 / 非受控：`modelValue` 为 `null`（默认）时非受控，初始显隐取 `defaultOpen`，之后忽略 `modelValue` 的变化；传入 `true` / `false` 时受控，每次变更同步到内部显隐。两种模式下组件关闭都会发出 `update:modelValue(false)` 与 `dismiss(reason)`；页面直接修改绑定值只改变显示，不触发 `dismiss`，但 `opened` / `closed` 仍随原生动画触发。
- 关闭守卫：未打开时所有关闭请求都被忽略；`scrim` 原因受 `dismiss-on-scrim` 限制，`close-button` 与 `back` 不受限制。
- 关闭按钮使用 `@tap.stop`，点按只触发 `close-button`。
- 滚动：进入前（`beforeenter`）把滚动位置复位为 0 并清除「已滚动」状态；正文滚动时只把 `scrollTop > 0` 的布尔值同步到样式，用于切换标题栏背景；离开前（`beforeleave`）把当前滚动位置写回 `scroll-view` 的 `scroll-top`。
- 按钮插槽由页面处理，组件不自动提交或关闭；完成校验、保存或取消后自行修改 `v-model`。
- 事件顺序：`update:modelValue(false)` → `dismiss(reason)`；`opened` / `closed` 分别对应原生 `afterenter` / `afterleave`。
- 无障碍：对话框容器 `aria-role="dialog"`，`aria-label` 取 `ariaLabel` → `headline` → `'对话框'`，建议始终提供 `headline` 或 `aria-label`；关闭按钮 `aria-label` 取 `closeLabel`；操作按钮的读屏名称由插槽内的按钮自身提供。
- 平台限制（`page-container`）：弹层宿主为微信原生 `<page-container>`（`position="center"`、`duration` 280ms、`z-index` 默认 `1000`、`overlay-style` 为 `rgba(0, 0, 0, 0.32)`），沿用原生进出动画。微信小程序同一页面同时只能有一个 `<page-container>` 处于展开状态，因此每页只使用一个此类原生弹层实例（也包括本库其他基于 `page-container` 的组件）；需要多种内容时复用同一实例并切换内容。系统返回键会先关闭原生容器，组件在 `beforeleave` 中把仍处于打开状态的实例以 `back` 原因关闭并同步发出 `update:modelValue(false)`。全屏范围是小程序页面内容区，保留宿主导航栏。
- 组件启用了 `virtualHost: true`。对话框内容随组件一起渲染（模板没有 `v-if`），关闭时只是隐藏，不会卸载。

## 示例（摘自示例页）

### 编辑活动：标题栏操作、滚动正文与关闭原因

来源：[`src/pages/full-screen-dialog/index.vue`](../../../src/pages/full-screen-dialog/index.vue)。`component-demo__*` 类来自示例页共用样式 `src/styles/component-demo.css`，`full-screen-dialog-demo__*` 为示例页私有样式；示例通过 `dark` 切换深色主题，通过 `@dismiss` 区分三种关闭原因。

```vue
<script setup lang="ts">
import type { DialogDismissReason } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eFullScreenDialog, Md3eSwitch, Md3eTextField } from '../../md3e'

const open = ref(false)
const dark = ref(false)
const eventTitle = ref('团队设计评审')
const location = ref('线上会议室')
const reminder = ref(true)
const result = ref('尚未保存')
const paragraphs = Array.from({ length: 12 }, (_, index) => `活动说明 ${index + 1}：填写活动信息后点击保存。正文滚动时，标题栏会保持在顶部并改变背景颜色，关闭按钮和保存操作始终可用。`)

function showDialog(useDark: boolean) {
  dark.value = useDark
  open.value = true
}

function save() {
  if (!eventTitle.value.trim()) {
    return
  }
  result.value = `已保存「${eventTitle.value}」，${reminder.value ? '开启' : '关闭'}提醒`
  open.value = false
}

function onDismiss(reason: DialogDismissReason) {
  result.value = reason === 'close-button' ? '已关闭编辑' : reason === 'scrim' ? '点击遮罩关闭' : '系统返回关闭'
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__section">
      <text class="component-demo__heading">编辑活动</text>
      <view class="component-demo__row">
        <Md3eButton @tap="showDialog(false)">打开全屏对话框</Md3eButton>
        <Md3eButton variant="outlined" @tap="showDialog(true)">深色主题</Md3eButton>
      </view>
      <text class="component-demo__note">窄屏铺满页面内容区；宽度达到 600px 后显示居中面板。</text>
      <text class="component-demo__note">{{ result }}</text>
    </view>

    <view :class="{ 'md3e-theme--dark': dark }">
      <Md3eFullScreenDialog v-model="open" headline="新建活动" close-label="关闭活动编辑" @dismiss="onDismiss">
        <view class="full-screen-dialog-demo__form">
          <Md3eTextField v-model="eventTitle" variant="outlined" label="活动名称" required />
          <Md3eTextField v-model="location" variant="outlined" label="地点" />
          <Md3eSwitch v-model="reminder" label="活动开始前提醒我" />
        </view>
        <text v-for="paragraph in paragraphs" :key="paragraph" class="full-screen-dialog-demo__paragraph">{{ paragraph }}</text>
        <template #action>
          <Md3eButton variant="text" :disabled="!eventTitle.trim()" @tap="save">保存</Md3eButton>
        </template>
      </Md3eFullScreenDialog>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.full-screen-dialog-demo__form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 24px;
}

.full-screen-dialog-demo__paragraph {
  display: block;
  margin-bottom: 16px;
}
</style>
```

### 单字段表单：保存前校验

来源：同上（裁剪自浅色主题分支，移除地点、提醒开关与说明段落）。

```vue
<script setup lang="ts">
import type { DialogDismissReason } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eFullScreenDialog, Md3eTextField } from '../../md3e'

const open = ref(false)
const eventTitle = ref('团队设计评审')
const result = ref('尚未保存')

function save() {
  if (!eventTitle.value.trim()) {
    return
  }
  result.value = `已保存「${eventTitle.value}」`
  open.value = false
}

function onDismiss(reason: DialogDismissReason) {
  result.value = reason === 'close-button' ? '已关闭编辑' : reason === 'scrim' ? '点击遮罩关闭' : '系统返回关闭'
}
</script>

<template>
  <Md3eButton @tap="open = true">
    打开全屏对话框
  </Md3eButton>
  <text class="component-demo__note">{{ result }}</text>

  <Md3eFullScreenDialog v-model="open" headline="新建活动" close-label="关闭活动编辑" @dismiss="onDismiss">
    <Md3eTextField v-model="eventTitle" variant="outlined" label="活动名称" required />
    <template #action>
      <Md3eButton variant="text" :disabled="!eventTitle.trim()" @tap="save">保存</Md3eButton>
    </template>
  </Md3eFullScreenDialog>
</template>

<style src="../../styles/component-demo.css"></style>
```

## 主题

- 颜色全部取自 `src/md3e/theme.css` 的主题 token（见上表）。浅色为默认主题；在任意容器添加 `md3e-theme--dark` 可切换该容器内的组件主题——示例页把 `Md3eFullScreenDialog` 包在带该类的 `view` 中实现深色切换。遮罩颜色固定为 `rgba(0, 0, 0, 0.32)`，不随主题变化。
- 设计出处：[`dialog.css`](../../../src/md3e/dialog/dialog.css) 文件头注明对话框的尺寸与配色沿用 `m3exp-web` 的 dialog tokens。

## 已知限制

- 每页只能有一个展开的 `page-container`（见「行为与约束」）。
- 全屏范围是小程序页面内容区，宿主导航栏保留，不会覆盖。
- 窄屏下对话框铺满原生容器，四周没有可点按的留白，`scrim` 通常只在宽度 ≥ 600px 时出现。
- 关闭后内容不卸载（模板没有 `v-if`）。
- `dismiss-on-scrim` 只拦截遮罩点按，系统返回键与关闭按钮始终可以关闭。
