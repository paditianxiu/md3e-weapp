---
family: chips
title: Chips 标签
components:
  - name: Md3eChipSet
    source: src/md3e/chip-set/ChipSet.vue
  - name: Md3eSuggestionChip
    source: src/md3e/suggestion-chip/SuggestionChip.vue
  - name: Md3eFilterChip
    source: src/md3e/filter-chip/FilterChip.vue
  - name: Md3eInputChip
    source: src/md3e/input-chip/InputChip.vue
  - name: Md3eInputChipGroup
    source: src/md3e/input-chip/InputChipGroup.vue
  - name: Md3eChipButton
    source: src/md3e/chip/ChipButton.vue
    internal: true
demo: src/pages/chips/index.vue
screenshot: docs/images/components/chips.png
pageContainer: false
---

# Chips 标签

> 建议回复、筛选条件，以及可选择、可移除的输入项标签组件族。

## 用途

Chips 以紧凑的标签形态承载三类交互：`Md3eSuggestionChip` 点按即触发动作（如快捷回复）；`Md3eFilterChip` 切换布尔选中态（如筛选条件）；`Md3eInputChip` 配合 `Md3eInputChipGroup` 按值单选、多选或仅移除（如收件人、标签）。`Md3eChipSet` 负责排布：默认自动换行，`single-line` 时使用原生横向滚动。首页的 Chips 页（`/pages/chips/index`）包含建议、筛选、Expressive 圆角、选择、移除、禁用与深色主题示例。辅助操作标签 `Md3eAssistChip` 见 [`assist-chip.md`](./assist-chip.md)，本文不重复其 API。

## 导入

```vue
<script setup lang="ts">
import type { ChipSelectionChange, ChipSelectionMode, ChipValue, ChipVariant } from '../../md3e'
import { Md3eChipSet, Md3eFilterChip, Md3eInputChip, Md3eInputChipGroup, Md3eSuggestionChip } from '../../md3e'
</script>
```

## 组件一览

| 组件                 | 源文件                                                                                                | 说明                                                                                                    |
| -------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `Md3eChipSet`        | [`src/md3e/chip-set/ChipSet.vue`](../../../src/md3e/chip-set/ChipSet.vue)                             | 公开组件。标签容器，默认自动换行，`single-line` 为原生横向滚动                                          |
| `Md3eSuggestionChip` | [`src/md3e/suggestion-chip/SuggestionChip.vue`](../../../src/md3e/suggestion-chip/SuggestionChip.vue) | 公开组件。建议标签，仅发出 `tap`，无选中态                                                              |
| `Md3eFilterChip`     | [`src/md3e/filter-chip/FilterChip.vue`](../../../src/md3e/filter-chip/FilterChip.vue)                 | 公开组件。筛选标签，布尔选中态，支持 `v-model`                                                          |
| `Md3eInputChip`      | [`src/md3e/input-chip/InputChip.vue`](../../../src/md3e/input-chip/InputChip.vue)                     | 公开组件。输入项标签，可独立使用或放入 `Md3eInputChipGroup`                                             |
| `Md3eInputChipGroup` | [`src/md3e/input-chip/InputChipGroup.vue`](../../../src/md3e/input-chip/InputChipGroup.vue)           | 公开组件。管理一组 `Md3eInputChip` 的选择状态与移除请求，内部渲染 `Md3eChipSet`                         |
| `Md3eChipButton`     | [`src/md3e/chip/ChipButton.vue`](../../../src/md3e/chip/ChipButton.vue)                               | 内部实现组件，不对外导出。`Md3eAssistChip`、`Md3eSuggestionChip`、`Md3eFilterChip` 共用的原生按钮渲染层 |

辅助文件：

- 类型 [`src/md3e/chip/types.ts`](../../../src/md3e/chip/types.ts)：`ChipVariant`、`ChipValue`、`ChipSelectionMode`、`ChipSelectionChange` 从桶文件导出；`ChipActionProps` 仅供 `Md3eAssistChip` 使用，未从桶文件导出。
- 按压状态 [`src/md3e/chip/use-chip-press.ts`](../../../src/md3e/chip/use-chip-press.ts)：`Md3eChipButton` 与 `Md3eInputChip` 共用。
- 共享样式 [`src/md3e/chip/chip.css`](../../../src/md3e/chip/chip.css)、[`src/md3e/chip-set/chip-set.css`](../../../src/md3e/chip-set/chip-set.css)。
- 组上下文 [`src/md3e/input-chip/context.ts`](../../../src/md3e/input-chip/context.ts)：`InputChipGroupContext` 与 `inputChipGroupContextKey`，未从桶文件导出。

## API

### Md3eChipSet

#### Props

