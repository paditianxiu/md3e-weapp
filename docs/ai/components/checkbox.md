---
family: checkbox
title: Checkbox 复选框
components:
  - name: Md3eCheckbox
    source: src/md3e/checkbox/Checkbox.vue
demo: src/pages/checkbox/index.vue
screenshot: docs/images/components/checkbox.png
pageContainer: false
---

# Checkbox 复选框

> 支持选中、未选中与半选三种状态的复选框。

## 用途

`Md3eCheckbox` 用于选择一项或多项，并用半选状态表示「部分选中」（典型场景：列表的全选 / 子项联动、协议勾选、批量选择）。`v-model` 绑定布尔值，`v-model:indeterminate` 可单独控制半选。首页的 Checkbox 页（`/pages/checkbox/index`）包含选择状态、全选联动、错误、禁用、只读、标签与独立控件及深色主题示例。

## 导入

```vue
<script setup lang="ts">
import { Md3eCheckbox } from '../../md3e'
</script>
```

本组件族没有从桶文件导出的类型。

## 组件一览

| 组件           | 源文件                                                                      | 说明                                                                                           |
| -------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `Md3eCheckbox` | [`src/md3e/checkbox/Checkbox.vue`](../../../src/md3e/checkbox/Checkbox.vue) | 公开组件。样式位于 [`src/md3e/checkbox/checkbox.css`](../../../src/md3e/checkbox/checkbox.css) |

## API

### Md3eCheckbox

#### Props

| 属性                   | 类型               | 默认值  | 说明                                                                                  |
| ---------------------- | ------------------ | ------- | ------------------------------------------------------------------------------------- |
| `modelValue`           | `boolean \| null`  | `null`  | 受控选中值（`v-model`）。`null` 表示非受控，由组件维护内部状态                        |
| `defaultChecked`       | `boolean`          | `false` | 非受控模式的初始选中状态，仅在初始化时读取一次                                        |
| `indeterminate`        | `boolean \| null`  | `null`  | 受控半选状态（`v-model:indeterminate`）。`null` 表示非受控                            |
| `defaultIndeterminate` | `boolean`          | `false` | 非受控模式的初始半选状态，仅在初始化时读取一次                                        |
| `disabled`             | `boolean`          | —       | 禁用：优先使用禁用颜色并阻止交互。默认 `false`，未传入时为 `undefined`                |
| `readOnly`             | `boolean`          | —       | 只读：保留正常外观并阻止交互。默认 `false`，未传入时为 `undefined`                    |
| `invalid`              | `boolean`          | —       | 使用错误颜色，并提供 `aria-invalid`。不做校验。默认 `false`，未传入时为 `undefined`   |
| `required`             | `boolean`          | —       | 提供无障碍必填语义（`aria-required`）。不做校验。默认 `false`，未传入时为 `undefined` |
| `label`                | `string`           | —       | 整行可点击的文本。未传入时为 `undefined`，不渲染标签                                  |
| `labelPosition`        | `'start' \| 'end'` | `'end'` | 标签位置：`end` 在方框之后，`start` 在起始侧                                          |
| `ariaLabel`            | `string`           | —       | 读屏名称。未传入时为 `undefined`，回退为 `label`                                      |

#### Emits

| 事件                   | 参数                       | 触发时机                                           |
| ---------------------- | -------------------------- | -------------------------------------------------- |
| `update:indeterminate` | `(indeterminate: boolean)` | 用户切换时第一个触发，参数恒为 `false`（清除半选） |
| `update:modelValue`    | `(checked: boolean)`       | 第二个触发，参数为新的选中值                       |
| `change`               | `(checked: boolean)`       | 最后触发，参数为用户切换后的新值                   |

`disabled` 或 `readOnly` 时三个事件均不触发；外部修改 `modelValue` / `indeterminate` 也不触发事件。

#### Slots

| 插槽 | 作用域参数 | 说明                                         |
| ---- | ---------- | -------------------------------------------- |
| 无   | —          | 模板不含 `<slot>`，标签只能通过 `label` 提供 |

#### CSS 变量与尺寸

