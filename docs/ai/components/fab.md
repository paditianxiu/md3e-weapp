---
family: fab
title: Fab / ExtendedFab 悬浮操作按钮
components:
  - name: Md3eFab
    source: src/md3e/fab/Fab.vue
  - name: Md3eExtendedFab
    source: src/md3e/extended-fab/ExtendedFab.vue
  - name: Md3eFabButton
    source: src/md3e/fab/FabButton.vue
    internal: true
demo: src/pages/fab/index.vue
screenshot: docs/images/components/fab.png
pageContainer: false
---

# Fab / ExtendedFab 悬浮操作按钮

> `Md3eFab` 与 `Md3eExtendedFab` 用于突出页面的主要操作：前者只显示图标，后者附带操作文案并可收起文字。

## 用途

悬浮操作按钮（FAB）承载页面最核心的操作，例如新建、撰写或保存。`Md3eFab` 提供四档尺寸与六种配色的图标按钮；`Md3eExtendedFab` 提供带文字的扩展按钮，可通过 `is-expanded` 收起文字，以便在滚动时让出空间。两者都基于同一个内部实现 `Md3eFabButton`，按压反馈、配色和尺寸规则一致。组件本身不做悬浮定位，位置由页面控制。

## 导入

```vue
<script setup lang="ts">
import type { ExtendedFabSize, FabColor, FabSize } from '../../md3e'
import { Md3eExtendedFab, Md3eFab } from '../../md3e'
</script>
```

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，`fab-demo__*` 为页面私有样式。

### Fab 尺寸

来源：[`src/pages/fab/index.vue`](../../../src/pages/fab/index.vue)

```vue
<script setup lang="ts">
import type { FabSize } from '../../md3e'
import { ref } from 'wevu'
import { Md3eFab } from '../../md3e'

const fabSizes: { value: FabSize, label: string, height: number }[] = [
  { value: 'baseline', label: 'Baseline', height: 56 },
  { value: 'medium', label: 'Medium', height: 80 },
  { value: 'large', label: 'Large', height: 96 },
]
const lastAction = ref('点按悬浮操作按钮试试')
</script>

<template>
  <view v-for="item in fabSizes" :key="item.value" class="fab-demo__size-row">
    <view class="fab-demo__size-label">
      <text>{{ item.label }}</text>
      <text>{{ item.height }}px</text>
    </view>
    <Md3eFab :size="item.value" aria-label="新建文件" @tap="lastAction = `新建文件：${item.label}`" />
  </view>
  <view class="fab-demo__size-row">
    <view class="fab-demo__size-label">
      <text>Small</text>
      <text>40px 兼容尺寸</text>
    </view>
    <Md3eFab size="small" icon="edit" aria-label="编辑文件" @tap="lastAction = '编辑文件'" />
  </view>
  <text>{{ lastAction }}</text>
</template>

<style>
.fab-demo__size-row {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 12px 0;
}

.fab-demo__size-label {
  flex: 0 0 100px;
  font-size: 14px;
  line-height: 20px;
}
</style>
```

### 六种配色

`Fab` 与 `ExtendedFab` 共用同一组配色。

来源：[`src/pages/fab/index.vue`](../../../src/pages/fab/index.vue)

```vue
<script setup lang="ts">
import type { FabColor } from '../../md3e'
import { ref } from 'wevu'
import { Md3eExtendedFab, Md3eFab } from '../../md3e'

const colors: FabColor[] = ['primary-container', 'secondary-container', 'tertiary-container', 'primary', 'secondary', 'tertiary']
const lastAction = ref('点按悬浮操作按钮试试')
</script>

<template>
  <view v-for="color in colors" :key="color">
    <text>{{ color }}</text>
    <view class="fab-demo__row">
      <Md3eFab :color="color" icon="edit" aria-label="撰写消息" @tap="lastAction = `撰写消息：${color}`" />
      <Md3eExtendedFab :color="color" icon="edit" label="撰写消息" @tap="lastAction = `撰写消息：${color}`" />
    </view>
  </view>
  <text>{{ lastAction }}</text>
</template>

<style>
.fab-demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  padding: 8px 0 12px;
}
</style>
```

### ExtendedFab 展开与收起

来源：[`src/pages/fab/index.vue`](../../../src/pages/fab/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eExtendedFab, Md3eSwitch } from '../../md3e'

