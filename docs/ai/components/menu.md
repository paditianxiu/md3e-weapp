---
family: menu
title: Menu 菜单
components:
  - name: Md3eMenu
    source: src/pages/components/menu/Menu.vue
  - name: Md3eMenuItem
    source: src/pages/components/menu/MenuItem.vue
  - name: Md3eMenuSection
    source: src/pages/components/menu/MenuSection.vue
  - name: Md3eMenuTrigger
    source: src/pages/components/menu/MenuTrigger.vue
demo: src/pages/menu/index.vue
screenshot: docs/images/components/menu.png
pageContainer: true
---

# Menu 菜单

> `Md3eMenu` 承载一组操作或选项条目（`Md3eMenuItem`），可用 `Md3eMenuSection` 分组；单独使用时就地展示，放进 `Md3eMenuTrigger` 则锚定在触发控件下方弹出。

## 用途

用于承载相关操作（操作菜单）、互斥选项（单选）或可多选项（多选），例如文件操作、排序方式、内容筛选。支持三种外观（`standard`、`vibrant`、`baseline`）、分组标题与分隔线、条目级禁用、RTL 布局和长列表滚动。弹出菜单基于原生 `page-container`，通过布局查询锚定到触发控件并在空间不足时自动翻转。

## 导入

```vue
<script setup lang="ts">
import type {
  MenuDirection,
  MenuDismissReason,
  MenuOffset,
  MenuPosition,
  MenuSelectionChange,
  MenuSelectionMode,
  MenuValue,
  MenuVariant,
} from '../../md3e'
import { Md3eMenu, Md3eMenuItem, Md3eMenuSection, Md3eMenuTrigger } from '../../md3e'
</script>
```

类型定义于 [`src/pages/components/menu/types.ts`](../../../src/pages/components/menu/types.ts)：

- `MenuVariant = 'standard' | 'vibrant' | 'baseline'`
- `MenuValue = string | number`
- `MenuSelectionMode = 'none' | 'single' | 'multiple'`
- `MenuPosition = 'below' | 'above' | 'start' | 'end' | 'left' | 'right'`
- `MenuDirection = 'ltr' | 'rtl'`
- `MenuDismissReason = 'outside' | 'back' | 'select' | 'trigger' | 'disabled' | 'hide'`
- `MenuOffset { x: number, y: number }`
- `MenuSelectionChange { value: MenuValue, selected: boolean, values: MenuValue[] }`
- `MenuRect { left, top, width, height }`：定位算法使用的矩形，仅在包内使用，未从桶文件导出。

## 组件一览

| 组件              | 源文件                                                                                            | 说明                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `Md3eMenu`        | [`src/pages/components/menu/Menu.vue`](../../../src/pages/components/menu/Menu.vue)               | 公开组件。菜单容器，管理选择模式、选中值与条目激活                                          |
| `Md3eMenuItem`    | [`src/pages/components/menu/MenuItem.vue`](../../../src/pages/components/menu/MenuItem.vue)       | 公开组件。单个条目，必须放在 `Md3eMenu` 或 `Md3eMenuSection` 的默认插槽内                   |
| `Md3eMenuSection` | [`src/pages/components/menu/MenuSection.vue`](../../../src/pages/components/menu/MenuSection.vue) | 公开组件。分组容器，可选标题与分隔线                                                        |
| `Md3eMenuTrigger` | [`src/pages/components/menu/MenuTrigger.vue`](../../../src/pages/components/menu/MenuTrigger.vue) | 公开组件。弹出容器，`#trigger` 放触发控件，默认插槽放一个 `Md3eMenu`；使用 `page-container` |

四个组件的源码位于 `src/pages/components/` 下，随示例页分包打包，对外仍从 `src/md3e/index.ts` 导出。辅助模块：[`context.ts`](../../../src/pages/components/menu/context.ts) 定义注入键与 `MenuContext` / `MenuItemOrder` / `MenuTriggerContext` 接口；[`position.ts`](../../../src/pages/components/menu/position.ts) 的 `menuPosition` 实现弹出定位；样式位于 [`menu.css`](../../../src/pages/components/menu/menu.css)、[`menu-item.css`](../../../src/pages/components/menu/menu-item.css)、[`menu-section.css`](../../../src/pages/components/menu/menu-section.css)、[`menu-trigger.css`](../../../src/pages/components/menu/menu-trigger.css)。`Md3eMenuItem` 内部使用 `Md3eIcon`。

## API

### Md3eMenu

#### Props

