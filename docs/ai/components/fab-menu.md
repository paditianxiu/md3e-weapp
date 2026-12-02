---
family: fab-menu
title: FabMenu 悬浮操作按钮菜单
components:
  - name: Md3eFabMenu
    source: src/md3e/fab-menu/FabMenu.vue
demo: src/pages/fab-menu/index.vue
screenshot: docs/images/components/fab-menu.png
pageContainer: false
---

# FabMenu 悬浮操作按钮菜单

> `Md3eFabMenu` 从一个悬浮按钮展开一组相关操作，点击选项后自动收起。

## 用途

当页面有多个同等级的主要操作（例如新建笔记、添加照片、新建文件夹）时，用 `Md3eFabMenu` 把它们收进一个悬浮按钮，避免摆放多个 FAB。通过 `items` 传入带唯一 `key` 的操作项，每项包含 `label`，可选 `icon` 与 `disabled`。菜单展开时可显示遮罩，显隐支持受控与非受控两种方式，组件可随布局放置，也可固定在页面底部。

## 导入

```vue
<script setup lang="ts">
import type { FabMenuAlign, FabMenuColor, FabMenuDismissReason, FabMenuItem, FabMenuSize } from '../../md3e'
import { Md3eFabMenu } from '../../md3e'
</script>
```

## 组件一览

| 组件          | 源文件                                                                    | 说明                                                                                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eFabMenu` | [`src/md3e/fab-menu/FabMenu.vue`](../../../src/md3e/fab-menu/FabMenu.vue) | 公开组件。类型在 [`types.ts`](../../../src/md3e/fab-menu/types.ts)，样式在 [`fab-menu.css`](../../../src/md3e/fab-menu/fab-menu.css)；触发按钮复用 [`fab.md`](./fab.md) 中的内部组件 `Md3eFabButton` |

## API

### Md3eFabMenu

#### Props

| 属性           | 类型                                                       | 默认值           | 说明                                                                                                                                                                 |
| -------------- | ---------------------------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`        | `readonly FabMenuItem[]`                                   | 必填             | 操作项列表。`FabMenuItem` 为 `{ key: string \| number; label: string; icon?: IconName; disabled?: boolean }`，`key` 用作列表 `key`，必须唯一。`items` 为空时无法展开 |
| `modelValue`   | `boolean \| null`                                          | `null`           | `v-model` 控制显隐。`null` 或省略时为非受控，由组件管理并读取 `defaultOpen`                                                                                          |
| `defaultOpen`  | `boolean`                                                  | —                | 非受控模式的初始展开状态，仅在组件创建时读取一次。未传入时为 `undefined`，按 `false` 处理                                                                            |
| `size`         | `FabMenuSize`（`'baseline' \| 'medium' \| 'large'`）       | `'baseline'`     | 关闭时的 FAB 尺寸（56 / 80 / 96px）。展开后 FAB 固定为 56px、圆角 28px                                                                                               |
| `color`        | `FabMenuColor`（`'primary' \| 'secondary' \| 'tertiary'`） | `'primary'`      | 关闭时 FAB 使用 `${color}-container` 配色，展开后切换为 `${color}`；菜单项始终使用 `${color}-container` / `on-${color}-container`                                    |
| `align`        | `FabMenuAlign`（`'start' \| 'center' \| 'end'`）           | `'end'`          | 菜单项与 FAB 的水平对齐方式；`fixed` 时同时决定 FAB 在页面中的水平位置                                                                                               |
| `icon`         | `IconName`                                                 | `'add'`          | 关闭状态下 FAB 的图标                                                                                                                                                |
| `closeIcon`    | `IconName`                                                 | `'close'`        | 展开后替换 `icon` 显示的图标                                                                                                                                         |
| `ariaLabel`    | `string`                                                   | `'更多操作'`     | 关闭时 FAB 的读屏名称，同时作为菜单容器的 `aria-label`                                                                                                               |
| `closeLabel`   | `string`                                                   | `'关闭操作菜单'` | 展开后 FAB 的读屏名称                                                                                                                                                |
| `fixed`        | `boolean`                                                  | 默认 `false`     | 提供即为 `true`：固定在页面底部并叠加底部安全区。默认随布局放置                                                                                                      |
| `bottomOffset` | `number`                                                   | `16`             | `fixed` 时距底部的距离（px），会叠加 `env(safe-area-inset-bottom)`；负数或非有限值回退为 16                                                                          |
| `scrim`        | `boolean`                                                  | `true`           | 默认 `true`，展开时显示 24% 黑色遮罩；设为 `false` 时不显示遮罩，但点击外部仍会收起                                                                                  |

