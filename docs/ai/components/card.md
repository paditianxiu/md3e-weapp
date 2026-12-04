---
family: card
title: Card 卡片
components:
  - name: Md3eCard
    source: src/md3e/card/Card.vue
demo: src/pages/card/index.vue
screenshot: docs/images/components/card.png
pageContainer: false
---

# Card 卡片

> `Md3eCard` 把相关内容和操作组织在同一张卡片里：默认是静态容器，开启 `interactive` 后整张卡片成为一个主操作按钮。

## 用途

`Md3eCard` 用于承载一组相关的内容（正文、图片、媒体或自定义布局），提供填充、一级阴影和细描边三种外观。典型场景是内容摘要卡、可点击的入口卡，以及需要把一张卡片作为一个整体操作、同时在卡片内保留若干次级控件的布局。组件本身不提供内容内边距，间距由插槽里的布局设置。

## 导入

```vue
<script setup lang="ts">
import type { CardVariant } from '../../md3e'
import { Md3eCard } from '../../md3e'
</script>
```

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，`card-demo__*` 为页面私有样式。

### 三种外观

来源：[`src/pages/card/index.vue`](../../../src/pages/card/index.vue)

```vue
<script setup lang="ts">
import type { CardVariant, IconName } from '../../md3e'
import { Md3eCard, Md3eIcon } from '../../md3e'

const variants: { variant: CardVariant, title: string, description: string, icon: IconName }[] = [
  { variant: 'filled', title: 'Filled', description: '填充背景', icon: 'circle' },
  { variant: 'elevated', title: 'Elevated', description: '一级阴影', icon: 'layers' },
  { variant: 'outlined', title: 'Outlined', description: '细描边', icon: 'crop_square' },
]
</script>

<template>
  <view class="card-demo__stack">
    <Md3eCard v-for="example in variants" :key="example.variant" :variant="example.variant">
      <view class="card-demo__body">
        <Md3eIcon :name="example.icon" class="card-demo__icon" />
        <view>
          <text class="card-demo__title">{{ example.title }}</text>
          <text>{{ example.description }}</text>
        </view>
      </view>
    </Md3eCard>
  </view>
</template>

<style>
.card-demo__stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-demo__body {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
}

.card-demo__icon {
  flex: none;
  color: var(--md3e-color-primary);
}

.card-demo__title {
  display: block;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}
</style>
```

### 可点击卡片与次级操作

来源：[`src/pages/card/index.vue`](../../../src/pages/card/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eCard, Md3eIcon } from '../../md3e'

const openCount = ref(0)
const saved = ref(false)
</script>

<template>
  <Md3eCard interactive aria-label="打开旅行计划" @action="openCount += 1">
    <view class="card-demo__body">
      <Md3eIcon name="map" class="card-demo__icon" />
      <view>
        <text class="card-demo__title">旅行计划</text>
        <text>打开了 {{ openCount }} 次</text>
      </view>
    </view>
    <template #actions>
      <view class="card-demo__actions">
        <Md3eButton variant="text" @tap="saved = !saved">
          <template #icon>
            <Md3eIcon name="bookmark" :fill="saved" />
          </template>
          {{ saved ? '已收藏' : '收藏' }}
        </Md3eButton>
      </view>
    </template>
  </Md3eCard>
</template>

<style>
.card-demo__body {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
}

.card-demo__icon {
  flex: none;
  color: var(--md3e-color-primary);
}

.card-demo__title {
  display: block;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}

.card-demo__actions {
  padding: 0 8px 4px;
}
</style>
```

### 禁用主操作

来源：[`src/pages/card/index.vue`](../../../src/pages/card/index.vue)

```vue
<script setup lang="ts">
import { Md3eCard, Md3eIcon } from '../../md3e'
</script>

<template>
  <Md3eCard variant="outlined" interactive disabled aria-label="打开归档计划">
    <view class="card-demo__body">
      <Md3eIcon name="archive" class="card-demo__icon" />
      <view>
        <text class="card-demo__title">归档计划</text>
        <text>主操作已禁用</text>
      </view>
    </view>
  </Md3eCard>
</template>
```

## 组件一览

| 组件       | 源文件                                                      | 说明                                                                                                                     |
| ---------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `Md3eCard` | [`src/md3e/card/Card.vue`](../../../src/md3e/card/Card.vue) | 公开组件。类型定义在 [`types.ts`](../../../src/md3e/card/types.ts)，样式在 [`card.css`](../../../src/md3e/card/card.css) |

## API

### Md3eCard

#### Props

| 属性          | 类型                                                    | 默认值       | 说明                                                                                                                                                                                                                               |
| ------------- | ------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`     | `CardVariant`（`'filled' \| 'elevated' \| 'outlined'`） | `'filled'`   | 外观。`filled` 以 `surface-container-highest` 填充；`elevated` 以 `surface-container-low` 填充并叠加阴影 `0 1px 2px rgb(0 0 0 / 30%), 0 1px 3px 1px rgb(0 0 0 / 15%)`；`outlined` 以 `surface` 填充并加 1px `outline-variant` 描边 |
| `interactive` | `boolean`                                               | 默认 `false` | 提供即为 `true`。开启后在卡片上覆盖一个铺满整卡的原生 `button` 作为主操作，点击触发 `action`；未开启时不渲染该按钮                                                                                                                 |
| `disabled`    | `boolean`                                               | 默认 `false` | 禁用主操作。仅在 `interactive` 为 `true` 时生效：按钮变为 `disabled`、正文透明度降为 0.38、背景切换为禁用配色；`#actions` 插槽内的控件不受影响                                                                                     |
| `ariaLabel`   | `string`                                                | —            | 主操作按钮的 `aria-label`。未传入时为 `undefined`。主操作按钮没有可见文字，`interactive` 卡片应始终提供                                                                                                                            |

