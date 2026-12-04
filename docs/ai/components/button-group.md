---
family: button-group
title: ButtonGroup 按钮组
components:
  - name: Md3eButtonGroup
    source: src/md3e/button-group/ButtonGroup.vue
  - name: Md3eButtonGroupItem
    source: src/md3e/button-group/ButtonGroupItem.vue
demo: src/pages/button-group/index.vue
screenshot: docs/images/components/button-group.png
pageContainer: false
---

# ButtonGroup 按钮组

> `Md3eButtonGroup` 把若干 `Md3eButtonGroupItem` 排成一组：标准式用于并排操作，连接式等宽相连，并可作为单选或多选的切换组。

## 用途

`Md3eButtonGroup` 用于成组出现的操作或互斥 / 可多选的选项，例如快捷操作栏、时间范围切换、文件类型筛选。`Md3eButtonGroupItem` 内部渲染 `Md3eButton`，默认插槽放文案，`#icon` 放前缀图标；组上的尺寸、形状、外观和禁用状态会传给组内每个按钮。

## 导入

```vue
<script setup lang="ts">
import type { ButtonGroupSelectionChange, ButtonGroupSelectionMode, ButtonGroupValue, ButtonGroupVariant } from '../../md3e'
import { Md3eButtonGroup, Md3eButtonGroupItem } from '../../md3e'
</script>
```

`ButtonGroupValue` 为 `string | number`；`ButtonGroupSelectionChange` 为 `{ value: ButtonGroupValue, selected: boolean, values: ButtonGroupValue[] }`。`size`、`shape` 与按钮外观沿用 [`button`](./button.md) 的 `ButtonSize`、`ButtonShape`、`ButtonVariant`。

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)；示例页没有引用私有子组件或私有样式。

### 标准式操作组

来源：[`src/pages/button-group/index.vue`](../../../src/pages/button-group/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButtonGroup, Md3eButtonGroupItem } from '../../md3e'

const groupAction = ref('')
const groupActions = ['复制', '转发', '存档']
</script>

<template>
  <Md3eButtonGroup button-variant="tonal" aria-label="快捷操作" @action="groupAction = `已点按 ${$event}`">
    <Md3eButtonGroupItem v-for="item in groupActions" :key="item" :value="item">
      {{ item }}
    </Md3eButtonGroupItem>
  </Md3eButtonGroup>
  <text v-if="groupAction" class="component-demo__note">{{ groupAction }}</text>
</template>
```

### 连接式单选

来源：[`src/pages/button-group/index.vue`](../../../src/pages/button-group/index.vue)

```vue
<script setup lang="ts">
import type { ButtonGroupValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButtonGroup, Md3eButtonGroupItem } from '../../md3e'

const period = ref<ButtonGroupValue[]>(['week'])
const periods = [
  { value: 'day', label: '日' },
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
]
</script>

<template>
  <Md3eButtonGroup v-model="period" variant="connected" selection-mode="single" disallow-empty-selection aria-label="时间范围">
    <Md3eButtonGroupItem v-for="item in periods" :key="item.value" :value="item.value">
      {{ item.label }}
    </Md3eButtonGroupItem>
  </Md3eButtonGroup>
</template>
```

### 连接式多选

来源：[`src/pages/button-group/index.vue`](../../../src/pages/button-group/index.vue)

```vue
<script setup lang="ts">
import type { ButtonGroupValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButtonGroup, Md3eButtonGroupItem, Md3eIcon } from '../../md3e'

const filters = ref<ButtonGroupValue[]>(['photo'])
</script>

<template>
  <Md3eButtonGroup v-model="filters" variant="connected" shape="square" button-variant="tonal" selection-mode="multiple" aria-label="文件类型">
    <Md3eButtonGroupItem value="photo">
      <template #icon>
        <Md3eIcon name="image" :fill="filters.includes('photo')" />
      </template>
      图片
    </Md3eButtonGroupItem>
    <Md3eButtonGroupItem value="video">视频</Md3eButtonGroupItem>
    <Md3eButtonGroupItem value="audio" disabled>音频</Md3eButtonGroupItem>
  </Md3eButtonGroup>
