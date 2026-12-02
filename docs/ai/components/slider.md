---
family: slider
title: Slider 滑块
components:
  - name: Md3eSlider
    source: src/pages/components/slider/Slider.vue
demo: src/pages/slider/index.vue
screenshot: docs/images/components/slider.png
pageContainer: false
---

# Slider 滑块

> 拖动手柄或点按轨道调整数值的滑块，支持连续值、离散刻度、居中轨道、纵向与反向布局。

## 用途

`Md3eSlider` 用于在固定范围内选取数值（音量、亮度、百分比、声道平衡等）。`v-model` 绑定数字；`step` 开启停靠点吸附，`variant="centered"` 让高亮从范围中点延伸到当前值，`orientation="vertical"` 与 `direction="rtl"` 改变布局方向，`icon` 在中号及以上的标准轨道内嵌入图标。首页的 Slider 页（`/pages/slider/index`）展示连续调整、步进刻度、五档尺寸、居中轨道、图标、纵向、反向、禁用及深色主题。

## 导入

```vue
<script setup lang="ts">
import type { SliderDirection, SliderOrientation, SliderSize, SliderVariant } from '../../md3e'
import { Md3eSlider } from '../../md3e'
</script>
```

## 组件一览

| 组件         | 源文件                                                                                      | 说明                                                                                                                                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eSlider` | [`src/pages/components/slider/Slider.vue`](../../../src/pages/components/slider/Slider.vue) | 公开组件。源码不在 `src/md3e/` 下，而位于 `src/pages/components/slider/`，与示例页同属 `pages` 分包（见 [`weapp-vite.config.ts`](../../../weapp-vite.config.ts) 的 `subPackages` 配置），但仍从 `src/md3e` 桶文件导出 |

辅助文件：几何与吸附算法 [`src/pages/components/slider/slider.ts`](../../../src/pages/components/slider/slider.ts)（`sliderSizes`、`sliderScale`、`sliderValue`、`sliderLayout` 等）；类型 [`src/pages/components/slider/types.ts`](../../../src/pages/components/slider/types.ts)（四个类型均已从桶文件导出）；样式 [`src/pages/components/slider/slider.css`](../../../src/pages/components/slider/slider.css)。

## API

### Md3eSlider

#### Props

| 属性           | 类型                                                | 默认值         | 说明                                                                                           |
| -------------- | --------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------- |
| `modelValue`   | `number \| null`                                    | `null`         | 受控数值（`v-model`）。省略或 `null` 时由组件管理                                              |
| `defaultValue` | `number \| null`                                    | `null`         | 独立组件的初始值，仅在初始化时读取；`null` 时取 `min`                                          |
| `min`          | `number`                                            | `0`            | 数值范围下限。非有限数时回退为 0                                                               |
| `max`          | `number`                                            | `1`            | 数值范围上限。非有限数时回退为 1；`max <= min` 时数值固定在最小值且不可交互                    |
| `step`         | `number`                                            | `0`            | 步进。省略、0、负数或非有限数时为连续调整                                                      |
| `size`         | `SliderSize`（`'xs' \| 's' \| 'm' \| 'l' \| 'xl'`） | `'xs'`         | 尺寸档位，决定轨道厚度、手柄长度、圆角与是否支持图标                                           |
| `variant`      | `SliderVariant`（`'standard' \| 'centered'`）       | `'standard'`   | `centered`：高亮从范围中点延伸到当前值                                                         |
| `orientation`  | `SliderOrientation`（`'horizontal' \| 'vertical'`） | `'horizontal'` | `vertical`：纵向布局，最小值在底部                                                             |
| `direction`    | `SliderDirection`（`'ltr' \| 'rtl'`）               | `'ltr'`        | 仅控制横向滑块的增加方向；`rtl` 时从右向左增加                                                 |
| `disabled`     | `boolean`                                           | —              | 禁止交互并使用禁用配色。默认 `false`，未传入时为 `undefined`                                   |
| `icon`         | `IconName`                                          | —              | 标准轨道（`variant="standard"`）的内嵌图标，仅 `m` / `l` / `xl` 显示。未传入时为 `undefined`   |
| `length`       | `number`                                            | —              | 主轴长度，单位 px；仅在为正的有限数时生效。未传入时为 `undefined`：横向填满容器，纵向 240px    |
| `showValue`    | `boolean`                                           | `true`         | 拖动时显示浮动数值提示                                                                         |
| `valueText`    | `string`                                            | —              | 自定义浮动提示与无障碍数值文本（如 `40%`）。未传入时为 `undefined`，显示当前值（最多两位小数） |
| `ariaLabel`    | `string`                                            | `'滑块'`       | 读屏名称，建议按任务设置                                                                       |

#### Emits

| 事件                | 参数              | 触发时机                                         |
| ------------------- | ----------------- | ------------------------------------------------ |
| `update:modelValue` | `(value: number)` | 交互中数值变化时第一个触发                       |
| `change`            | `(value: number)` | 紧随 `update:modelValue` 触发，参数相同          |
| `change-end`        | `(value: number)` | 松手且最终值与按下时不同时触发一次，参数为最终值 |

三个事件的参数均为数字。数值未变化的移动或点按不触发事件；外部属性更新不触发任何事件。

#### Slots

| 插槽 | 作用域参数 | 说明              |
| ---- | ---------- | ----------------- |
| 无   | —          | 模板不含 `<slot>` |

#### CSS 变量与尺寸

样式位于 [`src/pages/components/slider/slider.css`](../../../src/pages/components/slider/slider.css)。

| 变量                           | 作用                                               | 默认值 / 说明                                                                                                                                 |
| ------------------------------ | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `--md3e-slider-length`         | 主轴长度                                           | 组件在 `length` 为正的有限数时以内联样式设置为 `<length>px`；未设置时横向回退 `100%`、纵向回退 `240px`。可在祖先容器上覆盖，`length` 属性优先 |
| `--md3e-slider-active-color`   | 激活轨道、停靠点、刻度点、图标颜色                 | 回退 `--md3e-color-primary`。组件不内联设置，可在祖先容器上覆盖                                                                               |
| `--md3e-slider-inactive-color` | 未激活轨道颜色，以及激活段内图标、激活刻度点的颜色 | 回退 `--md3e-color-secondary-container`。可在祖先容器上覆盖                                                                                   |
| `--md3e-slider-handle-color`   | 手柄颜色                                           | 回退 `--md3e-color-primary`。可在祖先容器上覆盖                                                                                               |
| `--md3e-slider-cross-size`     | 交叉轴长度（即触控区域）                           | 组件内联设置：`max(48px, 手柄长度)`                                                                                                           |
| `--md3e-slider-track-size`     | 轨道厚度                                           | 组件按 `size` 内联设置，见下表                                                                                                                |
| `--md3e-slider-thumb-size`     | 手柄长度                                           | 组件按 `size` 内联设置，见下表                                                                                                                |

后三个变量由组件以内联样式写入，在祖先容器上覆盖不会生效。数值提示的配色固定为 `--md3e-color-inverse-surface`（背景）与 `--md3e-color-inverse-on-surface`（文字），没有专用变量。

尺寸档位（`sliderSizes`，单位 px）：

| `size` | 轨道厚度 | 手柄长度 | 圆角 | 图标尺寸 / 内边距 | 交叉轴长度 |
| ------ | -------- | -------- | ---- | ----------------- | ---------- |
| `xs`   | 16       | 44       | 8    | 不支持图标        | 48         |
| `s`    | 24       | 44       | 8    | 不支持图标        | 48         |
| `m`    | 40       | 44       | 12   | 24 / 6            | 48         |
| `l`    | 56       | 68       | 16   | 24 / 6            | 68         |
| `xl`   | 96       | 108      | 28   | 32 / 8            | 108        |

| 项                                       | 取值                                                                                                                                                              |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 手柄 `.md3e-slider__handle`              | 宽 `4px`、长为手柄长度；拖动中变为 `2px`                                                                                                                          |
| 轨道与手柄的间隙                         | 标准轨道：激活段终点与未激活段起点均距手柄中心 8px，手柄宽 4px，即可见间隙 6px；`centered` 变体的未激活段距中点 6px、距手柄 8px                                   |
| 停靠点与刻度点 `.md3e-slider__dot`       | `4px` 圆点。有步进时在轨道两端绘制停靠点、在步进位置绘制刻度点（`xs` 标准轨道无步进时也绘制末端停靠点）；带图标时不绘制停靠点。刻度点最多绘制 101 个              |
| 数值提示 `.md3e-slider__value-indicator` | 高 `44px`，最小宽 `48px`，内边距 `0 12px`，文字 `14px / 20px` 字重 500，胶囊形；位于手柄外侧 12px（横向在上，纵向在左）                                           |
| 禁用配色                                 | 轨道与刻度点为 `--md3e-color-on-surface` 不透明度 0.12；激活轨道、停靠点、未激活刻度点 0.38；手柄底色 `--md3e-color-surface`，内部 0.38；图标 0.38，激活图标 0.12 |

**设计出处与许可**：`slider.ts` 文件头注明 Copyright 2022 The Android Open Source Project；部分由 Kyra Labs 移植为 TypeScript，Copyright 2026 Kyra Labs；采用 Apache License, Version 2.0，并指向 `LICENSE` 与 `NOTICE` 文件。本仓库当前不含这两个文件（仅有与滑块无关的 `src/pages/components/loading-indicator/NOTICE`）。几何遵循 `m3exp-web` 的 `m3e-motion/slider.ts` 与 `slider-defaults.css`（Compose Material3 `@19991f2c`），并针对小程序改写：使用百分比 + 像素偏移代替 CSS 容器单位与 `round()`，使轨道可以在小程序中随尺寸变化。

## 行为与约束

- **受控 / 非受控**：`modelValue` 省略或为 `null` 时由组件管理，初始值取 `defaultValue`，否则取 `min`；`defaultValue` 只在初始化时读取。受控模式下组件只发出事件，显示等待父级回写。数值始终限制在 `[min, max]` 内，`NaN` 视为最小值。
- **步进规则**（参考项目的规则，见 `slider.ts`）：`round((max - min) / step)` 等分范围，至少存在一个内部停靠点时启用吸附；不能整除范围时使用最接近的均匀间距，正好处于两个停靠点中间时选择较小值。密集刻度会减少绘制点数，实际吸附精度不变。
- **方向**：横向按 `direction` 从左（`ltr`）或从右（`rtl`）开始增加；纵向始终最小值在底部，`direction` 对纵向无效。
- **事件**：`update:modelValue` 与 `change` 在交互中的数值变化时成对触发；`change-end` 在松手且最终值与按下时不同时触发一次。取消触摸、页面隐藏、禁用、卸载、尺寸 / 范围 / 方向等配置变更都会结束当前手势，不发出完成事件。
- **手势与测量**：只响应单指触摸；多指触摸或触摸标识变化会取消手势。每次按下都会通过原生节点查询重新测量轨道（页面滚动后视口坐标会变化）；快速点按可能先于测量完成，此时保留最终坐标，待同一次手势的测量返回后再提交。测量失败或轨道尺寸为 0 时取消手势。拖动时 `touchmove` 使用 `.stop` 阻止冒泡。
- **数值提示**：仅在拖动中、`show-value` 为 `true` 且未禁用时显示；文案为 `valueText`，未传入时为当前值四舍五入到两位小数。
- **轨道内图标**：仅 `variant="standard"` 且 `size` 为 `m` / `l` / `xl` 时渲染。高亮段足够长时图标位于高亮段起点并使用未激活配色；高亮部分不足时移到手柄之后的未激活轨道；剩余空间也不足时不渲染。
- **`centered` 变体**：高亮从范围中点延伸到当前值，轨道被拆为前段未激活、高亮、后段未激活三部分。
- **无障碍**：`aria-role="slider"`，带 `aria-label`、`aria-valuemin`、`aria-valuemax`、`aria-valuenow`、`aria-valuetext`（同数值提示文案）、`aria-orientation`；不可交互（禁用或空范围）时带 `aria-disabled="true"`。轨道层 `aria-hidden`。
- **平台限制**：`virtualHost: true`；不使用 `page-container`。根节点是普通 `view`，通过 `touchstart` / `touchmove` / `touchend` / `touchcancel` 处理手势，交叉轴长度不小于 48px；使用 `useBoundingClientRect`（原生选择器查询）测量轨道，并依赖页面生命周期 `onReady` / `onResize` / `onShow` / `onHide` 与组件 `onDetached` 重新测量或取消手势。表单值由页面中的 `v-model` 管理，不包含键盘操作。

## 示例（摘自示例页）

以下示例中的 `component-demo*` 类来自 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)，页面私有样式随示例给出。示例页中每个滑块都绑定了统一的 `disabled` 开关，下列示例除「禁用与数值提示」外均省略该绑定。

### 连续调整与松手提交

来源：[`src/pages/slider/index.vue`](../../../src/pages/slider/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eSlider } from '../../md3e'

const volume = ref(0.4)
const committed = ref('拖动后松开，查看最终值')
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">连续调整</text>
    <text class="component-demo__note">音量：{{ Math.round(volume * 100) }}%</text>
    <view class="slider-demo__example">
      <Md3eSlider v-model="volume" :value-text="`${Math.round(volume * 100)}%`" aria-label="音量" @change-end="committed = `音量：${Math.round($event * 100)}%`" />
    </view>
    <text class="component-demo__note">{{ committed }}</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.slider-demo__example {
  padding: 36px 8px 12px;
}
</style>
```

