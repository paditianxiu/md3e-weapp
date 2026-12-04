---
family: icon
title: Icon 图标
components:
  - name: Md3eIcon
    source: src/md3e/icon/Icon.vue
demo: src/pages/icon/index.vue
screenshot: docs/images/components/icon.png
pageContainer: false
---

# Icon 图标

> `Md3eIcon` 离线渲染 Material Symbols Rounded 图标：内置全部 4,301 个名称，支持填充切换，其中 93 个常用字形及其别名还可调节字重、灰度与光学尺寸。

## 用途

`Md3eIcon` 为按钮、图标按钮、芯片、分段按钮、导航等组件提供图标，也可单独使用。全部名称与字体随组件库打包，不依赖网络；`Md3eButton` 等宿主通过 `--md3e-button-icon-size` 让插槽中的图标自动跟随尺寸与颜色。首页的 Icon 入口是可搜索、可复制名称的完整图标目录。

## 导入

```vue
<script setup lang="ts">
import type { IconName } from '../../md3e'
import { Md3eIcon } from '../../md3e'
</script>
```

`IconName` 是 `iconGlyphIndex` 的键集合，即 4,301 个名称的字符串字面量联合，定义于 [`src/md3e/icon/glyphs.ts`](../../../src/md3e/icon/glyphs.ts)。

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)；`icon-demo__*`、`icon-search__*`、`icon-catalog__*` 为示例页私有类，定义在示例页底部的 `<style>` 中，复制示例时需一并复制或替换为自己的布局类。示例页没有引用私有子组件。

### 默认、填充与字重

来源：[`src/pages/icon/index.vue`](../../../src/pages/icon/index.vue)（示例页把每个图标包在可点按复制的容器中，此处只保留图标）

```vue
<script setup lang="ts">
import type { IconName } from '../../md3e'
import { Md3eIcon } from '../../md3e'

const icons: IconName[] = ['home', 'favorite', 'settings', 'star']
const rows = [
  { id: 'default', fill: false, weight: 400 },
  { id: 'filled', fill: true, weight: 400 },
  { id: 'bold', fill: false, weight: 700 },
]
</script>

<template>
  <view v-for="row in rows" :key="row.id" class="icon-demo__row">
    <Md3eIcon
      v-for="name in icons"
      :key="name"
      :name="name"
      :size="40"
      :fill="row.fill"
      :weight="row.weight"
    />
  </view>
</template>
```

### 搜索框中的图标

来源：[`src/pages/icon/index.vue`](../../../src/pages/icon/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eIcon } from '../../md3e'

const query = ref('')
const scrollTop = ref(0)

function updateQuery(value: string) {
  query.value = value
  if (scrollTop.value > 0) {
    scrollTop.value = 0
    wx.pageScrollTo({ scrollTop: 0, duration: 0 })
  }
}

function onSearchInput(event: WechatMiniprogram.Input) {
  updateQuery(event.detail.value)
}
</script>

<template>
  <view class="icon-search__field">
    <Md3eIcon name="search" :size="20" />
    <input
      class="icon-search__input"
      type="text"
      confirm-type="search"
      :value="query"
      placeholder="搜索图标名称"
      aria-label="搜索图标名称"
      @input="onSearchInput"
    >
    <view
      v-if="query"
      class="icon-search__clear"
      aria-role="button"
      aria-label="清空搜索"
      hover-class="icon-search__clear--pressed"
      @tap="updateQuery('')"
    >
      <Md3eIcon name="close" :size="18" />
    </view>
  </view>
</template>
```

`.icon-search__field` 是最小高度 48px 的胶囊容器（背景 `--md3e-color-surface-container`，文字颜色 `--md3e-color-on-surface-variant`）；两个图标只设置了 `size`，颜色继承自容器。

### 枚举全部名称的图标目录

这是仓库源码示例。枚举需要内部数据 `iconGlyphIndex`。npm 用户可以从 `@md3e/ui` 导入 `Md3eIcon` 和 `IconName`，该入口不导出内部索引。

来源：[`src/pages/icon/index.vue`](../../../src/pages/icon/index.vue)（省略了计数文本；`query`、`scrollTop` 与上一例共用）

```vue
<script setup lang="ts">
import type { IconName } from '../../md3e'
import { computed, ref, usePageScrollThrottle } from 'wevu'
import { Md3eIcon } from '../../md3e'
import { iconGlyphIndex } from '../../md3e/icon/glyphs'

const catalogNames = (Object.keys(iconGlyphIndex) as IconName[]).sort()
const columns = 4
const rowHeight = 88
const stepRows = 8
const windowRows = 32
const gridStyle = `grid-template-columns:repeat(${columns},minmax(0,1fr));grid-auto-rows:${rowHeight}px`

