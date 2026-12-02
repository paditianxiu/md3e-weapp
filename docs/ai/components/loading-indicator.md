---
family: loading-indicator
title: LoadingIndicator 加载指示器
components:
  - name: Md3eLoadingIndicator
    source: src/pages/components/loading-indicator/LoadingIndicator.vue
demo: src/pages/loading-indicator/index.vue
screenshot: docs/images/components/loading-indicator.png
pageContainer: false
---

# LoadingIndicator 加载指示器

> Material 3 Expressive 的形变加载指示器：默认以七种形状循环变换表达等待，也可随实际进度从圆形变为 SoftBurst。

## 用途

在列表、卡片或全屏遮罩中表达「正在加载」。省略 `progress` 时七种形状持续形变并缓慢旋转；传入 0–1 的 `progress` 后改为确定性形变，随进度从圆形过渡到 SoftBurst 花瓣形，适合上传、下载等有明确比例的任务。`contained` 为其添加圆形主题容器。示例页提供进度滑块、模式切换、尺寸、配色和深色主题示例。

## 导入

```vue
<script setup lang="ts">
import { Md3eLoadingIndicator } from '../../md3e'
</script>
```

## 组件一览

| 组件                   | 源文件                                                                                                                                | 说明                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `Md3eLoadingIndicator` | [`src/pages/components/loading-indicator/LoadingIndicator.vue`](../../../src/pages/components/loading-indicator/LoadingIndicator.vue) | 公开组件，形变加载指示器 |

辅助文件（非组件）：[`loading-indicator.css`](../../../src/pages/components/loading-indicator/loading-indicator.css)、[`loading-indicator-font.css`](../../../src/pages/components/loading-indicator/loading-indicator-font.css) 与 [`frames.ts`](../../../src/pages/components/loading-indicator/frames.ts)（由脚本生成的矢量字体与旋转采样数据）、[`NOTICE`](../../../src/pages/components/loading-indicator/NOTICE)（来源说明）。本组件族没有导出的类型。

## API

### Md3eLoadingIndicator

#### Props

| 属性            | 类型             | 默认值     | 说明                                                                                                            |
| --------------- | ---------------- | ---------- | --------------------------------------------------------------------------------------------------------------- |
| `contained`     | `boolean`        | `—`        | 显示圆形容器，使用 `primary-container` / `on-primary-container` 配色；未传入时为 `undefined`（按 `false` 处理） |
| `progress`      | `number \| null` | `null`     | 0–1 的实际进度；省略或 `null` 时循环加载，`0` 为实际零进度                                                      |
| `size`          | `number`         | `—`        | 正方形容器尺寸（px）；未传入时为 `undefined`，使用 48px；非正数或非有限值同样回退                               |
| `reducedMotion` | `boolean`        | `—`        | 停止循环，显示初始形状；实际进度仍随属性变化。未传入时为 `undefined`（按 `false` 处理）                         |
| `ariaLabel`     | `string`         | `'加载中'` | 读屏名称，建议按加载任务设置                                                                                    |

#### Emits

无。

#### Slots

无。

#### CSS 变量与尺寸

| 变量                                       | 作用                       | 默认值 / 说明                                                                               |
| ------------------------------------------ | -------------------------- | ------------------------------------------------------------------------------------------- |
| `--md3e-loading-indicator-size`            | 组件宽高与字形字号         | `48px`；`size` 属性为正有限数时由组件以内联样式覆盖                                         |
| `--md3e-loading-indicator-color`           | 形状颜色                   | 默认 `var(--md3e-color-primary)`；`contained` 时为 `var(--md3e-color-on-primary-container)` |
| `--md3e-loading-indicator-container-color` | 容器背景（仅 `contained`） | `var(--md3e-color-primary-container)`                                                       |

尺寸（[`loading-indicator.css`](../../../src/pages/components/loading-indicator/loading-indicator.css)）：组件为 `inline-flex`，宽高取自 `--md3e-loading-indicator-size`，圆角 9999px（容器为圆形）；形状由单个 `<text>` 渲染，字体为 `'Md3e Loading Frames'`（`loading-indicator-font.css` 内嵌 base64 woff2），字号等于尺寸，保留参考项目的 38 / 48 图形比例。

## 行为与约束

- **值与模式**：`typeof progress === 'number'` 即为实际进度模式，`null` 或省略为循环模式；`0` 是实际的零进度。`progress` 限制在 0–1，`NaN` 视为 0。父级更新属性不触发任何事件（组件没有事件）。
- **循环模式**：七种形状每 650ms 完成一次形变，每段预采样 20 帧（约 32.5ms 一帧）；形变旋转来自 `frames.ts` 的 `morphRotations`，每 4550ms 累计 630° 并带入下一轮，另叠加 4666ms 一周的全局旋转。运行时用 `setTimeout` 约每 33ms 更新一帧，只改写一个字形与一个旋转，不依赖 RAF、SVG 或 Canvas。
- **实际进度模式**：按 1% 采样（101 个字形），从圆形变为 SoftBurst，同时逆时针转过 `180° × 进度`，不会自动循环，不启动计时器。
- **生命周期**：挂载后开始；页面隐藏与组件卸载时清理计时器，页面显示后从暂停位置继续；在循环 / 实际进度之间切换或 `reducedMotion` 变化时重置动画。
- **减少动态效果**：`reducedMotion` 为 `true` 时不启动循环，固定显示初始形状；实际进度模式仍随 `progress` 变化。该属性由调用方根据用户设置传入，组件不读取系统偏好。
- **无障碍**：根节点 `aria-role="progressbar"`，`aria-label` 默认「加载中」；实际进度模式提供 `aria-valuemin="0"`、`aria-valuemax="100"` 与 `aria-valuenow`（百分比取整），循环模式省略数值属性。形状本身 `aria-hidden`。
- **平台限制**：组件启用 `virtualHost`，不使用 `page-container`；`size` 属性优先于继承的 `--md3e-loading-indicator-size` 变量。

