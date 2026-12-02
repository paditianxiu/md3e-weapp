---
family: badged-box
title: BadgedBox 徽标容器
components:
  - name: Md3eBadgedBox
    source: src/md3e/badge/BadgedBox.vue
  - name: Md3eBadge
    source: src/md3e/badge/Badge.vue
demo: src/pages/badged-box/index.vue
screenshot: docs/images/components/badged-box.png
pageContainer: false
---

# BadgedBox 徽标容器

> `Md3eBadgedBox` 把 `Md3eBadge` 徽标叠放在图标或按钮的右上角，用于展示未读计数、圆点或短文本状态。

## 用途

`Md3eBadge` 渲染圆点、计数或短文本徽标；`Md3eBadgedBox` 提供锚点与定位，让徽标显示在锚点右上角，RTL 布局中显示在左上角。典型场景是导航图标上的未读数、消息按钮上的红点、列表项上的「新」标记。

## 导入

```vue
<script setup lang="ts">
import { Md3eBadge, Md3eBadgedBox } from '../../md3e'
</script>
```

## 组件一览

| 组件            | 源文件                                                                  | 说明                                                                                                 |
| --------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `Md3eBadgedBox` | [`src/md3e/badge/BadgedBox.vue`](../../../src/md3e/badge/BadgedBox.vue) | 公开组件，无属性、无事件，样式见 [`badged-box.css`](../../../src/md3e/badge/badged-box.css)          |
| `Md3eBadge`     | [`src/md3e/badge/Badge.vue`](../../../src/md3e/badge/Badge.vue)         | 公开组件，根节点为 `<text>`，无插槽、无事件，样式见 [`badge.css`](../../../src/md3e/badge/badge.css) |

## API

### Md3eBadgedBox

#### Props

无。

#### Emits

无。

#### Slots

| 插槽      | 作用域参数 | 说明                     |
| --------- | ---------- | ------------------------ |
| `default` | —          | 锚点，放图标或按钮       |
| `badge`   | —          | 徽标，通常放 `Md3eBadge` |

#### CSS 变量与尺寸

| 变量                            | 作用                     | 默认值 / 说明                                   |
| ------------------------------- | ------------------------ | ----------------------------------------------- |
| `--md3e-badge-dot-shift-inline` | 圆点沿行内方向向外的偏移 | 覆盖层内为 `6px`；独立使用 `Md3eBadge` 时为 `0` |
| `--md3e-badge-dot-shift-up`     | 圆点向上的偏移           | 覆盖层内为 `8px`；独立使用 `Md3eBadge` 时为 `0` |

布局：`.md3e-badged-box` 为 `inline-flex`、`width: fit-content`，锚点与一个零尺寸的角标记项并排；`.md3e-badged-box__overlay` 绝对定位在角标记处，`inset-inline-start: -12px`、`bottom: -14px`、`z-index: 1`、`pointer-events: none`，即徽标与锚点重叠 12px（行内方向）/ 14px（垂直方向），其余部分伸出到锚点之外。圆点通过上表两个偏移把重叠量缩小到 6px。

### Md3eBadge

#### Props

| 属性    | 类型             | 默认值 | 说明                                                                                                              |
| ------- | ---------------- | ------ | ----------------------------------------------------------------------------------------------------------------- |
| `count` | `number \| null` | `null` | 计数值。有效的非负有限数字优先于 `text`，向下取整后显示；超过 `max` 时显示 `<max>+`。`null` 或无效时回退到 `text` |
| `max`   | `number`         | `999`  | 计数上限。负数或非有限值回退到 `999`，否则向下取整                                                                |
| `text`  | `string`         | —      | 短文本，显示前 `trim()`，为空时视为无内容。未传入时为 `undefined`                                                 |
| `label` | `string \| null` | `null` | 读屏文案。`null` / 省略时使用显示内容，圆点为「新通知」；`''` 时徽标对读屏隐藏                                    |

#### Emits

无。

#### Slots

无。

#### CSS 变量与尺寸

| 变量                            | 作用                 | 默认值 / 说明  |
| ------------------------------- | -------------------- | -------------- |
| `--md3e-badge-dot-shift-inline` | 圆点沿行内方向的偏移 | 未设置时为 `0` |
| `--md3e-badge-dot-shift-up`     | 圆点向上的偏移       | 未设置时为 `0` |
| `--md3e-color-error`            | 徽标背景             | 主题 token     |
| `--md3e-color-on-error`         | 徽标文字颜色         | 主题 token     |

