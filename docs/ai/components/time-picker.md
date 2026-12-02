---
family: time-picker
title: TimePicker 时间选择器
components:
  - name: Md3eTimePicker
    source: src/pages/components/time-picker/TimePicker.vue
  - name: Md3eTimeInput
    source: src/pages/components/time-picker/TimeInput.vue
  - name: Md3eTimePickerDialog
    source: src/pages/components/time-picker/TimePickerDialog.vue
  - name: Md3eTimePeriod
    source: src/pages/components/time-picker/TimePeriod.vue
    internal: true
demo: src/pages/time-picker/index.vue
screenshot: docs/images/components/time-picker.png
pageContainer: true
---

# TimePicker 时间选择器

> 以 24 小时制 `HH:mm` 字符串为唯一绑定值的时间选择：拨盘 `Md3eTimePicker`、文本输入 `Md3eTimeInput` 与原生弹层 `Md3eTimePickerDialog`。

## 用途

用于选择一个时刻，例如提醒时间、预约时段或闹钟。`Md3eTimePicker` 提供时钟拨盘，支持点选与拖动；`Md3eTimeInput` 提供小时 / 分钟两个数字输入框；`Md3eTimePickerDialog` 在弹层中承载二者之一并提供「确定 / 取消」，只有点击「确定」才提交时间。绑定值统一使用 24 小时制 `HH:mm` 字符串，与界面显示的是 24 小时制还是 12 小时制无关。

## 导入

```vue
<script setup lang="ts">
import type { TimeControlProps, TimePickerDialogDismissReason, TimePickerMode } from '../../md3e'
import { Md3eTimeInput, Md3eTimePicker, Md3eTimePickerDialog } from '../../md3e'
</script>
```

## 组件一览

| 组件                   | 源文件                                                                                                                    | 说明                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `Md3eTimePicker`       | [`src/pages/components/time-picker/TimePicker.vue`](../../../src/pages/components/time-picker/TimePicker.vue)             | 公开组件，时钟拨盘选择器                               |
| `Md3eTimeInput`        | [`src/pages/components/time-picker/TimeInput.vue`](../../../src/pages/components/time-picker/TimeInput.vue)               | 公开组件，小时 / 分钟文本输入                          |
| `Md3eTimePickerDialog` | [`src/pages/components/time-picker/TimePickerDialog.vue`](../../../src/pages/components/time-picker/TimePickerDialog.vue) | 公开组件，时间选择对话框，使用 `<page-container>`      |
| `Md3eTimePeriod`       | [`src/pages/components/time-picker/TimePeriod.vue`](../../../src/pages/components/time-picker/TimePeriod.vue)             | 内部实现组件（12 小时制的上午 / 下午切换），不对外导出 |

辅助模块（非组件，不对外导出）：[`types.ts`](../../../src/pages/components/time-picker/types.ts)（`TimeControlProps`、`TimePickerMode`、`TimePickerDialogDismissReason`、`TimePeriodValue`、`TimePickerField`）、[`time.ts`](../../../src/pages/components/time-picker/time.ts)（解析、格式化与拨盘几何）、[`use-time-value.ts`](../../../src/pages/components/time-picker/use-time-value.ts)（受控 / 非受控值与发布逻辑）、[`time-control.css`](../../../src/pages/components/time-picker/time-control.css)、[`time-picker.css`](../../../src/pages/components/time-picker/time-picker.css)。对话框复用 [`src/md3e/dialog/dialog.css`](../../../src/md3e/dialog/dialog.css) 与 [`src/md3e/dialog/types.ts`](../../../src/md3e/dialog/types.ts) 中的 `DialogStateProps`。

## API

### Md3eTimePicker

#### Props

| 属性           | 类型             | 默认值 | 说明                                                                                |
| -------------- | ---------------- | ------ | ----------------------------------------------------------------------------------- |
| `modelValue`   | `string \| null` | `null` | 24 小时制 `HH:mm`；`null` 表示非受控模式                                            |
| `defaultValue` | `string`         | `—`    | 非受控模式的初始值，只在挂载时读取；未传入时为 `undefined`，使用 `00:00`            |
| `is24Hour`     | `boolean`        | `true` | 是否显示 24 小时制；`false` 时显示 12 小时制并渲染上午 / 下午切换                   |
| `disabled`     | `boolean`        | `—`    | 禁用所有交互；未传入时为 `undefined`（按 `false` 处理）                             |
| `autoSwitch`   | `boolean`        | `true` | 选完小时后自动切换到分钟拨盘                                                        |
| `uncontained`  | `boolean`        | `—`    | 去掉容器（最大宽度、内边距、背景、圆角）；未传入时为 `undefined`（按 `false` 处理） |