| 属性         | 类型                      | 默认值 | 说明                                                                                                                          |
| ------------ | ------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `singleLine` | `boolean`                 | —      | 提供即为 `true`：改用原生 `scroll-view`（`scroll-x`，隐藏滚动条）单行横向滚动，不再换行。默认 `false`，未传入时为 `undefined` |
| `ariaLabel`  | `string`                  | —      | 分组的读屏名称（`aria-label`）。未传入时为 `undefined`                                                                        |
| `ariaRole`   | `'group' \| 'radiogroup'` | —      | 无障碍角色。未传入时为 `undefined`，渲染时回退为 `group`                                                                      |

#### Emits

无。

#### Slots

| 插槽      | 作用域参数 | 说明                                                                                         |
| --------- | ---------- | -------------------------------------------------------------------------------------------- |
| `default` | —          | 放置标签组件（`Md3eAssistChip`、`Md3eSuggestionChip`、`Md3eFilterChip`、`Md3eInputChip` 等） |

#### CSS 变量与尺寸

本组件不定义 `--md3e-*` 变量。关键布局取自 `chip-set.css`：

| 项                            | 取值                                                                              | 说明                                     |
| ----------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------- |
| `.md3e-chip-set`              | `display: flex; flex-wrap: wrap; gap: 0 8px; align-items: center; padding: 0 4px` | 默认布局：自动换行，子项水平间距 8px     |
| `.md3e-chip-set-scroll`       | `width: 100%; white-space: nowrap`                                                | `single-line` 时外层原生 `scroll-view`   |
| `.md3e-chip-set--single-line` | `display: inline-flex; flex-wrap: nowrap; min-width: 100%`                        | `single-line` 时内层容器，宽度随内容增长 |

### Md3eSuggestionChip

#### Props

| 属性        | 类型                                    | 默认值   | 说明                                                                                                   |
| ----------- | --------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `variant`   | `ChipVariant`（`'flat' \| 'elevated'`） | `'flat'` | `flat`：透明容器 + 1px `outline-variant` 描边；`elevated`：`surface-container-low` 容器 + 阴影，无描边 |
| `icon`      | `IconName`                              | —        | 前缀图标名称（`Md3eIcon`，18px）。未传入时为 `undefined`，不渲染前缀区域                               |
| `disabled`  | `boolean`                               | —        | 禁用：原生按钮 `disabled`，不触发 `tap`，使用禁用配色。默认 `false`，未传入时为 `undefined`            |
| `label`     | `string`                                | —        | 标签文本。作为默认插槽为空时的回退内容，同时是 `aria-label` 的回退。未传入时为 `undefined`             |
| `ariaLabel` | `string`                                | —        | 读屏名称。未传入时为 `undefined`，回退为 `label`                                                       |

#### Emits

| 事件  | 参数                                    | 触发时机                             |
| ----- | --------------------------------------- | ------------------------------------ |
| `tap` | `(event: WechatMiniprogram.TouchEvent)` | 未禁用时点按标签；载荷为微信触摸事件 |

#### Slots

| 插槽      | 作用域参数 | 说明                           |
| --------- | ---------- | ------------------------------ |
| `default` | —          | 标签内容；未提供时显示 `label` |

#### CSS 变量与尺寸

以下变量定义于 [`src/md3e/chip/chip.css`](../../../src/md3e/chip/chip.css)，由 `Md3eAssistChip`、`Md3eSuggestionChip`、`Md3eFilterChip`（经 `Md3eChipButton`）与 `Md3eInputChip` 共用。表中「默认」列为 `Md3eSuggestionChip` 在 `flat` 变体下的取值。

| 变量                                               | 作用                           | 默认值 / 说明                                                                                                                        |
| -------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `--md3e-chip-container`                            | 可见容器的背景色               | `transparent`；`elevated` 为 `--md3e-color-surface-container-low`；选中为 `--md3e-color-secondary-container`；禁用时为 `transparent` |
| `--md3e-chip-outline`                              | 描边颜色                       | `--md3e-color-outline-variant`；禁用时为 `--md3e-color-on-surface`                                                                   |
| `--md3e-chip-outline-width`                        | 描边宽度                       | `1px`；`elevated` 与选中时为 `0px`                                                                                                   |
| `--md3e-chip-label`                                | 标签文字颜色                   | `--md3e-color-on-surface-variant`；assist 种类为 `--md3e-color-on-surface`；选中为 `--md3e-color-on-secondary-container`             |
| `--md3e-chip-leading`                              | 前缀图标（含 Filter 勾号）颜色 | `--md3e-color-primary`；`expressive` 时为 `--md3e-color-on-surface-variant`                                                          |
| `--md3e-chip-trailing`                             | 后缀图标颜色                   | `--md3e-color-on-surface-variant`；assist 种类为 `--md3e-color-primary`；选中为 `--md3e-color-on-secondary-container`                |
| `--md3e-chip-state`                                | 按压状态层颜色                 | `--md3e-color-on-surface`；选中为 `--md3e-color-on-secondary-container`                                                              |
| `--md3e-chip-radius`                               | 可见表面圆角                   | `8px`；`expressive` 时默认 `12px`、选中 `16px`、按压 `8px`                                                                           |
| `--md3e-chip-label-start`、`--md3e-chip-label-end` | 标签前、后的内边距             | 均为 `8px`；`expressive` 且有前缀 / 后缀图标时对应一侧为 `4px`                                                                       |
| `--md3e-chip-shadow`                               | 可见容器阴影                   | `none`；`elevated` 为 `0 1px 3px rgb(0 0 0 / 30%), 0 1px 2px rgb(0 0 0 / 15%)`                                                       |
| `--md3e-chip-spatial-easing`                       | 圆角与前缀区域形变的缓动曲线   | `cubic-bezier(0.18, 0.9, 0.3, 1.14)`                                                                                                 |

