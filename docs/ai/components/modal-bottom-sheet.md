---
family: modal-bottom-sheet
title: Modal Bottom Sheet 模态底部弹层
components:
  - name: Md3eModalBottomSheet
    source: src/md3e/modal-bottom-sheet/ModalBottomSheet.vue
demo: src/pages/modal-bottom-sheet/index.vue
screenshot: docs/images/components/modal-bottom-sheet.png
pageContainer: true
---

# Modal Bottom Sheet 模态底部弹层

> 从屏幕底部滑出的模态弹层：半屏与展开两种高度、把手拖动、遮罩 / 手势 / 系统返回关闭，内容区可滚动。

## 用途

在当前页面上方从底部呈现一组选项、分享面板或操作列表，并遮住背后的内容。弹层默认以半屏（滚动内容区上限 `50vh`）打开，点按或上拖顶部把手可展开到全高，适合内容较长、需要滚动的场景。组件基于微信原生 `<page-container>`，每个页面只应放置一个实例。

## 导入

```vue
<script setup lang="ts">
import type { ModalBottomSheetDismissReason } from '../../md3e'
import { Md3eModalBottomSheet } from '../../md3e'
</script>
```

## 示例（摘自示例页）

### 分享选项：半屏打开与直接展开复用同一实例

来源：[`src/pages/modal-bottom-sheet/index.vue`](../../../src/pages/modal-bottom-sheet/index.vue)。`component-demo__*` 类来自示例页共用样式 `src/styles/component-demo.css`，`sheet-demo__*` 为示例页私有样式；选项列表已裁剪为前三项。

```vue
<script setup lang="ts">
import type { IconName } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eIcon, Md3eModalBottomSheet } from '../../md3e'

const open = ref(false)
const skipPartiallyExpanded = ref(false)
const selectedAction = ref('')

const actions: { icon: IconName, label: string }[] = [
  { icon: 'link', label: '复制链接' },
  { icon: 'chat', label: '发给好友' },
  { icon: 'mail', label: '通过邮件分享' },
]

function showSheet(skip: boolean) {
  skipPartiallyExpanded.value = skip
  open.value = true
}

function selectAction(label: string) {
  selectedAction.value = label
  open.value = false
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__section">
      <view class="component-demo__row">
        <Md3eButton @tap="showSheet(false)">
          半屏打开
        </Md3eButton>
        <Md3eButton variant="tonal" @tap="showSheet(true)">
          直接展开
        </Md3eButton>
      </view>
      <text v-if="selectedAction" class="component-demo__note">已选择「{{ selectedAction }}」</text>
    </view>

    <Md3eModalBottomSheet v-model="open" :skip-partially-expanded="skipPartiallyExpanded" aria-label="分享文件">
      <text class="sheet-demo__title">分享文件</text>
      <view class="sheet-demo__actions">
        <view
          v-for="action in actions"
          :key="action.icon"
          class="sheet-demo__action"
          hover-class="sheet-demo__action--pressed"
          aria-role="button"
          @tap="selectAction(action.label)"
        >
          <Md3eIcon :name="action.icon" />
          <text>{{ action.label }}</text>
        </view>
      </view>
      <Md3eButton variant="text" @tap="open = false">
        取消
      </Md3eButton>
    </Md3eModalBottomSheet>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.sheet-demo__title {
  display: block;
  margin-bottom: 16px;
  font-size: 24px;
  font-weight: 500;
  line-height: 32px;
}

.sheet-demo__actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
}

.sheet-demo__action {
  display: flex;
  gap: 16px;
  align-items: center;
  min-height: 48px;
  padding: 0 16px;
  font-size: 16px;
  background: var(--md3e-color-surface-container);
  border-radius: 12px;
}

.sheet-demo__action--pressed {
  color: var(--md3e-color-on-secondary-container);
  background: var(--md3e-color-secondary-container);
}
</style>
```

### 直接展开：跳过半屏态

来源：同上（裁剪自「直接展开」分支，移除选项列表）。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eModalBottomSheet } from '../../md3e'

const open = ref(false)
const skipPartiallyExpanded = ref(false)

function showSheet(skip: boolean) {
  skipPartiallyExpanded.value = skip
  open.value = true
}
</script>

<template>
  <Md3eButton variant="tonal" @tap="showSheet(true)">
    直接展开
  </Md3eButton>
  <Md3eModalBottomSheet v-model="open" :skip-partially-expanded="skipPartiallyExpanded" aria-label="分享文件">
    <text class="sheet-demo__title">分享文件</text>
    <Md3eButton variant="text" @tap="open = false">
      取消
    </Md3eButton>
  </Md3eModalBottomSheet>