| 元素                               | 尺寸                                                                        |
| ---------------------------------- | --------------------------------------------------------------------------- |
| 圆点（`.md3e-badge--dot`）         | 6 × 6px                                                                     |
| 内容徽标（`.md3e-badge--content`） | 最小 16 × 16px；水平内边距 4px；字号 11px / 行高 16px；字重 500；字距 0.5px |
| 圆角                               | `999px`（胶囊）                                                             |

## 行为与约束

- 显示内容：`count` 为有效的非负有限数字时显示计数（`0` 显示为「0」），否则显示 `trim()` 后的 `text`；两者都没有时显示圆点。
- 上限：`count` 向下取整后大于 `max` 时显示 `999+`（或自定义上限加 `+`）。`text` 适合四个字符以内的短文本，源码不做截断。
- 显隐：组件没有隐藏逻辑，使用 `v-if` 控制徽标是否显示（见「按钮锚点与显隐控制」）。
- 无障碍：`label` 省略或为 `null` 时读屏文案为显示内容（圆点为「新通知」）；`label=""` 隐藏徽标的读屏文案（`aria-hidden="true"`）。
- 交互：覆盖层 `pointer-events: none`，徽标不会拦截锚点的点按。
- 方向：定位使用 `inset-inline-start` 等逻辑属性，徽标显示在锚点右上角，容器 `direction: rtl` 时显示在左上角。
- 平台：两个组件均 `virtualHost: true`，不渲染额外宿主节点；`Md3eBadge` 根节点为 `<text>`；单位均为 `px`。

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)；`badged-box-demo__*` 为示例页私有类，定义在示例页底部的 `<style>` 中。示例页没有引用私有子组件。

### 四种徽标样式

来源：[`src/pages/badged-box/index.vue`](../../../src/pages/badged-box/index.vue)

```vue
<script setup lang="ts">
import type { IconName } from '../../md3e'
import { Md3eBadge, Md3eBadgedBox, Md3eIcon } from '../../md3e'

const examples: { icon: IconName, label: string, count: number | null, text: string }[] = [
  { icon: 'mail', label: '圆点', count: null, text: '' },
  { icon: 'notifications', label: '计数', count: 8, text: '' },
  { icon: 'inbox', label: '超出上限', count: 1200, text: '' },
  { icon: 'shopping_bag', label: '短文本', count: null, text: '新' },
]
</script>

<template>
  <view class="badged-box-demo__examples">
    <view v-for="example in examples" :key="example.icon" class="badged-box-demo__example">
      <Md3eBadgedBox>
        <Md3eIcon :name="example.icon" />
        <template #badge>
          <Md3eBadge :count="example.count" :text="example.text" />
        </template>
      </Md3eBadgedBox>
      <text class="component-demo__note">{{ example.label }}</text>
    </view>
  </view>
</template>
```

`count: null` 且 `text: ''` 时显示圆点；`count: 1200` 超过默认上限 `999`，显示 `999+`。

### 按钮锚点与显隐控制

来源：[`src/pages/badged-box/index.vue`](../../../src/pages/badged-box/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eBadge, Md3eBadgedBox, Md3eButton } from '../../md3e'

const hasUnread = ref(true)
</script>

<template>
  <Md3eBadgedBox>
    <Md3eButton
      variant="tonal"
      :aria-label="hasUnread ? '消息，8 条未读' : '消息，没有未读'"
      @tap="hasUnread = !hasUnread"
    >
      消息
    </Md3eButton>
    <template #badge>
      <Md3eBadge v-if="hasUnread" :count="8" label="" />
    </template>
  </Md3eBadgedBox>
</template>
```

点按按钮切换未读状态；未读数写进了按钮自身的 `aria-label`，徽标因此用 `label=""` 对读屏隐藏。

## 主题

- 徽标颜色取自 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 的 `--md3e-color-error` / `--md3e-color-on-error`；浅色挂在 `page` 与 `.md3e-theme--light`，深色挂在 `.md3e-theme--dark`。
- 在任意容器添加 `md3e-theme--dark` 即可切换该容器内徽标与锚点组件的主题；锚点自身的颜色由所用组件决定。
- 可覆盖的变量为 `--md3e-badge-dot-shift-inline`、`--md3e-badge-dot-shift-up`，以及 `--md3e-color-error` / `--md3e-color-on-error` 两个 token。

## 已知限制

- 组件不隐藏零值：`count` 为 `0` 时显示「0」，需要隐藏时用 `v-if`。
- `Md3eBadge` 没有尺寸变体，也不截断 `text`；长文本会撑宽徽标。
- `Md3eBadgedBox` 宽度跟随锚点（`inline-flex` + `width: fit-content`）；角标记是锚点末端的零尺寸 flex 项，徽标始终位于锚点（而非外层容器）的右上角。