关键尺寸（`chip.css` 文件头注明改编自 `m3exp-web` 的 chip tokens）：

| 项               | 取值                                                                          |
| ---------------- | ----------------------------------------------------------------------------- |
| 触控区域         | 根元素 `min-height: 48px`，`padding: 0 8px`                                   |
| 可见表面与状态层 | `.md3e-chip__surface`、`.md3e-chip__state` 绝对定位 `inset: 8px 0`，即高 32px |
| 文字             | `14px / 20px`，字重 500，字距 0.1px，单行省略                                 |
| 图标             | 前缀、勾号、后缀均为 18px；前缀区域在 0 与 18px 之间过渡                      |
| 按压状态层       | `--md3e-chip-state` 颜色，不透明度 0.1                                        |

### Md3eFilterChip

#### Props

| 属性              | 类型                                    | 默认值   | 说明                                                                                                       |
| ----------------- | --------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------- |
| `modelValue`      | `boolean \| null`                       | `null`   | 受控选中值（`v-model`）。`null` 表示非受控，由组件维护内部状态                                             |
| `defaultSelected` | `boolean`                               | `false`  | 非受控模式的初始选中状态，仅在初始化时读取一次                                                             |
| `variant`         | `ChipVariant`（`'flat' \| 'elevated'`） | `'flat'` | 外观，取值含义同 `Md3eSuggestionChip`                                                                      |
| `expressive`      | `boolean`                               | —        | 启用 Expressive 圆角变化：未选中 12px、选中 16px（胶囊形）、按压 8px。默认 `false`，未传入时为 `undefined` |
| `leadingIcon`     | `IconName`                              | —        | 前缀图标。选中后显示勾号并替换该图标。未传入时为 `undefined`                                               |
| `trailingIcon`    | `IconName`                              | —        | 后缀图标（如下拉箭头）。未传入时为 `undefined`                                                             |
| `disabled`        | `boolean`                               | —        | 禁用：阻止交互与全部事件，使用禁用配色。默认 `false`，未传入时为 `undefined`                               |
| `readOnly`        | `boolean`                               | —        | 只读：阻止交互与全部事件，外观保持正常。默认 `false`，未传入时为 `undefined`                               |
| `label`           | `string`                                | —        | 标签文本（插槽回退、`aria-label` 回退）。未传入时为 `undefined`                                            |
| `ariaLabel`       | `string`                                | —        | 读屏名称。未传入时为 `undefined`，回退为 `label`                                                           |

#### Emits

| 事件                | 参数                                    | 触发时机                                      |
| ------------------- | --------------------------------------- | --------------------------------------------- |
| `update:modelValue` | `(selected: boolean)`                   | 用户点按后第一个触发，参数为新的选中状态      |
| `change`            | `(selected: boolean)`                   | 紧随 `update:modelValue` 触发，参数为新布尔值 |
| `tap`               | `(event: WechatMiniprogram.TouchEvent)` | 最后触发，载荷为微信触摸事件                  |

`disabled` 或 `readOnly` 时三个事件均不触发。

#### Slots

| 插槽      | 作用域参数 | 说明                           |
| --------- | ---------- | ------------------------------ |
| `default` | —          | 标签内容；未提供时显示 `label` |

#### CSS 变量与尺寸

共用上一节的 `--md3e-chip-*` 变量，下表为 `Md3eFilterChip` 各状态下的取值（`chip.css`）：