#### Emits

| 事件                | 参数             | 触发时机                                |
| ------------------- | ---------------- | --------------------------------------- |
| `update:modelValue` | `(time: string)` | 用户选择的时间与当前值不同时            |
| `change`            | `(time: string)` | 紧随 `update:modelValue` 触发，参数相同 |

#### Slots

无。

#### CSS 变量与尺寸

组件没有专属的 `--md3e-time-*` 变量，颜色全部取自主题 token：

| 变量                                                                   | 作用                                    | 默认值 / 说明  |
| ---------------------------------------------------------------------- | --------------------------------------- | -------------- |
| `--md3e-color-surface-container-high`                                  | 容器背景                                | 取自主题 token |
| `--md3e-color-on-surface`                                              | 数字与外圈刻度文字                      | 取自主题 token |
| `--md3e-color-surface-container-highest`                               | 小时 / 分钟数字框、拨盘背景             | 取自主题 token |
| `--md3e-color-primary-container` / `--md3e-color-on-primary-container` | 当前编辑字段（小时或分钟）的背景 / 前景 | 取自主题 token |
| `--md3e-color-primary`                                                 | 指针、手柄、中心圆点                    | 取自主题 token |
| `--md3e-color-on-primary`                                              | 选中刻度文字、手柄上的分钟圆点          | 取自主题 token |
| `--md3e-color-on-surface-variant`                                      | 24 小时制内圈刻度文字                   | 取自主题 token |

尺寸（[`time-control.css`](../../../src/pages/components/time-picker/time-control.css)、[`time-picker.css`](../../../src/pages/components/time-picker/time-picker.css)）：容器 `max-width: 328px`、内边距 16px、圆角 28px，禁用时整体透明度 0.38；数字框高 80px、字号 48px、2px 透明边框、圆角 8px；冒号宽 20px、字号 42px；拨盘为正方形，`max-width: 256px`，上边距 20px；外圈半径 `101 / 256`、内圈半径 `69 / 256`；指针宽 2px，手柄 44px，中心圆点 8px，非整 5 分钟时的圆点 6px；刻度占拨盘 13% × 12%，外圈字号 16px、内圈 13px；指针高度与旋转的过渡为 160ms ease-out，拖动中与系统「减少动态效果」下取消过渡。

### Md3eTimeInput

#### Props

| 属性           | 类型             | 默认值 | 说明                                                                     |
| -------------- | ---------------- | ------ | ------------------------------------------------------------------------ |
| `modelValue`   | `string \| null` | `null` | 24 小时制 `HH:mm`；`null` 表示非受控模式                                 |
| `defaultValue` | `string`         | `—`    | 非受控模式的初始值，只在挂载时读取；未传入时为 `undefined`，使用 `00:00` |
| `is24Hour`     | `boolean`        | `true` | 小时按 00–23 还是 1–12 校验；`false` 时渲染上午 / 下午切换               |
| `disabled`     | `boolean`        | `—`    | 禁用输入与发布；未传入时为 `undefined`（按 `false` 处理）                |
| `uncontained`  | `boolean`        | `—`    | 去掉容器；未传入时为 `undefined`（按 `false` 处理）                      |

#### Emits

| 事件                | 参数               | 触发时机                                           |
| ------------------- | ------------------ | -------------------------------------------------- |
| `update:modelValue` | `(time: string)`   | 小时与分钟都有效且结果与当前值不同时               |
| `change`            | `(time: string)`   | 紧随 `update:modelValue` 触发，参数相同            |
| `validity-change`   | `(valid: boolean)` | 两个输入框是否都有效的状态发生变化时（非立即触发） |

#### Slots

无。

#### CSS 变量与尺寸

除与 `Md3eTimePicker` 相同的容器 / 数字框 token 外，额外使用：

