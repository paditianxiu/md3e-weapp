---
family: pull-to-refresh
title: PullToRefresh 下拉刷新
components:
  - name: Md3ePullToRefresh
    source: src/pages/components/pull-to-refresh/PullToRefresh.vue
  - name: PullToRefreshDemo
    source: src/pages/components/pull-to-refresh/PullToRefreshDemo.vue
    internal: true
demo: src/pages/pull-to-refresh/index.vue
screenshot: docs/images/components/pull-to-refresh.png
pageContainer: false
---

# PullToRefresh 下拉刷新

> `Md3ePullToRefresh` 为一块固定高度的纵向滚动区域提供 Material 3 风格的下拉刷新指示器，刷新状态由页面通过 `v-model` 控制。

## 用途

`Md3ePullToRefresh` 把列表放进默认插槽，在内容顶部下拉时显示跟随手指的指示器，越过阈值后松手触发 `refresh`。它基于原生 `scroll-view` 的 refresher 能力并隐藏原生样式，自绘指示器，适合页面内局部列表的刷新，而不是整页的下拉刷新。请求结束后把 `v-model` 设回 `false`，指示器随即收起。

## 导入

```vue
<script setup lang="ts">
import type { PullToRefreshIndicator } from '../../md3e'
import { Md3ePullToRefresh } from '../../md3e'
</script>
```

## 组件一览

| 组件                | 源文件                                                                                                                              | 说明                                                                                                                                                                                                                            |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3ePullToRefresh` | [`src/pages/components/pull-to-refresh/PullToRefresh.vue`](../../../src/pages/components/pull-to-refresh/PullToRefresh.vue)         | 公开组件。类型在 [`types.ts`](../../../src/pages/components/pull-to-refresh/types.ts)，样式在 [`pull-to-refresh.css`](../../../src/pages/components/pull-to-refresh/pull-to-refresh.css)；形变指示器复用 `Md3eLoadingIndicator` |
| `PullToRefreshDemo` | [`src/pages/components/pull-to-refresh/PullToRefreshDemo.vue`](../../../src/pages/components/pull-to-refresh/PullToRefreshDemo.vue) | 内部实现组件，不对外导出。示例页私有的演示包装：内置一列条目、模拟 850ms 的刷新请求与「刷新」按钮                                                                                                                               |

两个组件的源码位于 `src/pages/components/`，随示例页所在的 `pages` 分包打包；`Md3ePullToRefresh` 对外从桶文件 [`src/md3e/index.ts`](../../../src/md3e/index.ts) 导出。

## API

### Md3ePullToRefresh

#### Props

| 属性         | 类型                                                           | 默认值       | 说明                                                                                                                                                                    |
| ------------ | -------------------------------------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue` | `boolean`                                                      | 必填         | `v-model` 绑定刷新状态。属性必填且没有默认值，不支持 `null` 或非受控用法；为 `true` 时显示指示器并进入刷新态，为 `false` 时收起                                         |
| `disabled`   | `boolean`                                                      | 默认 `false` | 禁用下拉手势与触发。正在刷新时仍保留原生 refresher，以便指示器正常收起；`disabled` 变化时重置拉动距离                                                                   |
| `height`     | `string \| number`                                             | `320`        | 容器高度。数字按 px 处理，字符串原样作为 CSS 高度；默认即 `320px`                                                                                                       |
| `threshold`  | `number`                                                       | `80`         | 触发刷新的下拉距离（px）。小于等于 0 或非有限值时回退为 80                                                                                                              |
| `indicator`  | `PullToRefreshIndicator`（`'default' \| 'loading-indicator'`） | `'default'`  | 指示器样式。`default`：40px 圆形容器，下拉时显示旋转箭头，刷新时显示圆环；`loading-indicator`：48px 的 `primary-container` 容器内显示 `Md3eLoadingIndicator` 形变指示器 |
| `ariaLabel`  | `string`                                                       | `'正在刷新'` | 刷新中指示器（`aria-role="status"`）的读屏名称                                                                                                                          |

#### Emits