| 属性                     | 类型                    | 默认值       | 说明                                                                                                                                   |
| ------------------------ | ----------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`                | `MenuVariant`           | `'standard'` | `standard`（Expressive 默认外观）、`vibrant`（`tertiary-container` 表面）、`baseline`（4px 圆角、48px 条目的连续表面）                 |
| `selectionMode`          | `MenuSelectionMode`     | `'none'`     | `none` 操作菜单；`single` 单选，只保留第一项；`multiple` 多选                                                                          |
| `modelValue`             | `MenuValue[] \| null`   | `null`       | 受控的选中值数组；`null` 表示由组件管理。重复值会被去重                                                                                |
| `defaultValue`           | `MenuValue[]`           | `[]`         | 非受控模式的初始选中值数组，只在挂载时读取                                                                                             |
| `disabledValues`         | `MenuValue[]`           | `[]`         | 禁用指定值的条目                                                                                                                       |
| `disallowEmptySelection` | `boolean`               | —            | 已有选择时不允许取消最后一项；不会自动选择第一项。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                  |
| `disabled`               | `boolean`               | —            | 禁用所有条目，输出 `aria-disabled`。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                                |
| `closeOnSelect`          | `boolean \| null`       | `null`       | 激活条目后是否关闭弹出菜单；`null` 时按模式解析：`none` / `single` 为 `true`，`multiple` 为 `false`。就地菜单没有弹出层，此属性无效果  |
| `direction`              | `MenuDirection \| null` | `null`       | `ltr` / `rtl`。`null` 时继承所属 `Md3eMenuTrigger` 的 `direction`，无触发器时为 `ltr`                                                  |
| `width`                  | `number \| null`        | `null`       | 就地菜单宽度（px）。`null` 时取 CSS 变量 `--md3e-menu-width`（回退 240px），且不超过父容器宽度；传入正的有限数字时由内联样式写入该变量 |
| `ariaLabel`              | `string`                | `'菜单'`     | 菜单（`menu` 角色）的读屏名称                                                                                                          |

#### Emits

| 事件                | 参数                            | 触发时机                                                                                                                                                     |
| ------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `update:modelValue` | `(values: MenuValue[])`         | 选择模式下激活可用条目且选择发生变化时，最先触发                                                                                                             |
| `selection-change`  | `(detail: MenuSelectionChange)` | 紧随 `update:modelValue`，`detail` 为 `{ value, selected, values }`                                                                                          |
| `action`            | `(value: MenuValue)`            | 激活任一可用条目时触发（含 `none` 模式，以及被 `disallowEmptySelection` 阻止切换的点击）；在 `update:modelValue` / `selection-change` 之后、弹出菜单关闭之前 |

#### Slots

| 插槽      | 作用域参数 | 说明                                     |
| --------- | ---------- | ---------------------------------------- |
| `default` | —          | 放置 `Md3eMenuItem` 与 `Md3eMenuSection` |

#### CSS 变量与尺寸

| 变量                             | 作用                      | 默认值 / 说明                                                                                                                                                                                    |
| -------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--md3e-menu-container`          | 菜单与分组的表面色        | `standard` 就地 `--md3e-color-surface-container-low`；`standard` 弹出 `--md3e-color-surface-container`；`vibrant` `--md3e-color-tertiary-container`；`baseline` `--md3e-color-surface-container` |
| `--md3e-menu-content`            | 条目文字、分组标题的颜色  | `--md3e-color-on-surface`；`vibrant` 为 `--md3e-color-on-tertiary-container`                                                                                                                     |
| `--md3e-menu-icon`               | 条目前导 / 尾部图标的颜色 | `--md3e-color-on-surface-variant`；`vibrant` 为 `--md3e-color-on-tertiary-container`                                                                                                             |
| `--md3e-menu-selected-container` | 选中条目的背景色          | `--md3e-color-tertiary-container`；`vibrant` 为 `--md3e-color-tertiary`；`baseline` 为透明                                                                                                       |
| `--md3e-menu-selected-content`   | 选中条目的文字与图标颜色  | `--md3e-color-on-tertiary-container`；`vibrant` 为 `--md3e-color-on-tertiary`；`baseline` 为 `--md3e-color-on-surface`                                                                           |
| `--md3e-menu-width`              | 菜单宽度                  | 组件只读取（回退 `240px`）；`width` 属性存在时由内联样式写入；弹出时触发器面板把它设为 `100%`。祖先容器可在未传 `width` 时设置该变量                                                             |

- 根节点 `display: flex; flex-direction: column`，`max-width: 100%`，内边距 `2px 0`，圆角 16px，两级阴影。
- 只要包含 `Md3eMenuSection`（`md3e-menu--segmented`），菜单自身改为透明、无圆角与阴影，分组之间相隔 2px，由各分组容器绘制表面。
- `baseline`：内边距 `8px 0`，圆角 4px；`rtl`（`md3e-menu--rtl`）输出 `direction: rtl`。
- 放在 `Md3eMenuTrigger` 内时带 `md3e-menu--popup` 类，`standard` 外观的表面色改为 `--md3e-color-surface-container`。