## 示例（摘自示例页）

示例页使用 `src/styles/component-demo.css` 中的 `component-demo__*` 展示类名，下列片段已省略这些包装，可独立复制使用。

### 循环加载与容器

来源：[`src/pages/loading-indicator/index.vue`](../../../src/pages/loading-indicator/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eLoadingIndicator, Md3eSwitch } from '../../md3e'

const reducedMotion = ref(false)
</script>

<template>
  <view>
    <Md3eLoadingIndicator :reduced-motion="reducedMotion" aria-label="正在加载内容" />
    <Md3eLoadingIndicator contained :reduced-motion="reducedMotion" aria-label="正在加载内容" />
    <Md3eSwitch v-model="reducedMotion" label="减少动态效果" />
  </view>
</template>
```

### 实际进度与模式切换

来源：[`src/pages/loading-indicator/index.vue`](../../../src/pages/loading-indicator/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eLoadingIndicator, Md3eSlider, Md3eSwitch } from '../../md3e'

const progress = ref(40)
const determinate = ref(false)
</script>

<template>
  <view>
    <Md3eSwitch v-model="determinate" label="使用实际进度" />
    <Md3eLoadingIndicator
      contained
      :progress="determinate ? progress / 100 : null"
      :aria-label="determinate ? '文件上传进度' : '正在准备上传'"
    />
    <text>{{ determinate ? `上传 ${Math.round(progress)}%` : '正在准备上传…' }}</text>
    <Md3eSlider v-model="progress" :min="0" :max="100" :step="1" :value-text="`${Math.round(progress)}%`" aria-label="文件上传进度" />
  </view>
</template>
```

### 尺寸、自定义配色与深色主题

来源：[`src/pages/loading-indicator/index.vue`](../../../src/pages/loading-indicator/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eLoadingIndicator, Md3eSwitch } from '../../md3e'

const sizes = [32, 48, 64, 96]
const reducedMotion = ref(false)
</script>

<template>
  <view>
    <Md3eSwitch v-model="reducedMotion" label="减少动态效果" />
    <view class="loading-demo__custom">
      <Md3eLoadingIndicator :reduced-motion="reducedMotion" aria-label="正在加载内容" />
      <Md3eLoadingIndicator contained :reduced-motion="reducedMotion" aria-label="正在加载内容" />
    </view>
    <view v-for="size in sizes" :key="size">
      <Md3eLoadingIndicator contained :size="size" :reduced-motion="reducedMotion" aria-label="正在加载内容" />
      <text>{{ size }}px</text>
    </view>
    <view class="md3e-theme--dark">
      <Md3eLoadingIndicator :reduced-motion="reducedMotion" aria-label="正在加载内容" />
      <Md3eLoadingIndicator contained :reduced-motion="reducedMotion" aria-label="正在加载内容" />
      <Md3eLoadingIndicator contained :progress="0.4" aria-label="文件上传进度" />
    </view>
  </view>
</template>

<style>
.loading-demo__custom {
  --md3e-loading-indicator-color: var(--md3e-color-on-tertiary-container);
  --md3e-loading-indicator-container-color: var(--md3e-color-tertiary-container);
}
</style>
```

## 主题

颜色继承主题：形状默认 `--md3e-color-primary`，容器默认 `--md3e-color-primary-container`，`contained` 时形状默认 `--md3e-color-on-primary-container`，均取自 `src/md3e/theme.css` 的 token。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的深色配色。在祖先容器设置 `--md3e-loading-indicator-size`、`--md3e-loading-indicator-color` 和 `--md3e-loading-indicator-container-color` 可覆盖尺寸、形状颜色和容器颜色，`size` 属性优先于继承的尺寸变量。

## 已知限制

- 只提供参考项目的默认形状序列，不能自定义形状或帧率。
- `reducedMotion` 不会自动读取系统「减少动态效果」偏好，需由调用方传入。
- **来源与许可**：矢量字体及动画数据可用 `node scripts/generate-loading-indicator.mjs ../m3exp-web [python路径]` 重新生成 `frames.ts` 与 `loading-indicator-font.css`（脚本存在于 `scripts/`，默认参考目录为仓库同级的 `m3exp-web`）；仅该维护脚本需要 Python 的 `fonttools` 和 `brotli`，小程序运行与常规构建不需要它们。来源及许可见 `src/pages/components/loading-indicator/NOTICE` 和 `LICENSE`：`NOTICE` 存在，内容为「Derived from m3exp-web, Copyright 2026 Kyra Labs, Apache License 2.0」，并注明包含 AndroidX Compose Material3 与 AndroidX graphics-shapes 的移植（The Android Open Source Project，Apache License 2.0）；**同目录的 `LICENSE` 本仓库当前不含该文件**。

## 与旧文档的差异

1. 旧文档称「来源及许可见 `src/pages/components/loading-indicator/NOTICE` 和 `LICENSE`」。本仓库中 `NOTICE` 存在，`LICENSE` 不存在（`NOTICE` 末尾仍写着「See the accompanying LICENSE」，见「已知限制」）。
2. 旧文档写 `contained`、`reduced-motion` 默认 `false`。源码 `withDefaults` 未设置这两个属性，未传入时为 `undefined`，按假值处理（行为与 `false` 相同）。同理旧文档写 `size` 默认 `48`，源码未设置默认值，未传入时为 `undefined`，由 CSS 默认值 `48px` 兜底。
