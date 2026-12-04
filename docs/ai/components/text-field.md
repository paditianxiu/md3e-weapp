---
family: text-field
title: TextField 文本输入框
components:
  - name: Md3eTextField
    source: src/md3e/text-field/TextField.vue
demo: src/pages/text-field/index.vue
screenshot: docs/images/components/text-field.png
pageContainer: false
---

# TextField 文本输入框

> Material 3 风格的单行 / 多行文本输入：支持填充式与描边式外观、浮动标签、说明与错误文字、前后缀、字符计数和禁用状态。

## 用途

用于表单中的文本录入，例如姓名、邮箱、金额、个人简介。通过 `v-model` 双向绑定字符串，或使用 `default-value` 设置初始值；标签默认在容器内浮动（填充式）或浮到描边缺口（描边式），也可固定在容器上方。校验由调用方处理，组件只负责按 `error` / `error-message` 呈现错误状态。

## 导入

```vue
<script setup lang="ts">
import type { TextFieldConfirmType, TextFieldLabelPosition, TextFieldType, TextFieldVariant } from '../../md3e'
import { Md3eTextField } from '../../md3e'
</script>
```

类型定义于 [`src/md3e/text-field/types.ts`](../../../src/md3e/text-field/types.ts)：

- `TextFieldVariant = 'filled' | 'outlined'`
- `TextFieldLabelPosition = 'inside' | 'cutout' | 'above'`
- `TextFieldType = 'text' | 'number' | 'digit' | 'idcard' | 'password'`
- `TextFieldConfirmType = 'send' | 'search' | 'next' | 'go' | 'done'`

## 示例（摘自示例页）

`text-field-demo__examples` 是示例页的私有样式类。

### 填充式与描边式

来源：[`src/pages/text-field/index.vue`](../../../src/pages/text-field/index.vue)（「填充式与描边式」一节）

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eTextField } from '../../md3e'

const name = ref('')
</script>

<template>
  <view class="text-field-demo__examples">
    <Md3eTextField v-model="name" label="姓名" supporting-text="与证件上的姓名一致" required />
    <Md3eTextField variant="outlined" label="昵称" leading-icon="person" placeholder="输入昵称" />
    <Md3eTextField variant="outlined" label="公司" label-position="above" placeholder="选填" />
  </view>
</template>

<style>
.text-field-demo__examples {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 8px;
}
</style>
```

第一个为填充式（标签在容器内浮动，`required` 追加必填标记），第二个为描边式（标签浮到顶部描边缺口），第三个用 `label-position="above"` 让标签始终位于容器上方。

### 提示与错误

来源：[`src/pages/text-field/index.vue`](../../../src/pages/text-field/index.vue)（「提示与错误」一节）

```vue
<script setup lang="ts">
import { computed, ref } from 'wevu'
import { Md3eTextField } from '../../md3e'

const email = ref('ada@example')
const emailInvalid = computed(() => !!email.value && !/^[^\s@]+@[^\s@.]+\.[^\s@.]+$/.test(email.value))
</script>

<template>
  <view class="text-field-demo__examples">
    <Md3eTextField
      v-model="email"
      variant="outlined"
      label="电子邮箱"
      leading-icon="mail"
      :trailing-icon="emailInvalid ? 'error' : undefined"
      supporting-text="用于接收通知"
      :error="emailInvalid"
      error-message="请输入完整邮箱地址，如 ada@example.com"
    />
    <Md3eTextField label="金额" type="digit" leading-icon="payments" prefix="¥" suffix="CNY" />
  </view>
</template>
```

校验由调用方计算并传给 `error`；错误时 `error-message` 替换说明文字，尾部图标切换为错误图标。金额输入使用 `type="digit"` 并显示前后缀。

### 多行与禁用

来源：[`src/pages/text-field/index.vue`](../../../src/pages/text-field/index.vue)（「多行与禁用」一节）

```vue
<script setup lang="ts">
import { Md3eTextField } from '../../md3e'
</script>

<template>
  <view class="text-field-demo__examples">
    <Md3eTextField variant="outlined" label="个人简介" :max-length="120" multiline />
    <Md3eTextField label="账号" default-value="ada-lovelace" supporting-text="账号创建后不可修改" disabled />
  </view>