#### Emits

| 事件                | 参数                             | 触发时机                                                                                                                                   |
| ------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `update:modelValue` | `(open: boolean)`                | 显隐变化时第一个发出                                                                                                                       |
| `open-change`       | `(open: boolean)`                | 紧随 `update:modelValue`，参数相同                                                                                                         |
| `dismiss`           | `(reason: FabMenuDismissReason)` | 菜单关闭时发出，位于 `update:modelValue(false)` 与 `open-change(false)` 之后。`reason` 为 `'toggle' \| 'outside' \| 'selection' \| 'hide'` |
| `select`            | `(item: FabMenuItem)`            | 点击可用项时发出，参数是 `items` 中对应的原始对象。该事件在关闭事件（含 `dismiss('selection')`）之后才发出                                 |

#### Slots

模板中没有 `<slot>`，组件不接受插槽内容；操作项只能通过 `items` 指定。

#### CSS 变量与尺寸

组件通过一组内部变量驱动样式，全部定义在 [`fab-menu.css`](../../../src/md3e/fab-menu/fab-menu.css) 的根节点规则上，并由 `size` / `color` / `align` 修饰类切换：

| 变量                             | 作用                                   | 默认值 / 说明                                                                                |
| -------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------- |
| `--md3e-fab-menu-size`           | FAB 占位尺寸                           | `baseline` 56px；`medium` 80px；`large` 96px                                                 |
| `--md3e-fab-menu-item-surface`   | 菜单项背景色                           | `var(--md3e-color-primary-container)`；`secondary` / `tertiary` 切换为对应的 container token |
| `--md3e-fab-menu-item-content`   | 菜单项文字与图标颜色，同时是状态层颜色 | `var(--md3e-color-on-primary-container)`；随 `color` 切换                                    |
| `--md3e-fab-menu-item-alignment` | 菜单项与 FAB 的对齐                    | `end` → `flex-end`；`start` → `flex-start`；`center` → `center`                              |
| `--md3e-fab-menu-motion-origin`  | 菜单项动画原点                         | `end` → `right bottom`；`start` → `left bottom`；`center` → `center bottom`                  |
| `--md3e-fab-menu-bottom-offset`  | `fixed` 时距底部的距离                 | 由 `bottomOffset` 以内联样式写入根节点（回退 16px）                                          |
| `--md3e-fab-menu-enter-delay`    | 菜单项入场延迟                         | 每项内联写入：`18 + min(5, n - index - 1) × 24` ms（`n` 为项数），靠近 FAB 的项先出现        |
| `--md3e-fab-menu-exit-delay`     | 菜单项退场延迟                         | 每项内联写入：`min(5, index) × 12` ms，远离 FAB 的项先消失                                   |

这些变量由组件自行声明，不能通过祖先容器覆盖。可覆盖的是它们引用的主题 token：`--md3e-color-primary-container`、`--md3e-color-on-primary-container`、`--md3e-color-secondary-container`、`--md3e-color-on-secondary-container`、`--md3e-color-tertiary-container`、`--md3e-color-on-tertiary-container`；FAB 本身还消费 [`fab.md`](./fab.md) 列出的 12 个主题 token。

关键尺寸（来自 [`fab-menu.css`](../../../src/md3e/fab-menu/fab-menu.css)）：

