---
family: date-picker
title: DatePicker 日期选择器
components:
  - name: Md3eDatePicker
    source: src/pages/components/date-picker/DatePicker.vue
  - name: Md3eDatePickerDialog
    source: src/pages/components/date-picker/DatePickerDialog.vue
demo: src/pages/date-picker/index.vue
screenshot: docs/images/components/date-picker.png
pageContainer: true
---

# DatePicker 日期选择器

> 选择单个日期：内嵌的 `Md3eDatePicker`（日历 / 手动输入两种模式）与由原生 `page-container` 承载的 `Md3eDatePickerDialog`。

## 用途

用于选择一个日期，例如日程、预约或截止时间。`Md3eDatePicker` 直接嵌入页面，支持按月浏览日历、快速选年和手动输入；`Md3eDatePickerDialog` 在弹层中承载同一个选择器并提供「确定 / 取消」操作，只有点击「确定」才会提交日期，其余关闭方式都会丢弃本次修改。日期统一使用 `YYYY-MM-DD` 字符串，空字符串 `''` 表示未选择。

## 导入

```vue
<script setup lang="ts">
import type { DatePickerDialogDismissReason, DatePickerMode, DatePickerProps } from '../../md3e'
import { Md3eDatePicker, Md3eDatePickerDialog } from '../../md3e'
</script>
```

## 组件一览

| 组件                   | 源文件                                                                                                                    | 说明                                              |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `Md3eDatePicker`       | [`src/pages/components/date-picker/DatePicker.vue`](../../../src/pages/components/date-picker/DatePicker.vue)             | 公开组件，内嵌日期选择器                          |
| `Md3eDatePickerDialog` | [`src/pages/components/date-picker/DatePickerDialog.vue`](../../../src/pages/components/date-picker/DatePickerDialog.vue) | 公开组件，日期选择对话框，使用 `<page-container>` |

辅助模块（非组件，不对外导出）：[`types.ts`](../../../src/pages/components/date-picker/types.ts)（`DatePickerProps`、`DatePickerMode`、`DatePickerDialogDismissReason`）、[`date.ts`](../../../src/pages/components/date-picker/date.ts)（日期解析、默认范围与校验文案）、[`date-picker.css`](../../../src/pages/components/date-picker/date-picker.css)（选择器样式）。对话框复用 [`src/md3e/dialog/dialog.css`](../../../src/md3e/dialog/dialog.css) 与 [`src/md3e/dialog/types.ts`](../../../src/md3e/dialog/types.ts) 中的 `DialogStateProps`。

## API

### Md3eDatePicker

#### Props

| 属性             | 类型                | 默认值     | 说明                                                                                    |
| ---------------- | ------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `modelValue`     | `string \| null`    | `null`     | `YYYY-MM-DD` 日期字符串，`''` 表示未选择；`null` 表示非受控模式                         |
| `defaultValue`   | `string`            | `''`       | 非受控模式的初始值，只在挂载时读取                                                      |
| `minDate`        | `string`            | `—`        | 可选范围下限（`YYYY-MM-DD`）；未传入时为 `undefined`，无法解析时同样回退为 `1900-01-01` |
| `maxDate`        | `string`            | `—`        | 可选范围上限；未传入时为 `undefined`，无法解析时同样回退为 `2100-12-31`                 |
| `disabledDates`  | `readonly string[]` | `—`        | 额外禁用的日期数组；未传入时为 `undefined`                                              |
| `firstDayOfWeek` | `number`            | `1`        | 每周起始日，`0`（周日）到 `6`（周六）；其他值回退为 `1`（周一）                         |
| `defaultMode`    | `DatePickerMode`    | `'picker'` | 初始模式：`'picker'` 日历或 `'input'` 手动输入；只在挂载时读取                          |
| `showModeToggle` | `boolean`           | `true`     | 是否显示日历 / 输入模式切换按钮                                                         |
| `title`          | `string`            | `—`        | 标题；未传入时为 `undefined`，显示「输入日期」（输入模式）或「选择日期」（日历模式）    |

`DatePickerMode = 'picker' | 'input'`。

#### Emits

| 事件                | 参数                     | 触发时机                                |
| ------------------- | ------------------------ | --------------------------------------- |
| `update:modelValue` | `(value: string)`        | 用户选择或输入了与当前值不同的日期      |
| `change`            | `(value: string)`        | 紧随 `update:modelValue` 触发，参数相同 |
| `mode-change`       | `(mode: DatePickerMode)` | 用户点击模式切换按钮，模式已切换后      |
| `validity-change`   | `(valid: boolean)`       | 当前值的有效性发生变化时（非立即触发）  |

