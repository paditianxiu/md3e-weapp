---
family: switch
title: Switch 开关
components:
  - name: Md3eSwitch
    source: src/md3e/switch/Switch.vue
demo: src/pages/switch/index.vue
screenshot: docs/images/components/switch.png
pageContainer: false
---

# Switch 开关

> 打开或关闭一项设置的开关。

## 用途

`Md3eSwitch` 用于切换单项布尔设置（如消息通知、权限开关）。`v-model` 绑定布尔值，可选的开启 / 关闭图标显示在手柄内。首页的 Switch 页（`/pages/switch/index`）包含开关状态、图标与标签、禁用示例。

## 导入

```vue
<script setup lang="ts">
import type { IconName } from '../../md3e'
import { Md3eSwitch } from '../../md3e'
</script>
```

## 示例（摘自示例页）

以下示例中的 `component-demo*` 类来自 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，页面私有样式随示例给出。

### 开关状态

来源：[`src/pages/switch/index.vue`](../../../src/pages/switch/index.vue)

```vue
<script setup lang="ts">
import { Md3eSwitch } from '../../md3e'
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">开关状态</text>
    <view class="switch-demo__examples">
      <Md3eSwitch label="默认关闭" />
      <Md3eSwitch label="默认开启" default-checked />
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.switch-demo__examples {
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
}
</style>
```

### 图标和标签

来源：[`src/pages/switch/index.vue`](../../../src/pages/switch/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eSwitch } from '../../md3e'

const notifications = ref(false)
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">图标和标签</text>
    <Md3eSwitch
      v-model="notifications"
      label="消息通知"
      label-position="start"
      checked-icon="notifications"
      unchecked-icon="notifications_off"
    />
    <text class="component-demo__note">消息通知{{ notifications ? '已开启' : '已关闭' }}</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>