### Md3eMenuItem

#### Props

| 属性             | 类型              | 默认值    | 说明                                                                                                                       |
| ---------------- | ----------------- | --------- | -------------------------------------------------------------------------------------------------------------------------- |
| `value`          | `MenuValue`       | —（必填） | 条目值，同一菜单内唯一；选择与 `disabledValues` 都按它匹配                                                                 |
| `label`          | `string`          | —         | 标签文字；提供默认插槽时以插槽内容为准。未传入时为 `undefined`                                                             |
| `icon`           | `IconName`        | —         | 常驻前导图标（20px，`baseline` 24px），选中时填充。未传入时为 `undefined`                                                  |
| `checkedIcon`    | `IconName`        | —         | 选中图标：选中时替换 `icon`。未提供 `icon` 时，该图标区域随选中展开或收起。未传入时为 `undefined`                          |
| `supportingText` | `string`          | —         | 标签下方的辅助文字。未传入时为 `undefined`                                                                                 |
| `trailingIcon`   | `IconName`        | —         | 尾部图标；同时提供 `trailingText` 时以文字为准。未传入时为 `undefined`                                                     |
| `trailingText`   | `string`          | —         | 尾部文字（12px，不换行）。未传入时为 `undefined`                                                                           |
| `disabled`       | `boolean`         | —         | 禁用条目；与菜单级 `disabled` / `disabledValues` 叠加。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true` |
| `closeOnSelect`  | `boolean \| null` | `null`    | 覆盖所属菜单的关闭策略；`null` 沿用 `Md3eMenu` 的 `closeOnSelect`                                                          |
| `ariaLabel`      | `string`          | —         | 读屏名称，默认取 `label`。未传入时为 `undefined`                                                                           |

#### Emits

| 事件     | 参数                                    | 触发时机                                                                                                  |
| -------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `action` | `(value: MenuValue)`                    | 点击可用条目时；在菜单的 `update:modelValue` / `selection-change` / `action` 以及弹出菜单关闭事件之后触发 |
| `tap`    | `(event: WechatMiniprogram.TouchEvent)` | 紧随条目自身的 `action`，参数为原生触摸事件                                                               |

#### Slots

| 插槽      | 作用域参数 | 说明                     |
| --------- | ---------- | ------------------------ |
| `default` | —          | 自定义标签，替代 `label` |

#### CSS 变量与尺寸

| 变量                             | 作用                   | 默认值 / 说明                                                                         |
| -------------------------------- | ---------------------- | ------------------------------------------------------------------------------------- |
| `--md3e-menu-content`            | 条目文字颜色           | 继承自 `Md3eMenu`，回退 `--md3e-color-on-surface`                                     |
| `--md3e-menu-icon`               | 前导 / 尾部图标颜色    | 继承自 `Md3eMenu`，回退 `--md3e-color-on-surface-variant`；选中时改为继承条目文字颜色 |
| `--md3e-menu-selected-container` | 选中条目背景色         | 继承自 `Md3eMenu`，回退 `--md3e-color-tertiary-container`                             |
| `--md3e-menu-selected-content`   | 选中条目文字与图标颜色 | 继承自 `Md3eMenu`，回退 `--md3e-color-on-tertiary-container`                          |

- 基于原生 `button`：最小高度 44px（`baseline` 48px），内边距 12px（`baseline` `0 12px`），左右外边距 4px（`baseline` 0），图标与文字间距 8px（`baseline` 12px），圆角 4px；分组内首尾条目的外侧圆角 12px，选中条目圆角 12px。
- 字号 14px / 行高 20px / 字重 500；辅助文字 14px / 20px / 400 并使条目上下各留 2px；尾部文字 12px / 400。
- 前导图标区固定宽 20px（`baseline` 24px）；只提供 `checkedIcon` 时未选中状态下宽度收为 0 并隐藏，带 220ms 过渡。
- 按压状态层透明度 0.1；禁用时背景透明，子元素透明度 0.38。
- `rtl` 下文字右对齐、`direction: rtl`，收起的图标区域改为向另一侧负外边距。

### Md3eMenuSection

#### Props

| 属性        | 类型      | 默认值 | 说明                                                                                                               |
| ----------- | --------- | ------ | ------------------------------------------------------------------------------------------------------------------ |
| `title`     | `string`  | —      | 分组标题（32px 高，字重 500）。未传入时为 `undefined`                                                              |
| `divider`   | `boolean` | —      | 在标题下方显示 1px 分隔线（`separator` 角色）。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true` |
| `ariaLabel` | `string`  | —      | 分组（`group` 角色）的读屏名称，默认取 `title`。未传入时为 `undefined`                                             |

