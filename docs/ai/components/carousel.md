---
family: carousel
title: Carousel 轮播
components:
  - name: Md3eCarousel
    source: src/pages/components/carousel/Carousel.vue
  - name: Md3eCarouselItem
    source: src/pages/components/carousel/CarouselItem.vue
demo: src/pages/carousel/index.vue
screenshot: docs/images/components/carousel.png
pageContainer: false
---

# Carousel 轮播

> `Md3eCarousel` 以五种布局横向或纵向浏览一组卡片，`Md3eCarouselItem` 提供卡片的容器与整卡点击能力。

## 用途

`Md3eCarousel` 用于在同一区域浏览一组同级内容，例如旅行目的地、媒体或推荐卡片。默认的 `multi-browse` 布局让大、中、小三档卡片随手势连续变宽或收窄；也可以切换为主卡靠左、主卡居中、自由横滑或纵向整页布局。`items` 中的每条数据需要唯一的 `id`，卡片内容通过 `#item` 作用域插槽渲染；需要整卡可点击时，在插槽内使用 `Md3eCarouselItem` 并开启 `interactive`。

## 导入

```vue
<script setup lang="ts">
import type { CarouselEntry, CarouselLayout } from '../../md3e'
import { Md3eCarousel, Md3eCarouselItem } from '../../md3e'
</script>
```

## 组件一览

| 组件               | 源文件                                                                                                      | 说明                                                                                                                                                                                                                                                                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eCarousel`     | [`src/pages/components/carousel/Carousel.vue`](../../../src/pages/components/carousel/Carousel.vue)         | 公开组件，轮播容器。泛型组件（`generic="T extends CarouselEntry"`）；样式在 [`carousel.css`](../../../src/pages/components/carousel/carousel.css)，多卡布局逻辑在 [`use-multi-browse.ts`](../../../src/pages/components/carousel/use-multi-browse.ts) 与 [`multi-browse-layout.ts`](../../../src/pages/components/carousel/multi-browse-layout.ts) |
| `Md3eCarouselItem` | [`src/pages/components/carousel/CarouselItem.vue`](../../../src/pages/components/carousel/CarouselItem.vue) | 公开组件，卡片容器。样式在 [`carousel-item.css`](../../../src/pages/components/carousel/carousel-item.css)                                                                                                                                                                                                                                         |

两个组件的源码位于 `src/pages/components/`，随示例页所在的 `pages` 分包打包；对外仍从桶文件 [`src/md3e/index.ts`](../../../src/md3e/index.ts) 导出。类型 `CarouselEntry`、`CarouselLayout` 定义在 [`types.ts`](../../../src/pages/components/carousel/types.ts)。

## API

### Md3eCarousel

#### Props

| 属性          | 类型                                                                                                | 默认值           | 说明                                                                                             |
| ------------- | --------------------------------------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------ |
| `items`       | `readonly T[]`（`T extends CarouselEntry`，即至少包含 `id: number \| string`）                      | 必填             | 数据源。每项的 `id` 用作列表 `key`，必须唯一；为空数组时只渲染根节点                             |
| `layout`      | `CarouselLayout`（`'multi-browse' \| 'hero' \| 'centered-hero' \| 'uncontained' \| 'full-screen'`） | `'multi-browse'` | 布局，见「行为与约束」中的布局表                                                                 |
| `modelValue`  | `number`                                                                                            | —                | `v-model`，当前主卡片的索引，从 0 开始。未传入时为 `undefined`，即非受控，初始索引为 0           |
| `height`      | `number`                                                                                            | `200`            | 视口高度（px）。小于 1 或非有限值时回退为 200                                                    |
| `itemWidth`   | `number`                                                                                            | `200`            | 多卡布局中大卡的首选宽度，以及 `uncontained` 布局的卡片宽度（px）。小于 1 或非有限值时回退为 200 |
| `itemSpacing` | `number`                                                                                            | `8`              | 横向布局的卡片间距（px）。小于 0 或非有限值时回退为 8                                            |
| `ariaLabel`   | `string`                                                                                            | —                | 根节点的 `aria-label`。未传入时为 `undefined`                                                    |

#### Emits

| 事件                | 参数              | 触发时机                                                                                                  |
| ------------------- | ----------------- | --------------------------------------------------------------------------------------------------------- |
| `update:modelValue` | `(index: number)` | 用户手势切到另一张卡片时第一个发出                                                                        |
| `change`            | `(index: number)` | 紧随 `update:modelValue`，参数相同。只由手势触发；父级修改 `v-model`、切换 `layout` 或 `items` 都不会触发 |

#### Slots

| 插槽   | 作用域参数                   | 说明                                                |
| ------ | ---------------------------- | --------------------------------------------------- |
| `item` | `{ item: T, index: number }` | 每张卡片的内容，`index` 从 0 开始。组件没有默认插槽 |

#### CSS 变量与尺寸

四个变量由组件根据属性以内联样式写在根节点上：

| 变量                          | 作用                                             | 默认值 / 说明                                                                                                                                       |
| ----------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--md3e-carousel-height`      | 视口高度；同时决定内部 `Md3eCarouselItem` 的高度 | 由 `height` 写入，默认 `200px`                                                                                                                      |
| `--md3e-carousel-item-width`  | `uncontained` 布局的卡片宽度                     | 由 `itemWidth` 写入，默认 `200px`                                                                                                                   |
| `--md3e-carousel-gap`         | 卡片间距                                         | 由 `itemSpacing` 写入，默认 `8px`。`uncontained` 轨道的 `gap`，`hero` / `centered-hero` 每页的右侧内边距；`multi-browse` 由脚本读取同一数值计算布局 |
| `--md3e-carousel-item-radius` | 卡片圆角                                         | 横向布局 `28px`；`full-screen` 为 `0px`                                                                                                             |