- 根节点 `position: relative; display: inline-block`，宽高等于 FAB 尺寸，`z-index: 10`；展开时 `z-index: 1120`。
- 菜单面板位于 FAB 上方（`bottom: calc(100% + 8px)`），纵向排列，项间距 4px；`max-width: calc(100vw - 32px)`，`max-height` 为视口高度减去 FAB 尺寸、底部偏移、32px 与底部安全区，超出时 `overflow-y: auto`。
- 菜单项：`min-width` 与 `min-height` 均为 56px，内边距 `0 20px 0 16px`，圆角 28px，文字 14px / 20px、字重 500，图标 24px，图标与文字间距 8px，文字单行省略。
- 禁用项展开时透明度 0.38；按压状态层为内容色、透明度 0.1。
- 遮罩 `rgb(0 0 0 / 24%)`，淡入 180ms `ease-out`；菜单项入场 150ms / 220ms，退场 115ms / 170ms；关闭 240ms 后菜单才变为不可见。
- `fixed` 时 `inset-inline-end: 16px`，`bottom: calc(var(--md3e-fab-menu-bottom-offset) + env(safe-area-inset-bottom))`；`align="start"` 改为 `inset-inline: 16px auto`，`align="center"` 改为左右为 0 并 `margin: 0 auto`。

## 行为与约束

- **受控 / 非受控**：`modelValue` 为 `null` 或省略时是非受控模式，组件用内部状态管理显隐，初始值取自 `defaultOpen`（仅创建时读取一次）。传入 `v-model` 后由父级决定显隐；两种模式下组件都会发出 `update:modelValue` 与 `open-change`。
- **展开**：点击 FAB 时，若已展开则关闭（原因 `toggle`）；未展开且 `items` 非空时展开。`items` 为空数组时点击无效。
- **选择**：点击可用项时依次发出 `update:modelValue(false)`、`open-change(false)`、`dismiss('selection')`，最后才发出 `select(item)`。点击禁用项或菜单未展开时不触发任何事件。
- **外部点击**：展开后，铺满视口的外部点击层（`position: fixed; inset: 0`）无论 `scrim` 与否都会拦截点击并触发 `dismiss('outside')`；`scrim` 只控制它是否显示半透明背景。收起后该层隐藏且不响应指针事件。
- **页面隐藏**：页面 `onHide` 时若菜单展开，先按上述顺序关闭并发出 `dismiss('hide')`，随后进入「页面隐藏」状态，此时点击 FAB 无效；页面 `onShow` 后恢复可交互，但不会自动重新展开。
- **配色与尺寸切换**：FAB 关闭时使用 `${color}-container`，展开时使用 `${color}`；展开后无论 `size` 为何值，FAB 都变为 56px、圆角 28px，图标在 `icon` 与 `closeIcon` 之间切换。
- **无障碍**：FAB 是原生 `button`，`aria-label` 在关闭时取 `ariaLabel`、展开时取 `closeLabel`，并输出 `aria-haspopup="menu"` 与 `aria-expanded`。菜单容器为 `aria-role="menu"` 并带 `aria-label`（取 `ariaLabel`），关闭时 `aria-hidden`；每项为 `aria-role="menuitem"`，禁用项输出 `aria-disabled="true"`，菜单未展开或项禁用时原生 `button` 为 `disabled`。
- **定位**：默认随布局放置（`inline-block`），放在定位容器内即可（示例页用绝对定位的锚点容器）。`fixed` 时固定在页面底部，`bottomOffset` 调整距离，安全区另计。
- **平台限制**：组件声明 `options: { virtualHost: true }`，不渲染额外宿主节点。未使用 `page-container`：遮罩与菜单项都是页面内的普通 `view` / `button`，依赖 `z-index`（10，展开时 1120）。菜单项触控区域不小于 56px。

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，`fab-menu-demo__*` 为页面私有样式。示例页通过定位容器放置菜单，未使用 `fixed`。

### 非受控显隐与遮罩开关

来源：[`src/pages/fab-menu/index.vue`](../../../src/pages/fab-menu/index.vue)

