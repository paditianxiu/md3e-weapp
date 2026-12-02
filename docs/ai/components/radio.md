---
family: radio
title: Radio / RadioGroup 单选按钮
components:
  - name: Md3eRadioGroup
    source: src/md3e/radio/RadioGroup.vue
  - name: Md3eRadio
    source: src/md3e/radio/Radio.vue
demo: src/pages/radio/index.vue
screenshot: docs/images/components/radio.png
pageContainer: false
---

# Radio / RadioGroup 单选按钮

> 从一组互斥选项中选择一项的单选按钮组。

## 用途

`Md3eRadioGroup` 管理一个单值，组内每个 `Md3eRadio` 代表一个选项；点击整行标签即可选择，已选项再次点击仍保持选中。典型场景：通知偏好、配送方式等必须且只能选一项的设置。首页的 Radio / RadioGroup 页（`/pages/radio/index`）提供互斥选择、默认值、横向排列、禁用、只读、必选错误、标签插槽和深色主题示例。

## 导入

```vue
<script setup lang="ts">
import type { RadioOrientation, RadioValue } from '../../md3e'
import { Md3eRadio, Md3eRadioGroup } from '../../md3e'
</script>
```

## 组件一览

| 组件             | 源文件                                                                    | 说明                                                                                                                                          |
| ---------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eRadioGroup` | [`src/md3e/radio/RadioGroup.vue`](../../../src/md3e/radio/RadioGroup.vue) | 公开组件。管理选中值并通过上下文向组内 `Md3eRadio` 提供状态；样式 [`src/md3e/radio/radio-group.css`](../../../src/md3e/radio/radio-group.css) |
| `Md3eRadio`      | [`src/md3e/radio/Radio.vue`](../../../src/md3e/radio/Radio.vue)           | 公开组件。单个选项，必须放在 `Md3eRadioGroup` 内；样式 [`src/md3e/radio/radio.css`](../../../src/md3e/radio/radio.css)                        |

辅助文件：类型 [`src/md3e/radio/types.ts`](../../../src/md3e/radio/types.ts)（`RadioValue`、`RadioOrientation` 已从桶文件导出）；组上下文 [`src/md3e/radio/context.ts`](../../../src/md3e/radio/context.ts)（`RadioGroupContext`、`radioGroupContextKey`，未从桶文件导出）。

## API

### Md3eRadioGroup

#### Props

| 属性           | 类型                                               | 默认值       | 说明                                                                         |
| -------------- | -------------------------------------------------- | ------------ | ---------------------------------------------------------------------------- |
| `modelValue`   | `RadioValue \| null`                               | `null`       | 受控的单个 `string \| number` 值（`v-model`）。`null` 表示非受控，由组件管理 |
| `defaultValue` | `RadioValue \| null`                               | `null`       | 非受控模式的初始值，只在挂载时读取。`null` 表示无选择                        |
| `orientation`  | `RadioOrientation`（`'vertical' \| 'horizontal'`） | `'vertical'` | `vertical`：纵向整行；`horizontal`：横向换行                                 |
| `disabled`     | `boolean`                                          | —            | 禁用整组，保留当前选择。默认 `false`，未传入时为 `undefined`                 |
| `readOnly`     | `boolean`                                          | —            | 禁止用户修改选择，仍接受父级回写。默认 `false`，未传入时为 `undefined`       |
| `required`     | `boolean`                                          | —            | 标记必选，不会自动选择第一项。默认 `false`，未传入时为 `undefined`           |
| `invalid`      | `boolean`                                          | —            | 错误颜色及无障碍状态。默认 `false`，未传入时为 `undefined`                   |
| `ariaLabel`    | `string`                                           | —            | 分组的读屏名称。未传入时为 `undefined`                                       |

#### Emits

| 事件                | 参数                  | 触发时机                                  |
| ------------------- | --------------------- | ----------------------------------------- |
| `update:modelValue` | `(value: RadioValue)` | 用户选择新项时第一个触发，参数为新值      |
| `change`            | `(value: RadioValue)` | 紧随 `update:modelValue` 触发，参数为新值 |

#### Slots

| 插槽      | 作用域参数 | 说明             |
| --------- | ---------- | ---------------- |
| `default` | —          | 放置 `Md3eRadio` |

#### CSS 变量与尺寸

本组件不定义 `--md3e-*` 变量。布局取自 `radio-group.css`：

| 项                              | 取值                                                    |
| ------------------------------- | ------------------------------------------------------- |
| `.md3e-radio-group`             | `display: flex; flex-direction: column`                 |
| `.md3e-radio-group--horizontal` | `flex-flow: row wrap; gap: 0 16px; align-items: center` |

### Md3eRadio

#### Props

| 属性            | 类型                               | 默认值  | 说明                                                                                   |
| --------------- | ---------------------------------- | ------- | -------------------------------------------------------------------------------------- |
| `value`         | `RadioValue`（`string \| number`） | 必填    | 该项的值，应在组内唯一；与组值使用严格相等比较，数字 `0` 和字符串 `'0'` 是不同的值     |
| `disabled`      | `boolean`                          | —       | 禁用本项；与整组禁用同时生效。默认 `false`，未传入时为 `undefined`                     |
| `label`         | `string`                           | —       | 标签文本。默认插槽为空时的回退内容，同时是 `aria-label` 的回退。未传入时为 `undefined` |
| `labelPosition` | `'start' \| 'end'`                 | `'end'` | 标签位置：`end` 在圆环之后，`start` 在起始侧                                           |
| `ariaLabel`     | `string`                           | —       | 读屏名称。未传入时为 `undefined`，回退为 `label`                                       |

#### Emits

| 事件     | 参数                                    | 触发时机                                                                                              |
| -------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `change` | `(value: RadioValue)`                   | 该项引起选择变化时触发，参数为条目值；顺序在组的 `update:modelValue` / `change` 之后、本项 `tap` 之前 |
| `tap`    | `(event: WechatMiniprogram.TouchEvent)` | 可交互项每次点按都触发，包括点按已选项                                                                |

禁用或只读时两个事件均不触发。

#### Slots

| 插槽      | 作用域参数 | 说明                                                                                      |
| --------- | ---------- | ----------------------------------------------------------------------------------------- |
| `default` | —          | 覆盖标签内容（如两行文本）；未提供时显示 `label`。提供插槽或 `label` 任一时才渲染标签容器 |

#### CSS 变量与尺寸

变量定义于 [`src/md3e/radio/radio.css`](../../../src/md3e/radio/radio.css)。

| 变量                          | 作用                             | 默认值 / 说明                                                                                                                         |
| ----------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `--md3e-radio-color`          | 圆环、选中圆点与按压状态层的颜色 | `--md3e-color-on-surface-variant`；选中为 `--md3e-color-primary`；`invalid` 为 `--md3e-color-error`；禁用为 `--md3e-color-on-surface` |
| `--md3e-radio-spatial-easing` | 圆点缩放的弹性缓动曲线           | `cubic-bezier(0.18, 0.9, 0.3, 1.14)`                                                                                                  |

| 项                                 | 取值                                                                                                  |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 点击区域 `.md3e-radio__target`     | `48px × 48px`                                                                                         |
| 圆环 `.md3e-radio__ring`           | `20px`，`2px` 描边，位于点击区域偏移 `14px` 处                                                        |
| 选中圆点                           | `10px`（半径 5px，Compose 的 12 / 2 − 2 / 2），以 CSS 缩放显示 / 隐藏，过渡 300ms                     |
| 按压层 `.md3e-radio__state`        | `40px` 圆形，按压时不透明度 0.1                                                                       |
| 纵向选项行 `.md3e-radio--vertical` | `width: 100%`，`min-height: 56px`                                                                     |
| 文字                               | `16px / 24px`，字距 0.5px；与圆环间距 `4px`（`label-position="start"` 时置于起始侧并保持 `4px` 间距） |
| 禁用                               | 圆环（含圆点）不透明度 0.38，按压层隐藏，按钮背景保持透明                                             |

**设计出处**：尺寸和配色参考 `m3exp-web` 的 `RadioButton.tsx`、`radio-button.css` 及生成 tokens（`radio.css` 文件头注释）；圆点尺寸取自 Compose 的绘制值。本仓库其他组件（如 Menu）的文档与 [`CONVENTIONS.md`](../CONVENTIONS.md) 第 1 节将参考项目 `m3exp-web` 标注为「Kyra Labs / AndroidX Compose Material3，Apache-2.0」。Radio 源码文件本身不含许可证头；该标注提到的 `LICENSE` / `NOTICE` 文件在本仓库当前不存在（仅有与单选按钮无关的 `src/pages/components/loading-indicator/NOTICE`）。

## 行为与约束

- **受控 / 非受控**：`modelValue` 为 `null` 表示非受控模式，初始值取 `defaultValue`（只在挂载时读取）。`RadioGroup` 的 `v-model` 使用单值，不使用数组；受控时可传入不匹配任何选项的值（例如所有选项均非空时传入 `''`）清空选择。受控显示等待父级回写。
- **值比较**：使用严格相等，数字 `0` 是合法的选中值，且与字符串 `'0'` 不同。
- **事件规则**：用户选择新项时依次触发组的 `update:modelValue`、组的 `change`、该项的 `change`，最后是该项的 `tap`；参数均为新值 / 条目值。再次点击已选项不会取消选择，也不会触发任何 `change`（仍触发 `tap`）。外部修改值不触发选择事件，不同组各自独立。
- **嵌套与独立**：`Radio` 必须放在 `RadioGroup` 内，否则 `setup` 阶段抛出 `Md3eRadio must be inside Md3eRadioGroup`。嵌套分组中的条目使用最近一层分组，内层组不向外层组写入。
- **禁用与只读**：单项 `disabled` 与整组 `disabled` 同时生效（取「或」）；`readOnly` 时仍接受父级更新值。禁用或只读时条目不触发任何事件，也不产生按压反馈。
- **`required` / `invalid`**：是状态和外观标记，业务方负责校验；`required` 不会自动选择第一项。
- **按压反馈**：点击后按压层保持 105ms，变为禁用 / 只读、页面隐藏或卸载时清除。
- **无障碍**：组为 `radiogroup`，带 `aria-orientation`、`aria-label`、`aria-disabled` / `aria-readonly` / `aria-required` / `aria-invalid`；条目为 `radio`，带 `aria-checked` 及同样的状态属性；`aria-label` 回退为 `label`。没有可见标签时应提供 `aria-label`。
- **平台限制**：`virtualHost: true`；不使用 `page-container`。条目根节点是原生 `<button size="mini">`（`@tap.stop`），整个按钮和标签区域都能选择，点击区域 48px。交互适配微信原生按钮点按，不包含参考 Web 实现的 DOM 键盘导航与 HTML 表单提交；不依赖 Web 的 `@property` 或 `color-mix()`；`prefers-reduced-motion: reduce` 下禁用过渡。

## 示例（摘自示例页）

以下示例中的 `component-demo*` 类来自 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，页面私有样式随示例给出。

### 互斥单选

来源：[`src/pages/radio/index.vue`](../../../src/pages/radio/index.vue)

```vue
<script setup lang="ts">
import type { RadioValue } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eRadio, Md3eRadioGroup } from '../../md3e'