| 状态                       | 容器                                                  | 描边                                  | 标签 / 后缀图标 / 状态层                                   | 前缀（含勾号）              | 圆角 |
| -------------------------- | ----------------------------------------------------- | ------------------------------------- | ---------------------------------------------------------- | --------------------------- | ---- |
| 默认（`flat`）             | `transparent`                                         | 1px `outline-variant`                 | `on-surface-variant` / `on-surface-variant` / `on-surface` | `primary`                   | 8px  |
| `elevated`                 | `surface-container-low`，带阴影                       | 0                                     | 同默认                                                     | 同默认                      | 8px  |
| 选中                       | `secondary-container`                                 | 0                                     | `on-secondary-container` ×3                                | `on-secondary-container`    | 8px  |
| `expressive`（未选中）     | `transparent`                                         | 1px `outline-variant`                 | 同默认                                                     | `on-surface-variant`        | 12px |
| `expressive` 选中          | `secondary-container`                                 | 0                                     | `on-secondary-container` ×3                                | `on-secondary-container`    | 16px |
| `expressive` 触摸中 / 按压 | 同当前状态                                            | 同当前状态                            | 同当前状态                                                 | 同当前状态                  | 8px  |
| 禁用（未选中）             | `transparent`                                         | 1px `on-surface`，描边层不透明度 0.12 | 取值不改写，整体不透明度 0.38                              | `on-surface`，不透明度 0.38 | 8px  |
| 禁用且选中或 `elevated`    | `transparent`，容器层改绘 `on-surface`、不透明度 0.12 | 0                                     | 同上                                                       | 同上                        | 8px  |

表中颜色名均为对应的 `--md3e-color-*` token。尺寸与 `Md3eSuggestionChip` 一致。

### Md3eInputChip

#### Props

| 属性              | 类型                              | 默认值  | 说明                                                                                                                                 |
| ----------------- | --------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `value`           | `ChipValue`（`string \| number`） | 必填    | 组内识别本项的值，应在组内唯一；比较使用严格相等，数字 `1` 与字符串 `'1'` 是不同的值。源码不校验重复值，重复的值会共享选中与禁用状态 |
| `modelValue`      | `boolean \| null`                 | `null`  | 独立使用时的受控选中值（`v-model`）。位于组内时选中状态由组决定，此属性不参与                                                        |
| `defaultSelected` | `boolean`                         | `false` | 独立使用时的初始选中状态                                                                                                             |
| `label`           | `string`                          | —       | 标签文本（插槽回退、`aria-label` 回退之一）。未传入时为 `undefined`                                                                  |
| `leadingIcon`     | `IconName`                        | —       | 前缀图标。提供 `avatar` 或 `avatarText` 时不渲染。未传入时为 `undefined`                                                             |
| `avatar`          | `string`                          | —       | 头像图片地址，优先于 `avatarText`。未传入时为 `undefined`                                                                            |
| `avatarText`      | `string`                          | —       | 头像文字，显示在 24px 圆形色块中。未传入时为 `undefined`                                                                             |
| `disabled`        | `boolean`                         | —       | 禁用本项。位于组内时与组的禁用状态取「或」，始终生效。默认 `false`，未传入时为 `undefined`                                           |
| `readOnly`        | `boolean`                         | —       | 只读本项。位于组内时与组的只读状态取「或」，始终生效。默认 `false`，未传入时为 `undefined`                                           |
| `expressive`      | `boolean \| null`                 | `null`  | `null`（默认）时继承组的 `expressive`，不在组内时为 `false`；显式传入 `true` / `false` 可覆盖组设置                                  |
| `removable`       | `boolean \| null`                 | `null`  | `null`（默认）时继承组的 `removable`，不在组内时为 `false`；为 `true` 时渲染独立的移除按钮                                           |
| `removeLabel`     | `string`                          | —       | 移除按钮的读屏名称。未传入时为 `` `移除 ${accessibleLabel}` ``（中文「移除 」前缀）                                                  |
| `ariaLabel`       | `string`                          | —       | 读屏名称。回退顺序：`ariaLabel` → `label` → `String(value)`。未传入时为 `undefined`                                                  |

#### Emits

| 事件                | 参数                                    | 触发时机                                                                                                                 |
| ------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `update:modelValue` | `(selected: boolean)`                   | 选择状态变化时第一个触发；仅在独立使用且 `modelValue` 为 `null` 时同步更新内部状态                                       |
| `change`            | `(selected: boolean)`                   | 选择状态变化时紧随 `update:modelValue` 触发                                                                              |
| `tap`               | `(event: WechatMiniprogram.TouchEvent)` | 可交互时每次点按主体都触发，包括未改变选择的点按（如组为 `selection-mode="none"`，或被 `disallow-empty-selection` 阻止） |
| `remove`            | `(value: ChipValue)`                    | 可交互且 `removable` 时点按移除按钮，参数为本项 `value`。位于组内时，组同时发出 `remove([value])`                        |