#### Slots

无。

#### CSS 变量与尺寸

组件没有专属的 `--md3e-date-picker-*` 变量，全部颜色取自主题 token：

| 变量                                                                       | 作用                                                  | 默认值 / 说明  |
| -------------------------------------------------------------------------- | ----------------------------------------------------- | -------------- |
| `--md3e-color-surface-container-high`                                      | 容器背景                                              | 取自主题 token |
| `--md3e-color-on-surface`                                                  | 大标题（headline）、日期与年份文字                    | 取自主题 token |
| `--md3e-color-on-surface-variant`                                          | 标题、星期行文字                                      | 取自主题 token |
| `--md3e-color-outline-variant`                                             | 头部分隔线                                            | 取自主题 token |
| `--md3e-color-primary` / `--md3e-color-on-primary`                         | 选中日期与选中年份的背景 / 前景；今天日期的描边与文字 | 取自主题 token |
| `--md3e-color-secondary-container` / `--md3e-color-on-secondary-container` | 日期、年份的按压态（`hover-class`）                   | 取自主题 token |

尺寸（[`date-picker.css`](../../../src/pages/components/date-picker/date-picker.css)）：容器 `max-width: 360px`、圆角 28px；头部最小高度 120px，内边距 `16px 12px 12px 24px`；标题 14/20px；大标题 28/36px；月份导航最小高度 52px；星期行高 40px；日期网格固定 7 列 × 6 行（42 个单元格），单元格 44px，日期胶囊最大 40×40px、16px 字号；年份列表为 `scroll-view`，高 304px，3 列网格、间距 8px，年份项高 36px、14px 字号；禁用日期透明度 0.38。

### Md3eDatePickerDialog

Props 是 `DialogStateProps & Omit<DatePickerProps, 'modelValue' | 'defaultValue'>` 与对话框自有属性的交叉类型，完整列表如下。

#### Props

| 属性             | 类型                | 默认值     | 说明                                                                                              |
| ---------------- | ------------------- | ---------- | ------------------------------------------------------------------------------------------------- |
| `modelValue`     | `boolean \| null`   | `null`     | 控制弹层显隐；`null` 表示非受控模式，由组件管理                                                   |
| `defaultOpen`    | `boolean`           | `false`    | 非受控模式的初始展开状态，只在挂载时读取                                                          |
| `dismissOnScrim` | `boolean`           | `true`     | 是否允许点击遮罩关闭                                                                              |
| `ariaLabel`      | `string`            | `—`        | 对话框读屏名称；未传入时为 `undefined`，依次回退到 `title`、「日期选择器」                        |
| `zIndex`         | `number`            | `1000`     | 原生弹层层级                                                                                      |
| `date`           | `string \| null`    | `null`     | 已确认的日期（`YYYY-MM-DD`，`''` 表示未选择）；`null` 表示非受控模式                              |
| `defaultDate`    | `string`            | `''`       | 非受控模式的初始日期，只在挂载时读取                                                              |
| `minDate`        | `string`            | `—`        | 同 `Md3eDatePicker`，透传给内部选择器                                                             |
| `maxDate`        | `string`            | `—`        | 同 `Md3eDatePicker`，透传给内部选择器                                                             |
| `disabledDates`  | `readonly string[]` | `—`        | 同 `Md3eDatePicker`，透传给内部选择器                                                             |
| `firstDayOfWeek` | `number`            | `1`        | 同 `Md3eDatePicker`，透传给内部选择器                                                             |
| `defaultMode`    | `DatePickerMode`    | `'picker'` | 同 `Md3eDatePicker`，透传给内部选择器；内部选择器在每次打开时重新挂载，因此每次打开都以该模式开始 |
| `showModeToggle` | `boolean`           | `true`     | 同 `Md3eDatePicker`，透传给内部选择器                                                             |
| `title`          | `string`            | `—`        | 同 `Md3eDatePicker`，透传给内部选择器；未传入时为 `undefined`                                     |
| `confirmLabel`   | `string`            | `'确定'`   | 确认按钮文字                                                                                      |
| `cancelLabel`    | `string`            | `'取消'`   | 取消按钮文字                                                                                      |