由于是内联样式，放在 `Md3eCarousel` 内时无法从祖先容器覆盖这四个变量。

关键尺寸（来自 [`carousel.css`](../../../src/pages/components/carousel/carousel.css)）：根节点 `min-width: 0`，视口 `display: block; width: 100%`；`centered-hero` 的每页左右各留 `gap / 2`；`multi-browse` 视口 `overflow: hidden; touch-action: pan-y`，卡片容器为绝对定位并带圆角裁切。

### Md3eCarouselItem

#### Props

| 属性          | 类型      | 默认值       | 说明                                                                                                              |
| ------------- | --------- | ------------ | ----------------------------------------------------------------------------------------------------------------- |
| `interactive` | `boolean` | 默认 `false` | 提供即为 `true`。开启后渲染铺满整张卡片的原生 `button`，点击触发 `action`                                         |
| `disabled`    | `boolean` | 默认 `false` | 禁用整卡点击。仅在 `interactive` 为 `true` 时生效                                                                 |
| `ariaLabel`   | `string`  | —            | 未传入时为 `undefined`。`interactive` 时作为按钮的 `aria-label`；非 `interactive` 时作为卡片根节点的 `aria-label` |

#### Emits

| 事件     | 参数                                    | 触发时机                                                                                                      |
| -------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `action` | `(event: WechatMiniprogram.TouchEvent)` | 用户点击已开启 `interactive` 且未 `disabled` 的卡片。来自原生 `button` 的 `tap`（已阻止冒泡）；其余情况不触发 |

#### Slots

| 插槽      | 作用域参数 | 说明                                                           |
| --------- | ---------- | -------------------------------------------------------------- |
| `default` | —          | 卡片内容：图片、文本和自定义布局。静态项可以在这里放置独立操作 |

#### CSS 变量与尺寸

| 变量                                     | 作用                     | 默认值 / 说明                                         |
| ---------------------------------------- | ------------------------ | ----------------------------------------------------- |
| `--md3e-carousel-height`                 | 卡片高度                 | 回退 `100%`。放在 `Md3eCarousel` 内时继承自轮播根节点 |
| `--md3e-carousel-item-radius`            | 卡片圆角                 | 回退 `28px`。放在 `Md3eCarousel` 内时继承自轮播根节点 |
| `--md3e-color-surface-container-highest` | 卡片背景色               | 主题 token（浅色 `#e6e0e9`，深色 `#36343b`）          |
| `--md3e-color-on-surface`                | 文字颜色；按压状态层颜色 | 主题 token（浅色 `#1d1b20`，深色 `#e6e0e9`）          |

单独使用 `Md3eCarouselItem`（不在 `Md3eCarousel` 内）时，可在其祖先容器上设置 `--md3e-carousel-height` 与 `--md3e-carousel-item-radius`；组件自身的规则只读取、不声明这两个变量。

关键尺寸（来自 [`carousel-item.css`](../../../src/pages/components/carousel/carousel-item.css)）：`position: relative; overflow: hidden`；正文 `z-index: 0`，整卡按钮 `z-index: 1`；按压状态层为 `on-surface` 色、透明度 0.1，过渡 180ms `cubic-bezier(0.2, 0, 0, 1)`，按下时缩短为 60ms。

## 行为与约束

**布局**（`layout`）：

