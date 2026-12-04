---
family: snackbar
title: Snackbar 反馈条
components:
  - name: Md3eSnackbar
    source: src/md3e/snackbar/Snackbar.vue
demo: src/pages/snackbar/index.vue
screenshot: docs/images/components/snackbar.png
pageContainer: false
---

# Snackbar 反馈条

> 在页面底部显示带可选操作的简短反馈，`v-model` 控制显隐，支持自动关闭、撤销操作与关闭按钮。

## 用途

用于告知用户一个已完成的操作并提供撤销等后续动作，例如「邮件已归档 / 撤销」。页面放置一个实例，通过 `v-model` 打开或关闭；无操作时默认 4 秒后自动关闭，带操作时持续显示并提供关闭按钮。页面隐藏期间暂停计时，修改 `message` / `message-key` 可重置计时。

## 导入

```vue
<script setup lang="ts">
import type { SnackbarDismissReason, SnackbarDuration } from '../../md3e'
import { Md3eSnackbar } from '../../md3e'
</script>
```

类型定义于 [`src/md3e/snackbar/types.ts`](../../../src/md3e/snackbar/types.ts)：

- `SnackbarDuration = 'short' | 'long' | 'indefinite'`
- `SnackbarDismissReason = 'timeout' | 'close' | 'action'`

## 示例（摘自示例页）

以下 `.component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)。

### 单实例、多内容的反馈条

来源：[`src/pages/snackbar/index.vue`](../../../src/pages/snackbar/index.vue)

```vue
<script setup lang="ts">
import { computed, ref } from 'wevu'
import { Md3eButton, Md3eSnackbar } from '../../md3e'

type Example = 'saved' | 'archived' | 'multiline' | 'restored'
const examples: Record<Example, { message: string, actionLabel?: string, actionOnNewLine?: boolean }> = {
  saved: { message: '照片已保存' },
  archived: { message: '邮件已归档', actionLabel: '撤销' },
  multiline: { message: '所选邮件已移到归档。你仍然可以在「所有邮件」中找到这些邮件。', actionLabel: '撤销', actionOnNewLine: true },
  restored: { message: '邮件已移回收件箱' },
}

const open = ref(false)
const example = ref<Example>('saved')
const messageKey = ref(0)
const current = computed(() => examples[example.value])

function show(next: Example) {
  example.value = next
  messageKey.value++
  open.value = true
}
</script>

<template>
  <view class="component-demo__row">
    <Md3eButton @tap="show('saved')">显示提示</Md3eButton>
    <Md3eButton variant="tonal" @tap="show('archived')">带撤销操作</Md3eButton>
    <Md3eButton variant="outlined" @tap="show('multiline')">操作另起一行</Md3eButton>
  </view>

  <Md3eSnackbar
    v-model="open"
    :message="current.message"
    :message-key="messageKey"
    :action-label="current.actionLabel"
    :action-on-new-line="current.actionOnNewLine"
    @action="show('restored')"
  />
</template>
```

页面只放置一个 `Md3eSnackbar`，每次 `show()` 都递增 `message-key`，因此连续触发同一提示也会重新显示并重置计时；点击「撤销」后立即切换为「已移回收件箱」的提示。

### 操作另起一行

来源：[`src/pages/snackbar/index.vue`](../../../src/pages/snackbar/index.vue)（由「操作另起一行」一节裁剪，属性值取自示例页的 `multiline` 条目）

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eSnackbar } from '../../md3e'

const open = ref(false)
</script>

<template>
  <Md3eButton variant="outlined" @tap="open = true">操作另起一行</Md3eButton>
  <Md3eSnackbar
    v-model="open"
    message="所选邮件已移到归档。你仍然可以在「所有邮件」中找到这些邮件。"
    action-label="撤销"
    action-on-new-line
  />
</template>
```

提供 `action-label` 后默认时长为 `indefinite`，因此同时显示关闭按钮；`action-on-new-line` 让操作区靠右另起一行。

## 组件一览

| 组件           | 源文件                                                                      | 说明                                 |
| -------------- | --------------------------------------------------------------------------- | ------------------------------------ |
| `Md3eSnackbar` | [`src/md3e/snackbar/Snackbar.vue`](../../../src/md3e/snackbar/Snackbar.vue) | 公开组件。固定定位在页面底部的反馈条 |

`Md3eSnackbar` 内部使用 `Md3eButton`（操作按钮）与 `Md3eIconButton`（关闭按钮）。样式位于 [`snackbar.css`](../../../src/md3e/snackbar/snackbar.css)。

## API

### Md3eSnackbar

#### Props

| 属性              | 类型               | 默认值       | 说明                                                                                                                                                                           |
| ----------------- | ------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `modelValue`      | `boolean`          | `false`      | 显示状态，配合 `v-model`。组件没有非受控模式，必须由该属性驱动                                                                                                                 |
| `message`         | `string`           | —（必填）    | 提示文字；为空字符串时不显示                                                                                                                                                   |
| `messageKey`      | `string \| number` | —            | 仅用于触发更新：变化时重新显示当前提示并重置计时，重复展示相同提示时可递增。未传入时为 `undefined`                                                                             |
| `actionLabel`     | `string`           | —            | 操作按钮文字；提供后默认时长变为 `indefinite`。未传入时为 `undefined`                                                                                                          |
| `actionOnNewLine` | `boolean`          | —            | 操作区另起一行（仅在提供 `actionLabel` 时生效）。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                                                           |
| `dismissible`     | `boolean \| null`  | `null`       | 是否显示关闭按钮；`null` 时仅在时长为 `indefinite` 时显示                                                                                                                      |
| `dismissLabel`    | `string`           | `'关闭提示'` | 关闭按钮的读屏名称                                                                                                                                                             |
| `duration`        | `SnackbarDuration` | —            | `short`（4000ms）、`long`（10000ms）、`indefinite`（持续显示）。未在 `withDefaults` 中设置，未传入时为 `undefined`，按「有 `actionLabel` 为 `indefinite`，否则为 `short`」解析 |
| `bottomOffset`    | `number`           | `16`         | 距页面底部的偏移（px，负值按 0 处理），并叠加设备底部安全区 `env(safe-area-inset-bottom)`；可增大以为自定义底栏留出空间                                                        |