`DatePickerDialogDismissReason = 'cancel' | 'scrim' | 'back'`。

#### Emits

| 事件                | 参数                                      | 触发时机                                                                   |
| ------------------- | ----------------------------------------- | -------------------------------------------------------------------------- |
| `update:modelValue` | `(open: boolean)`                         | 弹层关闭时（确认或任意关闭原因），参数恒为 `false`                         |
| `update:date`       | `(value: string)`                         | 点击「确定」且草稿日期有效时                                               |
| `confirm`           | `(value: string)`                         | 紧随 `update:date`，参数为已确认的日期                                     |
| `dismiss`           | `(reason: DatePickerDialogDismissReason)` | 非确认关闭：`'cancel'` 点击取消按钮、`'scrim'` 点击遮罩、`'back'` 系统返回 |
| `opened`            | `()`                                      | 原生弹层进入动画完成后                                                     |
| `closed`            | `()`                                      | 原生弹层离开动画完成、内部选择器已卸载后                                   |

#### Slots

无。

#### CSS 变量与尺寸

| 变量                                              | 作用                                                    | 默认值 / 说明  |
| ------------------------------------------------- | ------------------------------------------------------- | -------------- |
| `--md3e-color-surface-container-high`             | 对话框背景（来自 `.md3e-dialog`）                       | 取自主题 token |
| `--md3e-color-on-surface-variant`                 | 对话框文字                                              | 取自主题 token |
| `--md3e-color-primary`                            | 操作按钮文字（来自 `.md3e-dialog__actions`）            | 取自主题 token |
| `--md3e-color-surface` / `--md3e-color-secondary` | `dialog.css` 中其他对话框使用的 token，本组件不单独覆盖 | 取自主题 token |

尺寸：`page-container` 动画时长 280ms，`position="center"`，遮罩固定为 `rgba(0, 0, 0, 0.32)`；窗口内边距 16px；对话框 `max-width: 360px`、`max-height: calc(100vh - 32px)`、内边距 0、圆角 28px；内容 `scroll-view` `max-height: calc(100vh - 104px)`；操作区最小高度 48px，内边距 `4px 12px 12px`。内部选择器通过 `v-model="draft"` 始终受控，颜色沿用上文的 `Md3eDatePicker` token。

## 行为与约束

- **受控 / 非受控**：`Md3eDatePicker` 的 `modelValue` 为 `null` 时是非受控模式，初始值取自 `defaultValue`，组件自行保存选择；传入字符串（包括 `''`）即为受控。`Md3eDatePickerDialog` 的 `modelValue`（显隐）与 `date`（已确认日期）各自独立遵循同一规则，分别用 `defaultOpen`、`defaultDate` 提供初始值。
- **日期格式与范围**：值必须是严格的 `YYYY-MM-DD`（由 `parseDate` 校验位数、月份 1–12、日不超过当月天数、年份不小于 1），`''` 表示未选择。`minDate` / `maxDate` 无法解析时分别回退为 `1900-01-01` / `2100-12-31`；范围外的日期与 `disabledDates` 中的日期在日历中显示为禁用且不可选，在输入模式下显示错误文案（「请输入有效日期，格式为 YYYY-MM-DD」「日期超出可选范围」「该日期不可选」）。月份切换与年份列表都限制在范围内。
- **选择器事件顺序**：点选可用日期或输入有效日期时，若新值与当前值不同，依次触发 `update:modelValue`、`change`；再次选中同值不触发。输入模式下清空输入会提交 `''`。`mode-change` 在切换模式后单独触发。`validity-change` 只在有效性变化时触发：日历模式以当前值是否在范围内且未被禁用判断，输入模式以输入内容是否非空且有效判断。父级回写值不会触发任何事件。
- **对话框草稿与提交**：对话框内部用 `draft` 保存编辑中的日期，每次打开都从 `date`（受控）或上次确认的 `defaultDate` / 已确认值（非受控）重置；取消、点击遮罩或系统返回都丢弃草稿。「确定」仅在草稿有效（内部选择器有效且未超出范围、未被禁用）时可用。
- **对话框事件顺序**：确认时依次触发 `update:modelValue(false)`、`update:date(value)`、`confirm(value)`，离开动画结束后触发 `closed`；其他关闭依次触发 `update:modelValue(false)`、`dismiss(reason)`，随后 `closed`。`dismissOnScrim` 为 `false` 时点击遮罩不关闭，取消按钮与系统返回仍然关闭。对话框不转发内部选择器的 `mode-change`、`validity-change` 等事件。
- **无障碍**：大标题带 `aria-live="polite"`；日历网格为 `radiogroup`（标签为「YYYY年M月」），每个日期为 `radio` 并带 `aria-checked` / `aria-disabled`，今天读作「今天，YYYY-MM-DD」；星期行 `aria-hidden`；年份项为 `button`，标签「YYYY年」并标注「当前显示」；模式切换按钮标签为「切换到日历选择」/「切换到手动输入」，月份箭头为「上个月」/「下个月」。对话框为 `aria-role="dialog"`，读屏名称取 `ariaLabel`，其次 `title`，再次「日期选择器」。
- **平台限制**：`Md3eDatePickerDialog` 使用微信原生弹层宿主 `<page-container>`，每页同时只能存在一个展开实例；收起并完成离开动画后才会卸载内部选择器（`v-if`）。两个组件均启用 `virtualHost`。触控区域：日期胶囊 40px（单元格 44px）、年份项 36px 高，模式切换与月份箭头使用 `Md3eIconButton`。
- `todayDate()` 在组件创建时计算一次，组件常驻期间不会跨天更新。