| 变量                              | 作用                             | 默认值 / 说明  |
| --------------------------------- | -------------------------------- | -------------- |
| `--md3e-color-primary`            | 聚焦时输入框边框色               | 取自主题 token |
| `--md3e-color-error`              | 无效输入的边框与提示文字颜色     | 取自主题 token |
| `--md3e-color-on-surface-variant` | 字段提示文字（「小时」「分钟」） | 取自主题 token |

尺寸：两个原生 `<input type="number">` 各占等分宽度（`flex: 1 1 0`），文字居中，`maxlength="2"`，占位符 `00`；小时 `confirm-type="next"`、分钟 `confirm-type="done"`；提示文字 12/16px，上内边距 5px。

### Md3eTimePickerDialog

Props 是 `DialogStateProps` 与对话框自有属性的交叉类型，完整列表如下。

#### Props

| 属性             | 类型              | 默认值     | 说明                                                                                 |
| ---------------- | ----------------- | ---------- | ------------------------------------------------------------------------------------ |
| `modelValue`     | `boolean \| null` | `null`     | 控制弹层显隐；`null` 表示非受控模式，由组件管理                                      |
| `defaultOpen`    | `boolean`         | `false`    | 非受控模式的初始展开状态，只在挂载时读取                                             |
| `dismissOnScrim` | `boolean`         | `true`     | 是否允许点击遮罩关闭                                                                 |
| `ariaLabel`      | `string`          | `—`        | 对话框读屏名称；未传入时为 `undefined`，回退到标题文字（「选择时间」/「输入时间」）  |
| `zIndex`         | `number`          | `1000`     | 原生弹层层级                                                                         |
| `time`           | `string \| null`  | `null`     | 已确认的时间（`HH:mm`）；`null` 表示非受控模式                                       |
| `defaultTime`    | `string`          | `—`        | 非受控模式的初始时间；未传入时为 `undefined`，无法解析时同样使用 `00:00`             |
| `defaultMode`    | `TimePickerMode`  | `'picker'` | 每次打开时的初始模式：`'picker'` 拨盘或 `'input'` 输入                               |
| `is24Hour`       | `boolean`         | `true`     | 透传给内部的 `Md3eTimePicker` / `Md3eTimeInput`                                      |
| `showModeToggle` | `boolean`         | `true`     | 是否在操作区左侧显示拨盘 / 输入模式切换按钮                                          |
| `title`          | `string`          | `—`        | 标题；未传入时为 `undefined`，显示「输入时间」（输入模式）或「选择时间」（拨盘模式） |
| `confirmLabel`   | `string`          | `'确定'`   | 确认按钮文字                                                                         |
| `cancelLabel`    | `string`          | `'取消'`   | 取消按钮文字                                                                         |

`TimePickerMode = 'picker' | 'input'`，`TimePickerDialogDismissReason = 'cancel' | 'scrim' | 'back'`。

#### Emits

| 事件                | 参数                                      | 触发时机                                                                   |
| ------------------- | ----------------------------------------- | -------------------------------------------------------------------------- |
| `update:modelValue` | `(open: boolean)`                         | 弹层关闭时（确认或任意关闭原因），参数恒为 `false`                         |
| `update:time`       | `(time: string)`                          | 点击「确定」时                                                             |
| `confirm`           | `(time: string)`                          | 紧随 `update:time`，参数为已确认的时间                                     |
| `dismiss`           | `(reason: TimePickerDialogDismissReason)` | 非确认关闭：`'cancel'` 点击取消按钮、`'scrim'` 点击遮罩、`'back'` 系统返回 |
| `opened`            | `()`                                      | 原生弹层进入动画完成后                                                     |
| `closed`            | `()`                                      | 原生弹层离开动画完成、内容已卸载后                                         |

#### Slots

无。

#### CSS 变量与尺寸

| 变量                                              | 作用                                                    | 默认值 / 说明  |
| ------------------------------------------------- | ------------------------------------------------------- | -------------- |
| `--md3e-color-surface-container-high`             | 对话框背景（来自 `.md3e-dialog`）                       | 取自主题 token |
| `--md3e-color-on-surface-variant`                 | 标题文字                                                | 取自主题 token |
| `--md3e-color-primary`                            | 操作按钮文字                                            | 取自主题 token |
| `--md3e-color-surface` / `--md3e-color-secondary` | `dialog.css` 中其他对话框使用的 token，本组件不单独覆盖 | 取自主题 token |

