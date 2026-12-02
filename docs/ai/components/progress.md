---
family: progress
title: Progress 进度指示器
components:
  - name: Md3eLinearProgress
    source: src/pages/components/linear-progress/LinearProgress.vue
  - name: Md3eCircularProgress
    source: src/pages/components/circular-progress/CircularProgress.vue
demo: src/pages/progress/index.vue
screenshot: docs/images/components/progress.png
pageContainer: false
---

# Progress 进度指示器

> Material 3 Expressive 的线性进度 `Md3eLinearProgress` 与环形进度 `Md3eCircularProgress`，支持直线 / 波浪两种形状、确定 / 循环两种模式。

## 用途

用确定进度表达完成比例（下载、上传、同步），用循环动画表达未知时长的等待。两个组件共享同一套 props 与动画逻辑：`value` 为 0–1 的确定进度，省略或传入 `null` 时循环加载；`shape="wavy"` 切换为 M3 Expressive 的波浪形状。示例页用 `Md3eSlider` 实时联动两个组件，并展示形状、粗细、边界值、配色和深色主题。

## 导入

```vue
<script setup lang="ts">
import type { ProgressDirection, ProgressShape, ProgressThickness } from '../../md3e'
import { Md3eCircularProgress, Md3eLinearProgress } from '../../md3e'
</script>
```

## 组件一览

| 组件                   | 源文件                                                                                                                                | 说明               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `Md3eLinearProgress`   | [`src/pages/components/linear-progress/LinearProgress.vue`](../../../src/pages/components/linear-progress/LinearProgress.vue)         | 公开组件，线性进度 |
| `Md3eCircularProgress` | [`src/pages/components/circular-progress/CircularProgress.vue`](../../../src/pages/components/circular-progress/CircularProgress.vue) | 公开组件，环形进度 |

共享模块（非组件，不对外导出）：[`types.ts`](../../../src/pages/components/progress/types.ts)（`ProgressShape`、`ProgressThickness`、`ProgressDirection`）、[`progress.ts`](../../../src/pages/components/progress/progress.ts)（缓动、线性分段与波浪几何）、[`circular.ts`](../../../src/pages/components/progress/circular.ts)（环形的扇区与端点图层）、[`use-progress-animation.ts`](../../../src/pages/components/progress/use-progress-animation.ts)（定时器与弹簧动画）、[`progress.css`](../../../src/pages/components/progress/progress.css)、[`progress-font.css`](../../../src/pages/components/progress/progress-font.css) 与 [`frames.ts`](../../../src/pages/components/progress/frames.ts)（由脚本生成的矢量字体与采样数据）。

## API

### Md3eLinearProgress

#### Props

| 属性            | 类型                | 默认值      | 说明                                                                                             |
| --------------- | ------------------- | ----------- | ------------------------------------------------------------------------------------------------ |
| `value`         | `number \| null`    | `null`      | 0–1 的确定进度；省略或 `null` 为不确定（循环）模式，`0` 为零进度                                 |
| `shape`         | `ProgressShape`     | `'flat'`    | `'flat'` 直线，`'wavy'` 波浪                                                                     |
| `thickness`     | `ProgressThickness` | `'default'` | `'default'` 线条 4px，`'thick'` 线条 8px                                                         |
| `width`         | `number`            | `—`         | 宽度（px）；未传入时为 `undefined`，使用 240；非正数或非有限值同样回退为当前宽度。最大为容器宽度 |
| `direction`     | `ProgressDirection` | `'ltr'`     | 进度增长方向；`'rtl'` 时绘图区整体旋转 180°                                                      |
| `amplitude`     | `number \| null`    | `null`      | 波浪振幅比例 0–1；`null` 为自动（见「行为与约束」）                                              |
| `waveSpeed`     | `number \| null`    | `null`      | 波浪移动速度（px/s）；`null` 为默认速度，`0`、负数或非有限值静止                                 |
| `reducedMotion` | `boolean`           | `—`         | 停止循环、波浪与进度过渡，保留实际数值；未传入时为 `undefined`（按 `false` 处理）                |
| `ariaLabel`     | `string`            | `'加载中'`  | 读屏名称                                                                                         |

`ProgressShape = 'flat' | 'wavy'`，`ProgressThickness = 'default' | 'thick'`，`ProgressDirection = 'ltr' | 'rtl'`。

#### Emits

无。

#### Slots

无。

#### CSS 变量与尺寸