| 取值                   | 实现                                                                                               | 说明                                                                           |
| ---------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `multi-browse`（默认） | 自绘：监听视口的 `touchstart` / `touchmove` / `touchend` / `touchcancel`，用 `setTimeout` 逐帧更新 | 大、中、小三档卡片随手势连续变化，松手吸附到最近的卡片                         |
| `hero`                 | 原生 `swiper`                                                                                      | 主卡靠左：`previous-margin` 为 0，`next-margin` 为 56px，露出下一张            |
| `centered-hero`        | 原生 `swiper`                                                                                      | 主卡居中：两侧 `margin` 各为 48px                                              |
| `uncontained`          | 原生 `scroll-view`（横向）                                                                         | 自由横滑，卡片宽度为 `itemWidth`；滚动位置由原生滚动组件管理，不更新 `v-model` |
| `full-screen`          | 原生 `swiper`（纵向）                                                                              | 纵向整页翻页，`margin` 为 0，卡片圆角 0，不留间距                              |

- **翻页与事件**：除 `uncontained` 外，`v-model` 表示当前主卡片的索引。手势切页时先发出 `update:modelValue`，再发出 `change`；索引没有变化时两者都不发出。`swiper` 布局只响应 `source === 'touch'` 的 `change`（切换时长固定 280ms），父级修改 `v-model` 只改变显示，不触发事件。
- **索引规整**：传入的索引会向下取整并限制在 `[0, lastIndex]`，负数视为 0；`modelValue` 为 `undefined` 时使用内部状态（初始为 0）。
- **间距与宽度**：`hero` / `centered-hero` 的间距表现为每页右侧内边距（`centered-hero` 为左右各一半），且仅在多张卡片时生效。`multi-browse` 的间距上限为视口宽度的 8%，只有一张可见卡片时为 0。
- **`multi-browse` 的手势**：只响应单指触摸，且至少有两张卡片。位移超过 6px 后锁定方向，横向位移更大时才接管为翻页手势，否则交给页面纵向滚动。松手时，若距最后一次移动不到 90ms，按速度投影（最多 ±0.4 张）再四舍五入到最近的卡片；吸附动画 220ms。
- **`multi-browse` 的测量**：视口宽度在组件就绪（`onReady`）与页面尺寸变化（`onResize`）时通过 `useBoundingClientRect('.md3e-carousel')` 测量，测量前按 360px 计算；可见范围之外的卡片为 `display: none`；组件卸载时停止动画。
- **无障碍**：`Md3eCarousel` 根节点固定为 `aria-role="group"`，可用 `ariaLabel` 命名。`Md3eCarouselItem` 在 `interactive` 时把 `ariaLabel` 放到按钮上（根节点不输出 `aria` 属性），非 `interactive` 时根节点为 `aria-role="group"` 并使用 `ariaLabel`。
- **平台限制**：两个组件都声明 `options: { virtualHost: true }`，不渲染额外宿主节点。未使用 `page-container`。`Md3eCarouselItem` 的整卡按钮是重置过样式的原生 `<button size="mini">`，触控区域即整张卡片。

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，`carousel-demo__*` 为页面私有样式。

### 切换布局并渲染卡片

来源：[`src/pages/carousel/index.vue`](../../../src/pages/carousel/index.vue)

```vue
<script setup lang="ts">
import type { CarouselLayout, IconName } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eButton, Md3eCarousel, Md3eCarouselItem, Md3eIcon } from '../../md3e'

const examples: { layout: CarouselLayout, title: string }[] = [
  { layout: 'multi-browse', title: 'Multi-browse' },
  { layout: 'hero', title: 'Hero' },
  { layout: 'centered-hero', title: 'Centered Hero' },
  { layout: 'uncontained', title: 'Uncontained' },
  { layout: 'full-screen', title: 'Full-screen' },
]

const destinations: { id: string, title: string, icon: IconName, tone: string }[] = [
  { id: 'mountains', title: 'Mountains', icon: 'landscape', tone: 'primary' },
  { id: 'forest', title: 'Forest', icon: 'forest', tone: 'secondary' },
  { id: 'beach', title: 'Beach', icon: 'beach_access', tone: 'tertiary' },
  { id: 'sailing', title: 'Sailing', icon: 'sailing', tone: 'primary' },
  { id: 'hiking', title: 'Hiking', icon: 'hiking', tone: 'secondary' },
  { id: 'kayaking', title: 'Kayaking', icon: 'kayaking', tone: 'tertiary' },
]

const layout = ref<CarouselLayout>('multi-browse')
const current = ref(2)
const selectedDestination = ref('')
const currentExample = computed(() => examples.find(example => example.layout === layout.value))

function selectLayout(nextLayout: CarouselLayout) {
  if (nextLayout !== layout.value) {
    current.value = nextLayout === 'multi-browse' ? 2 : 0
    layout.value = nextLayout
  }
}
</script>

<template>
  <view class="carousel-demo__layouts">
    <Md3eButton
      v-for="example in examples"
      :key="example.layout"
      variant="tonal"
      size="xs"
      :selected="layout === example.layout"
      @tap="selectLayout(example.layout)"
    >
      {{ example.title }}
    </Md3eButton>
  </view>

  <view class="carousel-demo__frame">
    <Md3eCarousel
      v-model="current"
      :aria-label="currentExample?.title"
      :items="destinations"
      :layout="layout"
      :height="layout === 'full-screen' ? 320 : 206"
      :item-width="184"
    >
      <template #item="{ item }">
        <Md3eCarouselItem interactive :aria-label="`查看${item.title}`" @action="selectedDestination = item.title">
          <view class="carousel-demo__tile" :class="`carousel-demo__tile--${item.tone}`">
            <Md3eIcon :name="item.icon" :size="24" />
            <text class="carousel-demo__tile-label">{{ item.title }}</text>
          </view>
        </Md3eCarouselItem>
      </template>
    </Md3eCarousel>
  </view>

  <text v-if="selectedDestination">已点按{{ selectedDestination }}</text>
</template>

<style>
.carousel-demo__layouts {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
  margin: 12px 0 8px;
}

.carousel-demo__frame {
  padding: 20px 14px;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 16px;
}

.carousel-demo__tile {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0 2px;
  font-size: 13px;
}

.carousel-demo__tile--primary {
  color: var(--md3e-color-on-primary-container);
  background: var(--md3e-color-primary-container);
}

.carousel-demo__tile--secondary {
  color: var(--md3e-color-on-secondary-container);
  background: var(--md3e-color-secondary-container);
}

.carousel-demo__tile--tertiary {
  color: var(--md3e-color-on-tertiary-container);
  background: var(--md3e-color-tertiary-container);
}

.carousel-demo__tile-label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
  white-space: nowrap;
}
</style>
```