const notification = ref<RadioValue>('all')
const notificationOptions = [
  { value: 'all', label: '所有通知' },
  { value: 'important', label: '仅重要通知' },
  { value: 'none', label: '不接收通知' },
]
const notificationLabel = computed(() => notificationOptions.find(option => option.value === notification.value)?.label)
const changes = ref(0)
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">互斥单选</text>
    <Md3eRadioGroup v-model="notification" aria-label="通知偏好" @change="changes++">
      <Md3eRadio v-for="option in notificationOptions" :key="option.value" :value="option.value" :label="option.label" />
    </Md3eRadioGroup>
    <text class="component-demo__note">当前：{{ notificationLabel }} · 选择变更 {{ changes }} 次</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

### 默认值、独立分组与横向排列

来源：[`src/pages/radio/index.vue`](../../../src/pages/radio/index.vue)（合并「默认值与独立分组」与「横向排列」两节）

```vue
<script setup lang="ts">
import type { RadioValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eRadio, Md3eRadioGroup } from '../../md3e'

const defaultChoice = ref<RadioValue>('standard')
const size = ref<RadioValue>(0)
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">默认值与独立分组</text>
    <Md3eRadioGroup default-value="standard" aria-label="配送方式" @change="defaultChoice = $event">
      <Md3eRadio value="standard" label="标准配送" />
      <Md3eRadio value="express" label="加急配送" />
    </Md3eRadioGroup>
    <text class="component-demo__note">当前：{{ defaultChoice === 'standard' ? '标准配送' : '加急配送' }}。此组自行保存选择，不影响其他组。</text>
  </view>

  <view class="component-demo__section">
    <text class="component-demo__heading">横向排列</text>
    <Md3eRadioGroup v-model="size" orientation="horizontal" aria-label="字号">
      <Md3eRadio :value="0" label="小" />
      <Md3eRadio :value="1" label="中" />
      <Md3eRadio :value="2" label="大" />
    </Md3eRadioGroup>
    <text class="component-demo__note">当前数值：{{ size }}。数字 0 也可以作为选中值。</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

### 禁用与只读

来源：[`src/pages/radio/index.vue`](../../../src/pages/radio/index.vue)（「禁用与只读」节的前半部分）。用到的 `Md3eSwitch` 见 Switch 族文档。

```vue
<script setup lang="ts">
import type { RadioValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eRadio, Md3eRadioGroup, Md3eSwitch } from '../../md3e'