| 事件                | 参数                    | 触发时机                                                                                                                 |
| ------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `update:modelValue` | `(refreshing: boolean)` | 下拉触发刷新时发出 `true`，先于 `refresh`。组件不会自动发出 `false`，刷新结束后由页面把绑定值设为 `false`                |
| `refresh`           | 无参数                  | 下拉触发刷新时，在 `update:modelValue(true)` 之后的 `nextTick` 发出；若此时绑定值已被设回 `false` 或组件已卸载，则不发出 |

#### Slots

| 插槽      | 作用域参数 | 说明                   |
| --------- | ---------- | ---------------------- |
| `default` | —          | 可滚动内容，通常是列表 |

#### CSS 变量与尺寸

`Md3ePullToRefresh` 没有组件级公开变量，颜色取自主题 token（定义见 [`src/md3e/theme.css`](../../../src/md3e/theme.css)），可在祖先容器上覆盖。

| 变量                                  | 作用                                                                                                                    | 默认值 / 说明                  |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `--md3e-color-surface-container-high` | `default` 指示器背景                                                                                                    | 浅色 `#ece6f0`，深色 `#2b2930` |
| `--md3e-color-on-surface-variant`     | `default` 指示器的前景色（箭头、圆环）                                                                                  | 浅色 `#49454f`，深色 `#cac4d0` |
| `--md3e-color-primary-container`      | `loading-indicator` 指示器背景                                                                                          | 浅色 `#eaddff`，深色 `#4f378b` |
| `--md3e-color-on-primary-container`   | `loading-indicator` 指示器前景；组件同时把它写入 `--md3e-loading-indicator-color`，供内部的 `Md3eLoadingIndicator` 读取 | 浅色 `#21005d`，深色 `#eaddff` |

关键尺寸（来自 [`pull-to-refresh.css`](../../../src/pages/components/pull-to-refresh/pull-to-refresh.css)）：

- 根节点 `position: relative; width: 100%; min-height: 0; overflow: hidden`，高度由 `height` 决定；`scroll-view` 占满整个容器。
- 指示器层绝对定位覆盖整个容器、`pointer-events: none`，指示器水平居中于顶部。
- 指示器位移：行程为 `threshold` 限制在 58–96px 之间；超出阈值的部分按 0.25 倍继续下拉，最多 20px；基础偏移为 −54px。
- 箭头图标 20px，随拉动比例旋转，最多 300°；未到达阈值时透明度 0.55，到达后为 1。
- 刷新圆环 18px、2px 描边，650ms 线性无限旋转。
- 位移过渡 220ms `cubic-bezier(0.2, 0, 0, 1)`，拉动过程中关闭过渡。

### PullToRefreshDemo

内部实现组件，不对外导出，仅示例页使用。以下属性仅供阅读示例页时参考。

#### Props

| 属性        | 类型                     | 默认值 | 说明                                                                                       |
| ----------- | ------------------------ | ------ | ------------------------------------------------------------------------------------------ |
| `indicator` | `PullToRefreshIndicator` | —      | 透传给内部 `Md3ePullToRefresh` 的 `indicator`。未传入时为 `undefined`，按 `'default'` 处理 |
| `height`    | `number`                 | —      | 透传给内部 `Md3ePullToRefresh` 的 `height`。未传入时为 `undefined`，按 216 处理            |

#### Emits

源码未声明 `defineEmits`，组件不发出自定义事件。

#### Slots

模板中没有 `<slot>`，不接受插槽内容；条目数据内置在组件里。

#### CSS 变量与尺寸

只消费主题 token：`--md3e-color-surface`（面板背景）、`--md3e-color-outline-variant`（面板描边与条目分隔线）、`--md3e-color-on-surface`（条目文字）、`--md3e-color-on-surface-variant`（状态文字）。

## 行为与约束