## 示例（摘自示例页）

示例页使用 `src/styles/component-demo.css` 中的 `component-demo__*` 展示类名，下列片段已省略这些包装，可独立复制使用。

### 内嵌日期选择（范围与禁用日期）

来源：[`src/pages/date-picker/index.vue`](../../../src/pages/date-picker/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eDatePicker } from '../../md3e'

const date = ref('2026-12-01')
const minDate = '2026-01-01'
const maxDate = '2027-12-31'
const disabledDates = ['2026-12-25', '2027-01-01']
</script>

<template>
  <view>
    <Md3eDatePicker v-model="date" :min-date="minDate" :max-date="maxDate" :disabled-dates="disabledDates" />
    <text>已选日期：{{ date || '未选择' }}</text>
  </view>
</template>
```

### DatePickerDialog（确认与关闭原因）

来源：[`src/pages/date-picker/index.vue`](../../../src/pages/date-picker/index.vue)

```vue
<script setup lang="ts">
import type { DatePickerDialogDismissReason } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eDatePickerDialog } from '../../md3e'

const confirmedDate = ref('')
const dialogOpen = ref(false)
const result = ref('尚未确认日期')
const minDate = '2026-01-01'
const maxDate = '2027-12-31'
const disabledDates = ['2026-12-25', '2027-01-01']

function onConfirm(value: string) {
  result.value = `已确认 ${value}`
}

function onDismiss(reason: DatePickerDialogDismissReason) {
  result.value = reason === 'cancel' ? '已取消' : reason === 'scrim' ? '已点击遮罩关闭' : '已返回'
}
</script>

<template>
  <view>
    <Md3eButton variant="tonal" @tap="dialogOpen = true">{{ confirmedDate || '选择日期' }}</Md3eButton>
    <text>{{ result }}</text>
    <Md3eDatePickerDialog
      v-model="dialogOpen"
      v-model:date="confirmedDate"
      :min-date="minDate"
      :max-date="maxDate"
      :disabled-dates="disabledDates"
      @confirm="onConfirm"
      @dismiss="onDismiss"
    />
  </view>
</template>
```

## 主题

两个组件的全部颜色都来自 `src/md3e/theme.css` 定义的 `--md3e-color-*` token，没有组件专属的颜色变量。浅色为默认主题；在任意容器上添加 `md3e-theme--dark` 即可切换该容器内组件的深色配色。对话框遮罩颜色由 `page-container` 的 `overlay-style` 固定为 `rgba(0, 0, 0, 0.32)`，不随主题变化。示例页未提供深色主题对照。

## 已知限制

- 仅支持选择单个日期，不支持时间、日期范围或多个日期。
- 值是本地日历日期字符串，不做时区转换；星期计算使用 UTC 以避免夏令时影响。
- `Md3eDatePicker` 没有 `disabled` 属性，整体禁用需由业务控制；`Md3eDatePickerDialog` 没有 `disabled` 属性，也不透传内部选择器的 `mode-change`。
- `Md3eDatePickerDialog` 受 `page-container` 限制，每页同时只能有一个展开实例。