</template>
```

图标通过 `filters.includes('photo')` 跟随选中状态填充；`音频` 一项单独禁用。

## 组件一览

| 组件                  | 源文件                                                                                            | 说明                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `Md3eButtonGroup`     | [`src/md3e/button-group/ButtonGroup.vue`](../../../src/md3e/button-group/ButtonGroup.vue)         | 公开组件，维护选中集合并 `provide` 上下文。样式见 [`button-group.css`](../../../src/md3e/button-group/button-group.css)              |
| `Md3eButtonGroupItem` | [`src/md3e/button-group/ButtonGroupItem.vue`](../../../src/md3e/button-group/ButtonGroupItem.vue) | 公开组件，`inject` 上下文并渲染 `Md3eButton`。样式见 [`button-group-item.css`](../../../src/md3e/button-group/button-group-item.css) |

父子通过 [`context.ts`](../../../src/md3e/button-group/context.ts) 的 `buttonGroupContextKey`（`Symbol('md3e-button-group')`）联动，接口为 `ButtonGroupContext`。

## API

### Md3eButtonGroup

#### Props

| 属性                     | 类型                                                            | 默认值       | 说明                                                                                          |
| ------------------------ | --------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------- |
| `variant`                | `ButtonGroupVariant` = `'standard' \| 'connected'`              | `'standard'` | `standard` 按内容宽度排列，按钮之间有间距；`connected` 占满一行、等宽相连，选中项显示为胶囊形 |
| `size`                   | `ButtonSize`                                                    | `'s'`        | 传给组内每个按钮                                                                              |
| `shape`                  | `ButtonShape`                                                   | `'round'`    | 传给组内每个按钮                                                                              |
| `buttonVariant`          | `ButtonVariant`                                                 | `'filled'`   | 组内按钮的默认外观；选择组中的 `text` 会回退为 `filled`                                       |
| `selectionMode`          | `ButtonGroupSelectionMode` = `'none' \| 'single' \| 'multiple'` | `'none'`     | `none` 为纯操作组，不维护选中；`single` 最多一项；`multiple` 可多项                           |
| `modelValue`             | `ButtonGroupValue[] \| null`                                    | `null`       | `v-model`，选中值数组。`null` / 省略时为非受控                                                |
| `defaultValue`           | `ButtonGroupValue[]`                                            | `() => []`   | 非受控模式的初始选中值，仅挂载时读取                                                          |
| `disallowEmptySelection` | `boolean`                                                       | —            | 阻止点按取消最后一个选中项。默认 `false`，未传入时为 `undefined`                              |
| `disabled`               | `boolean`                                                       | —            | 禁用整组。默认 `false`，未传入时为 `undefined`                                                |
| `ariaLabel`              | `string`                                                        | —            | 读屏标签。未传入时为 `undefined`                                                              |

#### Emits

| 事件                | 参数                                   | 触发时机                                                                                                                  |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `update:modelValue` | `(values: ButtonGroupValue[])`         | 用户点按导致选中集合变化时，最早发出                                                                                      |
| `selection-change`  | `(detail: ButtonGroupSelectionChange)` | 紧随 `update:modelValue`；`detail` 为 `{ value, selected, values }`，`selected` 为该项点按后的状态，`values` 为新选中数组 |
| `action`            | `(value: ButtonGroupValue)`            | 每次未禁用的点按最后发出，参数为点按项的 `value`；`none` 模式也会发出                                                     |

#### Slots

| 插槽      | 作用域参数 | 说明                       |
| --------- | ---------- | -------------------------- |
| `default` | —          | 放置 `Md3eButtonGroupItem` |

#### CSS 变量与尺寸

| 变量                                                                   | 作用                                        | 默认值 / 说明                                                                         |
| ---------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------- |
| `--md3e-button-group-gap`                                              | 按钮间距                                    | `12px`；`xs` 为 `18px`，`m` / `l` / `xl` 为 `8px`；`connected` 固定为 `2px`           |
| `--md3e-button-group-round`                                            | 连接式两端的外圆角                          | `20px`，随 `size` 变化                                                                |
| `--md3e-button-group-inner`                                            | 连接式相邻边的内圆角                        | `8px`，随 `size` 变化                                                                 |
| `--md3e-button-group-inner-pressed`                                    | 连接式按压时的内圆角                        | `4px`，随 `size` 变化                                                                 |
| `--md3e-button-group-outer`                                            | 连接式外端圆角（由 `Item` 派生）            | 等于 `--md3e-button-group-round`；`shape="square"` 时等于 `--md3e-button-group-inner` |
| `--md3e-button-group-start`、`--md3e-button-group-end`                 | 每个按钮的起始 / 结束圆角（由 `Item` 派生） | 相邻边为 `inner`；首项的起始边与末项的结束边为 `outer`                                |
| `--md3e-button-group-start-pressed`、`--md3e-button-group-end-pressed` | 按压时的起始 / 结束圆角（由 `Item` 派生）   | 相邻边为 `inner-pressed`；首末项的外端为 `outer`（或 `outer-pressed`）                |

| `size`      | 间距（`standard`） | 外圆角 | 内圆角 | 按压内圆角 |
| ----------- | ------------------ | ------ | ------ | ---------- |
| `xs`        | 18px               | 16px   | 8px    | 4px        |
| `s`（默认） | 12px               | 20px   | 8px    | 4px        |
| `m`         | 8px                | 28px   | 8px    | 4px        |
| `l`         | 8px                | 48px   | 16px   | 12px       |
| `xl`        | 8px                | 68px   | 20px   | 16px       |

连接式布局：`.md3e-button-group--connected` 为 `display: flex; width: 100%`，每个 `Item` 为 `flex: 1 0 0; min-width: 58px`，按钮宽度撑满 `Item`，文案单行省略。组内按钮的颜色、尺寸与触控区域见 [`button`](./button.md)。

### Md3eButtonGroupItem

#### Props

| 属性        | 类型               | 默认值    | 说明                                               |
| ----------- | ------------------ | --------- | -------------------------------------------------- |
| `value`     | `ButtonGroupValue` | —（必填） | 组内唯一的字符串或数字                             |
| `variant`   | `ButtonVariant`    | —         | 覆盖组上的 `buttonVariant`。未传入时为 `undefined` |
| `disabled`  | `boolean`          | —         | 单独禁用该项。默认 `false`，未传入时为 `undefined` |
| `ariaLabel` | `string`           | —         | 读屏标签。未传入时为 `undefined`，由按钮内容提供   |

#### Emits

| 事件  | 参数                                    | 触发时机                                  |
| ----- | --------------------------------------- | ----------------------------------------- |
| `tap` | `(event: WechatMiniprogram.TouchEvent)` | 该项被有效点按后发出，晚于组上的 `action` |

#### Slots

| 插槽      | 作用域参数 | 说明                                          |
| --------- | ---------- | --------------------------------------------- |
| `default` | —          | 按钮文案，转发给 `Md3eButton` 的默认插槽      |
| `icon`    | —          | 前缀图标，转发给 `Md3eButton` 的 `#icon` 插槽 |

