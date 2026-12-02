---
family: tooltip
title: Tooltip 提示
components:
  - name: Md3eTooltipTrigger
    source: src/md3e/tooltip/TooltipTrigger.vue
  - name: Md3ePlainTooltip
    source: src/md3e/tooltip/PlainTooltip.vue
  - name: Md3eRichTooltip
    source: src/md3e/tooltip/RichTooltip.vue
demo: src/pages/tooltip/index.vue
screenshot: docs/images/components/tooltip.png
pageContainer: false
---

# Tooltip 提示

> `Md3eTooltipTrigger` 包裹触发控件并在长按或点击时显示一个提示组件：`Md3ePlainTooltip` 是纯文字提示，`Md3eRichTooltip` 是带副标题与操作按钮的丰富提示。

## 用途

为图标按钮等缺少文字说明的控件补充简短说明，或提供带操作的上下文提示。`#trigger` 插槽放触发控件，默认插槽放一个提示组件；触发器负责测量锚点、提示与视口，按首选方位定位并在空间不足时自动换边。不使用 `page-container`，提示面板挂在触发器节点内，随页面滚动。

## 导入

```vue
<script setup lang="ts">
import type { TooltipDismissReason, TooltipPosition, TooltipTriggerMode } from '../../md3e'
import { Md3ePlainTooltip, Md3eRichTooltip, Md3eTooltipTrigger } from '../../md3e'
</script>
```

类型定义于 [`src/md3e/tooltip/types.ts`](../../../src/md3e/tooltip/types.ts)：

- `TooltipTriggerMode = 'longpress' | 'tap'`
- `TooltipPosition = 'above' | 'below' | 'left' | 'right' | 'start' | 'end'`
- `TooltipDismissReason = 'trigger' | 'outside' | 'action' | 'timeout' | 'disabled' | 'hide' | 'unavailable'`
- `TooltipSide = 'above' | 'below' | 'left' | 'right'`：定位后实际使用的方位，仅在包内使用，未从桶文件导出。

## 组件一览

| 组件                 | 源文件                                                                                | 说明                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `Md3eTooltipTrigger` | [`src/md3e/tooltip/TooltipTrigger.vue`](../../../src/md3e/tooltip/TooltipTrigger.vue) | 公开组件。触发器：承载触发控件与提示，管理显隐、定位与自动关闭                                 |
| `Md3ePlainTooltip`   | [`src/md3e/tooltip/PlainTooltip.vue`](../../../src/md3e/tooltip/PlainTooltip.vue)     | 公开组件。纯文字提示，反色表面，必须放在触发器的默认插槽内                                     |
| `Md3eRichTooltip`    | [`src/md3e/tooltip/RichTooltip.vue`](../../../src/md3e/tooltip/RichTooltip.vue)       | 公开组件。丰富提示，`surface-container` 表面，可带副标题与操作按钮，必须放在触发器的默认插槽内 |

辅助模块：[`context.ts`](../../../src/md3e/tooltip/context.ts) 定义注入键 `tooltipTriggerKey` 与 `TooltipTriggerContext`（向提示组件提供定位方位 `side` 与 `dismissAction`）；[`position.ts`](../../../src/md3e/tooltip/position.ts) 的 `tooltipPosition` 实现定位算法；样式位于 [`tooltip-trigger.css`](../../../src/md3e/tooltip/tooltip-trigger.css) 与 [`tooltip.css`](../../../src/md3e/tooltip/tooltip.css)。`Md3eRichTooltip` 内部使用 `Md3eButton` 渲染操作按钮。

## API

### Md3eTooltipTrigger

#### Props