#### Emits

| 事件     | 参数                                    | 触发时机                                                                                                                    |
| -------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `action` | `(event: WechatMiniprogram.TouchEvent)` | 用户点击已开启 `interactive` 且未 `disabled` 的卡片。事件来自铺满整卡的原生 `button` 的 `tap`（已阻止冒泡）；其余情况不触发 |

#### Slots

| 插槽      | 作用域参数 | 说明                                                                                             |
| --------- | ---------- | ------------------------------------------------------------------------------------------------ |
| `default` | —          | 卡片正文：文字、图片或自定义布局。组件不提供内边距，内容间距由插槽内的布局设置                   |
| `actions` | —          | 次级操作区。位于正文之后、靠起始侧对齐，层级高于主操作按钮，可放 `Md3eButton` 等可独立操作的控件 |

#### CSS 变量与尺寸

`Md3eCard` 没有组件级 `--md3e-card-*` 变量，颜色全部取自主题 token（定义见 [`src/md3e/theme.css`](../../../src/md3e/theme.css)），可在祖先容器上覆盖这些 token。

| 变量                                     | 作用                                             | 默认值 / 说明                  |
| ---------------------------------------- | ------------------------------------------------ | ------------------------------ |
| `--md3e-color-surface-container-highest` | `filled` 卡片背景                                | 浅色 `#e6e0e9`，深色 `#36343b` |
| `--md3e-color-surface-container-low`     | `elevated` 卡片背景                              | 浅色 `#f7f2fa`，深色 `#1d1b20` |
| `--md3e-color-surface`                   | `outlined` 卡片背景；`elevated` 卡片禁用时的背景 | 浅色 `#fdf7ff`，深色 `#141218` |
| `--md3e-color-surface-container`         | `filled` 卡片禁用时的背景                        | 浅色 `#f3edf7`，深色 `#211f26` |
| `--md3e-color-outline-variant`           | `outlined` 卡片的 1px 描边                       | 浅色 `#cac4d0`，深色 `#49454f` |
| `--md3e-color-on-surface`                | 文字颜色；按压状态层颜色                         | 浅色 `#1d1b20`，深色 `#e6e0e9` |

关键尺寸（来自 [`card.css`](../../../src/md3e/card/card.css)）：

- 圆角 12px；`outlined` 描边 1px；`box-sizing: border-box`，纵向 flex 布局，`overflow: hidden`。
- 层级：正文 `z-index: 0`，主操作按钮 `z-index: 1`，`#actions` 操作区 `z-index: 2`。
- 按压状态层为 `on-surface` 色、透明度 0.1：过渡 180ms `cubic-bezier(0.2, 0, 0, 1)`，按下时缩短为 60ms。
- 禁用时正文透明度 0.38。

## 行为与约束

- **静态 / 交互**：默认是静态容器，只有 `interactive` 为 `true` 时才渲染主操作按钮。主操作按钮绝对定位铺满卡片并重置原生样式，保留原生 `button` 的点击与无障碍行为；`#actions` 中的控件位于其上层，可独立操作。
- **事件**：只有 `action` 一个事件。`interactive && !disabled` 为 `false` 时点击不触发。点击后状态层至少保留 105ms，保证快速点击也能看到按压反馈；`interactive` 关闭或 `disabled` 开启时清理计时器并复位按压状态，组件卸载时清理计时器。
- **禁用**：`disabled` 只禁用卡片的主操作并调暗正文，`#actions` 插槽内的控件需要自行同步禁用状态。`interactive` 为 `false` 时 `disabled` 完全无效，也不会添加禁用样式类。
- **无障碍**：`ariaLabel` 直接作为主操作按钮的 `aria-label`，没有默认值，也不会回退到正文文字；状态层设置了 `aria-hidden="true"`。
- **平台限制**：组件声明 `options: { virtualHost: true }`，不渲染额外宿主节点。未使用 `page-container`。触控区域即整张卡片；`#actions` 内的控件请自行保证触控区域不小于 48px。

## 主题

- 所有颜色取自主题 token：浅色主题挂在 `page` 与 `.md3e-theme--light`，深色主题挂在 `.md3e-theme--dark`（见 [`src/md3e/theme.css`](../../../src/md3e/theme.css)）。在任意容器添加 `md3e-theme--dark` 即可切换该容器内卡片的配色。
- 可覆盖的变量即上文表格列出的主题 token；组件没有专属变量。圆角、阴影和状态层透明度是固定值。

## 已知限制

- 组件不提供内容内边距，也没有标题 / 媒体 / 操作区的预设布局，这些都需要在插槽里自行排版。
- `disabled` 不会作用于 `#actions` 插槽内的控件。
- 非 `interactive` 卡片上 `ariaLabel` 与 `disabled` 均无效果。
