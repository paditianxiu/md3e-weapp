---
family: side-sheet
title: SideSheet 侧边面板
components:
  - name: Md3eSideSheet
    source: src/md3e/side-sheet/SideSheet.vue
  - name: Md3eSideSheetPanel
    source: src/md3e/side-sheet/SideSheetPanel.vue
    internal: true
demo: src/pages/side-sheet/index.vue
screenshot: docs/images/components/side-sheet.png
pageContainer: true
---

# SideSheet 侧边面板

> 贴在页面侧边的面板：标准式作为内联侧栏随布局展开，模态式通过原生 `page-container` 从右侧滑出并显示遮罩。

## 用途

在不离开当前页面的前提下展示详情、筛选条件或辅助操作。标准式（`standard`）作为横向 flex 容器末端的侧栏，以宽度过渡展开和收起，适合与主体内容并排查看；模态式（`modal`）从右侧滑出并显示遮罩，适合需要用户专注处理的筛选或设置。两种形态共用同一套插槽：默认插槽放正文，`#actions` 放底部操作。

## 导入

```vue
<script setup lang="ts">
import type { SideSheetDismissReason, SideSheetVariant } from '../../md3e'
import { Md3eSideSheet } from '../../md3e'
</script>
```

## 示例（摘自示例页）

### 标准式：与主体并排的详情面板

来源：[`src/pages/side-sheet/index.vue`](../../../src/pages/side-sheet/index.vue)。`side-sheet-demo__*` 为示例页私有样式。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eSideSheet } from '../../md3e'

const detailsOpen = ref(true)
</script>

<template>
  <view class="side-sheet-demo__workspace">
    <view class="side-sheet-demo__main">
      <text class="side-sheet-demo__item">轻便双肩包</text>
      <Md3eButton size="xs" variant="tonal" @tap="detailsOpen = !detailsOpen">
        {{ detailsOpen ? '收起详情' : '查看详情' }}
      </Md3eButton>
    </view>
    <Md3eSideSheet v-model="detailsOpen" headline="商品详情" :width="172" divider>
      <view class="side-sheet-demo__details">
        <text>容量 · 18 升</text>
        <text>重量 · 450 克</text>
        <text>材质 · 再生尼龙</text>
        <text>内置隔层可放入 13 英寸笔记本电脑。外侧口袋适合收纳水瓶和随身物品。</text>
      </view>
    </Md3eSideSheet>
  </view>
</template>

<style>
.side-sheet-demo__workspace {
  display: flex;
  height: 232px;
  overflow: hidden;
  background: var(--md3e-color-surface-container);
  border-radius: 16px;
}

.side-sheet-demo__main {
  box-sizing: border-box;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  min-width: 0;
  padding: 12px;
}