变量定义于 [`src/md3e/checkbox/checkbox.css`](../../../src/md3e/checkbox/checkbox.css)（文件头注明取自 `m3exp-web` Checkbox 的 styling-fix tokens）。

| 变量                             | 作用                   | 默认值 / 说明                                                                                                                                                     |
| -------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--md3e-checkbox-fill`           | 方框填充色             | `transparent`；选中为 `--md3e-color-primary`；`invalid` 且选中为 `--md3e-color-error`；禁用时 `transparent`，禁用且选中为 `--md3e-color-on-surface`               |
| `--md3e-checkbox-outline`        | 2px 描边颜色           | `--md3e-color-on-surface-variant`；选中为 `--md3e-color-primary`；`invalid` 为 `--md3e-color-error`；禁用为 `--md3e-color-on-surface`，禁用且选中为 `transparent` |
| `--md3e-checkbox-mark`           | 勾选标记颜色           | `--md3e-color-on-primary`；`invalid` 且选中为 `--md3e-color-on-error`；禁用为 `--md3e-color-surface`                                                              |
| `--md3e-checkbox-state`          | 按压状态层颜色         | `--md3e-color-primary`；`invalid` 为 `--md3e-color-error`                                                                                                         |
| `--md3e-checkbox-spatial-easing` | 勾选笔画形变的缓动曲线 | `cubic-bezier(0.18, 0.9, 0.3, 1.14)`                                                                                                                              |

| 项                                | 取值                                                                                                        |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 触控区域 `.md3e-checkbox__target` | `48px × 48px`；根元素 `min-height: 48px`                                                                    |
| 方框 `.md3e-checkbox__box`        | `18px × 18px`，`2px` 描边，圆角 `2px`，位于触控区域偏移 `15px` 处                                           |
| 勾选标记                          | 两段 `2px` 笔画，端点按 Compose `drawCheck` 的 (.25,.5) → (.4,.65) → (.75,.3) 缩放到 18px；半选为一条短横线 |
| 状态层 `.md3e-checkbox__state`    | `40px × 40px` 圆形，偏移 `4px`，按压时不透明度 0.1                                                          |
| 标签                              | 字号 `16px / 24px`；与方框间距 `16px`；`label-position="start"` 时置于起始侧并保持 `16px` 间距              |
| 禁用                              | 方框不透明度 0.38，状态层隐藏                                                                               |

## 行为与约束

- **受控 / 非受控**：`modelValue` 为 `null` 时是非受控模式，初始值取 `defaultChecked`；`indeterminate` 为 `null` 时半选状态非受控，初始值取 `defaultIndeterminate`。受控属性以父组件传入的值为准，组件不改动受控状态；`default*` 只在初始化时读取一次。
- **半选的优先级**：`indeterminate` 的显示优先于选中状态；只要选中或半选任一成立，方框即显示为填充态。新值按 `!checked` 计算，与半选无关：半选且未选中时点击后变为选中，半选且已选中时点击后变为未选中。
- **事件顺序**：点击先发出 `update:indeterminate(false)`，然后 `update:modelValue(next)`，最后 `change(next)`。
- **禁用与只读**：`disabled` 优先使用禁用颜色（覆盖选中与错误颜色）并阻止交互；`readOnly` 保留正常外观并阻止交互。两者都不触发事件。
- **`invalid` / `required`**：仅是外观与无障碍状态标记，业务方负责校验。
- **按压反馈**：点击后状态层保持 105ms（`md3e-checkbox--pressed`），变为禁用或只读时以及卸载时清除。
- **无障碍**：`aria-role="checkbox"`；`aria-checked` 为 `mixed`（半选）、`true` 或 `false`；`aria-label` 回退为 `label`，独立图形（无可见标签）时应提供 `aria-label`；禁用 / 只读 / 错误 / 必填分别映射为 `aria-disabled` / `aria-readonly` / `aria-invalid` / `aria-required`。
- **平台限制**：`virtualHost: true`；不使用 `page-container`。根节点是原生 `<button size="mini">`（`@tap.stop`），整个按钮与标签区域都可点击，触控区域 48px。勾选与半选使用小程序视图和 CSS 过渡绘制，支持现有浅色和深色主题；`prefers-reduced-motion: reduce` 下禁用过渡。表单值由 `v-model` 管理，不包含键盘导航与 HTML 表单提交。

## 示例（摘自示例页）

以下示例中的 `component-demo*` 类来自 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，页面私有样式随示例给出。

### 选择状态

来源：[`src/pages/checkbox/index.vue`](../../../src/pages/checkbox/index.vue)

```vue
<script setup lang="ts">
import { Md3eCheckbox } from '../../md3e'
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">选择状态</text>
    <view class="checkbox-demo__stack">
      <Md3eCheckbox label="未选中" />
      <Md3eCheckbox label="已选中" default-checked />
      <Md3eCheckbox label="半选" default-indeterminate />
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.checkbox-demo__stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
</style>
```

### 全选联动

来源：[`src/pages/checkbox/index.vue`](../../../src/pages/checkbox/index.vue)

```vue
<script setup lang="ts">
import { computed, ref } from 'wevu'
import { Md3eCheckbox } from '../../md3e'