### 步进刻度

来源：[`src/pages/slider/index.vue`](../../../src/pages/slider/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eSlider } from '../../md3e'

const percentage = ref(40)
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">步进刻度</text>
    <text class="component-demo__note">百分比：{{ percentage }}%</text>
    <view class="slider-demo__example">
      <Md3eSlider v-model="percentage" :max="100" :step="10" aria-label="百分比" />
    </view>
    <text class="component-demo__note">小数步进：0–1，每次 0.1；独立组件使用 default-value。</text>
    <view class="slider-demo__example">
      <Md3eSlider :default-value="0.5" :step="0.1" aria-label="小数步进" />
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.slider-demo__example {
  padding: 36px 8px 12px;
}
</style>
```

### 居中轨道与轨道内图标

来源：[`src/pages/slider/index.vue`](../../../src/pages/slider/index.vue)（合并「居中轨道」与「轨道内图标」两节）

```vue
<script setup lang="ts">
import type { SliderSize } from '../../md3e'
import { ref } from 'wevu'
import { Md3eSlider } from '../../md3e'

const balance = ref(10)
const brightness = ref(60)
const iconSizes: SliderSize[] = ['m', 'l', 'xl']
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">居中轨道</text>
    <text class="component-demo__note">声道平衡：{{ balance }}</text>
    <view class="slider-demo__example">
      <Md3eSlider v-model="balance" variant="centered" :min="-50" :max="50" aria-label="声道平衡" />
    </view>
    <text class="component-demo__note">高亮从范围中点延伸到当前值，向左或向右拖动试试。</text>
  </view>

  <view class="component-demo__section">
    <text class="component-demo__heading">轨道内图标</text>
    <view v-for="size in iconSizes" :key="size" class="slider-demo__example">
      <Md3eSlider v-model="brightness" :size="size" icon="light_mode" :max="100" aria-label="亮度" />
    </view>
    <text class="component-demo__note">中号及以上支持图标；高亮部分不足时，图标移到未激活轨道。</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.slider-demo__example {
  padding: 36px 8px 12px;
}
</style>
```

### 纵向、反向与禁用

来源：[`src/pages/slider/index.vue`](../../../src/pages/slider/index.vue)（合并「纵向与反向布局」与「禁用与数值提示」两节）。用到的 `Md3eSwitch` 见 Switch 族文档。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eSlider, Md3eSwitch } from '../../md3e'

const percentage = ref(40)
const balance = ref(10)
const brightness = ref(60)
const disabled = ref(false)
</script>

<template>
  <view class="component-demo__section">
    <text class="component-demo__heading">纵向与反向布局</text>
    <view class="slider-demo__verticals">
      <Md3eSlider v-model="brightness" orientation="vertical" :length="220" :max="100" :step="10" :disabled="disabled" aria-label="纵向亮度" />
      <Md3eSlider v-model="balance" orientation="vertical" variant="centered" size="m" :length="220" :min="-50" :max="50" :disabled="disabled" aria-label="纵向声道平衡" />
      <text class="component-demo__note">最小值在底部</text>
    </view>
    <view class="slider-demo__example">
      <Md3eSlider v-model="percentage" direction="rtl" :max="100" :step="10" :disabled="disabled" aria-label="从右向左的百分比" />
    </view>
    <text class="component-demo__note">direction="rtl" 时，横向滑块从右向左增加。</text>
  </view>

  <view class="component-demo__section">
    <text class="component-demo__heading">禁用与数值提示</text>
    <Md3eSwitch v-model="disabled" label="禁用示例中的滑块" />
    <view class="slider-demo__example">
      <Md3eSlider v-model="percentage" :max="100" :disabled="disabled" :show-value="false" aria-label="不显示浮动提示的百分比" />
    </view>
    <text class="component-demo__note">此处关闭浮动数值提示，拖动反馈和数值语义仍保留。</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.slider-demo__example {
  padding: 36px 8px 12px;
}

.slider-demo__verticals {
  display: flex;
  gap: 48px;
  align-items: center;
  padding: 24px 0 24px 48px;
}
</style>
```

## 主题

浅色与深色 token 定义在 [`src/md3e/theme.css`](../../../src/md3e/theme.css)（`page` / `.md3e-theme--light` 与 `.md3e-theme--dark`），由 [`src/app.vue`](../../../src/app.vue) 引入。在任意容器添加 `md3e-theme--dark` 可切换该容器内组件的主题；示例页的深色区块同时设置 `color: var(--md3e-color-on-surface)` 与 `background: var(--md3e-color-surface-container-low)`。可在滑块或其祖先容器上覆盖 `--md3e-slider-length`、`--md3e-slider-active-color`、`--md3e-slider-inactive-color` 与 `--md3e-slider-handle-color`；组件颜色均通过 `--md3e-color-*` token 取自主题。

## 已知限制

- 源码位于 `src/pages/components/slider/`，请从 `src/md3e` 桶文件导入 `Md3eSlider`。
- `icon` 在 `xs` / `s` 尺寸与 `centered` 变体下不显示。
- 纵向滑块的数值提示固定显示在手柄左侧，不随 `direction` 改变。
- 不包含键盘操作与 HTML 表单语义；拖动依赖原生节点查询，页面滚动中按下会重新测量，极快速的点按会在测量返回后才提交数值。