### 用按钮翻页

通过修改 `v-model` 切换卡片；示例页在 `uncontained` 布局下隐藏这组按钮。沿用上例的 `current` 与 `destinations`。

来源：[`src/pages/carousel/index.vue`](../../../src/pages/carousel/index.vue)

```vue
<script setup lang="ts">
import type { IconName } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton } from '../../md3e'

const destinations: { id: string, title: string, icon: IconName, tone: string }[] = [
  { id: 'mountains', title: 'Mountains', icon: 'landscape', tone: 'primary' },
  { id: 'forest', title: 'Forest', icon: 'forest', tone: 'secondary' },
  { id: 'beach', title: 'Beach', icon: 'beach_access', tone: 'tertiary' },
  { id: 'sailing', title: 'Sailing', icon: 'sailing', tone: 'primary' },
  { id: 'hiking', title: 'Hiking', icon: 'hiking', tone: 'secondary' },
  { id: 'kayaking', title: 'Kayaking', icon: 'kayaking', tone: 'tertiary' },
]
const current = ref(2)
</script>

<template>
  <view class="carousel-demo__controls">
    <Md3eButton size="xs" variant="outlined" :disabled="current === 0" @tap="current -= 1">
      上一页
    </Md3eButton>
    <text class="carousel-demo__position">{{ current + 1 }} / {{ destinations.length }}</text>
    <Md3eButton size="xs" variant="outlined" :disabled="current === destinations.length - 1" @tap="current += 1">
      下一页
    </Md3eButton>
  </view>
</template>

<style>
.carousel-demo__controls {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
}

.carousel-demo__position {
  font-size: 14px;
  color: var(--md3e-color-on-surface-variant);
}
</style>
```

## 主题

- `Md3eCarousel` 本身不使用颜色，只提供布局。`Md3eCarouselItem` 的背景与文字取自 `--md3e-color-surface-container-highest` 与 `--md3e-color-on-surface`，定义见 [`src/md3e/theme.css`](../../../src/md3e/theme.css)：浅色主题挂在 `page` 与 `.md3e-theme--light`，深色主题挂在 `.md3e-theme--dark`。在任意容器添加 `md3e-theme--dark` 即可切换该容器内卡片的配色。
- 可覆盖的变量：主题 token，以及单独使用 `Md3eCarouselItem` 时的 `--md3e-carousel-height`、`--md3e-carousel-item-radius`；放在 `Md3eCarousel` 内时这四个 `--md3e-carousel-*` 变量由属性决定。

## 已知限制

- 组件不提供自动播放、循环、指示器等选项；这些需求需由页面在 `change` 事件中自行实现。
- `uncontained` 布局是自由滚动，不与 `v-model` 同步。
- `height`、`itemWidth`、`itemSpacing` 只接受像素数值，不支持百分比或 CSS 字符串。
- `multi-browse` 的视口宽度只在组件就绪和页面尺寸变化时测量；容器宽度因布局变化而改变时不会自动重新测量。