| 变量                                                | 作用                       | 默认值 / 说明                                                                          |
| --------------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------- |
| `--md3e-progress-color`                             | 进度指示器颜色             | `var(--md3e-color-primary)`                                                            |
| `--md3e-progress-track-color`                       | 轨道颜色                   | `var(--md3e-color-secondary-container)`                                                |
| `--md3e-progress-stop-color`                        | 末端停止圆点颜色（仅线性） | `currentcolor`，即跟随 `--md3e-progress-color`                                         |
| `--md3e-linear-progress-width`                      | 组件宽度（仅线性）         | `240px`；`width` 属性为正有限数时由组件以内联样式覆盖                                  |
| `--md3e-circular-progress-size`                     | 组件尺寸（仅环形）         | 由组件根据 `size` 属性或默认尺寸以内联样式设置                                         |
| `--md3e-progress-height` / `--md3e-progress-stroke` | 组件高度 / 线条粗细        | 由组件以内联样式设置：线性 4 / 8px（直线）或 10 / 14px（波浪容器）；环形按尺寸等比缩放 |

尺寸（[`progress.css`](../../../src/pages/components/progress/progress.css) 与组件源码）：直线线性高度 4 / 8px，波浪线性容器高度 10 / 14px；指示器头部与轨道之间保留 `4 + 线条粗细` px 的间隙；末端停止圆点直径 `min(线条粗细, 4)` px，指示器到达时被逐渐遮住。线性波浪波长为确定进度 40px、循环模式 20px。波浪由离线生成的矢量字体 `'Md3e Progress'`（`progress-font.css` 内嵌 base64 woff2）配合原生 `view` 裁剪绘制，字形按振幅以 0.05 为间隔预生成（21 级）。

### Md3eCircularProgress

#### Props

| 属性            | 类型                | 默认值      | 说明                                                                                                        |
| --------------- | ------------------- | ----------- | ----------------------------------------------------------------------------------------------------------- |
| `value`         | `number \| null`    | `null`      | 0–1 的确定进度；省略或 `null` 为不确定（循环）模式，`0` 为零进度                                            |
| `shape`         | `ProgressShape`     | `'flat'`    | `'flat'` 圆弧，`'wavy'` 波浪                                                                                |
| `thickness`     | `ProgressThickness` | `'default'` | `'default'` 线条 4px，`'thick'` 线条 8px                                                                    |
| `size`          | `number`            | `—`         | 正方形尺寸（px），绘图等比缩放；未传入时为 `undefined`，普通 40、波浪 48、加粗 52；非正数或非有限值同样回退 |
| `amplitude`     | `number \| null`    | `null`      | 同 `Md3eLinearProgress`                                                                                     |
| `waveSpeed`     | `number \| null`    | `null`      | 同 `Md3eLinearProgress`，默认速度见「行为与约束」                                                           |
| `reducedMotion` | `boolean`           | `—`         | 同 `Md3eLinearProgress`；未传入时为 `undefined`（按 `false` 处理）                                          |
| `ariaLabel`     | `string`            | `'加载中'`  | 读屏名称                                                                                                    |

#### Emits

无。

#### Slots

无。

#### CSS 变量与尺寸

与 `Md3eLinearProgress` 共用 `--md3e-progress-color`、`--md3e-progress-track-color`；`--md3e-circular-progress-size` 与 `--md3e-progress-stroke` 由组件以内联样式设置，其中描边按 `size / 默认尺寸` 缩放。环形不使用 `--md3e-progress-stop-color` 与 `--md3e-linear-progress-width`。

尺寸：默认直径普通 40px、波浪 48px、加粗 52px，线条 4 / 8px；直线形状以 `border` 圆环与两个 180° 扇区裁剪绘制，波浪形状使用 `'Md3e Progress'` 字体中的环形字形（波长 15px）。

## 行为与约束