禁用或只读时四个事件均不触发。移除按钮使用 `@tap.stop`，不会触发主体的选择与 `tap`。

#### Slots

| 插槽      | 作用域参数 | 说明                                                                             |
| --------- | ---------- | -------------------------------------------------------------------------------- |
| `default` | —          | 主体按钮内的标签内容；未提供时显示 `label`。头像、前缀图标与移除按钮不受插槽影响 |

#### CSS 变量与尺寸

共用 `--md3e-chip-*` 变量；选中、禁用态的取值与 `Md3eFilterChip` 相同。`chip.css` 中 Input 专属的规则：

| 项                             | 取值                                                                                                      | 说明                                                                        |
| ------------------------------ | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `--md3e-chip-leading`          | 未选中 `--md3e-color-on-surface-variant`；选中 `--md3e-color-primary`                                     | 不随 `expressive` 改变                                                      |
| 根元素 `padding-inline`        | `4px`；有前缀图标（非头像）时起始侧 `8px`；有移除按钮时末侧 `8px`                                         | `.md3e-chip--input`                                                         |
| 头像 `.md3e-chip__avatar`      | 24px 圆形；背景 `--md3e-color-primary-container`；文字 `--md3e-color-on-primary-container`，`12px`        | 图片以 `mode="aspectFill"` 填充 24px                                        |
| 主体按钮 `.md3e-chip__primary` | `min-height: 48px`；`flex: 0 1 auto`；`max-width: 100%`                                                   | 承载头像 / 前缀图标 / 标签                                                  |
| 移除按钮 `.md3e-chip__remove`  | `48px × 48px`（`flex: 0 0 48px`）；`margin-inline: -15px`；图标 `close` 18px，颜色 `--md3e-chip-trailing` | 按压时 `::before` 绘制 32px 圆形状态层（`--md3e-chip-state`，不透明度 0.1） |

### Md3eInputChipGroup

#### Props