#### Emits

无。

#### Slots

| 插槽      | 作用域参数 | 说明                |
| --------- | ---------- | ------------------- |
| `default` | —          | 放置 `Md3eMenuItem` |

#### CSS 变量与尺寸

| 变量                           | 作用                                               | 默认值 / 说明                                                |
| ------------------------------ | -------------------------------------------------- | ------------------------------------------------------------ |
| `--md3e-menu-container`        | 分组表面色                                         | 继承自 `Md3eMenu`，回退 `--md3e-color-surface-container-low` |
| `--md3e-menu-content`          | 标题颜色                                           | 继承自 `Md3eMenu`，回退 `--md3e-color-on-surface`            |
| `--md3e-color-outline-variant` | 分隔线颜色；`baseline` 下相邻分组之间的 1px 顶边框 | 取自主题 token                                               |

- 分组为独立的 `flex` 列容器，内边距 `2px 0`，圆角 8px，带两级阴影；菜单内首尾分组的外侧圆角 16px。
- 标题内边距 `0 4px 0 12px`，字号 14px / 行高 20px；分隔线外边距 `2px 12px`。
- `baseline` 下分组透明、无圆角与阴影，非首个分组带 1px 顶边框，分隔线贴满两侧。

### Md3eMenuTrigger

#### Props

| 属性          | 类型              | 默认值           | 说明                                                                                                               |
| ------------- | ----------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| `modelValue`  | `boolean \| null` | `null`           | 受控的菜单开关；`null` 表示非受控                                                                                  |
| `defaultOpen` | `boolean`         | —                | 初始展开。未在 `withDefaults` 中设置，未传入时为 `undefined`（按 `false` 处理）                                    |
| `position`    | `MenuPosition`    | `'below'`        | 首选方位：`below`、`above`、`start`、`end`、`left`、`right`；`start` / `end` 随 `direction` 镜像                   |
| `offset`      | `MenuOffset`      | `{ x: 0, y: 0 }` | 相对候选位置的像素偏移；`rtl` 下 `x` 取反                                                                          |
| `direction`   | `MenuDirection`   | `'ltr'`          | 锚点布局方向：影响 `start` / `end`、水平候选顺序与 `offset` 镜像，并作为默认插槽中 `Md3eMenu` `direction` 的默认值 |
| `disabled`    | `boolean`         | —                | 禁止打开；变为 `true` 时关闭已打开的菜单。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`      |
| `width`       | `number`          | `240`            | 弹出面板宽度（px）；非正或非有限值按 240 处理；CSS 限制为 `calc(100vw - 16px)`                                     |
| `zIndex`      | `number`          | `1100`           | 原生 `page-container` 的层级                                                                                       |
| `ariaLabel`   | `string`          | `'打开菜单'`     | 锚点的读屏名称；省略 `#trigger` 时也是内置按钮的文字                                                               |

#### Emits

| 事件                | 参数                          | 触发时机                                                                                                                                                                                                        |
| ------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `update:modelValue` | `(open: boolean)`             | 点击锚点切换、条目选择关闭、点击外部、系统返回、禁用或页面隐藏关闭时                                                                                                                                            |
| `open-change`       | `(open: boolean)`             | 紧随 `update:modelValue`                                                                                                                                                                                        |
| `dismiss`           | `(reason: MenuDismissReason)` | 关闭时在 `update:modelValue` / `open-change` 之后触发：`outside`（点击遮罩）、`back`（原生弹层自行离开，如系统返回）、`select`（条目激活且允许关闭）、`trigger`（点击锚点关闭）、`disabled`、`hide`（页面隐藏） |
| `opened`            | —                             | 原生弹层进入且定位完成后，每次打开至多触发一次                                                                                                                                                                  |
| `closed`            | —                             | 原生弹层离开后；页面隐藏时立即触发                                                                                                                                                                              |

#### Slots

| 插槽      | 作用域参数 | 说明                                                               |
| --------- | ---------- | ------------------------------------------------------------------ |
| `trigger` | —          | 放置按钮或自定义触发内容；省略时显示内置按钮（文字为 `ariaLabel`） |
| `default` | —          | 放置一个 `Md3eMenu`                                                |

#### CSS 变量与尺寸