- **`v-model` 规则**：`modelValue` 是必填的布尔属性，没有 `null` / 非受控模式。组件把绑定值同步到内部状态：页面把它设为 `true` 时指示器出现并进入刷新态，设为 `false` 时收起；组件只在用户下拉触发时主动发出 `update:modelValue(true)`，永远不会自行发出 `false`。
- **拉动过程**：原生 `refresherpulling` 事件的 `detail.dy` 作为拉动距离；若宿主没有给出可用数值，按阈值的 65% 处理。拉动比例 = 距离 ÷ 阈值（上限 1），箭头随之旋转，比例达到 1 时箭头变为完全不透明。
- **触发刷新**：原生 `refresherrefresh` 时依次把内部状态设为 `true`、重置拉动距离、发出 `update:modelValue(true)`，并在 `nextTick` 后发出 `refresh`。请求结束后应在 `finally` 中把绑定值设为 `false`。
- **程序触发**：通过按钮等方式刷新时，调用同一个请求函数并自行把绑定值设为 `true`，即可复用同一个指示器；绑定值随后被设回 `false` 时指示器收起。
- **禁用**：`disabled` 为 `true` 时忽略拉动与触发事件；原生 refresher 的启用条件是 `!disabled || refreshing`，因此刷新进行中被禁用也不会卡住收起动画。`disabled` 变化时重置拉动距离。
- **无障碍**：指示器层在未刷新时 `aria-hidden`；刷新中指示器为 `aria-role="status"` 并带 `ariaLabel`。箭头、圆环与形变指示器均为 `aria-hidden`。
- **减少动态效果**：`prefers-reduced-motion: reduce` 下关闭位移过渡与圆环旋转动画。
- **平台限制**：组件声明 `options: { virtualHost: true }`，不渲染额外宿主节点。依赖原生 `scroll-view` 的 refresher（`refresher-default-style="none"`、`scroll-y`），不是页面级的 `onPullDownRefresh`；未使用 `page-container`。内容需比 `height` 更高才会滚动。

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，`pull-refresh-demo__*` 为示例页私有样式。

### 下拉刷新列表与按钮触发刷新

示例页把列表封装在私有组件 `PullToRefreshDemo` 中。下面按统一约定改为从桶文件导入 `Md3ePullToRefresh`，其余逻辑与示例页一致。

来源：[`src/pages/pull-to-refresh/index.vue`](../../../src/pages/pull-to-refresh/index.vue)、[`PullToRefreshDemo.vue`](../../../src/pages/components/pull-to-refresh/PullToRefreshDemo.vue)

```vue
<script setup lang="ts">
import { onDetached, ref } from 'wevu'
import { Md3eButton, Md3ePullToRefresh } from '../../md3e'

const refreshing = ref(false)
const refreshCount = ref(0)
const items = ['设计评审', '组件文档', '交互验收', '发布准备', '本周计划', '项目归档']
let timer: ReturnType<typeof setTimeout> | undefined

// 模拟 850ms 的异步请求；真实请求请在 finally 中把 refreshing 设为 false。
function refresh() {
  if (timer !== undefined) {
    return
  }
  refreshing.value = true
  timer = setTimeout(() => {
    refreshCount.value++
    refreshing.value = false
    timer = undefined
  }, 850)
}

onDetached(() => {
  if (timer !== undefined) {
    clearTimeout(timer)
  }
})
</script>

<template>
  <view class="pull-refresh-demo__toolbar">
    <text class="pull-refresh-demo__status" aria-live="polite">{{ refreshCount ? `已刷新 ${refreshCount} 次` : '在列表顶部下拉刷新' }}</text>
    <Md3eButton variant="text" :disabled="refreshing" @tap="refresh">刷新</Md3eButton>
  </view>
  <view class="pull-refresh-demo__panel">
    <Md3ePullToRefresh v-model="refreshing" :height="216" @refresh="refresh">
      <view v-for="item in items" :key="item" class="pull-refresh-demo__item">{{ item }}</view>
    </Md3ePullToRefresh>
  </view>
</template>

<style>
.pull-refresh-demo__toolbar {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.pull-refresh-demo__status {
  font-size: 13px;
  color: var(--md3e-color-on-surface-variant);
}

.pull-refresh-demo__panel {
  overflow: hidden;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 16px;
}

.pull-refresh-demo__item {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  min-height: 52px;
  padding: 12px 16px;
  font-size: 15px;
  color: var(--md3e-color-on-surface);
}

.pull-refresh-demo__item + .pull-refresh-demo__item {
  border-top: 1px solid var(--md3e-color-outline-variant);
}
</style>
```