| 属性                     | 类型                                                      | 默认值               | 说明                                                                                                                                           |
| ------------------------ | --------------------------------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue`             | `ChipValue[] \| null`                                     | `null`               | 受控选中值数组（`v-model`）。`null` 表示非受控，由组件维护内部状态                                                                             |
| `defaultValue`           | `ChipValue[]`                                             | `() => []`（空数组） | 非受控模式的初始选中值，仅在初始化时读取一次                                                                                                   |
| `selectionMode`          | `ChipSelectionMode`（`'none' \| 'single' \| 'multiple'`） | `'none'`             | `none`：点击只发出 `action`，组件不发出 `update:modelValue` / `selection-change`，内部选中值恒为空数组；`single`：最多一个值；`multiple`：多选 |
| `disallowEmptySelection` | `boolean`                                                 | —                    | 阻止点按取消最后一个选中项（仅选择模式生效）。父组件仍可主动更新或移除它。默认 `false`，未传入时为 `undefined`                                 |
| `disabledValues`         | `ChipValue[]`                                             | `() => []`（空数组） | 组内被禁用的值                                                                                                                                 |
| `disabled`               | `boolean`                                                 | —                    | 禁用整组。与 `disabledValues`、单项 `disabled` 取「或」，单项无法覆盖。默认 `false`，未传入时为 `undefined`                                    |
| `readOnly`               | `boolean`                                                 | —                    | 整组只读。与单项 `readOnly` 取「或」，单项无法覆盖。默认 `false`，未传入时为 `undefined`                                                       |
| `expressive`             | `boolean`                                                 | —                    | 组内 `Md3eInputChip` 未显式传入 `expressive` 时采用。默认 `false`，未传入时为 `undefined`                                                      |
| `removable`              | `boolean`                                                 | —                    | 组内 `Md3eInputChip` 未显式传入 `removable` 时采用。默认 `false`，未传入时为 `undefined`                                                       |
| `singleLine`             | `boolean`                                                 | —                    | 透传给内部 `Md3eChipSet` 的 `single-line`。默认 `false`，未传入时为 `undefined`                                                                |
| `ariaLabel`              | `string`                                                  | —                    | 透传给内部 `Md3eChipSet` 的 `aria-label`。未传入时为 `undefined`                                                                               |

#### Emits

| 事件                | 参数                            | 触发时机                                                                                                                               |
| ------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `update:modelValue` | `(values: ChipValue[])`         | 选择变化时第一个触发，参数为新的完整选中值数组                                                                                         |
| `selection-change`  | `(detail: ChipSelectionChange)` | 紧随 `update:modelValue` 触发。`detail` 为 `{ value, selected, values }`：被点按项的值、它新的选中状态、新的完整数组                   |
| `action`            | `(value: ChipValue)`            | 每次可交互点按都触发，参数为被点按项的值。`selection-mode="none"` 时是唯一的语义事件；被 `disallow-empty-selection` 阻止的点按也会触发 |
| `remove`            | `(values: ChipValue[])`         | 可交互且该项可移除时点按移除按钮，参数为仅含该项 `value` 的数组。移除只是请求，父组件负责过滤列表并清理选中值                          |

整组禁用或只读时四个事件均不触发。

#### Slots

| 插槽      | 作用域参数 | 说明                                                             |
| --------- | ---------- | ---------------------------------------------------------------- |
| `default` | —          | 放置 `Md3eInputChip`。组本身不渲染标签列表，`v-for` 由父组件完成 |

#### CSS 变量与尺寸

本组件不含样式，也不定义变量；布局来自内部 `Md3eChipSet`（见上文）。无障碍角色：`selection-mode="single"` 时为 `radiogroup`，其余为 `group`。

### Md3eChipButton

内部实现组件，仅供 `Md3eAssistChip`、`Md3eSuggestionChip`、`Md3eFilterChip` 使用，不对外导出。

#### Props

| 属性           | 类型                                   | 默认值     | 说明                                                                                    |
| -------------- | -------------------------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `kind`         | `'assist' \| 'suggestion' \| 'filter'` | `'assist'` | 决定样式修饰类与无障碍角色：`filter` 为 `checkbox` 并带 `aria-checked`，其余为 `button` |
| `variant`      | `ChipVariant`                          | `'flat'`   | 外观                                                                                    |
| `selected`     | `boolean`                              | —          | 选中态。默认 `false`，未传入时为 `undefined`                                            |
| `expressive`   | `boolean`                              | —          | Expressive 圆角变化。默认 `false`，未传入时为 `undefined`                               |
| `disabled`     | `boolean`                              | —          | 禁用。默认 `false`，未传入时为 `undefined`                                              |
| `readOnly`     | `boolean`                              | —          | 只读（仅 `Md3eFilterChip` 透传）。默认 `false`，未传入时为 `undefined`                  |
| `label`        | `string`                               | —          | 标签回退文本。未传入时为 `undefined`                                                    |
| `leadingIcon`  | `IconName`                             | —          | 前缀图标。未传入时为 `undefined`                                                        |
| `trailingIcon` | `IconName`                             | —          | 后缀图标。未传入时为 `undefined`                                                        |
| `ariaLabel`    | `string`                               | —          | 读屏名称，回退为 `label`。未传入时为 `undefined`                                        |

#### Emits

| 事件  | 参数                                    | 触发时机             |
| ----- | --------------------------------------- | -------------------- |
| `tap` | `(event: WechatMiniprogram.TouchEvent)` | 未禁用且非只读时点按 |

#### Slots

| 插槽      | 作用域参数 | 说明                           |
| --------- | ---------- | ------------------------------ |
| `default` | —          | 标签内容；未提供时显示 `label` |

#### CSS 变量与尺寸

即上文 `Md3eSuggestionChip` 一节的共享变量表与尺寸。

## 行为与约束

- **受控 / 非受控**：`Md3eFilterChip` 与独立使用的 `Md3eInputChip` 的 `modelValue` 为 `null` 时是非受控模式，初始值取 `defaultSelected`；`Md3eInputChipGroup` 的 `modelValue` 为 `null` 时初始值取 `defaultValue`。受控模式下组件不改动内部状态，显示以父组件回写为准。`default*` 属性只在初始化时读取一次。
- **组的选择规则**：`single` 模式下 `v-model` 最多保留一个值（多余值被截断），`multiple` 模式保留全部；两种模式都会去重。`none` 模式下 `v-model` 不参与，点击只触发 `@action(value)`。点按已选中的项会取消选择，除非它是唯一选中项且启用了 `disallow-empty-selection`，此时组只发出 `action`、单项只发出 `tap`，选择不变。
- **组与单项的优先级**：组内 `Md3eInputChip` 的选择状态由组控制；组上的 `expressive` 和 `removable` 可以被单项显式覆盖，组上的 `disabled` 和 `read-only` 始终生效。
- **事件顺序**：`Md3eFilterChip` 为 `update:modelValue` → `change` → `tap`；选择组为 `update:modelValue` → `selection-change` → `action`；独立 `Md3eInputChip` 为 `update:modelValue` → `change` → `tap`。外部修改绑定值不会触发任何事件。
- **移除**：移除按钮独立处理点击，不会触发标签选择；`removable` 默认关闭。`@remove` 只发出请求，列表由父组件更新。
- **禁用与只读**：`disabled` 使用禁用配色（容器与描边层 12%、内容 38% 不透明度）并阻止交互；`readOnly` 阻止交互与事件但外观不变。两者在原生按钮上分别体现为 `disabled` 属性与 `aria-readonly`。
- **按压反馈**：`Md3eChipButton` 与 `Md3eInputChip` 主体通过 `useChipPress` 维护 `md3e-chip--pressed`（`touchstart` 置位，`touchend` 后保留 105ms，`touchcancel`、变为禁用 / 只读或卸载时清除）；`Md3eInputChip` 移除按钮的按压态由原生 `hover-class` 驱动。
- **无障碍**：`aria-role` 为 `button`（Assist / Suggestion）、`checkbox`（Filter，带 `aria-checked`）；`Md3eInputChip` 主体按组模式为 `button` / `radio` / `checkbox`，可选中时带 `aria-checked`；`aria-label` 回退为 `label`（`Md3eInputChip` 再回退为 `String(value)`）；`Md3eChipSet` 默认 `group`，可传 `aria-role="radiogroup"`。插槽放入非文本内容时请显式提供 `aria-label`。
- **平台限制**：全部组件 `virtualHost: true`；不使用 `page-container`。`Md3eChipButton` 根节点是原生 `<button size="mini">`（48px 触控区域）；`Md3eInputChip` 根节点是 `view`，内含最多两个原生按钮（主体、移除）。`single-line` 依赖原生 `scroll-view` 处理横向滚动。小程序通过原生按钮和滚动组件处理触摸操作，表单值由绑定状态管理，不含 Web 实现的键盘导航。

## 示例（摘自示例页）

以下示例中的 `component-demo*` 类来自 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，页面私有样式随示例给出。

### 建议回复（SuggestionChip）

来源：[`src/pages/chips/index.vue`](../../../src/pages/chips/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eChipSet, Md3eSuggestionChip } from '../../md3e'

const reply = ref('还未选择回复')
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">SuggestionChip</text>
    <Md3eChipSet aria-label="建议回复">
      <Md3eSuggestionChip @tap="reply = '好的，没问题'">好的，没问题</Md3eSuggestionChip>
      <Md3eSuggestionChip variant="elevated" icon="chat" @tap="reply = '稍后回复你'">稍后回复你</Md3eSuggestionChip>
      <Md3eSuggestionChip icon="lightbulb" disabled>暂不可用</Md3eSuggestionChip>
    </Md3eChipSet>
    <text class="component-demo__note">{{ reply }}</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

### 筛选与 Expressive 圆角（FilterChip）

来源：[`src/pages/chips/index.vue`](../../../src/pages/chips/index.vue)（合并「FilterChip」与「Expressive 圆角变化」两节）

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eChipSet, Md3eFilterChip } from '../../md3e'

const vegetarian = ref(false)
const saved = ref(true)
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">FilterChip</text>
    <Md3eChipSet aria-label="筛选条件">
      <Md3eFilterChip v-model="vegetarian">素食</Md3eFilterChip>
      <Md3eFilterChip v-model="saved" leading-icon="bookmark">已收藏</Md3eFilterChip>
      <Md3eFilterChip trailing-icon="arrow_drop_down">更多条件</Md3eFilterChip>
      <Md3eFilterChip variant="elevated" leading-icon="home">附近</Md3eFilterChip>
    </Md3eChipSet>
    <text class="component-demo__note">素食{{ vegetarian ? '已选择' : '未选择' }}，收藏{{ saved ? '已选择' : '未选择' }}</text>
  </view>

  <view class="component-demo__section">
    <text class="component-demo__heading">Expressive 圆角变化</text>
    <Md3eChipSet aria-label="Expressive 筛选">
      <Md3eFilterChip expressive>默认</Md3eFilterChip>
      <Md3eFilterChip expressive default-selected>已选择</Md3eFilterChip>
      <Md3eFilterChip expressive leading-icon="home" trailing-icon="expand_more">位置</Md3eFilterChip>
      <Md3eFilterChip expressive variant="elevated" leading-icon="favorite">偏好</Md3eFilterChip>
    </Md3eChipSet>
    <text class="component-demo__note">默认 12px 圆角，选中为胶囊形，按压时变为 8px 圆角。</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

未绑定 `v-model` 的 `Md3eFilterChip` 使用内部状态。

### 多选并可移除的收件人（InputChipGroup）

来源：[`src/pages/chips/index.vue`](../../../src/pages/chips/index.vue)。用到的 `Md3eButton` 见 Button 族文档。

```vue
<script setup lang="ts">
import type { ChipValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eInputChip, Md3eInputChipGroup } from '../../md3e'