const daily = ref(true)
const weekly = ref(false)
const all = computed(() => daily.value && weekly.value)
const some = computed(() => daily.value !== weekly.value)

function toggleAll(checked: boolean) {
  daily.value = checked
  weekly.value = checked
}
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">全选联动</text>
    <Md3eCheckbox
      :model-value="all"
      :indeterminate="some"
      label="接收邮件"
      @change="toggleAll"
    />
    <view class="checkbox-demo__children">
      <Md3eCheckbox v-model="daily" label="每日摘要" />
      <Md3eCheckbox v-model="weekly" label="每周精选" />
    </view>
    <text class="component-demo__note">{{ all ? '全部选中' : (some ? '部分选中' : '全部取消') }}</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.checkbox-demo__children {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-inline-start: 32px;
}
</style>
```

全选框完全受控：`:model-value` 与 `:indeterminate` 由子项推导，`@change` 回写两个子项。

### 错误提示

来源：[`src/pages/checkbox/index.vue`](../../../src/pages/checkbox/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eCheckbox } from '../../md3e'

const accepted = ref(false)
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">错误提示</text>
    <Md3eCheckbox v-model="accepted" :invalid="!accepted" required label="我已阅读并同意条款" />
    <text class="component-demo__note">{{ accepted ? '已同意条款' : '请先同意条款' }}</text>
    <Md3eCheckbox default-checked invalid label="已选中的错误状态" />
    <Md3eCheckbox default-indeterminate invalid label="半选的错误状态" />
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

### 标签位置与独立控件

来源：[`src/pages/checkbox/index.vue`](../../../src/pages/checkbox/index.vue)

```vue
<script setup lang="ts">
import { Md3eCheckbox } from '../../md3e'
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">标签与独立控件</text>
    <Md3eCheckbox label="标签在起始侧" label-position="start" />
    <view class="component-demo__row">
      <Md3eCheckbox aria-label="收藏" />
      <Md3eCheckbox aria-label="订阅" default-checked />
      <Md3eCheckbox aria-label="部分选择" default-indeterminate />
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

示例页还包含「禁用与只读」与「深色主题」两节，用法为 `disabled` / `read-only` 属性和容器上的 `md3e-theme--dark`。

## 主题

浅色与深色 token 定义在 [`src/md3e/theme.css`](../../../src/md3e/theme.css)（`page` / `.md3e-theme--light` 与 `.md3e-theme--dark`），由 [`src/app.vue`](../../../src/app.vue) 引入。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的主题；示例页的深色区块同时设置 `color: var(--md3e-color-on-surface)` 与 `background: var(--md3e-color-surface-container-low)`。可在复选框或其祖先容器上覆盖 `--md3e-checkbox-*` 变量；组件颜色均通过 `--md3e-color-*` token 取自主题。

## 已知限制

- 没有插槽，标签只能是纯文本；需要富文本标签时在组件外自行排版并用 `aria-label` 命名独立控件。
- `required` / `invalid` 只是状态和外观标记，不做校验。
- 交互适配微信原生按钮点按，不包含参考 Web 实现的键盘导航与 HTML 表单提交。