尺寸：`page-container` 动画时长 280ms，`position="center"`，遮罩固定为 `rgba(0, 0, 0, 0.32)`；窗口内边距 16px；对话框 `max-width: 328px`、`max-height: calc(100vh - 32px)`、内边距 `22px 20px 12px`、圆角 28px；标题 14/20px、字重 500、下边距 16px；内容 `scroll-view` `max-height: calc(100vh - 170px)`；操作区上边距 12px，模式切换按钮 `margin-right: auto` 靠左。内部的 `Md3eTimePicker` / `Md3eTimeInput` 以 `uncontained` 渲染，颜色沿用上文对应组件的 token。

### Md3eTimePeriod（内部）

#### Props

| 属性       | 类型              | 默认值 | 说明                                      |
| ---------- | ----------------- | ------ | ----------------------------------------- |
| `period`   | `TimePeriodValue` | 必填   | 当前时段，`'am'` 或 `'pm'`                |
| `disabled` | `boolean`         | `—`    | 未传入时为 `undefined`（按 `false` 处理） |

#### Emits

| 事件     | 参数                        | 触发时机                       |
| -------- | --------------------------- | ------------------------------ |
| `change` | `(period: TimePeriodValue)` | 未禁用时点按「上午」或「下午」 |

#### Slots

无。

#### CSS 变量与尺寸

使用 `--md3e-color-outline`（边框）、`--md3e-color-tertiary-container` / `--md3e-color-on-tertiary-container`（选中项）、`--md3e-color-on-surface-variant`（未选中文字）。尺寸 54×80px，左边距 12px，1px 边框，圆角 8px，字号 14px；按压态透明度 0.7。根节点为 `radiogroup`（标签「上午或下午」），两个选项为 `radio`。

## 行为与约束

- **值格式**：绑定值统一为 24 小时制 `HH:mm`，由 `parseTime` 严格校验（长度 5、小时 00–23、分钟 00–59）。无法解析的值在界面上按 `00:00` 显示。12 小时制只是显示方式：`displayHour` 把 0 点显示为 12，`toHour24` 根据上午 / 下午换算回 24 小时制后再发布。
- **受控 / 非受控**：`modelValue` 为 `null` 时是非受控模式，初始值取自 `defaultValue`（缺省 `00:00`），组件自行保存；传入字符串即为受控，显示等待父级回写。`Md3eTimePickerDialog` 的 `modelValue`（显隐）与 `time`（已确认时间）各自独立遵循同一规则，分别用 `defaultOpen`、`defaultTime` 提供初始值。
- **发布规则**：三个公开组件共用 `useTimeValue`，新值与当前值相同或组件被禁用时不触发任何事件；父级回写值也不会触发事件。事件顺序为 `update:modelValue` → `change`。
- **拨盘交互**：24 小时制时外圈为 12、1–11，内圈为 13–23 与 00；12 小时制时只有外圈并附带上午 / 下午切换。点选小时后 `autoSwitch` 为 `true` 则切到分钟拨盘，选完分钟不会自动切回。点选分钟按 5 分钟刻度吸附，拖动可精确到 1 分钟；距拨盘中心不足 4% 尺寸的触点被忽略。未伴随 250ms 内触摸序列的 `tap` 视为无障碍激活，直接选中对应刻度。字段切换、`disabled` 或 `is24Hour` 变化、页面隐藏、窗口尺寸变化与组件卸载都会取消进行中的手势。
- **输入交互**：小时在 24 小时制下接受 00–23、12 小时制下接受 1–12，分钟接受 00–59，且都只允许 1–2 位数字。只有两者都有效时才更新绑定值；`validity-change` 在有效性变化时触发。输入满 2 位仍无效、失焦或确认时显示错误提示（「请输入 00–23」「请输入 1–12」「请输入 00–59」），失焦 / 确认会把有效值补齐为两位。小时确认后焦点自动移到分钟。父级回写的值与当前输入候选不同时重置两个输入框，相同时保留用户输入；`is24Hour` 变化时重置。
- **对话框草稿与提交**：对话框内部用 `draft` 保存编辑中的时间，每次打开都从 `time`（受控）或上次确认的值（非受控）重置，模式重置为 `defaultMode`。取消、点击遮罩或系统返回都丢弃草稿。「确定」仅在草稿可解析且（拨盘模式或输入有效）时可用。对话框不透传 `autoSwitch`、`disabled`，不转发内部组件的 `change`、`validity-change`，自身切换模式时也不发出事件。
- **对话框事件顺序**：确认时依次触发 `update:modelValue(false)`、`update:time(time)`、`confirm(time)`，离开动画结束后触发 `closed`；其他关闭依次触发 `update:modelValue(false)`、`dismiss(reason)`，随后 `closed`。`dismissOnScrim` 为 `false` 时点击遮罩不关闭，取消按钮与系统返回仍然关闭。
- **无障碍**：小时 / 分钟选择器为 `button`，标签「选择小时，当前 X」「选择分钟，当前 X」并带 `aria-pressed`；拨盘为 `radiogroup`（标签「小时拨盘」/「分钟拨盘」），每个刻度为 `radio` 并带 `aria-checked` / `aria-disabled`；输入框 `aria-label` 为「小时」「分钟」。对话框为 `aria-role="dialog"`，读屏名称取 `ariaLabel`，其次标题文字。模式切换按钮标签为「切换到手动输入」/「切换到时钟拨盘」。
- **平台限制**：`Md3eTimePickerDialog` 使用微信原生弹层宿主 `<page-container>`，每页同时只能存在一个展开实例；收起并完成离开动画后才会卸载内容（`v-if`）。所有组件均启用 `virtualHost`。拨盘通过 `useBoundingClientRect` 测量自身位置计算角度。触控区域：数字框高 80px，手柄 44px，刻度占拨盘 13% × 12%。