const query = ref('')
const searchTerm = computed(() => query.value.trim().toLowerCase().replace(/[\s-]+/g, '_'))
const matchingNames = computed(() => {
  const term = searchTerm.value
  return term ? catalogNames.filter(name => name.includes(term)) : catalogNames
})
const totalRows = computed(() => Math.ceil(matchingNames.value.length / columns))
const scrollTop = ref(0)
const startRow = computed(() => {
  // Keep a block of preceding rows mounted to account for the content above the grid.
  const scrollBlock = Math.floor(scrollTop.value / (rowHeight * stepRows))
  const lastStartRow = Math.max(0, totalRows.value - windowRows)
  return Math.min(lastStartRow, Math.max(0, (scrollBlock - 1) * stepRows))
})
const endRow = computed(() => Math.min(totalRows.value, startRow.value + windowRows))
const visibleNames = computed(() => matchingNames.value.slice(startRow.value * columns, endRow.value * columns))
const beforeStyle = computed(() => `height:${startRow.value * rowHeight}px`)
const afterStyle = computed(() => `height:${(totalRows.value - endRow.value) * rowHeight}px`)

usePageScrollThrottle((event) => {
  scrollTop.value = event.scrollTop
}, { interval: 32 })

function copyName(name: IconName) {
  wx.setClipboardData({
    data: name,
    fail: () => wx.showToast({ title: '复制失败，请重试', icon: 'none' }),
  })
}
</script>

<template>
  <block v-if="matchingNames.length">
    <view :style="beforeStyle" aria-hidden="true" />
    <view class="icon-catalog__grid" :style="gridStyle">
      <view
        v-for="name in visibleNames"
        :key="name"
        class="icon-catalog__tile"
        aria-role="button"
        :aria-label="`复制 ${name}`"
        hover-class="icon-catalog__tile--pressed"
        @tap="copyName(name)"
      >
        <Md3eIcon :name="name" :size="28" />
        <text class="icon-catalog__name">{{ name }}</text>
      </view>
    </view>
    <view :style="afterStyle" aria-hidden="true" />
  </block>
</template>
```

目录按滚动位置只挂载 32 行（4 列 × 88px），前后用等高的占位 `view` 撑开；搜索词会把空格与连字符规范化为下划线再做包含匹配。

## 组件一览

| 组件       | 源文件                                                      | 说明                                        |
| ---------- | ----------------------------------------------------------- | ------------------------------------------- |
| `Md3eIcon` | [`src/md3e/icon/Icon.vue`](../../../src/md3e/icon/Icon.vue) | 公开组件，根节点为 `<text>`，无插槽、无事件 |

同目录的配套文件（不对外导出）：

- [`glyphs.ts`](../../../src/md3e/icon/glyphs.ts)：`iconGlyphIndex`（名称 → 目录索引）、`IconName`、`adjustableIconGlyphs`（支持可变轴的 93 个索引）、`outlineIconBase = 0xF1000`、`filledIconBase = 0xF3000`。
- [`icon.css`](../../../src/md3e/icon/icon.css)：组件样式，引入 `icon-font.css`。
- [`icon-font.css`](../../../src/md3e/icon/icon-font.css)：两个 `@font-face`，WOFF2 以 base64 内嵌（约 0.6 MB）。

## API

### Md3eIcon

#### Props

| 属性          | 类型       | 默认值    | 说明                                                                                                                                                       |
| ------------- | ---------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | `IconName` | —（必填） | 图标名称，取值见示例页的图标目录                                                                                                                           |
| `size`        | `number`   | —         | 像素尺寸（宽、高与字号），写入 `--md3e-icon-size`。未传入时为 `undefined`，依次回退到 `--md3e-button-icon-size`、`24px`；仅当 `0 < size < Infinity` 时生效 |
| `fill`        | `boolean`  | —         | 填充。默认 `false`，未传入时为 `undefined`                                                                                                                 |
| `weight`      | `number`   | `400`     | 字重轴 `wght`，夹取到 100–700                                                                                                                              |
| `grade`       | `number`   | `0`       | 灰度轴 `GRAD`，夹取到 -50–200                                                                                                                              |
| `opticalSize` | `number`   | `24`      | 光学尺寸轴 `opsz`，夹取到 20–48                                                                                                                            |
| `label`       | `string`   | —         | 无障碍标签，提供后输出 `aria-label` 与 `aria-role="img"`。未传入时为 `undefined`，图标对读屏隐藏                                                           |

#### Emits

无。

#### Slots

无。

#### CSS 变量与尺寸

| 变量                        | 作用               | 默认值 / 说明                                                                                                                                                          |
| --------------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--md3e-icon-size`          | 图标宽、高与字号   | 由 `size` 属性内联写入（如 `24px`）；未设置时回退 `--md3e-button-icon-size`，再回退 `24px`                                                                             |
| `--md3e-icon-resolved-size` | 内部变量：最终尺寸 | `var(--md3e-icon-size, var(--md3e-button-icon-size, 24px))`                                                                                                            |
| `--md3e-button-icon-size`   | 宿主声明的图标尺寸 | `Md3eButton`：`xs` / `s` 为 `20px`、`m` 为 `24px`、`l` 为 `32px`、`xl` 为 `40px`；`Md3eIconButton`：`xs` 为 `20px`、`s` / `m` 为 `24px`、`l` 为 `32px`、`xl` 为 `40px` |