.side-sheet-demo__item {
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.side-sheet-demo__details {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
}
</style>
```

### 模态式：筛选面板与底部操作

来源：同上。`component-demo__*` 类来自示例页共用样式 `src/styles/component-demo.css`，`side-sheet-demo__filters` 为示例页私有样式；「打开悬浮样式」按钮通过 `detached` 切换为带 16px 间距的全圆角面板。

```vue
<script setup lang="ts">
import { reactive, ref } from 'wevu'
import { Md3eButton, Md3eCheckbox, Md3eSideSheet } from '../../md3e'

const filtersOpen = ref(false)
const detached = ref(false)
const availableFilters = [
  { key: 'inStock', label: '有现货' },
  { key: 'freeShipping', label: '包邮' },
  { key: 'discount', label: '参与促销' },
] as const
const draft = reactive({ inStock: true, freeShipping: false, discount: false })
const filters = ref({ ...draft })
const applied = ref('')

function openFilters(inset: boolean) {
  detached.value = inset
  Object.assign(draft, filters.value)
  filtersOpen.value = true
}

function applyFilters() {
  filters.value = { ...draft }
  const labels = availableFilters.filter(filter => draft[filter.key]).map(filter => filter.label)
  applied.value = labels.length ? `当前筛选 · ${labels.join('、')}` : '已清除筛选'
  filtersOpen.value = false
}
</script>

<template>
  <view>
    <view class="component-demo__row">
      <Md3eButton @tap="openFilters(false)">打开筛选</Md3eButton>
      <Md3eButton variant="outlined" @tap="openFilters(true)">打开悬浮样式</Md3eButton>
    </view>
    <text v-if="applied" class="component-demo__note" aria-live="polite">{{ applied }}</text>

    <Md3eSideSheet v-model="filtersOpen" variant="modal" headline="筛选" :detached="detached" divider>
      <view class="side-sheet-demo__filters">
        <Md3eCheckbox v-for="filter in availableFilters" :key="filter.key" v-model="draft[filter.key]" :label="filter.label" />
      </view>
      <template #actions>
        <Md3eButton @tap="applyFilters">应用</Md3eButton>
        <Md3eButton variant="text" @tap="filtersOpen = false">取消</Md3eButton>
      </template>
    </Md3eSideSheet>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.side-sheet-demo__filters {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}
</style>
```

## 组件一览

| 组件                 | 源文件                                                                                      | 说明                                                                                                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eSideSheet`      | [`src/md3e/side-sheet/SideSheet.vue`](../../../src/md3e/side-sheet/SideSheet.vue)           | 公开组件。类型见 [`types.ts`](../../../src/md3e/side-sheet/types.ts)，标准式容器样式见 [`side-sheet.css`](../../../src/md3e/side-sheet/side-sheet.css)                                    |
| `Md3eSideSheetPanel` | [`src/md3e/side-sheet/SideSheetPanel.vue`](../../../src/md3e/side-sheet/SideSheetPanel.vue) | 内部实现组件，未经 `src/md3e/index.ts` 导出。负责标题栏、关闭按钮、可滚动正文与操作区，被两种形态复用；样式见 [`side-sheet-panel.css`](../../../src/md3e/side-sheet/side-sheet-panel.css) |

## API

### Md3eSideSheet

#### Props

| 属性             | 类型                                          | 默认值           | 说明                                                                                                                                               |
| ---------------- | --------------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue`     | `boolean \| null`                             | `null`           | 显隐状态，通过 `v-model` 绑定。`null` 表示非受控：初始状态取 `defaultOpen`，之后由组件自行维护；传入 `true` / `false` 时每次变更都会同步到内部状态 |
| `defaultOpen`    | `boolean`                                     | `false`          | 非受控时的初始显隐，仅在 `modelValue` 为 `null` 时生效                                                                                             |
| `variant`        | `SideSheetVariant`（`'standard' \| 'modal'`） | `'standard'`     | `standard`：内联侧栏，以宽度过渡展开 / 收起，不使用 `page-container`；`modal`：通过原生 `page-container` 从右侧滑出并显示遮罩                      |
| `headline`       | `string`                                      | —                | 标题。未传入时为 `undefined`，不渲染标题文字（关闭按钮仍显示）；同时作为读屏名称的第一回退                                                         |
| `ariaLabel`      | `string`                                      | —                | 面板的读屏名称。未传入时为 `undefined`，回退到 `headline`，再回退到 `'侧边面板'`                                                                   |
| `closeLabel`     | `string`                                      | `'关闭侧边面板'` | 关闭按钮的读屏名称                                                                                                                                 |
| `width`          | `number`                                      | `256`            | 展开宽度，单位 px，最大 400；传入非正数或 `Infinity` 时按 256 处理                                                                                 |
| `detached`       | `boolean`                                     | —                | 悬浮样式：面板与边缘留出 16px 间距并使用全圆角。未传入时为 `undefined`，提供即为 `true`                                                            |
| `divider`        | `boolean`                                     | —                | 分隔线：标准式画在面板左缘，模态式画在 `#actions` 上方。未传入时为 `undefined`，提供即为 `true`                                                    |
| `dismissOnScrim` | `boolean`                                     | `true`           | 模态式点按遮罩是否关闭；对标准式无效                                                                                                               |
| `zIndex`         | `number`                                      | `1000`           | 模态式原生 `page-container` 的层级；对标准式无效                                                                                                   |

#### Emits

| 事件                | 参数                               | 触发时机                                                                         |
| ------------------- | ---------------------------------- | -------------------------------------------------------------------------------- |
| `update:modelValue` | `(open: boolean)`                  | 组件关闭时发出 `false`，先于 `dismiss`                                           |
| `dismiss`           | `(reason: SideSheetDismissReason)` | 组件因关闭按钮、遮罩、系统返回键或页面隐藏而关闭之后。页面直接修改绑定值不会触发 |

`SideSheetDismissReason` 的取值（定义于 [`types.ts`](../../../src/md3e/side-sheet/types.ts)）：

- `'close-button'`：点按标题栏的关闭按钮，两种形态都可能触发。
- `'scrim'`：模态式点按遮罩或 `detached` 样式的透明边距区，受 `dismiss-on-scrim` 限制。
- `'back'`：模态式下按系统返回键。
- `'hide'`：模态式展开期间宿主页面触发 `onHide`。

#### Slots

| 插槽      | 作用域参数 | 说明                                                                            |
| --------- | ---------- | ------------------------------------------------------------------------------- |
| `default` | —          | 正文，渲染在可纵向滚动的 `scroll-view` 内（隐藏滚动条），内边距 `4px 24px 16px` |
| `actions` | —          | 底部操作区；提供时才渲染。flex 换行、间距 `8px`、内边距 `8px 24px 12px`         |

#### CSS 变量与尺寸

| 变量                                 | 作用                                               | 默认值 / 说明                                                           |
| ------------------------------------ | -------------------------------------------------- | ----------------------------------------------------------------------- |
| `--md3e-side-sheet-width`            | 面板展开宽度（组件运行时写入标准式容器的 `style`） | `${width}px`；标准式展开后的容器宽度 = 该值 + `--md3e-side-sheet-inset` |
| `--md3e-side-sheet-inset`            | `detached` 悬浮样式的外间距                        | 默认 `0px`；`.md3e-side-sheet--detached` 下为 `16px`                    |
| `--md3e-color-surface`               | 标准式面板背景                                     | 取自主题 token                                                          |
| `--md3e-color-surface-container-low` | 模态式面板背景                                     | 取自主题 token                                                          |
| `--md3e-color-on-surface`            | 面板文字颜色                                       | 取自主题 token                                                          |
| `--md3e-color-on-surface-variant`    | 标题栏文字颜色                                     | 取自主题 token                                                          |
| `--md3e-color-outline-variant`       | `divider` 分隔线颜色                               | 取自主题 token                                                          |

关键尺寸（来自 [`side-sheet.css`](../../../src/md3e/side-sheet/side-sheet.css) 与 [`side-sheet-panel.css`](../../../src/md3e/side-sheet/side-sheet-panel.css)）：

- 标准式：容器关闭时 `width: 0`、`visibility: hidden`、`pointer-events: none`，展开时宽度过渡 `260ms cubic-bezier(0.2, 0, 0, 1)`；`prefers-reduced-motion: reduce` 时无过渡。面板绝对定位于容器内，`detached` 时上、右、下各留 `16px`。
- 模态式：`page-container` 为 `position="right"`、`duration` 280ms，遮罩 `rgba(0, 0, 0, 0.32)`；容器宽度 = `width` +（`detached` 时 `16px`，否则 `0`），`detached` 时 `max-width: calc(100vw - 16px)`。面板圆角 `16px 0 0 16px`（`detached` 为 `16px`），阴影 `0 1px 2px rgb(0 0 0 / 30%), 0 1px 3px 1px rgb(0 0 0 / 15%)`，底部内边距 `env(safe-area-inset-bottom, 0)`（`detached` 时改为下外边距 `max(16px, env(safe-area-inset-bottom, 0px))`）。
- 面板：标题栏最小高度 `48px`，内边距 `12px 12px 0 24px`；标题 `22px / 28px`，单行省略；关闭按钮为 `Md3eIconButton`（默认 `size="s"`），图标 `24px`，触控区域不小于 48 × 48px。

## 行为与约束

- 受控 / 非受控：`modelValue` 为 `null`（默认）时非受控，初始显隐取 `defaultOpen`，之后忽略 `modelValue` 的变化；传入 `true` / `false` 时受控，每次变更同步到内部显隐。两种模式下组件关闭都会发出 `update:modelValue(false)` 与 `dismiss(reason)`；页面直接修改绑定值只改变显示，不触发 `dismiss`。
- 关闭守卫：未展开时所有关闭请求都被忽略；`scrim` 原因受 `dismiss-on-scrim` 限制，`close-button`、`back`、`hide` 不受限制。
- 标准式：容器为 `display: flex; flex: none; align-self: stretch`，应放在有高度的横向 flex 容器末端，对面的主体区域用 `flex: 1` 与 `min-width: 0` 随侧栏伸缩。展开 / 收起通过容器宽度过渡完成；关闭时容器带 `aria-hidden="true"`，面板不卸载。标准式没有遮罩与原生容器，`dismiss` 只会以 `close-button` 触发。
- 模态式：原生 `page-container` 只在需要时挂载——首次展开时挂载，离开动画结束（`afterleave`）且已关闭、或宿主页面 `onHide` 时卸载，因此多个收起的模态实例不会常驻占用原生容器；运行时切换 `variant` 会按当前显隐重新决定是否挂载。`detached` 样式的透明边距区也可点按关闭（`scrim`）。
- 事件顺序：`update:modelValue(false)` → `dismiss(reason)`。`page-container` 的 `afterleave` 只用于卸载容器，不发出事件。
- 无障碍：模态式面板 `aria-role="dialog"` 且 `aria-modal="true"`，标准式面板 `aria-role="region"`；`aria-label` 取 `ariaLabel` → `headline` → `'侧边面板'`。关闭按钮 `aria-label` 取 `closeLabel`。
- 平台限制（`page-container`，仅模态式）：`position="right"`、`duration` 280ms、`z-index` 默认 `1000`、`overlay-style` 为 `rgba(0, 0, 0, 0.32)`。微信小程序同一页面同时只能有一个 `<page-container>` 处于展开状态，模态式与本库其他原生弹层只能依次显示；每页只放一个展开中的实例，需要多种内容时复用同一实例切换内容。系统返回键会先关闭原生容器，组件在 `beforeleave` 中把仍处于展开状态的实例以 `back` 原因关闭并同步发出 `update:modelValue(false)`。
- 组件启用了 `virtualHost: true` 与 `multipleSlots: true`（默认插槽与 `#actions` 可同时使用）。

## 主题

- 面板颜色全部取自 `src/md3e/theme.css` 的主题 token：标准式背景 `--md3e-color-surface`，模态式背景 `--md3e-color-surface-container-low`，文字 `--md3e-color-on-surface` / `--md3e-color-on-surface-variant`，分隔线 `--md3e-color-outline-variant`。浅色为默认主题；在任意容器添加 `md3e-theme--dark` 可切换该容器内的组件主题。模态式遮罩颜色固定为 `rgba(0, 0, 0, 0.32)`，不随主题变化。
- 组件没有专门用于覆盖的尺寸变量：`--md3e-side-sheet-width` 由 `width` 计算后写入，`--md3e-side-sheet-inset` 由 `detached` 决定；颜色通过覆盖主题 token 调整。

## 已知限制

- 模态式受 `page-container` 单实例限制：每页同一时刻只能有一个展开的原生弹层（见「行为与约束」）。
- `width` 上限为 400px；模态式 `detached` 时容器最大宽度为 `calc(100vw - 16px)`。
- 模态式展开期间宿主页面触发 `onHide`（例如跳转到其他页面）会直接关闭并以 `hide` 触发 `dismiss`，原生容器随即卸载。
- `dismiss-on-scrim` 与 `z-index` 仅对模态式生效。