| 属性          | 类型                 | 默认值        | 说明                                                                                                                                       |
| ------------- | -------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `modelValue`  | `boolean \| null`    | `null`        | 受控的显示状态；`null` 表示非受控，由组件管理                                                                                              |
| `defaultOpen` | `boolean`            | —             | 非受控模式的初始显示状态。未在 `withDefaults` 中设置，未传入时为 `undefined`（按 `false` 处理）                                            |
| `trigger`     | `TooltipTriggerMode` | `'longpress'` | `longpress`：长按锚点显示；`tap`：点击锚点显示，再次点击锚点关闭                                                                           |
| `position`    | `TooltipPosition`    | `'above'`     | 首选方位：`above`、`below`、`left`、`right`、`start`、`end`；空间不足时自动换边                                                            |
| `direction`   | `'ltr' \| 'rtl'`     | `'ltr'`       | 锚点布局方向；`rtl` 时 `start` / `end` 分别解析为 `right` / `left`                                                                         |
| `persistent`  | `boolean`            | —             | 保持显示，不自动关闭，并允许点击外部关闭。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                              |
| `duration`    | `number`             | `1500`        | 长按模式下从定位完成到自动关闭的毫秒数；仅当值 `> 0` 且 `< Infinity` 时生效，否则按 1500 处理。`tap` 模式与 `persistent` 下不计时          |
| `disabled`    | `boolean`            | —             | 禁止显示；变为 `true` 时关闭已显示的提示（`dismiss` 原因 `disabled`）。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true` |

#### Emits

| 事件                | 参数                             | 触发时机                                                                      |
| ------------------- | -------------------------------- | ----------------------------------------------------------------------------- |
| `update:modelValue` | `(open: boolean)`                | 用户触发显示，或提示因任一原因关闭时                                          |
| `open-change`       | `(open: boolean)`                | 紧随 `update:modelValue`                                                      |
| `dismiss`           | `(reason: TooltipDismissReason)` | 提示关闭时，在 `update:modelValue` / `open-change` 之后触发；见下方关闭原因表 |

| 关闭原因      | 触发条件                                                          |
| ------------- | ----------------------------------------------------------------- |
| `trigger`     | `trigger="tap"` 且在显示状态下再次点击锚点                        |
| `outside`     | 点击外部遮罩层（仅 `tap` 模式或 `persistent` 时遮罩层可接收点击） |
| `action`      | 点击 `Md3eRichTooltip` 的操作按钮                                 |
| `timeout`     | 长按模式下到达 `duration`                                         |
| `disabled`    | `disabled` 变为 `true`                                            |
| `hide`        | 页面隐藏（`onHide`）                                              |
| `unavailable` | 布局测量连续失败（重试 4 次、间隔 32ms）且从未定位成功            |

#### Slots

| 插槽      | 作用域参数 | 说明                                                          |
| --------- | ---------- | ------------------------------------------------------------- |
| `trigger` | —          | 放置触发控件（如 `Md3eIconButton`、`Md3eButton`），无默认内容 |
| `default` | —          | 放置一个 `Md3ePlainTooltip` 或 `Md3eRichTooltip`              |

#### CSS 变量与尺寸

| 变量                   | 作用                                                                     | 默认值 / 说明                                          |
| ---------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------ |
| `--md3e-tooltip-tip-x` | 箭头尖端在面板内的横坐标，同时作为进入动画的 `transform-origin` 横向分量 | 由触发器定位完成后以内联样式写入面板（px），勿手动覆盖 |
| `--md3e-tooltip-tip-y` | 箭头尖端在面板内的纵坐标，同时作为进入动画的 `transform-origin` 纵向分量 | 同上                                                   |

- 触发器根节点与锚点包裹层为 `inline-flex`、`position: relative`、`max-width: 100%`。
- 外部遮罩层 `.md3e-tooltip-trigger__viewport`：`position: fixed; inset: 0`，`z-index: 1150`，默认 `pointer-events: none`，可交互时为 `auto`；锚点在 `tap` 模式下提升到 `z-index: 1151`；面板 `z-index: 1152`。
- 面板 `.md3e-tooltip-trigger__panel`：`position: absolute`（相对锚点包裹层，因此随页面滚动），`width: max-content`，`max-width: calc(100vw - 16px)`；定位完成前 `visibility: hidden` 并输出 `aria-hidden="true"`。
- 进入动画 180ms（`cubic-bezier(0.2, 0, 0, 1)`，从 `scale(0.8)` 到 `scale(1)`，原点为箭头尖端）；`prefers-reduced-motion` 下关闭。

### Md3ePlainTooltip

#### Props

| 属性    | 类型      | 默认值 | 说明                                                                                                                 |
| ------- | --------- | ------ | -------------------------------------------------------------------------------------------------------------------- |
| `text`  | `string`  | —      | 提示文字；提供默认插槽时以插槽内容为准。未传入时为 `undefined`                                                       |
| `caret` | `boolean` | —      | 显示指向锚点的三角箭头（8px），方位由触发器决定。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true` |