</template>
```

`multiline` 使用自动增高的多行输入，`max-length` 限制长度并显示计数；第二个输入框用 `default-value` 提供非受控初始值并禁用编辑。

## 组件一览

| 组件            | 源文件                                                                            | 说明                                                              |
| --------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `Md3eTextField` | [`src/md3e/text-field/TextField.vue`](../../../src/md3e/text-field/TextField.vue) | 公开组件。包装原生 `input` / `textarea`，绘制容器、标签与说明文字 |

`Md3eTextField` 内部使用 `Md3eIcon` 渲染前后缀图标。样式位于 [`text-field.css`](../../../src/md3e/text-field/text-field.css)。

## API

### Md3eTextField

#### Props

| 属性             | 类型                     | 默认值     | 说明                                                                                                                                                                                                       |
| ---------------- | ------------------------ | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue`     | `string \| null`         | `null`     | 受控的输入值；`null` 表示非受控，由组件管理                                                                                                                                                                |
| `defaultValue`   | `string`                 | `''`       | 非受控模式的初始值，只在挂载时读取                                                                                                                                                                         |
| `variant`        | `TextFieldVariant`       | `'filled'` | `filled` 填充式（`surface-container-highest` 容器 + 底部指示线）；`outlined` 描边式（透明容器 + 四周描边）                                                                                                 |
| `label`          | `string`                 | —          | 标签文字；`required` 时追加 ` *`。未传入时为 `undefined`                                                                                                                                                   |
| `labelPosition`  | `TextFieldLabelPosition` | —          | 标签位置：`inside` 容器内浮动、`cutout` 浮到顶部描边缺口（仅 `outlined` 生效）、`above` 始终位于容器上方。未在 `withDefaults` 中设置，未传入时为 `undefined`：`outlined` 按 `cutout`，`filled` 按 `inside` |
| `ariaLabel`      | `string`                 | —          | 输入框的读屏名称；默认依次取标签文字（含必填标记）、`placeholder`。未传入时为 `undefined`                                                                                                                  |
| `placeholder`    | `string`                 | —          | 占位文字；仅在标签浮起、标签在上方或没有标签时显示。未传入时为 `undefined`                                                                                                                                 |
| `supportingText` | `string`                 | —          | 容器下方的说明文字。未传入时为 `undefined`                                                                                                                                                                 |
| `error`          | `boolean`                | —          | 错误样式：指示线 / 描边、标签、说明文字与尾部图标改用 `--md3e-color-error`，并输出 `aria-invalid`；由调用方控制。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                       |
| `errorMessage`   | `string`                 | —          | `error` 为 `true` 时替换说明文字，并赋予 `alert` 角色。未传入时为 `undefined`                                                                                                                              |
| `disabled`       | `boolean`                | —          | 禁止编辑，内容整体透明度 0.38；变为 `true` 时清除聚焦状态。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                                                                             |
| `required`       | `boolean`                | —          | 标签追加 ` *` 并输出 `aria-required`；不做校验。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                                                                                        |
| `multiline`      | `boolean`                | —          | 使用自动增高（`auto-height`）的原生 `textarea`。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                                                                                        |
| `maxLength`      | `number`                 | `-1`       | 最大长度；`>= 0` 时透传给原生输入框并显示「已输入 / 上限」计数，`-1` 不限制                                                                                                                                |
| `leadingIcon`    | `IconName`               | —          | 前缀图标（24px）。未传入时为 `undefined`                                                                                                                                                                   |
| `trailingIcon`   | `IconName`               | —          | 尾部图标（24px）。未传入时为 `undefined`                                                                                                                                                                   |
| `prefix`         | `string`                 | —          | 输入框内的前缀文本，显示条件同 `placeholder`，最大宽度 33%。未传入时为 `undefined`                                                                                                                         |
| `suffix`         | `string`                 | —          | 输入框内的后缀文本，显示条件同 `placeholder`，最大宽度 33%。未传入时为 `undefined`                                                                                                                         |
| `name`           | `string`                 | —          | 透传原生 `input` / `textarea` 的 `name`。未传入时为 `undefined`                                                                                                                                            |
| `type`           | `TextFieldType`          | `'text'`   | 单行输入类型：`text`、`number`、`digit`、`idcard`、`password`（渲染为 `type="text"` + `password` 属性）；`multiline` 时不生效                                                                              |
| `confirmType`    | `TextFieldConfirmType`   | `'done'`   | 键盘确认按钮文字：`send`、`search`、`next`、`go`、`done`                                                                                                                                                   |

#### Emits

| 事件                | 参数              | 触发时机                 |
| ------------------- | ----------------- | ------------------------ |
| `update:modelValue` | `(value: string)` | 输入时最先触发           |
| `input`             | `(value: string)` | 紧随 `update:modelValue` |
| `focus`             | `()`              | 原生输入框获焦           |
| `blur`              | `()`              | 原生输入框失焦           |
| `confirm`           | `(value: string)` | 点击键盘确认按钮         |

#### Slots

无。

#### CSS 变量与尺寸