### 切换指示器样式

示例页用开关选择指示器，并把它传给 `PullToRefreshDemo`；下面合并为直接传给 `Md3ePullToRefresh`，列表与请求逻辑沿用上例。

来源：[`src/pages/pull-to-refresh/index.vue`](../../../src/pages/pull-to-refresh/index.vue)

```vue
<script setup lang="ts">
import type { PullToRefreshIndicator } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3ePullToRefresh, Md3eSwitch } from '../../md3e'

const useLoadingIndicator = ref(false)
const indicator = computed<PullToRefreshIndicator>(() => useLoadingIndicator.value ? 'loading-indicator' : 'default')

const refreshing = ref(false)
const items = ['设计评审', '组件文档', '交互验收', '发布准备', '本周计划', '项目归档']
let timer: ReturnType<typeof setTimeout> | undefined

function refresh() {
  if (timer !== undefined) {
    return
  }
  refreshing.value = true
  timer = setTimeout(() => {
    refreshing.value = false
    timer = undefined
  }, 850)
}
</script>

<template>
  <Md3eSwitch v-model="useLoadingIndicator" label="使用形变加载指示器" />
  <view class="pull-refresh-demo__panel">
    <Md3ePullToRefresh
      v-model="refreshing"
      :height="260"
      :indicator="indicator"
      @refresh="refresh"
    >
      <view v-for="item in items" :key="item" class="pull-refresh-demo__item">{{ item }}</view>
    </Md3ePullToRefresh>
  </view>
</template>

<style>
.pull-refresh-demo__panel {
  overflow: hidden;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 16px;
}

.pull-refresh-demo__item {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  min-height: 52px;
  padding: 12px 16px;
  font-size: 15px;
  color: var(--md3e-color-on-surface);
}

.pull-refresh-demo__item + .pull-refresh-demo__item {
  border-top: 1px solid var(--md3e-color-outline-variant);
}
</style>
```

## 主题

- 指示器颜色取自上文列出的主题 token，浅色主题挂在 `page` 与 `.md3e-theme--light`，深色主题挂在 `.md3e-theme--dark`（见 [`src/md3e/theme.css`](../../../src/md3e/theme.css)）。在任意容器添加 `md3e-theme--dark` 即可切换该容器内指示器的配色。
- 可覆盖的变量即上述主题 token；组件没有专属变量。指示器尺寸、位移与动画时长是固定值。

## 已知限制

- 示例页 `src/pages/pull-to-refresh/index.vue` 及其私有组件 `PullToRefreshDemo.vue` 直接从 `.vue` 与 `types` 路径导入依赖（例如 `'./PullToRefresh.vue'`），没有经过桶文件，这与仓库其他示例页的约定不同。业务代码仍应按本文「导入」一节从 `src/md3e` 导入。
- `modelValue` 必填，没有非受控模式；忘记在请求结束时设回 `false` 会让指示器一直停留。
- 组件是固定高度的局部滚动区域，不能替代页面级的下拉刷新（`onPullDownRefresh`）。
- `threshold` 只影响触发距离，指示器行程被限制在 58–96px 之间。

## 与旧文档的差异

1. 旧文档「推荐写法」一节写「示例页统一从 `src/md3e` 导入组件」。源码中 PullToRefresh 示例页并不符合：`src/pages/pull-to-refresh/index.vue` 直接从 `../components/pull-to-refresh/types`、`../../md3e/switch/Switch.vue` 与 `../components/pull-to-refresh/PullToRefreshDemo.vue` 导入，`PullToRefreshDemo.vue` 也直接从 `./PullToRefresh.vue`、`../../../md3e/button/Button.vue` 导入。对使用方没有影响，`Md3ePullToRefresh` 仍从桶文件导出。
