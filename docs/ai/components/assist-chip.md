---
family: assist-chip
title: AssistChip 辅助标签
components:
  - name: Md3eAssistChip
    source: src/md3e/assist-chip/AssistChip.vue
demo: src/pages/assist-chip/index.vue
screenshot: docs/images/components/assist-chip.png
pageContainer: false
---

# AssistChip 辅助标签

> 提供与当前内容相关的快捷操作标签。

## 用途

`Md3eAssistChip` 代表与当前页面内容相关的辅助操作（如「添加到日历」「保存」「分享」），点按即触发 `tap`，没有选中态与 `v-model`。通常放在 `Md3eChipSet` 中排布。首页的 AssistChip 页（`/pages/assist-chip/index`）包含快捷操作、图标与标签、禁用、横向滚动及深色主题示例。建议、筛选与输入项标签见 [`chips.md`](./chips.md)。

## 导入

```vue
<script setup lang="ts">
import type { ChipVariant } from '../../md3e'
import { Md3eAssistChip, Md3eChipSet } from '../../md3e'
</script>
```

`Md3eChipSet` 的 API 见 [`chips.md`](./chips.md)。

## 示例（摘自示例页）

以下示例中的 `component-demo*` 类来自 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，页面私有样式随示例给出。

### 描边与阴影变体

来源：[`src/pages/assist-chip/index.vue`](../../../src/pages/assist-chip/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eAssistChip, Md3eChipSet } from '../../md3e'

const action = ref('点击标签执行操作')
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">描边与阴影</text>
    <Md3eChipSet aria-label="快捷操作">
      <Md3eAssistChip leading-icon="event" @tap="action = '已添加到日历'">添加到日历</Md3eAssistChip>
      <Md3eAssistChip variant="elevated" leading-icon="bookmark" @tap="action = '已保存'">保存</Md3eAssistChip>
      <Md3eAssistChip @tap="action = '已分享'">分享</Md3eAssistChip>
    </Md3eChipSet>
    <text class="component-demo__note">{{ action }}</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

### 图标、标签与禁用

来源：[`src/pages/assist-chip/index.vue`](../../../src/pages/assist-chip/index.vue)（合并「图标和标签」与「禁用」两节）

```vue
<script setup lang="ts">
import { Md3eAssistChip, Md3eChipSet } from '../../md3e'
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">图标和标签</text>
    <Md3eChipSet aria-label="常用工具">
      <Md3eAssistChip label="设置" leading-icon="settings" />
      <Md3eAssistChip label="查看路线" leading-icon="map" trailing-icon="arrow_forward" />
      <Md3eAssistChip label="展开详情" trailing-icon="expand_more" />
    </Md3eChipSet>
  </view>

  <view class="component-demo__section">
    <text class="component-demo__heading">禁用</text>
    <Md3eChipSet aria-label="不可用操作">
      <Md3eAssistChip disabled leading-icon="event">添加到日历</Md3eAssistChip>
      <Md3eAssistChip disabled variant="elevated" leading-icon="bookmark">保存</Md3eAssistChip>
    </Md3eChipSet>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

### 横向滚动与深色主题

来源：[`src/pages/assist-chip/index.vue`](../../../src/pages/assist-chip/index.vue)（合并「横向滚动 ChipSet」与「深色主题」两节）

```vue
<script setup lang="ts">
import { Md3eAssistChip, Md3eChipSet } from '../../md3e'
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">横向滚动 ChipSet</text>
    <Md3eChipSet single-line aria-label="横向快捷操作">
      <Md3eAssistChip leading-icon="event">添加到日历</Md3eAssistChip>
      <Md3eAssistChip leading-icon="map">查看路线</Md3eAssistChip>
      <Md3eAssistChip leading-icon="share">分享给朋友</Md3eAssistChip>
      <Md3eAssistChip leading-icon="bookmark">保存至收藏</Md3eAssistChip>
    </Md3eChipSet>
  </view>

  <view class="component-demo__section assist-chip-demo__dark md3e-theme--dark">
    <text class="component-demo__heading">深色主题</text>
    <Md3eChipSet aria-label="深色快捷操作">
      <Md3eAssistChip leading-icon="event">日程</Md3eAssistChip>
      <Md3eAssistChip variant="elevated" leading-icon="favorite">收藏</Md3eAssistChip>
      <Md3eAssistChip disabled>不可用</Md3eAssistChip>
    </Md3eChipSet>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.assist-chip-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