#### Emits

无。

#### Slots

| 插槽      | 作用域参数 | 说明                        |
| --------- | ---------- | --------------------------- |
| `default` | —          | 自定义提示内容，替代 `text` |

#### CSS 变量与尺寸

| 变量                                            | 作用                   | 默认值 / 说明                               |
| ----------------------------------------------- | ---------------------- | ------------------------------------------- |
| `--md3e-tooltip-surface`                        | 提示背景色（箭头同色） | 由组件赋值为 `--md3e-color-inverse-surface` |
| `--md3e-color-inverse-on-surface`               | 文字颜色               | 取自主题 token                              |
| `--md3e-tooltip-tip-x` / `--md3e-tooltip-tip-y` | 箭头位置               | 由触发器写入，见 `Md3eTooltipTrigger`       |

- 最小宽度 40px、最小高度 24px、最大宽度 200px，内边距 `4px 8px`，字号 12px / 行高 16px，圆角 4px，文字居中。
- 根节点 `aria-role="tooltip"`。

### Md3eRichTooltip

#### Props

| 属性          | 类型      | 默认值 | 说明                                                                                                         |
| ------------- | --------- | ------ | ------------------------------------------------------------------------------------------------------------ |
| `text`        | `string`  | —      | 正文；提供默认插槽时以插槽内容为准。未传入时为 `undefined`                                                   |
| `subhead`     | `string`  | —      | 副标题（字重 500），同时作为读屏名称。未传入时为 `undefined`                                                 |
| `actionLabel` | `string`  | —      | 操作按钮文字（`Md3eButton variant="text" size="xs"`）；提供后根节点角色变为 `dialog`。未传入时为 `undefined` |
| `caret`       | `boolean` | —      | 显示指向锚点的三角箭头（8px）。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`           |

#### Emits

| 事件     | 参数 | 触发时机                                                      |
| -------- | ---- | ------------------------------------------------------------- |
| `action` | `()` | 点击操作按钮时；随后触发器关闭提示（`dismiss` 原因 `action`） |

#### Slots

| 插槽      | 作用域参数 | 说明                    |
| --------- | ---------- | ----------------------- |
| `default` | —          | 自定义正文，替代 `text` |

#### CSS 变量与尺寸

| 变量                                            | 作用                   | 默认值 / 说明                                 |
| ----------------------------------------------- | ---------------------- | --------------------------------------------- |
| `--md3e-tooltip-surface`                        | 提示背景色（箭头同色） | 由组件赋值为 `--md3e-color-surface-container` |
| `--md3e-color-on-surface-variant`               | 文字颜色               | 取自主题 token                                |
| `--md3e-tooltip-tip-x` / `--md3e-tooltip-tip-y` | 箭头位置               | 由触发器写入，见 `Md3eTooltipTrigger`         |

- 最大宽度 320px，内边距 `12px 16px 16px`，字号 14px / 行高 20px，圆角 12px，带两级阴影（`0 2px 6px rgb(0 0 0 / 16%)`、`0 1px 2px rgb(0 0 0 / 18%)`）。
- 根节点 `aria-role` 在提供 `actionLabel` 时为 `dialog`，否则为 `tooltip`；`aria-label` 取 `subhead`。

## 行为与约束

- 显示条件：`modelValue ?? 内部状态` 为 `true`，且未 `disabled`、页面未隐藏。
- 受控 / 非受控：`modelValue` 为 `null`（默认）时非受控，内部状态由 `defaultOpen` 初始化；非 `null` 时受控，用户触发只发出事件，显示跟随父级回写。外部把 `modelValue` 设为 `false` 只改变显示，不触发 `open-change` / `dismiss`。
- 触发：锚点以捕获阶段监听 `tap` 与 `longpress`，只处理与 `trigger` 匹配的事件；`tap` 模式下显示中再次点击锚点以 `trigger` 原因关闭。长按模式下再次长按锚点不会关闭提示。
- 外部点击关闭（`outside`）仅在 `trigger="tap"` 或 `persistent` 时启用；长按且非 `persistent` 的提示只靠计时、`disabled` 与页面隐藏关闭。
- 自动关闭：首次定位成功后开始计时，到达 `duration` 以 `timeout` 关闭；`persistent` 或 `tap` 模式不计时。修改 `duration` / `persistent` / `trigger` 会重新调度计时。
- 定位：通过 wevu 的 `useBoundingClientRect`（绑定当前组件实例的节点布局查询）测量锚点、面板与视口。`tooltipPosition` 以 8px 边距与 8px 间距按候选顺序 `[首选, 对侧, 另一轴两侧]` 选择第一个空间足够的方位，都不够时取空间最大者，并把面板限制在视口内（距边缘至少 8px）；箭头尖端对准锚点中心，距面板边缘至少 14px（不超过面板一半）。`position` / `direction` 变化、页面 `onReady` / `onResize` 时重新定位。测量失败每 32ms 重试，最多 4 次。
- 事件顺序：操作按钮点击 → `action`（`Md3eRichTooltip`）→ `update:modelValue(false)` → `open-change(false)` → `dismiss('action')`。其他关闭原因只产生后三个事件。
- 页面隐藏：`onHide` 时以 `hide` 关闭提示；`onShow` 只恢复可显示状态，不会自动重新显示。
- `caret` 依赖触发器提供的定位方位：提示组件脱离 `Md3eTooltipTrigger` 使用时不渲染箭头，操作按钮也不会关闭任何东西。
- 无障碍：提示组件自身的角色与名称见上文；触发器不为锚点添加 `aria-*` 属性，读屏名称由触发控件提供（例如 `Md3eIconButton` 的 `aria-label`）。
- 平台限制：三个组件均启用 `virtualHost`，`Md3eTooltipTrigger` 另启用 `multipleSlots`；不使用 `page-container`，同页可有多个触发器。提示面板以绝对定位挂在锚点包裹层内，位于 `overflow: hidden` 的祖先中时可能被裁切。

## 示例（摘自示例页）

以下 `.component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)。