</template>
```

## 组件一览

| 组件                   | 源文件                                                                                                          | 说明                                                                                                                                                                         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eModalBottomSheet` | [`src/md3e/modal-bottom-sheet/ModalBottomSheet.vue`](../../../src/md3e/modal-bottom-sheet/ModalBottomSheet.vue) | 公开组件。类型见 [`types.ts`](../../../src/md3e/modal-bottom-sheet/types.ts)，样式见 [`modal-bottom-sheet.css`](../../../src/md3e/modal-bottom-sheet/modal-bottom-sheet.css) |

## API

### Md3eModalBottomSheet

#### Props

| 属性                    | 类型      | 默认值       | 说明                                                                                                                              |
| ----------------------- | --------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue`            | `boolean` | `false`      | 是否展开，通过 `v-model` 绑定。内部显隐完全跟随该值，必须绑定才能打开；组件没有非受控入口（无 `default-open`）                    |
| `skipPartiallyExpanded` | `boolean` | —            | 跳过半屏态、打开即展开到全高。未传入时为 `undefined`（按 `false` 处理），提供即为 `true`。此时点按把手会直接关闭（原因 `handle`） |
| `gesturesEnabled`       | `boolean` | `true`       | 是否启用把手交互（点按展开 / 收起、拖动）。为 `false` 时把手按钮被禁用（`disabled`），进行中的拖动会复位                          |
| `ariaLabel`             | `string`  | `'底部弹层'` | 弹层容器（`aria-role="dialog"`）的读屏名称                                                                                        |
| `zIndex`                | `number`  | `1000`       | 传给原生 `page-container` 的层级                                                                                                  |

#### Emits

| 事件                | 参数                                      | 触发时机                                                                                    |
| ------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------- |
| `update:modelValue` | `(open: boolean)`                         | 组件关闭时发出 `false`，先于 `dismiss`                                                      |
| `dismiss`           | `(reason: ModalBottomSheetDismissReason)` | 用户通过遮罩、拖动、系统返回键或把手关闭之后。页面直接把 `modelValue` 改为 `false` 不会触发 |
| `opened`            | 无参数                                    | 原生容器进入动画结束（`afterenter`）且仍为展开状态时                                        |
| `closed`            | 无参数                                    | 原生容器离开动画结束（`afterleave`）且已关闭时                                              |

`ModalBottomSheetDismissReason` 的取值（定义于 [`src/md3e/modal-bottom-sheet/types.ts`](../../../src/md3e/modal-bottom-sheet/types.ts)）：

- `'scrim'`：点按遮罩。
- `'swipe'`：在半屏态（或 `skip-partially-expanded` 模式）下拖把手关闭。
- `'back'`：系统返回键。
- `'handle'`：仅在设置了 `skip-partially-expanded` 时点按把手关闭。

#### Slots

| 插槽      | 作用域参数 | 说明                                                                |
| --------- | ---------- | ------------------------------------------------------------------- |
| `default` | —          | 弹层内容，渲染在可纵向滚动的 `scroll-view` 内，内边距 `0 24px 24px` |

#### CSS 变量与尺寸

| 变量                                      | 作用                                           | 默认值 / 说明                                                                 |
| ----------------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------- |
| `--md3e-modal-bottom-sheet-height`        | 滚动内容区的高度上限                           | 半屏态 `50vh`；展开态（`.md3e-modal-bottom-sheet--expanded`）`100vh`          |
| `--md3e-modal-bottom-sheet-handle-height` | 把手区域高度，从高度上限中扣除                 | `48px`                                                                        |
| `--md3e-modal-bottom-sheet-bottom-inset`  | 底部安全区，作为弹层 `padding-bottom`          | `env(safe-area-inset-bottom, 0px)`                                            |
| `--md3e-modal-bottom-sheet-settle`        | 拖动回弹与高度变化的过渡                       | `240ms cubic-bezier(0.2, 0, 0, 1)`；拖动中（`--dragging`）过渡关闭            |
| `--md3e-modal-bottom-sheet-drag-down`     | 下拖位移（组件运行时写入弹层的 `style`）       | `max(0, 拖动距离)px`，未拖动为 `0px`；用于弹层的 `transform: translateY(...)` |
| `--md3e-modal-bottom-sheet-drag-up`       | 半屏态上拖时滚动区的额外高度（组件运行时写入） | 半屏态 `max(0, -拖动距离)px`，展开态为 `0`                                    |
| `--md3e-sheet-fixed-height`               | 内部计算值：把手高度 + 底部安全区              | 定义在 `.md3e-modal-bottom-sheet__scroll` 上                                  |
| `--md3e-sheet-body-height`                | 内部计算值：高度上限 − 固定高度                | 同上                                                                          |
| `--md3e-sheet-drag-limit`                 | 内部计算值：滚动区 `max-height` 的目标值       | `clamp(0px, 该值, calc(100vh - 固定高度))`                                    |
| `--md3e-color-surface-container-low`      | 弹层背景色                                     | 取自主题 token                                                                |
| `--md3e-color-on-surface`                 | 弹层文字颜色                                   | 取自主题 token                                                                |
| `--md3e-color-on-surface-variant`         | 把手条颜色                                     | 取自主题 token                                                                |

关键尺寸（来自 [`modal-bottom-sheet.css`](../../../src/md3e/modal-bottom-sheet/modal-bottom-sheet.css) 与组件内传给 `page-container` 的 `custom-style`）：

- 弹层最大宽度 `640px`（`right: 0; margin: 0 auto`），顶部圆角 `28px 28px 0 0`。
- 把手按钮 64 × 48px（触控区域），可见把手条 32 × 4px、圆角 `999px`。
- 原生过渡时长 `280ms`；遮罩 `rgba(0, 0, 0, 0.32)`。

## 行为与约束

- 受控规则：`modelValue` 默认 `false`，组件监听其变化并同步到内部显隐。每次由 `false` 变为 `true` 时，展开状态复位为半屏、拖动状态清空。页面必须绑定 `v-model`（或 `model-value`）才能打开弹层；组件自身只会发出 `update:modelValue(false)`。
- 两种高度：半屏态滚动区上限 `50vh`，展开态 `100vh`。高度是上限而非固定值，内容不足时按内容撑开。
- 把手点按：未设置 `skip-partially-expanded` 时在半屏 / 展开之间切换；设置后点按直接关闭（`handle`）。
- 拖动手势只绑定在把手按钮上（`touchstart` / `touchmove` / `touchend` / `touchcancel`），拖动弹层正文不会关闭弹层。纵向位移达到 `8px` 且大于横向位移时开始拖动；松手时位移达到 `56px`，或属于快速甩动（位移 ≥ `12px`、距最后一次移动 ≤ `100ms`、速度 ≥ `0.125px/ms` 且方向一致）才生效，否则回弹。上拖展开；下拖时，展开态且未设置 `skip-partially-expanded` 则收回半屏，否则关闭（`swipe`）。拖动结束后紧跟的点按会被吞掉，不会触发把手切换。
- 关闭方式与原因：点按遮罩 → `scrim`；下拖关闭 → `swipe`；系统返回键 → `back`；`skip-partially-expanded` 下点按把手 → `handle`。页面直接把 `modelValue` 改为 `false` 也能关闭，但不触发 `dismiss`；`closed` 仍在离开动画结束后触发。
- 事件顺序：`update:modelValue(false)` → `dismiss(reason)`；`opened` / `closed` 分别对应原生 `afterenter` / `afterleave`。
- `gestures-enabled="false"` 时把手按钮禁用，点按与拖动均不响应；在拖动过程中切换该属性会立即复位拖动。
- 无障碍：弹层容器 `aria-role="dialog"`，`aria-label` 默认 `'底部弹层'`，建议传入描述内容的名称。把手按钮的读屏名称随状态变化：`skip-partially-expanded` 时为「关闭底部弹层」，否则展开态为「收起底部弹层」、半屏态为「展开底部弹层」；把手条 `aria-hidden="true"`。
- 平台限制（`page-container`）：弹层宿主为微信原生 `<page-container>`（`position="bottom"`、`duration` 280ms、`z-index` 默认 `1000`、`overlay-style` 为 `rgba(0, 0, 0, 0.32)`）。微信小程序同一页面同时只能有一个 `<page-container>` 处于展开状态，因此每页只放一个此类弹层实例（也包括本库其他基于 `page-container` 的组件）；需要展示多种内容时复用同一实例切换内容。系统返回键会先关闭原生容器，组件在 `beforeleave` 中把仍处于打开状态的实例以 `back` 原因关闭并同步发出 `update:modelValue(false)`。
- 组件启用了 `virtualHost: true`。弹层内容随组件一起渲染（模板没有 `v-if`），关闭时只是隐藏，不会卸载。

## 主题

- 颜色全部取自 `src/md3e/theme.css` 的主题 token：背景 `--md3e-color-surface-container-low`，文字 `--md3e-color-on-surface`，把手条 `--md3e-color-on-surface-variant`。浅色为默认主题；在任意容器添加 `md3e-theme--dark` 可切换该容器内的组件主题。遮罩颜色固定为 `rgba(0, 0, 0, 0.32)`，不随主题变化。
- 可覆盖的变量：`--md3e-modal-bottom-sheet-height`、`--md3e-modal-bottom-sheet-handle-height`、`--md3e-modal-bottom-sheet-bottom-inset`、`--md3e-modal-bottom-sheet-settle`（声明在 `.md3e-modal-bottom-sheet` 上）。`--md3e-modal-bottom-sheet-drag-*` 与 `--md3e-sheet-*` 由组件运行时计算写入，不应手动覆盖。

## 已知限制

- 每页只能有一个展开的 `page-container`（见「行为与约束」）。
- 拖动手势仅作用于把手区域，弹层正文不支持拖动关闭。
- `handle` 原因只在 `skip-partially-expanded` 下出现。
- 关闭后内容不卸载（模板没有 `v-if`）。