| 变量                                               | 作用                                         | 默认值 / 说明                                               |
| -------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------- |
| `--md3e-menu-width`                                | 弹出菜单宽度                                 | 面板把它设为 `100%`，菜单默认撑满面板（即触发器的 `width`） |
| `--md3e-color-surface-container`                   | 面板背景色                                   | 取自主题 token                                              |
| `--md3e-color-tertiary-container`                  | `vibrant` 外观的面板背景色                   | 取自主题 token                                              |
| `--md3e-color-outline-variant`                     | 面板 1px 描边（`::after`，位于滚动区域之外） | 取自主题 token                                              |
| `--md3e-color-primary` / `--md3e-color-on-primary` | 内置触发按钮的背景与文字颜色                 | 取自主题 token                                              |

- 触发器根节点与锚点为 `inline-flex`、`max-width: 100%`；内置按钮内边距 `10px 24px`、圆角 20px、字号 14px / 行高 20px。
- 原生 `page-container`：`position="center"`、`duration="0"`，容器样式 `width: 100%; height: 100%; background: transparent`，遮罩 `rgba(0, 0, 0, 0.08)`（浅色遮罩）。
- 面板 `position: absolute`、`max-width: calc(100vw - 16px)`、圆角 16px（`baseline` 4px），阴影与描边放在滚动区域之外；定位完成前 `visibility: hidden`、`opacity: 0`。
- 内容区为 `scroll-view`（纵向、隐藏滚动条），高度取内容高度与「视口高度 − 96px」的较小值，CSS 另有 `max-height: calc(100vh - 96px)`。
- 进入动画 220ms（`cubic-bezier(0.2, 0, 0, 1)`，`scale(0.8)` → `scale(1)`），`transform-origin` 取面向锚点的一侧。

## 行为与约束

- 菜单结构：`Md3eMenuItem` 必须放在 `Md3eMenu`（可直接放置，也可放在 `Md3eMenuSection` 内）；`Md3eMenuItem` / `Md3eMenuSection` 通过 `inject` 读取所属 `Md3eMenu`，中间可以隔其他组件。`Md3eMenu` 放在 `Md3eMenuTrigger` 默认插槽时为弹出菜单，否则就地展示。
- 选择规则：`selectionMode="none"` 时没有选中态，激活只发出 `action`。`single` 只保留一个值；`multiple` 追加或移除；重复值去重。`disallowEmptySelection` 只在「点击的正是唯一选中项」时阻止取消，此时不发 `update:modelValue` / `selection-change`，但仍发出 `action` 并按关闭策略处理。
- 受控 / 非受控：`Md3eMenu` 的 `modelValue` 为 `null`（默认）时非受控，`defaultValue` 只在挂载时读取；非 `null` 时由父级决定选中状态，父级更新属性不会主动发出选择事件。`disallowEmptySelection` 不会自动选择第一项。
- 条目关闭策略：`MenuItem.closeOnSelect ?? Menu.closeOnSelect ?? (selectionMode !== 'multiple')`。
- 事件顺序（点击可用条目）：`Menu.update:modelValue` → `Menu.selection-change`（这两者仅在选择变化时）→ `Menu.action` → 若关闭弹出菜单：`Trigger.update:modelValue(false)` → `Trigger.open-change(false)` → `Trigger.dismiss('select')` → `MenuItem.action` → `MenuItem.tap`。禁用条目（含菜单级 `disabled` 与 `disabledValues`）不触发任何事件。
- 触发器开关：点击锚点（捕获阶段监听 `tap`，因此兼容会阻止冒泡的 `Md3eButton` / `Md3eIconButton`）切换显隐；显示中再点锚点以 `trigger` 关闭。外部修改 `modelValue` 只改变显示，不额外触发 `open-change` / `dismiss`。使用自定义按钮时，应把同一禁用状态同时传给触发器和按钮。
- `page-container` 生命周期：原生弹层仅在展开时挂载（`v-if`），关闭完成（`afterleave`）或页面隐藏时释放，避免多个触发器常驻容器导致后面的菜单无法打开。页面隐藏时直接释放弹层并触发 `closed`。**微信同页最多一个 `page-container`**，调用方应避免同时以程序方式展开多个菜单或其他使用该容器的弹层。关闭后弹出内容卸载；需跨次打开保留的选择请使用 `v-model`。
- 定位：通过 wevu 的 `useBoundingClientRect`（绑定当前组件实例的节点布局查询）测量锚点、内容和视口，按候选位置依次翻转并限制在屏幕内：`below` / `above` 依次尝试「锚点下方 / 上方 → 对侧 → 锚点垂直居中 → 贴边」，水平方向依次尝试「与锚点起始边对齐 → 与结束边对齐 → 贴边」；`start` / `end` / `left` / `right` 则在锚点左右展开并尝试「与锚点顶部对齐 → 底部对齐 → 贴边」。长内容使用明确高度的原生纵向滚动区域。页面隐藏和卸载会使未完成的查询失效；定位完成前面板不显示。
- 条目、分组、选中值、`variant`、`width` 变化，以及条目的 `label` / `supportingText` / `trailingText` / 图标变化时，触发器会重新定位。
- 无障碍：菜单 `aria-role="menu"`、`aria-label` 取 `ariaLabel`、禁用时 `aria-disabled`；条目按模式输出 `menuitem` / `menuitemradio` / `menuitemcheckbox` 角色，选择模式下输出 `aria-checked`，`aria-label` 取 `ariaLabel` 否则取 `label`，禁用时 `aria-disabled`；分组 `aria-role="group"`，分隔线 `aria-role="separator" aria-orientation="horizontal"`；触发器锚点输出 `aria-haspopup="menu"`、`aria-expanded`、（禁用时）`aria-disabled` 与 `aria-label`。
- 平台限制：四个组件均启用 `virtualHost`，`Md3eMenuTrigger` 另启用 `multipleSlots`；条目触控区域最小高度 44px（`baseline` 48px）。
- 设计出处与许可：样式与定位改编自 `m3exp-web` 的 Menu 系列组件、CSS tokens 和 `packages/m3e-motion/src/menu-position.ts`（Kyra Labs / AndroidX Compose Material3，Apache-2.0）；`position.ts` 注明该文件改编自 `m3exp-web`（Copyright 2026 Kyra Labs，Apache-2.0），其原型是 AndroidX Compose 的 `DropdownMenuPositionProvider`（Copyright The Android Open Source Project），并为小程序原生边界与可滚动视口限制做了修改。本仓库当前不含上述项目的 `LICENSE` / `NOTICE` 文件。

