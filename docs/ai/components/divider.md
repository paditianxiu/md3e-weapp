---
family: divider
title: Divider 分隔线
components:
  - name: Md3eDivider
    source: src/md3e/divider/Divider.vue
demo: src/pages/divider/index.vue
screenshot: docs/images/components/divider.png
pageContainer: false
---

# Divider 分隔线

> `Md3eDivider` 用一条 1px 细线划分相关内容，支持横向与纵向两种方向。

## 用途

`Md3eDivider` 用于分隔列表项、内容分组或并排区域。默认显示横向分隔线，厚度 1px，颜色跟随主题的 `outline-variant`；放在横向 flex 容器中并可切换为纵向，拉伸至行高。缩进、间距、颜色和厚度都由使用方控制，组件本身没有交互。

## 导入

```vue
<script setup lang="ts">
import type { DividerOrientation } from '../../md3e'
import { Md3eDivider } from '../../md3e'
</script>
```

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，`divider-demo__*` 为页面私有样式。

### 通栏与缩进

来源：[`src/pages/divider/index.vue`](../../../src/pages/divider/index.vue)

```vue
<script setup lang="ts">
import { Md3eDivider } from '../../md3e'

const horizontalExamples = [
  { label: '通栏', insetClass: '' },
  { label: '起始侧缩进', insetClass: 'divider-demo__inset-start' },
  { label: '两侧缩进', insetClass: 'divider-demo__inset-both' },
]
</script>

<template>
  <view v-for="example in horizontalExamples" :key="example.label">
    <text>{{ example.label }}</text>
    <view class="divider-demo__list">
      <text class="divider-demo__item">个人资料</text>
      <view :class="example.insetClass">
        <Md3eDivider />
      </view>
      <text class="divider-demo__item">通知设置</text>
    </view>
  </view>
</template>

<style>
.divider-demo__list {
  overflow: hidden;
  background: var(--md3e-color-surface);
  border-radius: 12px;
}

.divider-demo__item {
  display: block;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 24px;
}

.divider-demo__inset-start {
  margin-inline-start: 16px;
}

.divider-demo__inset-both {
  margin-inline: 16px;
}
</style>
```

### 纵向分隔

来源：[`src/pages/divider/index.vue`](../../../src/pages/divider/index.vue)

```vue
<script setup lang="ts">
import { Md3eDivider } from '../../md3e'
</script>

<template>
  <view class="divider-demo__row">
    <text>日视图</text>
    <Md3eDivider orientation="vertical" />
    <text>周视图</text>
    <Md3eDivider orientation="vertical" />
    <text>月视图</text>
  </view>
</template>

<style>
.divider-demo__row {
  box-sizing: border-box;
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-evenly;
  min-height: 64px;
  padding: 12px 0;
  font-size: 14px;
  line-height: 24px;
}
</style>
```

### 自定义颜色和厚度

在容器上设置 `--md3e-divider-color` 与 `--md3e-divider-thickness`，横向与纵向分隔线同时生效。

来源：[`src/pages/divider/index.vue`](../../../src/pages/divider/index.vue)

```vue
<script setup lang="ts">
import { Md3eDivider } from '../../md3e'
</script>

<template>
  <view class="divider-demo__custom">
    <text class="divider-demo__item">主题主色</text>
    <Md3eDivider aria-label="自定义分隔线" />
    <text class="divider-demo__item">2px 分隔线</text>
    <view class="divider-demo__row">
      <text>左侧</text>
      <Md3eDivider orientation="vertical" />
      <text>右侧</text>
    </view>
  </view>
</template>

<style>
.divider-demo__custom {
  --md3e-divider-color: var(--md3e-color-primary);
  --md3e-divider-thickness: 2px;
}

.divider-demo__item {
  display: block;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 24px;
}

.divider-demo__row {
  box-sizing: border-box;
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-evenly;
  min-height: 64px;
  padding: 12px 0;
  font-size: 14px;
  line-height: 24px;
}
</style>
```

### 深色主题

来源：[`src/pages/divider/index.vue`](../../../src/pages/divider/index.vue)

```vue
<script setup lang="ts">
import { Md3eDivider } from '../../md3e'
</script>

<template>
  <view class="divider-demo__dark md3e-theme--dark">
    <text class="divider-demo__item">文件与媒体</text>
    <Md3eDivider />
    <text class="divider-demo__item">存储与备份</text>
    <view class="divider-demo__row">
      <text>本地</text>
      <Md3eDivider orientation="vertical" />
      <text>云端</text>
    </view>
  </view>
</template>

<style>
.divider-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}

.divider-demo__item {
  display: block;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 24px;
}

.divider-demo__row {
  box-sizing: border-box;
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-evenly;
  min-height: 64px;
  padding: 12px 0;
  font-size: 14px;
  line-height: 24px;
}
</style>
```