const disabled = ref(false)
const readOnly = ref(false)
const delivery = ref<RadioValue>('express')
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">禁用与只读</text>
    <view class="radio-demo__controls">
      <Md3eSwitch v-model="disabled" label="禁用整组" />
      <Md3eSwitch v-model="readOnly" label="整组只读" />
    </view>
    <Md3eRadioGroup v-model="delivery" :disabled="disabled" :read-only="readOnly" aria-label="物流服务">
      <Md3eRadio value="standard" label="普通快递" />
      <Md3eRadio value="express" label="次日达" />
      <Md3eRadio value="same-day" label="当日达（暂不可用）" disabled />
    </Md3eRadioGroup>
    <text class="component-demo__note">当前：{{ delivery === 'standard' ? '普通快递' : '次日达' }}</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.radio-demo__controls {
  display: flex;
  flex-direction: column;
}
</style>
```

### 标签位置与自定义内容

来源：[`src/pages/radio/index.vue`](../../../src/pages/radio/index.vue)（「标签与自定义内容」节的前半部分）

```vue
<script setup lang="ts">
import { Md3eRadio, Md3eRadioGroup } from '../../md3e'
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">标签与自定义内容</text>
    <Md3eRadioGroup default-value="details" aria-label="标签布局">
      <Md3eRadio value="start" label="标签在起始侧" label-position="start" />
      <Md3eRadio value="details" aria-label="每周精选，每周一发送摘要">
        <view class="radio-demo__custom-label">
          <text>每周精选</text>
          <text class="radio-demo__supporting">每周一发送摘要，点击此处也可以选择</text>
        </view>
      </Md3eRadio>
    </Md3eRadioGroup>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.radio-demo__custom-label {
  display: flex;
  flex-direction: column;
}