### PlainTooltip：长按显示与箭头

来源：[`src/pages/tooltip/index.vue`](../../../src/pages/tooltip/index.vue)（「PlainTooltip」一节）

```vue
<script setup lang="ts">
import { Md3eIconButton, Md3ePlainTooltip, Md3eTooltipTrigger } from '../../md3e'
</script>

<template>
  <view class="component-demo__row">
    <Md3eTooltipTrigger>
      <template #trigger><Md3eIconButton icon="favorite" aria-label="收藏" /></template>
      <Md3ePlainTooltip>加入收藏</Md3ePlainTooltip>
    </Md3eTooltipTrigger>
    <Md3eTooltipTrigger position="end">
      <template #trigger><Md3eIconButton icon="download" aria-label="下载" /></template>
      <Md3ePlainTooltip text="保存到本地" caret />
    </Md3eTooltipTrigger>
  </view>
</template>
```

长按图标显示提示，定位完成后 1500ms 自动关闭。第一个提示用默认插槽提供文字，第二个用 `text` 并显示箭头。

### RichTooltip：点击触发、持久显示与操作按钮

来源：[`src/pages/tooltip/index.vue`](../../../src/pages/tooltip/index.vue)（「RichTooltip」一节）

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eRichTooltip, Md3eTooltipTrigger } from '../../md3e'