## 示例（摘自示例页）

示例页使用 `src/styles/component-demo.css` 中的 `component-demo__*` 展示类名，下列片段已省略这些包装，可独立复制使用。

### 时钟拨盘与 24 小时制切换

来源：[`src/pages/time-picker/index.vue`](../../../src/pages/time-picker/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eSwitch, Md3eTimePicker } from '../../md3e'

const time = ref('14:35')
const is24Hour = ref(true)
</script>

<template>
  <view>
    <Md3eSwitch v-model="is24Hour" label="24 小时制" />
    <text>当前时间 {{ time }}</text>
    <Md3eTimePicker v-model="time" :is24-hour="is24Hour" />
  </view>
</template>
```

### 文本输入（与拨盘共用同一绑定值）

来源：[`src/pages/time-picker/index.vue`](../../../src/pages/time-picker/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eTimeInput } from '../../md3e'

const time = ref('14:35')
const is24Hour = ref(true)
</script>

<template>
  <Md3eTimeInput v-model="time" :is24-hour="is24Hour" />
</template>
```

### TimePickerDialog（确认提醒时间）

来源：[`src/pages/time-picker/index.vue`](../../../src/pages/time-picker/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eTimePickerDialog } from '../../md3e'

const confirmedTime = ref('08:30')
const is24Hour = ref(true)
const open = ref(false)
</script>

<template>
  <view>
    <Md3eButton variant="tonal" @tap="open = true">修改提醒时间 {{ confirmedTime }}</Md3eButton>
    <Md3eTimePickerDialog v-model="open" v-model:time="confirmedTime" :is24-hour="is24Hour" />
  </view>
</template>
```

## 主题

所有组件的颜色都来自 `src/md3e/theme.css` 定义的 `--md3e-color-*` token，没有组件专属的颜色变量。浅色为默认主题；在任意容器上添加 `md3e-theme--dark` 即可切换该容器内组件的深色配色。对话框遮罩颜色由 `page-container` 的 `overlay-style` 固定为 `rgba(0, 0, 0, 0.32)`，不随主题变化。示例页未提供深色主题对照。

## 已知限制

- 只支持选择小时与分钟，不支持秒、时区或时间段。
- 12 小时制仅影响显示与校验范围，绑定值始终是 24 小时制字符串。
- `Md3eTimePickerDialog` 不透传 `autoSwitch`、`disabled`，不转发内部组件的 `change`、`validity-change`，切换拨盘 / 输入模式时没有对应事件；受 `page-container` 限制，每页同时只能有一个展开实例。
- `Md3eTimeInput` 使用原生 `<input type="number">`，不同机型的数字键盘行为由微信基础库决定。