const people = ref([
  { id: 'ada', name: 'Ada Lovelace', initials: 'AL' },
  { id: 'grace', name: 'Grace Hopper', initials: 'GH' },
  { id: 'alan', name: 'Alan Turing', initials: 'AT' },
])
const selectedPeople = ref<ChipValue[]>(['ada'])
const removed = ref('')

function removePeople(values: ChipValue[]) {
  removed.value = people.value.filter(person => values.includes(person.id)).map(person => person.name).join('、')
  people.value = people.value.filter(person => !values.includes(person.id))
  selectedPeople.value = selectedPeople.value.filter(value => !values.includes(value))
}

function resetPeople() {
  people.value = [
    { id: 'ada', name: 'Ada Lovelace', initials: 'AL' },
    { id: 'grace', name: 'Grace Hopper', initials: 'GH' },
    { id: 'alan', name: 'Alan Turing', initials: 'AT' },
  ]
  selectedPeople.value = ['ada']
  removed.value = ''
}
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">InputChip 与 InputChipGroup</text>
    <Md3eInputChipGroup
      v-model="selectedPeople"
      selection-mode="multiple"
      expressive
      removable
      aria-label="收件人"
      @remove="removePeople"
    >
      <Md3eInputChip
        v-for="person in people"
        :key="person.id"
        :value="person.id"
        :label="person.name"
        :avatar-text="person.initials"
      />
    </Md3eInputChipGroup>
    <text class="component-demo__note">{{ people.length }} 位收件人，已选 {{ selectedPeople.length }} 位</text>
    <text v-if="removed" class="component-demo__note">已移除 {{ removed }}</text>
    <Md3eButton variant="text" size="xs" @tap="resetPeople">重置收件人</Md3eButton>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