#### CSS 变量与尺寸

`Item` 自身只有布局样式（`standard` 下 `flex: none` 且不换行，`connected` 下等宽），并按位置把上表的 `--md3e-button-group-start` / `-end` / `-start-pressed` / `-end-pressed` 写入内部按钮。颜色、圆角等变量见 `Md3eButtonGroup` 与 [`button`](./button.md)。

## 行为与约束

- 受控 / 非受控：`modelValue` 为 `null` 或省略时使用内部状态，`defaultValue` 仅在挂载时读取一次；受控模式等待父级回写后更新外观，外部修改绑定值不触发事件。
- 选中集合：读取时用 `Set` 去重；`single` 只取第一项，`none` 恒为空数组。`update:modelValue` 与 `selection-change` 携带同一个新数组，不会修改传入的数组。
- 值的比较是严格的：数字 `0` 与字符串 `'0'` 是不同选项。
- `disallow-empty-selection`：点按唯一的选中项时不发出 `update:modelValue` 与 `selection-change`，但仍发出 `action` 与 `Item` 的 `tap`。它只阻止用户取消，外部写入 `[]` 仍会清空。
- 事件顺序（选择组）：`update:modelValue` → `selection-change` → `action` → `Item` 的 `tap`；`none` 模式只有 `action` → `tap`。
- 禁用：组 `disabled` 时不发出任何事件；`Item` 单独 `disabled` 时同样不发出任何事件（含 `Item` 的 `tap`）。外部仍可更新值。
- 选择组中的按钮是 `Md3eButton` 的切换按钮：`single` / `multiple` 模式下 `selected` 为布尔值，`text` 外观回退为 `filled`；`none` 模式下为常规按钮。
- 无障碍：组的 `aria-role` 在 `single` 时为 `radiogroup`，其余为 `group`；`single` 模式下每个按钮为 `aria-role="radio"` 并输出 `aria-checked`，`multiple` 模式下输出 `aria-pressed`。
- `Item` 放在分组之外时回退为默认值（`size` `s`、`shape` `round`、`selectionMode` `none`、外观 `filled`），表现为只发出 `tap` 的普通按钮。
- 平台：两个组件均 `virtualHost: true`，不渲染额外宿主节点；触控区域来自 `Md3eButton`（高度至少 48px）；单位均为 `px`。连接式的两端圆角由 `:first-child` / `:last-child` 决定，分组内不要放置 `Md3eButtonGroupItem` 以外的子节点。

## 主题

- 组本身不消费颜色 token，按钮外观全部来自 `Md3eButton`（见 [`button`](./button.md)），变量定义于 [`src/md3e/theme.css`](../../../src/md3e/theme.css)；浅色挂在 `page` 与 `.md3e-theme--light`，深色挂在 `.md3e-theme--dark`。
- 在任意容器添加 `md3e-theme--dark` 即可切换该容器内按钮组的主题；ButtonGroup 示例页本身没有深色小节。
- 可覆盖的变量为「CSS 变量与尺寸」中的 `--md3e-button-group-*`。

## 已知限制

- `single` 模式下 `modelValue` 含多个值时只把第一项视为选中，下一次点按后发出的数组只含一项。
- `disallow-empty-selection` 不拦截外部写入的空数组。
- `Item` 的 `variant` 不能在选择组中生效为 `text`（会回退为 `filled`）。