## 组件一览

| 组件          | 源文件                                                                  | 说明                                                                                                                                 |
| ------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `Md3eDivider` | [`src/md3e/divider/Divider.vue`](../../../src/md3e/divider/Divider.vue) | 公开组件。类型定义在 [`types.ts`](../../../src/md3e/divider/types.ts)，样式在 [`divider.css`](../../../src/md3e/divider/divider.css) |

## API

### Md3eDivider

#### Props

| 属性          | 类型                                                 | 默认值         | 说明                                                                  |
| ------------- | ---------------------------------------------------- | -------------- | --------------------------------------------------------------------- |
| `orientation` | `DividerOrientation`（`'horizontal' \| 'vertical'`） | `'horizontal'` | 方向。`horizontal` 填满可用宽度；`vertical` 在 flex 容器内拉伸至行高  |
| `ariaLabel`   | `string`                                             | —              | 分隔线的读屏名称。未传入时为 `undefined`，读屏只读到 `separator` 角色 |

#### Emits

源码未声明 `defineEmits`，组件不发出自定义事件。

#### Slots

模板中没有 `<slot>`，组件不接受插槽内容。

#### CSS 变量与尺寸

| 变量                       | 作用       | 默认值 / 说明                                                                      |
| -------------------------- | ---------- | ---------------------------------------------------------------------------------- |
| `--md3e-divider-thickness` | 分隔线厚度 | 未设置时回退 `1px`                                                                 |
| `--md3e-divider-color`     | 分隔线颜色 | 未设置时回退 `var(--md3e-color-outline-variant)`（浅色 `#cac4d0`，深色 `#49454f`） |

两个变量都在分隔线的外层容器（或任意祖先）上设置，横向与纵向均生效。组件的样式规则只读取这两个变量、不自行声明，因此祖先上的值会被采用。

关键尺寸（来自 [`divider.css`](../../../src/md3e/divider/divider.css)）：

- 横向（默认）：`display: block; width: auto; height: 0; flex: none`，线条来自 `border-block-start`；`padding` 与 `margin` 均为 0。
- 纵向：`width: 0; height: auto; align-self: stretch`，线条来自 `border-inline-start`，并清除 `border-block-start`。
- `box-sizing: content-box; overflow: visible`；除分隔线那一条边框外 `border` 为 0。

## 行为与约束

- **横向**：作为块级元素填满可用宽度，自身高度为 0，可见的线条完全来自边框。
- **纵向**：依赖 `align-self: stretch` 拉伸，需要放在 flex 容器（通常是 `flex-direction: row`）中；父容器需有内容或显式高度，否则拉伸后高度为 0。`flex: none` 使其不会被挤压。
- **缩进与间距**：组件不提供，由外层容器的 `margin` / `padding` 设置。示例页用 `margin-inline-start: 16px`（单侧缩进）和 `margin-inline: 16px`（双侧缩进）。
- **颜色与厚度**：通过外层容器上的 `--md3e-divider-color` 与 `--md3e-divider-thickness` 覆盖，两种方向都生效。
- **无障碍**：根节点固定为 `aria-role="separator"`，`aria-orientation` 跟随 `orientation`；可用 `ariaLabel` 命名分隔线。
- **平台限制**：组件声明 `options: { virtualHost: true }`，不渲染额外宿主节点。纯 `view` 实现，未使用 `page-container`，没有交互与触控区域。线条使用 CSS 逻辑属性（`border-block-start` / `border-inline-start`）。

## 主题

- 默认颜色取自 `--md3e-color-outline-variant`：浅色主题挂在 `page` 与 `.md3e-theme--light`，深色主题挂在 `.md3e-theme--dark`（见 [`src/md3e/theme.css`](../../../src/md3e/theme.css)）。在任意容器添加 `md3e-theme--dark` 即可切换该容器内分隔线的颜色。
- 可覆盖的变量：`--md3e-divider-color`、`--md3e-divider-thickness`，在分隔线的外层容器上设置。

## 已知限制

- 纵向分隔线必须放在有高度的 flex 容器中才能显示，否则高度为 0。
- 组件不提供 `inset` 之类的缩进属性，缩进只能通过外层容器实现。