## 示例（摘自示例页）

以下 `.component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，`menu-demo__*` 类为示例页私有样式。

### 弹出菜单：自定义触发按钮与禁用联动

来源：[`src/pages/menu/index.vue`](../../../src/pages/menu/index.vue)（「弹出菜单」一节）

```vue
<script setup lang="ts">
import type { MenuValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eIconButton, Md3eMenu, Md3eMenuItem, Md3eMenuTrigger, Md3eSwitch } from '../../md3e'

const open = ref(false)
const disabled = ref(false)
const lastAction = ref('尚未执行操作')
const lastDismiss = ref('尚未关闭')
const labels: Record<string, string> = {
  edit: '编辑',
  share: '分享',
  download: '下载',
  delete: '删除',
  favorite: '收藏',
  archive: '归档',
  settings: '设置',
}
function onAction(value: MenuValue) {
  lastAction.value = `执行了：${typeof value === 'number' ? `历史记录 ${value}` : labels[value] ?? value}`
}
</script>

<template>
  <view class="menu-demo__triggers">
    <Md3eMenuTrigger v-model="open" :disabled="disabled" aria-label="文件操作" @dismiss="lastDismiss = $event">
      <template #trigger>
        <Md3eButton :disabled="disabled">文件操作</Md3eButton>
      </template>
      <Md3eMenu aria-label="文件操作" @action="onAction">
        <Md3eMenuItem value="edit" icon="edit" label="编辑" supporting-text="修改文件内容" />
        <Md3eMenuItem value="share" icon="share" label="分享" />
        <Md3eMenuItem value="download" icon="download" label="下载" trailing-text="12 MB" />
        <Md3eMenuItem value="delete" icon="delete" label="删除" disabled />
      </Md3eMenu>
    </Md3eMenuTrigger>
    <Md3eMenuTrigger :width="208" aria-label="更多操作">
      <template #trigger><Md3eIconButton icon="more_vert" aria-label="更多操作" /></template>
      <Md3eMenu variant="vibrant" aria-label="更多操作" @action="onAction">
        <Md3eMenuItem value="favorite" icon="favorite" label="收藏" />
        <Md3eMenuItem value="archive" icon="archive" label="归档" />
        <Md3eMenuItem value="settings" icon="settings" label="设置" />
      </Md3eMenu>
    </Md3eMenuTrigger>
  </view>
  <Md3eSwitch v-model="disabled" label="禁用文件菜单" />
  <text class="component-demo__note">{{ lastAction }} · 关闭原因：{{ lastDismiss }}</text>
</template>

<style>
.menu-demo__triggers {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  padding: 8px 0;
}
</style>
```

`labels` 在示例页中包含全部条目，这里只保留本例用到的键。点击空白处或系统返回关闭；靠近屏幕边缘时自动调整位置。

### 就地菜单：三种外观与分组

来源：[`src/pages/menu/index.vue`](../../../src/pages/menu/index.vue)（「三种外观」与「MenuSection 分组」两节）

```vue
<script setup lang="ts">
import type { MenuValue, MenuVariant } from '../../md3e'
import { ref } from 'wevu'
import { Md3eMenu, Md3eMenuItem, Md3eMenuSection } from '../../md3e'