```

## 组件一览

| 组件             | 源文件                                                                                | 说明                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `Md3eAssistChip` | [`src/md3e/assist-chip/AssistChip.vue`](../../../src/md3e/assist-chip/AssistChip.vue) | 公开组件                                                                                                     |
| `Md3eChipButton` | [`src/md3e/chip/ChipButton.vue`](../../../src/md3e/chip/ChipButton.vue)               | 内部实现组件，不对外导出，在 [`chips.md`](./chips.md) 中声明。`Md3eAssistChip` 以 `kind="assist"` 复用其渲染 |

依赖文件：属性类型 `ChipActionProps` 定义于 [`src/md3e/chip/types.ts`](../../../src/md3e/chip/types.ts)（未从桶文件导出，`ChipVariant` 已导出）；按压状态 [`src/md3e/chip/use-chip-press.ts`](../../../src/md3e/chip/use-chip-press.ts)；样式 [`src/md3e/chip/chip.css`](../../../src/md3e/chip/chip.css)。

## API

### Md3eAssistChip

#### Props

属性类型为 `ChipActionProps`。

| 属性           | 类型                                    | 默认值   | 说明                                                                                                   |
| -------------- | --------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `variant`      | `ChipVariant`（`'flat' \| 'elevated'`） | `'flat'` | `flat`：透明容器 + 1px `outline-variant` 描边；`elevated`：`surface-container-low` 容器 + 阴影，无描边 |
| `disabled`     | `boolean`                               | —        | 禁用：原生按钮 `disabled`，不触发 `tap`，使用禁用配色。默认 `false`，未传入时为 `undefined`            |
| `label`        | `string`                                | —        | 标签文本。作为默认插槽为空时的回退内容，同时是 `aria-label` 的回退。未传入时为 `undefined`             |
| `leadingIcon`  | `IconName`                              | —        | 前缀图标名称（`Md3eIcon`，18px）。未传入时为 `undefined`，不渲染前缀区域                               |
| `trailingIcon` | `IconName`                              | —        | 后缀图标名称（18px）。未传入时为 `undefined`，不渲染后缀区域                                           |
| `ariaLabel`    | `string`                                | —        | 读屏名称。未传入时为 `undefined`，回退为 `label`                                                       |

#### Emits

| 事件  | 参数                                    | 触发时机                             |
| ----- | --------------------------------------- | ------------------------------------ |
| `tap` | `(event: WechatMiniprogram.TouchEvent)` | 未禁用时点按标签；载荷为微信触摸事件 |

#### Slots

| 插槽      | 作用域参数 | 说明                           |
| --------- | ---------- | ------------------------------ |
| `default` | —          | 标签内容；未提供时显示 `label` |

#### CSS 变量与尺寸

变量定义于 [`src/md3e/chip/chip.css`](../../../src/md3e/chip/chip.css)，与其他 Chip 共用；下表为 `Md3eAssistChip` 的取值。

| 变量                                               | 作用                   | 默认值 / 说明                                                                             |
| -------------------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------- |
| `--md3e-chip-container`                            | 可见容器的背景色       | `transparent`；`elevated` 为 `--md3e-color-surface-container-low`；禁用时为 `transparent` |
| `--md3e-chip-outline`                              | 描边颜色               | `--md3e-color-outline-variant`；禁用时为 `--md3e-color-on-surface`                        |
| `--md3e-chip-outline-width`                        | 描边宽度               | `1px`；`elevated` 为 `0px`                                                                |
| `--md3e-chip-label`                                | 标签文字颜色           | `--md3e-color-on-surface`（assist 种类专属取值）                                          |
| `--md3e-chip-leading`                              | 前缀图标颜色           | `--md3e-color-primary`                                                                    |
| `--md3e-chip-trailing`                             | 后缀图标颜色           | `--md3e-color-primary`（assist 种类专属取值）                                             |
| `--md3e-chip-state`                                | 按压状态层颜色         | `--md3e-color-on-surface`                                                                 |
| `--md3e-chip-radius`                               | 可见表面圆角           | `8px`。`Md3eAssistChip` 不暴露 `expressive`，圆角不随状态变化                             |
| `--md3e-chip-label-start`、`--md3e-chip-label-end` | 标签前、后的内边距     | 均为 `8px`                                                                                |
| `--md3e-chip-shadow`                               | 可见容器阴影           | `none`；`elevated` 为 `0 1px 3px rgb(0 0 0 / 30%), 0 1px 2px rgb(0 0 0 / 15%)`            |
| `--md3e-chip-spatial-easing`                       | 前缀区域形变的缓动曲线 | `cubic-bezier(0.18, 0.9, 0.3, 1.14)`                                                      |

关键尺寸（`chip.css` 文件头注明改编自 `m3exp-web` 的 chip tokens）：

| 项               | 取值                                                                              |
| ---------------- | --------------------------------------------------------------------------------- |
| 触控区域         | 根元素 `min-height: 48px`，`padding: 0 8px`                                       |
| 可见表面与状态层 | `.md3e-chip__surface`、`.md3e-chip__state` 绝对定位 `inset: 8px 0`，即高 32px     |
| 文字             | `14px / 20px`，字重 500，字距 0.1px，单行省略                                     |
| 图标             | 前缀、后缀均为 18px；前缀区域在 0 与 18px 之间过渡                                |
| 按压状态层       | `--md3e-chip-state` 颜色，不透明度 0.1                                            |
| 禁用             | 描边层（`elevated` 时含容器层）不透明度 0.12，标签与图标不透明度 0.38，状态层隐藏 |

### Md3eChipButton

内部实现组件，不对外导出；完整说明见 [`chips.md`](./chips.md)。

#### Props

| 属性           | 类型                                   | 默认值     | 说明                                                                                 |
| -------------- | -------------------------------------- | ---------- | ------------------------------------------------------------------------------------ |
| `kind`         | `'assist' \| 'suggestion' \| 'filter'` | `'assist'` | `Md3eAssistChip` 固定传入 `assist`，无障碍角色为 `button`                            |
| `variant`      | `ChipVariant`                          | `'flat'`   | 外观                                                                                 |
| `selected`     | `boolean`                              | —          | 选中态（`Md3eAssistChip` 不使用）。默认 `false`，未传入时为 `undefined`              |
| `expressive`   | `boolean`                              | —          | Expressive 圆角变化（`Md3eAssistChip` 不使用）。默认 `false`，未传入时为 `undefined` |
| `disabled`     | `boolean`                              | —          | 禁用。默认 `false`，未传入时为 `undefined`                                           |
| `readOnly`     | `boolean`                              | —          | 只读（`Md3eAssistChip` 不使用）。默认 `false`，未传入时为 `undefined`                |
| `label`        | `string`                               | —          | 标签回退文本。未传入时为 `undefined`                                                 |
| `leadingIcon`  | `IconName`                             | —          | 前缀图标。未传入时为 `undefined`                                                     |
| `trailingIcon` | `IconName`                             | —          | 后缀图标。未传入时为 `undefined`                                                     |
| `ariaLabel`    | `string`                               | —          | 读屏名称，回退为 `label`。未传入时为 `undefined`                                     |

#### Emits

| 事件  | 参数                                    | 触发时机             |
| ----- | --------------------------------------- | -------------------- |
| `tap` | `(event: WechatMiniprogram.TouchEvent)` | 未禁用且非只读时点按 |

#### Slots

| 插槽      | 作用域参数 | 说明                           |
| --------- | ---------- | ------------------------------ |
| `default` | —          | 标签内容；未提供时显示 `label` |

#### CSS 变量与尺寸

即上文 `Md3eAssistChip` 一节的变量表与尺寸。

## 行为与约束

- 没有受控状态：`Md3eAssistChip` 只发出 `tap`，动作由父组件在事件回调中执行。`disabled` 时不触发 `tap`。
- 默认插槽放标签，也可以直接传 `label`；插槽放入非文本内容时通过 `aria-label` 提供读屏文案。
- 按压反馈：`Md3eChipButton` 通过 `useChipPress` 维护 `md3e-chip--pressed`（`touchstart` 置位，`touchend` 后保留 105ms，`touchcancel`、变为禁用或卸载时清除）。
- 无障碍：`aria-role="button"`；`aria-label` 回退为 `label`；禁用时带 `aria-disabled="true"`。
- 平台限制：`virtualHost: true`；不使用 `page-container`。根节点是原生 `<button size="mini">`，触控区域高 48px，可见表面高 32px；标签文字单行显示并省略。排布（自动换行或 `single-line` 横向滚动）由 `Md3eChipSet` 负责。

## 主题

浅色与深色 token 定义在 [`src/md3e/theme.css`](../../../src/md3e/theme.css)（`page` / `.md3e-theme--light` 与 `.md3e-theme--dark`），由 [`src/app.vue`](../../../src/app.vue) 引入。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的主题；示例页的深色区块同时设置 `color: var(--md3e-color-on-surface)` 与 `background: var(--md3e-color-surface-container-low)`。可在标签或其祖先容器上覆盖 `--md3e-chip-*` 变量；组件颜色均通过 `--md3e-color-*` token 取自主题。动画在 `prefers-reduced-motion: reduce` 下禁用过渡。

## 已知限制

- 无选中态、无 `readOnly`、无 `expressive`；需要切换语义时使用 `Md3eFilterChip` 或 `Md3eInputChip`。
- 标签文字单行显示并省略，不支持多行内容。
- 交互适配微信原生按钮点按，不包含键盘导航与 HTML 表单提交。