const permissionOpen = ref(false)
const requested = ref(false)
</script>

<template>
  <Md3eTooltipTrigger v-model="permissionOpen" trigger="tap" position="below" persistent>
    <template #trigger><Md3eButton variant="tonal">权限说明</Md3eButton></template>
    <Md3eRichTooltip subhead="管理权限" action-label="申请访问" caret @action="requested = true">
      访问共享文件前，请先向管理员申请权限。
    </Md3eRichTooltip>
  </Md3eTooltipTrigger>
  <text class="component-demo__note">{{ requested ? '已发出访问申请。' : '点击按钮打开提示，再点空白处或操作按钮关闭。' }}</text>
</template>
```

`persistent` 使提示不自动关闭，并启用点击空白处关闭；点击操作按钮发出 `action` 并关闭提示。

### 深色主题与边缘定位

来源：[`src/pages/tooltip/index.vue`](../../../src/pages/tooltip/index.vue)（「深色主题与边缘定位」一节）

```vue
<script setup lang="ts">
import { Md3eIconButton, Md3ePlainTooltip, Md3eRichTooltip, Md3eTooltipTrigger } from '../../md3e'
</script>

<template>
  <view class="md3e-theme--dark tooltip-demo__dark">
    <view class="tooltip-demo__edges">
      <Md3eTooltipTrigger position="left" trigger="tap">
        <template #trigger><Md3eIconButton icon="info" aria-label="左侧信息" /></template>
        <Md3ePlainTooltip text="空间不足时翻到另一侧" caret />
      </Md3eTooltipTrigger>
      <Md3eTooltipTrigger position="right" trigger="tap">
        <template #trigger><Md3eIconButton icon="info" aria-label="右侧信息" /></template>
        <Md3eRichTooltip subhead="边缘对齐" text="提示靠近锚点并保持在屏幕内。" caret />
      </Md3eTooltipTrigger>
    </view>
  </view>
</template>

<style>
.tooltip-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}

.tooltip-demo__edges {
  display: flex;
  justify-content: space-between;
}
</style>
```

两个触发器分别贴近屏幕左右边缘，提示空间不足时自动翻到另一侧并保持在屏幕内。`tooltip-demo__dark` / `tooltip-demo__edges` 是示例页的私有样式类。

## 主题

支持浅色与深色主题。颜色取自 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 的 `--md3e-color-*` token：`Md3ePlainTooltip` 使用反色 token（`inverse-surface` / `inverse-on-surface`，浅色主题下为深色表面，深色主题下为浅色表面），`Md3eRichTooltip` 使用 `surface-container` / `on-surface-variant`。在任意容器添加 `md3e-theme--dark` 即可切换该容器内组件的主题，示例页的「深色主题与边缘定位」一节即这样做。`--md3e-tooltip-surface` 由提示组件按类型赋值，祖先容器上的同名声明不会生效；需要自定义时，请用更高优先级的选择器作用于 `.md3e-tooltip--plain` / `.md3e-tooltip--rich` 根节点。

## 已知限制

- 只支持触摸长按与点击，不支持悬停（hover）触发。
- 长按且非 `persistent` 的提示不支持点击外部关闭。
- 提示面板挂载在锚点节点内，不是全屏弹层：祖先容器设置 `overflow: hidden` 时可能裁切提示；需要全屏弹层请改用 `Md3eMenuTrigger` 等基于 `page-container` 的组件。
- 定位依赖原生布局查询，页面首次渲染尚未就绪时最多重试 4 次，仍失败则以 `unavailable` 关闭。
- 每个触发器一次只承载一个提示组件；没有同时显示多个提示或排队机制。