const variants: MenuVariant[] = ['standard', 'vibrant', 'baseline']
const lastAction = ref('尚未执行操作')
const labels: Record<string, string> = {
  'cut': '剪切',
  'copy': '复制',
  'new-file': '新建文件',
  'new-folder': '新建文件夹',
  'rename': '重命名',
  'move': '移动到',
  'details': '查看详情',
}
function onAction(value: MenuValue) {
  lastAction.value = `执行了：${typeof value === 'number' ? `历史记录 ${value}` : labels[value] ?? value}`
}
</script>

<template>
  <view v-for="variant in variants" :key="variant" class="menu-demo__example">
    <text class="component-demo__group-label">{{ variant }}</text>
    <Md3eMenu :variant="variant" aria-label="编辑操作" @action="onAction">
      <Md3eMenuItem value="cut" icon="content_cut" trailing-text="剪切" label="剪切所选内容" />
      <Md3eMenuItem value="copy" icon="content_copy" label="复制" />
      <Md3eMenuItem value="paste" icon="content_paste" label="粘贴" disabled />
    </Md3eMenu>
  </view>

  <Md3eMenu variant="vibrant" aria-label="文件管理" @action="onAction">
    <Md3eMenuSection title="创建" divider>
      <Md3eMenuItem value="new-file" icon="note_add" label="新建文件" supporting-text="创建空白文档" />
      <Md3eMenuItem value="new-folder" icon="create_new_folder" label="新建文件夹" />
    </Md3eMenuSection>
    <Md3eMenuSection title="管理" divider>
      <Md3eMenuItem value="rename" icon="edit" label="重命名" />
      <Md3eMenuItem value="move" icon="drive_file_move" label="移动到" trailing-icon="chevron_right" />
    </Md3eMenuSection>
    <Md3eMenuSection aria-label="其他操作">
      <Md3eMenuItem value="details" icon="info" label="查看详情" />
    </Md3eMenuSection>
  </Md3eMenu>
</template>

<style>
.menu-demo__example {
  margin-top: 16px;
}
</style>
```

`divider` 在标题下方显示分隔线；第三个分组没有标题，只用 `aria-label` 命名。

### 单选排序与多选筛选

来源：[`src/pages/menu/index.vue`](../../../src/pages/menu/index.vue)（「单选排序」与「多选筛选」两节）

```vue
<script setup lang="ts">
import type { MenuValue } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eButton, Md3eMenu, Md3eMenuItem, Md3eMenuSection, Md3eMenuTrigger } from '../../md3e'

const sort = ref<MenuValue[]>(['recent'])
const filters = ref<MenuValue[]>(['photos'])
const labels: Record<string, string> = {
  recent: '最近修改',
  name: '名称',
  size: '文件大小',
  photos: '照片',
  videos: '视频',
  documents: '文档',
  audio: '音频',
}
const sortLabel = computed(() => labels[String(sort.value[0])] ?? '未选择')
const filterLabel = computed(() => filters.value.map(value => labels[String(value)] ?? String(value)).join('、') || '未选择类型')
</script>

<template>
  <Md3eMenuTrigger aria-label="更改排序">
    <template #trigger><Md3eButton variant="tonal">排序：{{ sortLabel }}</Md3eButton></template>
    <Md3eMenu v-model="sort" selection-mode="single" disallow-empty-selection aria-label="排序方式">
      <Md3eMenuItem value="recent" checked-icon="check" label="最近修改" />
      <Md3eMenuItem value="name" checked-icon="check" label="名称" />
      <Md3eMenuItem value="size" checked-icon="check" label="文件大小" />
    </Md3eMenu>
  </Md3eMenuTrigger>

  <Md3eMenuTrigger aria-label="筛选内容">
    <template #trigger><Md3eButton variant="outlined">筛选（{{ filters.length }}）</Md3eButton></template>
    <Md3eMenu v-model="filters" selection-mode="multiple" :disabled-values="['audio']" aria-label="内容类型">
      <Md3eMenuSection title="内容类型" divider>
        <Md3eMenuItem value="photos" icon="image" checked-icon="check" label="照片" />
        <Md3eMenuItem value="videos" icon="videocam" checked-icon="check" label="视频" />
        <Md3eMenuItem value="documents" icon="description" checked-icon="check" label="文档" />
        <Md3eMenuItem value="audio" icon="music_note" checked-icon="check" label="音频" supporting-text="暂不可用" />
      </Md3eMenuSection>
    </Md3eMenu>
  </Md3eMenuTrigger>