- **确定 / 循环模式**：`typeof value === 'number'` 即为确定模式，`null` 或省略为循环模式；`0` 是实际的零进度。确定进度限制在 0–1，`NaN` 视为 0。父级更新 `value` 不触发任何事件（组件没有事件）。
- **动画**：确定进度从当前显示值以弹簧曲线平滑过渡到目标值（`omega = sqrt(50)`，偏差小于 0.001 时停止）；循环模式线性以 1750ms 为周期、环形以 6000ms 为周期（每周旋转 1080°）。动画只使用 `setTimeout`（约每 33ms 一帧）与 `Date.now()`，不依赖 RAF、SVG、Canvas 或 DOM API。页面隐藏、组件卸载时停止，页面显示后从暂停位置继续；`reducedMotion` 为 `true` 时不启动动画，显示值直接等于目标值，循环模式下线性显示 750ms 处的静止帧、环形显示起始帧。
- **波浪振幅**：`amplitude` 为数字时限制在 0–1 并直接采用；为 `null` 时自动——循环模式使用完整振幅，确定进度在 10% < 进度 < 95% 时为 1，进度 ≤10% 或 ≥95% 时收平为 0。振幅变化以 500ms 过渡，并量化为 21 级字形索引。
- **波浪速度**：`waveSpeed` 为正有限数时按 px/s 换算为每秒移动的波长数（上限 20）；`0`、负数、`Infinity`、`NaN` 静止。未传入时线性为每秒一个波长，环形为每秒 1/9 个波长（`speed()` 中环形波长 15px 除以 9）。
- **线性宽度**：`width` 为正有限数时写入 `--md3e-linear-progress-width`，否则沿用 CSS 默认 240px。组件在就绪、页面显示、页面 resize 以及 `width` 变化后用 `useBoundingClientRect` 重新测量实际宽度，并以测量值计算分段；父容器宽度变化后可通过原生页面 resize 或更新 `width` 触发重新测量。`direction="rtl"` 通过旋转绘图区实现，读屏与布局方向不变。
- **绘制规则**：线性保留轨道间隙与末端停止圆点（仅确定模式）；环形从顶部顺时针增加，轨道紧随指示器之后并留出间隙；循环模式的直线线性由两段错开的指示器组成。
- **无障碍**：根节点 `aria-role="progressbar"`，`aria-label` 默认「加载中」；确定模式提供 `aria-valuemin="0"`、`aria-valuemax="100"` 与 `aria-valuenow`（目标百分比，取整，立即反映目标值），循环模式省略数值属性。绘图层 `aria-hidden`。建议按任务设置 `aria-label`。
- **平台限制**：两个组件均启用 `virtualHost`，不使用 `page-container`；矢量字体以 base64 内嵌在 `progress-font.css` 中（约 80KB），由 `progress.css` 通过 `@import` 引入，两个组件的样式都会包含它。减少动态效果由调用方根据用户设置通过 `reduced-motion` 传入，组件不读取系统偏好。

## 示例（摘自示例页）

示例页使用 `src/styles/component-demo.css` 中的 `component-demo__*` 展示类名，下列片段已省略这些包装，可独立复制使用。

### 确定进度、循环加载与滑块联动

来源：[`src/pages/progress/index.vue`](../../../src/pages/progress/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eCircularProgress, Md3eLinearProgress, Md3eSlider } from '../../md3e'

const progress = ref(40)
</script>

<template>
  <view>
    <text>实际进度：{{ Math.round(progress) }}%</text>
    <Md3eLinearProgress :value="progress / 100" aria-label="文件下载进度" />
    <Md3eCircularProgress :value="progress / 100" aria-label="文件下载进度" />
    <Md3eSlider v-model="progress" :max="100" :step="1" :value-text="`${Math.round(progress)}%`" aria-label="下载进度" />

    <!-- 省略 value 或传入 null：循环加载，没有当前百分比 -->
    <Md3eLinearProgress aria-label="正在加载列表" />
    <Md3eCircularProgress aria-label="正在加载列表" />
  </view>
</template>
```

### 直线与波浪、粗细、方向与尺寸

来源：[`src/pages/progress/index.vue`](../../../src/pages/progress/index.vue)

```vue
<script setup lang="ts">
import { Md3eCircularProgress, Md3eLinearProgress } from '../../md3e'

const milestones = [0, 25, 50, 75, 100]
</script>

<template>
  <view>
    <view v-for="value in milestones" :key="value">
      <text>{{ value }}%</text>
      <Md3eLinearProgress :value="value / 100" :aria-label="`直线进度 ${value}%`" />
      <Md3eLinearProgress :value="value / 100" shape="wavy" :aria-label="`波浪进度 ${value}%`" />
      <Md3eCircularProgress :value="value / 100" :aria-label="`环形进度 ${value}%`" />
      <Md3eCircularProgress :value="value / 100" shape="wavy" :aria-label="`波浪环形进度 ${value}%`" />
    </view>

    <Md3eLinearProgress :value="0.4" direction="rtl" aria-label="从右向左的下载进度" />
    <view class="progress-demo__full-width">
      <Md3eLinearProgress :value="0.4" shape="wavy" aria-label="填满容器的下载进度" />
    </view>
    <Md3eCircularProgress :value="0.4" :size="28" aria-label="小尺寸下载进度" />
    <Md3eCircularProgress :value="0.4" shape="wavy" thickness="thick" :size="72" aria-label="大尺寸下载进度" />
  </view>