const expanded = ref(true)
const lastAction = ref('点按悬浮操作按钮试试')
</script>

<template>
  <Md3eSwitch v-model="expanded" label="展开文字标签" />
  <!-- 收起后保留操作名称。纯文字按钮始终保持展开。 -->
  <Md3eExtendedFab
    :is-expanded="expanded"
    color="tertiary-container"
    icon="edit"
    label="撰写消息"
    @tap="lastAction = '撰写消息'"
  />
  <Md3eExtendedFab :is-expanded="expanded" label="保存草稿" @tap="lastAction = '保存草稿'" />
  <text>{{ lastAction }}</text>
</template>
```

### 随内容滚动收起

把 `scroll-view` 的 `@scroll` 映射到 `is-expanded`：向下滚动收起，向上滚动或回到顶部展开。

来源：[`src/pages/fab/index.vue`](../../../src/pages/fab/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eExtendedFab } from '../../md3e'

const scrollExpanded = ref(true)
const lastAction = ref('点按悬浮操作按钮试试')
let previousScrollTop = 0

function onScroll(event: WechatMiniprogram.CustomEvent<{ scrollTop: number }>) {
  const offset = event.detail.scrollTop
  if (offset === previousScrollTop) {
    return
  }
  scrollExpanded.value = offset <= 8 || offset < previousScrollTop
  previousScrollTop = offset
}
</script>

<template>
  <view class="fab-demo__viewport">
    <scroll-view class="fab-demo__scroll" scroll-y @scroll="onScroll">
      <view v-for="index in 12" :key="index" class="fab-demo__list-item">
        <text>旅行记录 {{ index }}</text>
      </view>
      <view class="fab-demo__scroll-spacer" />
    </scroll-view>
    <view class="fab-demo__floating">
      <Md3eExtendedFab
        :is-expanded="scrollExpanded"
        icon="add"
        label="添加记录"
        @tap="lastAction = '添加旅行记录'"
      />
    </view>
  </view>
  <text>{{ lastAction }}</text>
</template>

<style>
.fab-demo__viewport {
  position: relative;
  overflow: hidden;
  background: var(--md3e-color-surface);
  border-radius: 16px;
}

.fab-demo__scroll {
  height: 260px;
}

.fab-demo__list-item {
  padding: 16px;
  font-size: 14px;
  line-height: 24px;
  border-bottom: 1px solid var(--md3e-color-outline-variant);
}

.fab-demo__scroll-spacer {
  height: 88px;
}

.fab-demo__floating {
  position: absolute;
  inset-inline-end: 16px;
  bottom: 16px;
}
</style>
```

## 组件一览