</template>
```

单选菜单选中后关闭，并始终保留一个排序方式；多选菜单默认保持打开，点击外部关闭。`audio` 通过 `disabled-values` 禁用。示例页用 `filterLabel` 在说明文字中展示已选项（用「、」连接）。

### 位置、RTL 与长列表

来源：[`src/pages/menu/index.vue`](../../../src/pages/menu/index.vue)（「长列表与位置」一节）

```vue
<script setup lang="ts">
import type { MenuValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eMenu, Md3eMenuItem, Md3eMenuTrigger } from '../../md3e'

const lastAction = ref('尚未执行操作')
const labels: Record<string, string> = {
  'rtl-edit': '编辑',
  'rtl-share': '分享',
}
const longItems = Array.from({ length: 18 }, (_, index) => ({ value: index + 1, label: `历史记录 ${index + 1}` }))
function onAction(value: MenuValue) {
  lastAction.value = `执行了：${typeof value === 'number' ? `历史记录 ${value}` : labels[value] ?? value}`
}
</script>

<template>
  <view class="menu-demo__triggers menu-demo__edges">
    <Md3eMenuTrigger position="above" aria-label="历史记录">
      <template #trigger><Md3eButton variant="tonal">向上展开</Md3eButton></template>
      <Md3eMenu variant="baseline" aria-label="历史记录" @action="onAction">
        <Md3eMenuItem v-for="item in longItems" :key="item.value" :value="item.value" :label="item.label" icon="history" />
      </Md3eMenu>
    </Md3eMenuTrigger>
    <Md3eMenuTrigger direction="rtl" position="start" :width="200" :offset="{ x: 4, y: 0 }" aria-label="RTL 菜单">
      <template #trigger><Md3eButton variant="outlined">RTL</Md3eButton></template>
      <Md3eMenu aria-label="RTL 示例" @action="onAction">
        <Md3eMenuItem value="rtl-edit" icon="edit" label="编辑" trailing-text="操作" />
        <Md3eMenuItem value="rtl-share" icon="share" label="分享" />
      </Md3eMenu>
    </Md3eMenuTrigger>
  </view>
  <text class="component-demo__note">{{ lastAction }}</text>
</template>

<style>
.menu-demo__triggers {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  padding: 8px 0;
}

.menu-demo__edges {
  justify-content: space-between;
}
</style>
```

`position="above"` 向上展开；超过视口高度的列表在固定高度的原生滚动区域内滚动。`direction="rtl"` 让 `position="start"` 解析为锚点右侧并镜像 `offset.x`；条目值也可以是数字。

## 主题

支持浅色与深色主题。颜色取自 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 的 `--md3e-color-*` token；在任意容器添加 `md3e-theme--dark` 即可切换该容器内组件的主题，示例页的「深色主题」一节即这样做。弹出面板位于触发器节点内部，继承触发器所在容器的主题变量。`--md3e-menu-container` 等变量由 `Md3eMenu` 根节点及其外观类赋值，祖先容器上的同名声明不会生效；未传 `width` 时可由祖先容器设置 `--md3e-menu-width` 调整就地菜单宽度。

## 已知限制

- 弹出菜单依赖 `page-container`：每页同时只能展开一个，且与其他 `page-container` 弹层互斥；关闭后弹出内容卸载，需要保留的状态请用 `v-model` 提升。
- 不提供级联子菜单 API；`Md3eMenu` 内嵌套 `Md3eMenu` 时只重置条目顺序作用域，不会产生二级弹出。
- 面板在定位成功前保持隐藏；内容尺寸为 0 或布局查询持续失败时不会显示。
- `disallowEmptySelection` 不会自动选择第一项，初始为空的选择仍可为空。
- 条目值不强制唯一，但重复值会被视为同一选项。

## 与旧文档的差异

1. `Md3eMenu` 的 `direction` 默认值：旧文档表格写「`ltr` / `rtl`，省略时继承触发器 | `ltr`」；源码 `withDefaults` 为 `null`，`null` 表示继承所属 `Md3eMenuTrigger` 的 `direction`，仅在没有触发器时回退为 `ltr`。
2. `Md3eMenu` 的 `width` 默认值：旧文档写「240；弹出时适应触发器宽度」；源码 `withDefaults` 为 `null`，宽度来自 CSS `width: var(--md3e-menu-width, 240px)`（弹出时触发器面板把该变量设为 `100%`，即适应触发器宽度），显式传入 `width` 时才由内联样式写入该变量。
3. `Md3eMenu` 的 `close-on-select` 默认值：旧文档写「操作 / 单选为 `true`，多选为 `false`」；源码 `withDefaults` 为 `null`，`null` 时在激活条目按 `selectionMode !== 'multiple'` 解析，实际效果与旧文档描述一致。