| 变量                                                | 作用                                                           | 默认值 / 说明                                                                                                                                                |
| --------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--md3e-text-field-container`                       | 容器背景色                                                     | `--md3e-color-surface-container-highest`；`outlined` 透明；禁用 `--md3e-color-on-surface`                                                                    |
| `--md3e-text-field-container-opacity`               | 容器背景透明度                                                 | 1；禁用 0.04                                                                                                                                                 |
| `--md3e-text-field-indicator`                       | 底部指示线（填充式）或描边（描边式）颜色                       | `--md3e-color-on-surface-variant`；`outlined` `--md3e-color-outline`；聚焦 `--md3e-color-primary`；错误 `--md3e-color-error`；禁用 `--md3e-color-on-surface` |
| `--md3e-text-field-indicator-width`                 | 指示线 / 描边宽度                                              | 1px；聚焦 2px；禁用 1px                                                                                                                                      |
| `--md3e-text-field-indicator-opacity`               | 指示线 / 描边透明度                                            | 1；禁用 0.12                                                                                                                                                 |
| `--md3e-text-field-label`                           | 标签颜色                                                       | `--md3e-color-on-surface-variant`；聚焦 `--md3e-color-primary`；错误 `--md3e-color-error`；禁用 `--md3e-color-on-surface`                                    |
| `--md3e-text-field-supporting`                      | 说明 / 错误文字与计数颜色                                      | `--md3e-color-on-surface-variant`；错误 `--md3e-color-error`；禁用 `--md3e-color-on-surface`                                                                 |
| `--md3e-text-field-trailing`                        | 尾部图标颜色                                                   | `--md3e-color-on-surface-variant`；错误 `--md3e-color-error`；禁用 `--md3e-color-on-surface`                                                                 |
| `--md3e-text-field-start` / `--md3e-text-field-end` | 文字区左右留白（标签与描边缺口据此定位）                       | 16px；有 `leadingIcon` 时 start 为 52px，有 `trailingIcon` 时 end 为 52px                                                                                    |
| `--md3e-color-on-surface`                           | 输入文字颜色；前缀图标颜色取 `--md3e-color-on-surface-variant` | 取自主题 token                                                                                                                                               |

- 根节点 `display: block; width: 100%`；容器 `min-height: 56px`，内边距 16px，图标与文字区间距 16px；带前 / 后缀图标时对应一侧内边距 12px；标签在容器内时上内边距 24px、下内边距 8px。
- 输入文字 16px / 行高 24px，输入区高度 24px；标签 16px / 24px，浮起后 12px / 16px（180ms 过渡）；上方标签 12px / 16px。
- 前后缀文本 16px / 24px，单行省略，颜色 `--md3e-color-on-surface-variant`；占位文字同色。
- 底部区域（说明 / 错误 / 计数）内边距 `4px 16px 0`，12px / 16px；计数靠右。
- 圆角 4px；指示线与描边颜色 / 宽度过渡 150ms；`multiline` 时容器顶对齐。

## 行为与约束

- 受控 / 非受控：`modelValue` 为 `null`（默认）时非受控，`defaultValue` 只在挂载时读取；非 `null` 时受控，输入只发出事件，显示跟随父级回写。
- 事件顺序：输入 → `update:modelValue` → `input`；获焦 → `focus`；失焦 → `blur`；点击键盘确认按钮 → `confirm`（参数为当前输入值）。`disabled` 时不触发输入事件。
- 标签位置：`labelPosition` 未传入时，`outlined` 使用 `cutout`，`filled` 使用 `inside`。显式传入 `cutout` 对 `filled` 无效（按 `inside` 处理），显式传入 `inside` 对 `outlined` 则标签在容器内浮动、描边不留缺口。
- 标签浮起条件：获得焦点或已有输入值；`inside` / `cutout` 标签浮起时缩小并上移 8px。
- `placeholder` / `prefix` / `suffix` 的显示条件：没有标签、标签在上方，或标签已浮起。
- 聚焦：点击容器（或上方的标签文字）会向原生输入框请求聚焦（`focus` 属性）；组件不提供失焦、选区或光标位置 API。
- 错误与说明：`error` 只切换样式；`error-message` 仅在 `error` 为 `true` 时替换 `supporting-text`，并以 `alert` 角色输出。校验逻辑由调用方实现。
- 计数：`maxLength >= 0` 时显示 `已输入长度/上限`，并输出读屏文字「已输入 N 字，最多 M 字」。
- 无障碍：原生输入框 `aria-label` 依次取 `ariaLabel`、标签文字（含必填标记）、`placeholder`；输出 `aria-invalid`（`error`）与 `aria-required`（`required`）；标签文字与图标对读屏隐藏。
- 平台限制：启用 `virtualHost`；不使用 `page-container`。容器整体可点击以聚焦，最小高度 56px；`multiline` 使用原生 `textarea` 的 `auto-height`，`type` 仅对单行 `input` 生效。

## 主题

支持浅色与深色主题。颜色取自 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 的 `--md3e-color-*` token；在任意容器添加 `md3e-theme--dark` 即可切换该容器内组件的主题。`--md3e-text-field-*` 变量在组件根节点上由状态类（`--outlined`、`--focused`、`--error`、`--disabled` 等）赋值，祖先容器上的同名声明不会生效；需要自定义时，请用更高优先级的选择器作用于 `.md3e-text-field` 根节点。

## 已知限制

- 不内置校验规则，`required` 只提供视觉标记与 `aria-required`。
- 只提供请求聚焦，不提供失焦、光标位置、选区等方法，也没有 `readonly` 属性。
- `type` 对 `multiline` 无效；`password` 渲染为 `type="text"` 加 `password` 属性。
- 设置 `max-length` 后一定会显示计数，无法只限制不计数。
- 标签文字单行省略，过长时会被截断。