| 组件              | 源文件                                                                                    | 说明                                                                                                                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eFab`         | [`src/md3e/fab/Fab.vue`](../../../src/md3e/fab/Fab.vue)                                   | 公开组件，图标 FAB                                                                                                                                                                                    |
| `Md3eExtendedFab` | [`src/md3e/extended-fab/ExtendedFab.vue`](../../../src/md3e/extended-fab/ExtendedFab.vue) | 公开组件，带文字的扩展 FAB                                                                                                                                                                            |
| `Md3eFabButton`   | [`src/md3e/fab/FabButton.vue`](../../../src/md3e/fab/FabButton.vue)                       | 内部实现组件，不对外导出。`Md3eFab`、`Md3eExtendedFab` 与 [`Md3eFabMenu`](./fab-menu.md) 共用；样式在 [`fab.css`](../../../src/md3e/fab/fab.css)，类型在 [`types.ts`](../../../src/md3e/fab/types.ts) |

## API

### Md3eFab

#### Props

| 属性        | 类型                                                                                                                           | 默认值                | 说明                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `icon`      | `IconName`                                                                                                                     | `'add'`               | Material Symbols 图标名称                                                                                            |
| `size`      | `FabSize`（`'small' \| 'baseline' \| 'medium' \| 'large'`）                                                                    | `'baseline'`          | 尺寸。`baseline` 56px、`medium` 80px、`large` 96px；`small` 40px 是为兼容保留的尺寸，源码注释建议优先使用 `baseline` |
| `color`     | `FabColor`（`'primary-container' \| 'secondary-container' \| 'tertiary-container' \| 'primary' \| 'secondary' \| 'tertiary'`） | `'primary-container'` | 配色，同时决定容器色与内容色                                                                                         |
| `ariaLabel` | `string`                                                                                                                       | —                     | 按钮的 `aria-label`。未传入时为 `undefined`。`Md3eFab` 没有可见文字，应始终提供                                      |

#### Emits

| 事件  | 参数                                    | 触发时机                                                                                       |
| ----- | --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `tap` | `(event: WechatMiniprogram.TouchEvent)` | 用户点击按钮。来自原生 `button` 的 `tap`（已阻止冒泡）。组件没有 `disabled` 属性，事件始终触发 |

#### Slots

模板中没有 `<slot>`，组件不接受插槽内容；图标只能通过 `icon` 指定。

#### CSS 变量与尺寸

`Md3eFab` 的样式全部来自 [`fab.css`](../../../src/md3e/fab/fab.css)，尺寸规则如下：

| `size`             | 可见表面（宽 = 高） | 圆角 | 图标尺寸 |
| ------------------ | ------------------- | ---- | -------- |
| `small`            | 40px                | 12px | 24px     |
| `baseline`（默认） | 56px                | 16px | 24px     |
| `medium`           | 80px                | 20px | 28px     |
| `large`            | 96px                | 28px | 36px     |

原生 `<button>` 被重置为 `display: inline-flex; flex: none; min-width: 48px; min-height: 48px`，因此 40px 的兼容尺寸仍有不小于 48px 的触控区域。阴影固定为 `0 1px 3px rgb(0 0 0 / 30%), 0 4px 8px 3px rgb(0 0 0 / 15%)`，对应参考版三级高度；按压时叠加内容色状态层（透明度 0.1，过渡 105ms `ease-out`）。

组件通过一组内部变量驱动样式：

| 变量                                | 作用                                               | 默认值 / 说明                                                                         |
| ----------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `--md3e-fab-internal-size`          | 可见表面边长                                       | `baseline` 56px；`small` 40px；`medium` 80px；`large` 96px                            |
| `--md3e-fab-internal-radius`        | 表面圆角                                           | `baseline` 16px；`small` 12px；`medium` 20px；`large` 28px                            |
| `--md3e-fab-internal-container`     | 表面背景色                                         | `var(--md3e-color-primary-container)`；由 `color` 切换为对应的 `--md3e-color-*` token |
| `--md3e-fab-internal-content`       | 图标与文字颜色，同时是状态层颜色（`currentcolor`） | `var(--md3e-color-on-primary-container)`；由 `color` 切换为对应的 token               |
| `--md3e-fab-internal-state-opacity` | 状态层透明度                                       | 0；按压（`md3e-fab--pressed`）或触摸（`md3e-fab--touching`）时 0.1                    |

可覆盖的是这些内部变量引用的主题 token：`--md3e-color-primary`、`--md3e-color-on-primary`、`--md3e-color-primary-container`、`--md3e-color-on-primary-container`，以及 `secondary`、`tertiary` 的同名四组，共 12 个，可在祖先容器上覆盖。

### Md3eExtendedFab

#### Props

| 属性         | 类型                                                  | 默认值                | 说明                                                                                                |
| ------------ | ----------------------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------------- |
| `label`      | `string`                                              | 必填                  | 操作文案。收起后仍作为按钮的读屏名称                                                                |
| `icon`       | `IconName`                                            | —                     | 可选前缀图标。未传入时为 `undefined`，显示纯文字按钮；纯文字按钮始终保持展开                        |
| `size`       | `ExtendedFabSize`（`'small' \| 'medium' \| 'large'`） | `'small'`             | 高度。`small` 56px、`medium` 80px、`large` 96px；`small` 在内部映射为 `Md3eFabButton` 的 `baseline` |
| `color`      | `FabColor`                                            | `'primary-container'` | 同 `Md3eFab`                                                                                        |
| `isExpanded` | `boolean`                                             | `true`                | 默认 `true`。设为 `false` 时收起文字，只保留图标                                                    |
| `ariaLabel`  | `string`                                              | —                     | 覆盖 `label` 的读屏名称。未传入时为 `undefined`，读屏名称回退为 `label`                             |

#### Emits

| 事件  | 参数                                    | 触发时机                                                                                       |
| ----- | --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `tap` | `(event: WechatMiniprogram.TouchEvent)` | 用户点击按钮。来自原生 `button` 的 `tap`（已阻止冒泡）。组件没有 `disabled` 属性，事件始终触发 |

#### Slots

模板中没有 `<slot>`，组件不接受插槽内容；文字只能通过 `label` 指定。

#### CSS 变量与尺寸

扩展形态（`Md3eFabButton` 的 `extended`）的文字排版随 `size` 变化，数据来自 [`fab.css`](../../../src/md3e/fab/fab.css)：

| `size`          | 高度 / 圆角 | 起始 / 结束内边距 | 图标与文字间距 | 文字（字号 / 行高 / 字重 / 字距） |
| --------------- | ----------- | ----------------- | -------------- | --------------------------------- |
| `small`（默认） | 56px / 16px | 16px / 16px       | 8px            | 16px / 24px / 500 / 0.2px         |
| `medium`        | 80px / 20px | 26px / 26px       | 12px           | 22px / 28px / 400 / 0             |
| `large`         | 96px / 28px | 28px / 28px       | 16px           | 24px / 32px / 400 / 0             |

对应的内部变量：

| 变量                                                                    | 作用                                      | 默认值 / 说明                                          |
| ----------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------ |
| `--md3e-fab-internal-leading` / `--md3e-fab-internal-trailing`          | 起始 / 结束内边距                         | 16px；`medium` 26px；`large` 28px                      |
| `--md3e-fab-internal-gap`                                               | 图标与文字间距（通过 `text-indent` 实现） | 8px；`medium` 12px；`large` 16px                       |
| `--md3e-fab-internal-font-size` / `--md3e-fab-internal-line-height`     | 文字字号 / 行高                           | 16px / 24px；`medium` 22px / 28px；`large` 24px / 32px |
| `--md3e-fab-internal-weight` / `--md3e-fab-internal-tracking`           | 文字字重 / 字距                           | 500 / 0.2px；`medium` 与 `large` 为 400 / 0            |
| `--md3e-fab-internal-label-track` / `--md3e-fab-internal-label-opacity` | 文字列的网格轨道 / 文字透明度             | 展开 `1fr` / 1；收起 `0fr` / 0                         |

文字使用 `font-family: Roboto, system-ui, sans-serif`，`white-space: nowrap`，溢出隐藏。

### Md3eFabButton

内部实现组件，不对外导出。以下属性仅供理解 `Md3eFab`、`Md3eExtendedFab` 与 `Md3eFabMenu` 的共用行为，业务代码不要直接使用。

#### Props

| 属性            | 类型              | 默认值                | 说明                                                                                                                                          |
| --------------- | ----------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `size`          | `FabSize`         | `'baseline'`          | 同 `Md3eFab`                                                                                                                                  |
| `color`         | `FabColor`        | `'primary-container'` | 同 `Md3eFab`                                                                                                                                  |
| `icon`          | `IconName`        | —                     | 未传入时为 `undefined`                                                                                                                        |
| `label`         | `string`          | —                     | 文字。未传入时为 `undefined`                                                                                                                  |
| `ariaLabel`     | `string`          | —                     | 未传入时为 `undefined`。按钮的 `aria-label` 为 `ariaLabel \|\| label`                                                                         |
| `extended`      | `boolean`         | 默认 `false`          | 提供即为 `true`，进入带文字的扩展形态                                                                                                         |
| `expanded`      | `boolean`         | `true`                | 默认 `true`，文字是否展开                                                                                                                     |
| `menuOpen`      | `boolean \| null` | `null`                | `null` 表示普通按钮；非 `null` 时进入菜单模式：渲染关闭图标，输出 `aria-haspopup="menu"` 与 `aria-expanded`，展开时尺寸固定为 56px、圆角 28px |
| `menuCloseIcon` | `IconName`        | `'close'`             | 菜单模式下展开后显示的图标                                                                                                                    |

#### Emits

| 事件  | 参数                                    | 触发时机                                                                            |
| ----- | --------------------------------------- | ----------------------------------------------------------------------------------- |
| `tap` | `(event: WechatMiniprogram.TouchEvent)` | 原生 `button` 的 `tap`（已阻止冒泡）。`Md3eFab` 与 `Md3eExtendedFab` 原样转发该事件 |

#### Slots

模板中没有 `<slot>`，不接受插槽内容。

#### CSS 变量与尺寸

样式即上文 `Md3eFab` 与 `Md3eExtendedFab` 两节的表格，均定义在 [`fab.css`](../../../src/md3e/fab/fab.css)。所有 `--md3e-fab-internal-*` 变量都由组件根元素按 `size`、`color` 与状态自行声明，属于内部实现，不能通过祖先容器覆盖；要调整配色请使用 `color` 属性，或覆盖祖先容器上的主题 token。

## 行为与约束

- **组成**：`Md3eFab` 与 `Md3eExtendedFab` 都是 `Md3eFabButton` 的薄封装，自身没有状态。`Md3eFab` 直接转发属性；`Md3eExtendedFab` 固定传入 `extended`，并把 `size="small"` 映射为 `baseline`。
- **展开 / 收起**：`Md3eFabButton` 只在「扩展形态、`expanded` 为 `false` 且提供了 `icon`」时收起文字。因此纯文字的 `Md3eExtendedFab` 会忽略 `is-expanded="false"`。收起时文字视图设为 `aria-hidden`，但按钮的 `aria-label` 仍取自 `label`，读屏名称不丢失。
- **过渡**：展开收起使用 250ms 的 `grid-template-columns` 过渡（`cubic-bezier(0.2, 0, 0, 1)`）与 150ms 的文字淡入淡出（`ease-out`），连续切换会从当前过渡状态继续。
- **按压反馈**：`touchstart` 立即进入按压态，`touchend` 后 105ms 释放，`touchcancel` 立即释放；同时叠加原生 `hover-class`（`hover-start-time` 0、`hover-stay-time` 80）。组件卸载时清理计时器。
- **事件**：只有 `tap`。两个公开组件都没有 `disabled`、`loading` 之类的属性，事件不会被组件拦截。
- **无障碍**：根节点是原生 `button`，固定 `aria-role="button"`；`aria-label` 为 `ariaLabel || label`；图标与状态层设为 `aria-hidden="true"`。`aria-haspopup` / `aria-expanded` 只在菜单模式（`menuOpen !== null`）下输出，由 `Md3eFabMenu` 使用。
- **定位**：组件按 `inline-flex` 参与文档流，不做悬浮定位。布局和悬浮位置由页面控制，例如在定位容器内用 `position: absolute; inset-inline-end: 16px; bottom: 16px` 放置。把 `scroll-view` 的 `@scroll` 或页面滚动位置映射到 `is-expanded` 即可实现滚动收起（见「随内容滚动收起」示例）。
- **平台限制**：三个组件都声明 `options: { virtualHost: true }`，不渲染额外宿主节点。根节点是原生 `<button size="mini">`，通过 `.md3e-fab.md3e-fab` 提升选择器优先级以覆盖 style v2 的默认按钮样式。未使用 `page-container`。

## 主题

- 配色取自主题 token（`primary` / `secondary` / `tertiary` 及其 container、on-container 共 12 个），定义见 [`src/md3e/theme.css`](../../../src/md3e/theme.css)：浅色主题挂在 `page` 与 `.md3e-theme--light`，深色主题挂在 `.md3e-theme--dark`。在任意容器添加 `md3e-theme--dark` 即可切换该容器内按钮的配色。
- 可覆盖的变量是上述主题 token；`--md3e-fab-internal-*` 为内部变量，不能从祖先容器覆盖。尺寸、圆角、阴影和动画时长是固定值。

## 已知限制

- 两个公开组件都没有 `disabled` 属性；需要禁用态时请自行隐藏按钮或改用其他组件。
- 组件不处理悬浮定位、安全区与避让，需由页面完成。
- `small`（40px）是为兼容保留的尺寸，新页面优先使用默认的 `baseline`。
- `Md3eExtendedFab` 省略 `icon` 时无法收起文字。

## 与旧文档的差异

1. 旧文档接口表在 `Fab` 一栏写「`aria-label`：必填操作名称」。源码中 `Md3eFab` 的 `ariaLabel` 是可选属性（`ariaLabel?: string`），没有默认值，省略不会产生类型错误。「必填」只是无障碍层面的要求：`Md3eFab` 没有可见文字，省略后按钮没有读屏名称。