.radio-demo__supporting {
  font-size: 12px;
  line-height: 20px;
  color: var(--md3e-color-on-surface-variant);
}
</style>
```

示例页还包含「必选与错误提示」（`required` + `:invalid`）、无可见标签的横向选项组（仅 `aria-label`）与「深色主题」节。

## 主题

浅色与深色 token 定义在 [`src/md3e/theme.css`](../../../src/md3e/theme.css)（`page` / `.md3e-theme--light` 与 `.md3e-theme--dark`），由 [`src/app.vue`](../../../src/app.vue) 引入。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的主题；示例页的深色区块同时设置 `color: var(--md3e-color-on-surface)` 与 `background: var(--md3e-color-surface-container-low)`。可在单选按钮或其祖先容器上覆盖 `--md3e-radio-color`；组件颜色均通过 `--md3e-color-*` token 取自主题。

## 已知限制

- `Md3eRadio` 不能脱离 `Md3eRadioGroup` 使用；`value` 的唯一性由调用方保证，源码不校验。
- `required` / `invalid` 只是状态和外观标记，不做校验。
- 交互适配微信原生按钮点按，不包含参考 Web 实现的 DOM 键盘导航与 HTML 表单提交。

## 与旧文档的差异

- 旧 README Radio / RadioGroup 一节（第 593–633 行）的 API、事件规则与尺寸数据均与源码一致，本文全部保留。该节第 632 行只写明尺寸和配色参考 `m3exp-web`，未附许可标注；「Kyra Labs / AndroidX Compose Material3，Apache-2.0」的标注沿用本仓库其他组件（如 Menu）与 [`CONVENTIONS.md`](../CONVENTIONS.md) 第 1 节的统一写法。Radio 源码不含许可证头，本仓库当前不含 `LICENSE` / `NOTICE` 文件。