### 单选、禁止清空与仅移除（InputChipGroup）

来源：[`src/pages/chips/index.vue`](../../../src/pages/chips/index.vue)（合并「单选与禁止清空」与「只移除，不选择」两节）

```vue
<script setup lang="ts">
import type { ChipValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eInputChip, Md3eInputChipGroup } from '../../md3e'

const priority = ref<ChipValue[]>(['normal'])
const removed = ref('')
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">单选与禁止清空</text>
    <Md3eInputChipGroup
      v-model="priority"
      selection-mode="single"
      disallow-empty-selection
      :disabled-values="['urgent']"
      aria-label="优先级"
    >
      <Md3eInputChip value="low" label="低" />
      <Md3eInputChip value="normal" label="普通" />
      <Md3eInputChip value="high" label="高" />
      <Md3eInputChip value="urgent" label="紧急（不可用）" />
    </Md3eInputChipGroup>
    <text class="component-demo__note">当前优先级：{{ priority[0] }}</text>
  </view>

  <view class="component-demo__section">
    <text class="component-demo__heading">只移除，不选择</text>
    <Md3eInputChipGroup removable single-line aria-label="已添加的标签" @remove="removed = String($event[0])">
      <Md3eInputChip value="design" label="设计" leading-icon="palette" />
      <Md3eInputChip value="travel" label="旅行" leading-icon="flight" />
      <Md3eInputChip value="work" label="工作" leading-icon="work" :removable="false" />
    </Md3eInputChipGroup>
    <text class="component-demo__note">移除事件只发出请求，列表由父组件更新。最近请求：{{ removed || '无' }}</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

示例页还包含「禁用与只读」与「深色主题」两节，用法分别为 `disabled` / `read-only` 属性和容器上的 `md3e-theme--dark`。

## 主题

浅色与深色 token 定义在 [`src/md3e/theme.css`](../../../src/md3e/theme.css)（`page` / `.md3e-theme--light` 与 `.md3e-theme--dark`），由 [`src/app.vue`](../../../src/app.vue) 引入。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的主题；示例页的深色区块同时设置 `color: var(--md3e-color-on-surface)` 与 `background: var(--md3e-color-surface-container-low)`。可在标签或其祖先容器上覆盖 `--md3e-chip-*` 变量；组件颜色均通过 `--md3e-color-*` token 取自主题。动画在 `prefers-reduced-motion: reduce` 下禁用过渡。

## 已知限制

- `Md3eInputChipGroup` 不负责渲染或维护标签列表；`@remove` 只发出请求，父组件需自行过滤列表并清理 `v-model` 中已移除的值。
- `expressive` 仅 `Md3eFilterChip` 与 `Md3eInputChip` 提供；`Md3eSuggestionChip` 与 `Md3eAssistChip` 没有选中态与 `expressive` 属性。
- `Md3eSuggestionChip`、`Md3eAssistChip` 没有 `readOnly`；需要只读语义时请使用 `disabled` 或不绑定动作。
- 标签文字单行显示并省略，不支持多行内容。
- 交互适配微信原生按钮点按，不包含键盘导航与 HTML 表单提交。