#### Emits

| 事件                | 参数                              | 触发时机                                                                      |
| ------------------- | --------------------------------- | ----------------------------------------------------------------------------- |
| `update:modelValue` | `(open: boolean)`                 | 组件自行关闭（超时、关闭按钮、操作按钮）时，值为 `false`                      |
| `dismiss`           | `(reason: SnackbarDismissReason)` | 组件自行关闭时，紧随 `update:modelValue`；原因 `timeout`、`close` 或 `action` |
| `action`            | `()`                              | 点击操作按钮时，在 `dismiss` 之后触发                                         |

#### Slots

无。

#### CSS 变量与尺寸

| 变量                              | 作用                                                                                 | 默认值 / 说明                                         |
| --------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| `--md3e-snackbar-bottom-offset`   | 距页面底部的偏移                                                                     | 由组件按 `bottomOffset` 以内联样式写入（默认 `16px`） |
| `--md3e-snackbar-leave-duration`  | 离开动画时长                                                                         | 由组件以内联样式写入 `150ms`                          |
| `--md3e-color-inverse-surface`    | 背景色                                                                               | 取自主题 token                                        |
| `--md3e-color-inverse-on-surface` | 文字颜色                                                                             | 取自主题 token                                        |
| `--md3e-color-inverse-primary`    | 操作按钮颜色（操作区把 `--md3e-color-primary` 重映射为该 token，供内部文字按钮使用） | 取自主题 token                                        |

- 根节点 `position: fixed`，左右各留 16px，`max-width: 600px` 水平居中，`z-index: 800`，最小高度 48px，内边距 `0 8px 0 16px`（有关闭按钮时右内边距为 0），圆角 4px，两级阴影。
- 文字 14px / 行高 20px，内边距 `14px 8px 14px 0`，保留换行（`white-space: pre-wrap`）；操作区最大宽度 60%；`actionOnNewLine` 时改为纵向排列、操作区靠右。
- 动效：进入 200ms（`translateY(8px) scale(0.96)` → 原位），离开 150ms；离开期间 `pointer-events: none` 并输出 `aria-hidden="true"`；`prefers-reduced-motion` 下关闭动画。

## 行为与约束

- 显隐完全由 `modelValue` 驱动：`v-model="true"` 且 `message` 非空时显示；`modelValue` 变为 `false` 或 `message` 为空时播放离开动画后卸载。外部把 `modelValue` 设为 `false` 不会触发 `dismiss`。
- 自动关闭：显示后按 `duration` 计时（`short` 4000ms、`long` 10000ms，`indefinite` 不计时），到达后依次触发 `update:modelValue(false)`、`dismiss('timeout')`。
- 关闭按钮：`dismissible` 为 `null` 时仅 `indefinite` 时长显示；`true` 强制显示，`false` 强制隐藏。点击后触发 `update:modelValue(false)`、`dismiss('close')`。
- 操作按钮：点击后依次触发 `update:modelValue(false)`、`dismiss('action')`、`action`。
- 重置计时：`modelValue`、`message`、`messageKey`、`actionLabel` 或解析后的 `duration` 任一变化都会重新评估显示状态；显示中的提示会重置计时，正在离开的提示会重新显示。重复展示相同提示时递增 `message-key` 即可。
- 页面隐藏（`onHide`）时暂停计时，重新显示（`onShow`）时以剩余时间继续。
- 无障碍：提示文字 `aria-role="status"`、`aria-live="polite"`；关闭按钮 `aria-label` 取 `dismissLabel`；操作按钮为文字按钮，文字即 `actionLabel`。
- 平台限制：启用 `virtualHost`；不使用 `page-container`，同页可有多个实例，但它们固定在同一位置会相互重叠，建议每页只放一个并切换内容。`z-index: 800` 低于原生 `page-container` 弹层（默认 1100）与 Tooltip（1150），弹层展开时反馈条位于其遮罩之下。按钮触控区域沿用 `Md3eButton` / `Md3eIconButton` 的默认尺寸。

## 主题

支持浅色与深色主题。反馈条使用 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 中的反色 token（`inverse-surface`、`inverse-on-surface`、`inverse-primary`）：浅色主题下为深色表面，深色主题下为浅色表面。在任意容器添加 `md3e-theme--dark` 即可切换该容器内组件的主题；反馈条位于该容器的节点子树内，随之切换。`--md3e-snackbar-bottom-offset` 与 `--md3e-snackbar-leave-duration` 由组件以内联样式写入，请通过 `bottom-offset` 属性调整位置。

## 已知限制

- 必须受控：没有 `default-open` 之类的非受控入口，也不会在自动关闭后自行再次显示。
- 不支持滑动关闭；页面隐藏只暂停计时，不关闭提示。
- 多个实例会重叠在同一位置，没有排队机制。
- 固定层级 800，无法显示在原生 `page-container` 弹层之上。