字体：

| 字体族                    | 用途                                                                                                     | `font-weight` |
| ------------------------- | -------------------------------------------------------------------------------------------------------- | ------------- |
| `Md3e Rounded Catalog`    | 全部 4,001 个码点，描边（`0xF1000 + 索引`）与填充（`0xF3000 + 索引`）两种固定样式，轴固定为 400 / 0 / 24 | `400`         |
| `Md3e Symbols Adjustable` | `adjustableIconGlyphs` 中的 93 个码点，可变字体子集，由 `font-variation-settings` 控制                   | `100 700`     |

其他样式：`display: inline-block`、`flex: none`、`overflow: hidden`、`line-height: 1`、`vertical-align: middle`、`color: currentcolor`、`direction: ltr`、`user-select: none`。

## 行为与约束

- 尺寸优先级：`size` 属性 > 宿主的 `--md3e-button-icon-size` > `24px`。在按钮的 `#icon` 插槽里不传 `size`，即继承按钮的图标尺寸。
- 颜色：`color: currentcolor`，继承父级文字颜色；在按钮插槽里即继承按钮内容色。
- `fill`：目录字体下切换到填充码点；可变字体下写入 `'FILL' 1`。
- 可变轴：`weight`、`grade`、`opticalSize` 分别夹取到 100–700、-50–200、20–48（越界取边界值，非数字取默认值）。仅当三者不全为默认值（400 / 0 / 24）且该图标在 `adjustableIconGlyphs` 中时，才切换到可变字体并输出 `font-variation-settings: 'FILL' x, 'wght' w, 'GRAD' g, 'opsz' o`。
- 其余图标传入非默认轴值时被静默忽略，仍按 400 / 0 / 24 渲染。
- 未注册的名称回退为 `help` 图标；`IconName` 类型在编译期已阻止这种情况。
- 别名：多个名称可指向同一码点，例如 `favorite` / `favorite_border`、`star` / `star_border`、`delete` / `delete_outline`。
- 无障碍：未传 `label` 时 `aria-hidden="true"`；传入后输出 `aria-label` 与 `aria-role="img"`。
- 三个数字轴在 `withDefaults` 中都有默认值：源码注释说明省略的数字属性会以 `0` 从原生组件到达，因此不能依赖 `undefined`。
- 平台：`virtualHost: true`，组件不渲染额外宿主节点；根节点是 `<text>`。

图标目录与生成：

- 全量名称和字体由 `scripts/generate-icon-font.py` 从参考项目 `m3exp-web` 的 `packages/m3e-tokens/fonts` 目录生成（Material Symbols Rounded 2.975，Google 字体的子集，Apache-2.0）。需要为更多名称开放其余三个轴时，可以把它们添加到脚本的 `VARIABLE_NAMES` 后重新生成。当前 `VARIABLE_NAMES` 列出 94 个名称，对应 93 个不同码点（`camera_alt` 与 `photo_camera` 同码点）。
- `icon-font.css` 头部注释引用的 `LICENSE-material-symbols.txt`（脚本会从参考项目复制到 `src/md3e/icon/`）本仓库当前不含该文件。
- `m3exp-web` 是外部参考项目，本仓库不含其源码。
- `iconGlyphIndex` 未从桶文件导出；示例页通过 `../../md3e/icon/glyphs` 深路径导入以枚举全部名称。

## 主题

- 图标颜色继承自父级 `color`，因此随父级所在主题切换；在任意容器添加 `md3e-theme--dark` 即可切换该容器内组件的主题。
- 示例页用 `color: var(--md3e-color-primary)` 为图标行着色、`--md3e-color-on-surface-variant` 为搜索框着色；两者均来自 [`src/md3e/theme.css`](../../../src/md3e/theme.css)。
- 可覆盖的变量只有 `--md3e-icon-size`（通常由 `size` 属性代劳）。

## 已知限制

- 只有 93 个码点支持 `weight` / `grade` / `opticalSize`，其余图标传入非默认值不生效也不报错。
- `icon-font.css` 约 0.6 MB，以 base64 随组件库打包；`scripts/generate-icon-font.py` 当前没有按名称裁剪的参数，需要减小体积时要修改脚本后重新生成。
- 没有插槽，不能放置自定义图形。
- 名称列表（`iconGlyphIndex`）不从桶文件导出。