```vue
<script setup lang="ts">
import type { FabMenuItem } from '../../md3e'
import { ref } from 'wevu'
import { Md3eFabMenu, Md3eSwitch } from '../../md3e'

const createActions: FabMenuItem[] = [
  { key: 'note', label: '新建笔记', icon: 'edit' },
  { key: 'photo', label: '添加照片', icon: 'photo' },
  { key: 'folder', label: '新建文件夹', icon: 'create_new_folder' },
]
const dim = ref(true)
const lastAction = ref('点击加号选择操作。')

function onSelect(item: FabMenuItem) {
  lastAction.value = `已选择「${item.label}」`
}
</script>

<template>
  <Md3eSwitch v-model="dim" label="显示遮罩" />
  <view class="fab-menu-demo__stage">
    <view class="fab-menu-demo__anchor">
      <Md3eFabMenu :items="createActions" :scrim="dim" aria-label="新建" @select="onSelect" />
    </view>
  </view>
  <text>{{ lastAction }}</text>
</template>

<style>
.fab-menu-demo__stage {
  position: relative;
  height: 272px;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 24px;
}

.fab-menu-demo__anchor {
  position: absolute;
  right: 16px;
  bottom: 16px;
  display: flex;
}
</style>
```

### 受控显隐、尺寸、配色、对齐与禁用项

来源：[`src/pages/fab-menu/index.vue`](../../../src/pages/fab-menu/index.vue)

```vue
<script setup lang="ts">
import type { FabMenuItem } from '../../md3e'
import { ref } from 'wevu'
import { Md3eFabMenu } from '../../md3e'

const shareActions: FabMenuItem[] = [
  { key: 'mail', label: '发送邮件', icon: 'mail' },
  { key: 'link', label: '复制链接', icon: 'link', disabled: true },
]
const shareOpen = ref(false)
const lastAction = ref('点击加号选择操作。')

function onSelect(item: FabMenuItem) {
  lastAction.value = `已选择「${item.label}」`
}
</script>

<template>
  <view class="fab-menu-demo__dark md3e-theme--dark">
    <view class="fab-menu-demo__stage fab-menu-demo__stage--short">
      <view class="fab-menu-demo__anchor fab-menu-demo__anchor--center">
        <Md3eFabMenu
          v-model="shareOpen"
          :items="shareActions"
          size="medium"
          color="tertiary"
          align="center"
          icon="share"
          aria-label="分享"
          @select="onSelect"
        />
      </view>
    </view>
    <text>{{ shareOpen ? '分享菜单已展开' : lastAction }}</text>
  </view>
</template>

<style>
.fab-menu-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}

.fab-menu-demo__stage {
  position: relative;
  height: 272px;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 24px;
}

.fab-menu-demo__stage--short {
  height: 234px;
}

.fab-menu-demo__anchor {
  position: absolute;
  right: 16px;
  bottom: 16px;
  display: flex;
}

.fab-menu-demo__anchor--center {
  right: 0;
  left: 0;
  justify-content: center;
}
</style>
```

## 主题

- 菜单项配色取自 `primary` / `secondary` / `tertiary` 的 container 与 on-container 六个主题 token，FAB 取自 [`fab.md`](./fab.md) 列出的 12 个 token，定义见 [`src/md3e/theme.css`](../../../src/md3e/theme.css)：浅色主题挂在 `page` 与 `.md3e-theme--light`，深色主题挂在 `.md3e-theme--dark`。在任意容器添加 `md3e-theme--dark` 即可切换该容器内菜单的配色。
- 可覆盖的变量是上述主题 token；`--md3e-fab-menu-*` 为内部变量，不能从祖先容器覆盖。尺寸、圆角、遮罩透明度和动画时长是固定值。

## 已知限制

- 未使用 `page-container` 原生弹层：遮罩与菜单项依赖 `z-index`（展开时 1120），页面中层级更高的定位元素会盖住菜单。
- 菜单只在 FAB 上方纵向展开，不支持向下或横向展开。
- 没有整体禁用的属性，只能通过 `FabMenuItem.disabled` 禁用单项。
- 页面隐藏时菜单自动关闭，恢复显示后不会重新展开；需要时由页面重新打开。