```

### 禁用

来源：[`src/pages/switch/index.vue`](../../../src/pages/switch/index.vue)

```vue
<script setup lang="ts">
import { Md3eSwitch } from '../../md3e'
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">禁用</text>
    <view class="switch-demo__examples">
      <Md3eSwitch label="关闭" unchecked-icon="close" disabled />
      <Md3eSwitch label="开启" checked-icon="check" default-checked disabled />
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.switch-demo__examples {
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
}
</style>
```

## 组件一览

| 组件         | 源文件                                                              | 说明                                                                                   |
| ------------ | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `Md3eSwitch` | [`src/md3e/switch/Switch.vue`](../../../src/md3e/switch/Switch.vue) | 公开组件。样式位于 [`src/md3e/switch/switch.css`](../../../src/md3e/switch/switch.css) |

## API

### Md3eSwitch

#### Props

| 属性             | 类型               | 默认值  | 说明                                                                     |
| ---------------- | ------------------ | ------- | ------------------------------------------------------------------------ |
| `modelValue`     | `boolean \| null`  | `null`  | 受控开关值（`v-model`）。`null` 表示非受控，由组件维护内部状态           |
| `defaultChecked` | `boolean`          | `false` | 非受控模式的初始开启状态，仅在初始化时读取一次                           |
| `disabled`       | `boolean`          | —       | 禁用交互，并使用禁用配色。默认 `false`，未传入时为 `undefined`           |
| `checkedIcon`    | `IconName`         | —       | 开启时手柄内的图标名称（`Md3eIcon`，16px，填充）。未传入时为 `undefined` |
| `uncheckedIcon`  | `IconName`         | —       | 关闭时手柄内的图标名称（16px，填充）。未传入时为 `undefined`             |
| `label`          | `string`           | —       | 标签文本。未传入时为 `undefined`，只渲染开关图形                         |
| `labelPosition`  | `'start' \| 'end'` | `'end'` | 标签位置：`end` 在轨道末侧，`start` 在起始侧                             |
| `ariaLabel`      | `string`           | —       | 读屏名称。未传入时为 `undefined`，回退为 `label`                         |

#### Emits

| 事件                | 参数                 | 触发时机                                  |
| ------------------- | -------------------- | ----------------------------------------- |
| `update:modelValue` | `(checked: boolean)` | 用户切换时第一个触发，参数为新值          |
| `change`            | `(checked: boolean)` | 紧随 `update:modelValue` 触发，参数为新值 |

`disabled` 时两个事件均不触发；外部修改 `modelValue` 也不触发事件。

#### Slots

| 插槽 | 作用域参数 | 说明                                         |
| ---- | ---------- | -------------------------------------------- |
| 无   | —          | 模板不含 `<slot>`，标签只能通过 `label` 提供 |

#### CSS 变量与尺寸

变量定义于 [`src/md3e/switch/switch.css`](../../../src/md3e/switch/switch.css)，组件会按状态改写它们，也可以在组件或其祖先容器上覆盖。

| 变量                           | 作用                       | 默认值 / 说明                                                                                                             |
| ------------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `--md3e-switch-thumb-size`     | 手柄直径                   | 关闭 `16px`；开启或当前状态有图标时 `24px`；按压时 `28px`                                                                 |
| `--md3e-switch-thumb-offset`   | 手柄相对轨道起始侧的偏移   | 关闭 `8px`；有关图标时 `4px`；开启 `24px`；按压时 `2px`，开启且按压 `22px`                                                |
| `--md3e-switch-track-color`    | 轨道底色                   | `--md3e-color-surface-container-highest`；开启 `--md3e-color-primary`；禁用 `--md3e-color-surface`                        |
| `--md3e-switch-outline-color`  | 轨道 2px 描边颜色          | `--md3e-color-outline`；开启 `transparent`；禁用 `--md3e-color-on-surface`，禁用且开启 `transparent`                      |
| `--md3e-switch-thumb-color`    | 手柄颜色                   | `--md3e-color-outline`；开启 `--md3e-color-on-primary`；禁用 `--md3e-color-on-surface`，禁用且开启 `--md3e-color-surface` |
| `--md3e-switch-icon-color`     | 手柄图标颜色               | `--md3e-color-surface-container-highest`；开启 `--md3e-color-on-primary-container`；禁用且开启 `--md3e-color-on-surface`  |
| `--md3e-switch-tint-color`     | 禁用时叠加在轨道上的着色层 | `--md3e-color-surface-container-highest`；禁用且开启 `--md3e-color-on-surface`；不透明度 0.12                             |
| `--md3e-switch-spatial-easing` | 手柄位移与形变的缓动曲线   | `cubic-bezier(0.18, 0.9, 0.3, 1.14)`                                                                                      |

| 项                           | 取值                                                                                                                   |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 轨道 `.md3e-switch__track`   | `52px × 32px`，圆角 `16px`，`2px` 描边                                                                                 |
| 按压层 `.md3e-switch__state` | `40px` 圆形，位于手柄中心，`--md3e-color-on-surface` 颜色，按压时不透明度 0.1                                          |
| 手柄运动                     | 偏移过渡 240ms，尺寸过渡 200ms；触摸中尺寸立即变化                                                                     |
| 触控区域                     | 根元素 `min-height: 48px`；轨道与标签间距 `12px`                                                                       |
| 标签                         | 字号 `16px / 24px`；`label-position="start"` 时置于起始侧                                                              |
| 禁用                         | 轨道描边层与着色层不透明度 0.12（开启态描边为 `transparent`，仅着色层可见），标签、关闭态手柄、开启态图标不透明度 0.38 |

## 行为与约束

- **受控 / 非受控**：`modelValue` 为 `null` 时是非受控模式，初始值取 `defaultChecked`（仅在初始化时读取一次）。受控模式下组件不改动内部状态，显示以父组件回写为准。
- **事件顺序**：用户切换时先 `update:modelValue` 再 `change`，参数均为新布尔值。`disabled` 禁用交互，不触发事件。组件没有 `readOnly`、`invalid`、`required`。
- **图标**：`checked-icon` 和 `unchecked-icon` 可分别省略；只设置其一时，另一状态按无图标尺寸（16px 手柄）显示，手柄尺寸与位置随之过渡。
- **按压反馈**：点击后按压层保持 95ms，变为禁用或卸载时清除。
- **无障碍**：`aria-role="switch"`，`aria-checked` 为 `true` / `false`；`aria-label` 回退为 `label`，只有开关图形时应提供 `aria-label`。禁用通过原生按钮的 `disabled` 属性表达，模板未设置 `aria-disabled`。
- **平台限制**：`virtualHost: true`；不使用 `page-container`。根节点是原生 `<button size="mini">`（`@tap.stop`），整个按钮与标签区域都可点击，触控区域 48px。`prefers-reduced-motion: reduce` 下禁用手柄过渡。

## 主题

浅色与深色 token 定义在 [`src/md3e/theme.css`](../../../src/md3e/theme.css)（`page` / `.md3e-theme--light` 与 `.md3e-theme--dark`），由 [`src/app.vue`](../../../src/app.vue) 引入。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的主题。可在开关或其祖先容器上覆盖 `--md3e-switch-*` 变量；组件颜色均通过 `--md3e-color-*` token 取自主题。示例页未提供深色主题区块。

## 已知限制

- 没有插槽、`readOnly`、`invalid` 与 `required`；标签只能是纯文本。
- 交互适配微信原生按钮点按，不包含键盘导航与 HTML 表单提交。