</template>

<style>
.progress-demo__full-width {
  --md3e-linear-progress-width: 100%;
}
</style>
```

### 自定义配色、静止波浪与深色主题

来源：[`src/pages/progress/index.vue`](../../../src/pages/progress/index.vue)

```vue
<script setup lang="ts">
import { Md3eCircularProgress, Md3eLinearProgress } from '../../md3e'
</script>

<template>
  <view class="progress-demo__custom">
    <Md3eLinearProgress :value="0.6" shape="wavy" :amplitude="0.5" :wave-speed="0" aria-label="静止的半振幅进度" />
    <Md3eCircularProgress :value="0.6" shape="wavy" :amplitude="0.5" :wave-speed="0" aria-label="静止的半振幅进度" />
    <Md3eCircularProgress shape="wavy" thickness="thick" aria-label="正在同步" />
  </view>

  <view class="md3e-theme--dark">
    <Md3eLinearProgress :value="0.4" shape="wavy" aria-label="深色主题下载进度" />
    <Md3eCircularProgress :value="0.4" aria-label="深色主题下载进度" />
    <Md3eCircularProgress shape="wavy" aria-label="正在加载" />
  </view>
</template>

<style>
.progress-demo__custom {
  --md3e-progress-color: var(--md3e-color-tertiary);
  --md3e-progress-track-color: var(--md3e-color-tertiary-container);
}
</style>
```

## 主题

颜色继承主题：指示器默认 `--md3e-color-primary`，轨道默认 `--md3e-color-secondary-container`，均取自 `src/md3e/theme.css` 的 token。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的深色配色；在祖先容器设置 `--md3e-progress-color`、`--md3e-progress-track-color` 与线性的 `--md3e-progress-stop-color` 可覆盖配色，设置 `--md3e-linear-progress-width: 100%` 可让线性自适应宽度（`width` 属性优先）。示例页的「自定义配色与静止波浪」「深色主题」两节演示了这两种用法。

## 已知限制

- 波浪形状依赖内嵌的矢量字体，`amplitude` 只能以 0.05 为间隔取 21 级，不能连续变化。
- `reducedMotion` 不会自动读取系统「减少动态效果」偏好，需由调用方传入。
- **来源与许可**：波浪由参考项目的路径离线生成矢量字体，配合原生 view 裁剪绘制。维护时可用 `node scripts/generate-progress.mjs ../m3exp-web [python路径]` 再生 `frames.ts` 与 `progress-font.css`（脚本存在于 `scripts/`，默认参考目录为仓库同级的 `m3exp-web`）；仅生成脚本需要 Python 的 `fonttools` / `brotli`，小程序运行与常规构建不需要。来源和修改说明见 `src/pages/components/progress/NOTICE` 与 `LICENSE`——**本仓库当前不含这两个文件**；源码文件头保留了原有声明：`progress.ts` 标注「Copyright 2022 The Android Open Source Project / Portions ported to TypeScript by Kyra Labs, Copyright 2026 Kyra Labs / Licensed under the Apache License, Version 2.0」，`circular.ts` 与 `frames.ts` 标注「AndroidX / Kyra Labs, Apache-2.0」。

## 与旧文档的差异

1. 旧文档属性表写 `wave-speed` 默认「每秒一个波长」。源码 `use-progress-animation.ts` 的 `speed()` 对环形组件除以 9：未传入时 `Md3eLinearProgress` 为每秒一个波长，`Md3eCircularProgress` 为每秒 1/9 个波长。
2. 旧文档写 `reduced-motion` 默认 `false`。源码 `withDefaults` 未设置该属性，未传入时为 `undefined`，按假值处理（行为与 `false` 相同）。同理旧文档写 `width` 默认 `240`，源码未设置默认值，未传入时为 `undefined`，由 CSS 默认值 `240px` 与测量逻辑兜底。
3. 旧文档称「来源和修改说明见 `src/pages/components/progress/NOTICE` 与 `LICENSE`」，本仓库当前不含这两个文件（见「已知限制」）。
