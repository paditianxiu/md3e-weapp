---
family: icon-button
title: IconButton 图标按钮
components:
  - name: Md3eIconButton
    source: src/md3e/icon-button/IconButton.vue
demo: src/pages/icon-button/index.vue
screenshot: docs/images/components/icon-button.png
pageContainer: false
---

# IconButton 图标按钮

> `Md3eIconButton` 是只显示图标的操作按钮：四种外观、五档尺寸、三档宽度、圆形 / 方形两种形状，传入布尔值即成为切换按钮，两个方向的触控区域均至少为 48px。

## 用途

`Md3eIconButton` 用于工具栏、应用栏、卡片等空间有限处的常用操作，例如设置、编辑、删除、收藏。通过 `v-model:selected` 或 `default-selected` 传入布尔值后成为切换按钮，选中时图标填充、圆形与方形互换，并可换成另一图标。首页的 IconButton 页面包含外观、尺寸、宽度、形状、切换、禁用和深色主题示例。

## 导入

```vue
<script setup lang="ts">
import type { IconButtonShape, IconButtonSize, IconButtonVariant, IconButtonWidth } from '../../md3e'
import { Md3eIconButton } from '../../md3e'
</script>
```

## 组件一览

| 组件             | 源文件                                                                                | 说明                                                                                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Md3eIconButton` | [`src/md3e/icon-button/IconButton.vue`](../../../src/md3e/icon-button/IconButton.vue) | 公开组件，内部渲染 `Md3eIcon`。类型见 [`types.ts`](../../../src/md3e/icon-button/types.ts)，样式见 [`icon-button.css`](../../../src/md3e/icon-button/icon-button.css) |

## API

### Md3eIconButton

#### Props

| 属性              | 类型                                                                    | 默认值       | 说明                                                                                              |
| ----------------- | ----------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| `icon`            | `IconName`                                                              | —            | 图标名称。未传入时为 `undefined`，不渲染内置图标（可改用默认插槽）                                |
| `selectedIcon`    | `IconName`                                                              | —            | 选中时替换 `icon`。未传入时为 `undefined`，选中后填充原图标                                       |
| `variant`         | `IconButtonVariant` = `'standard' \| 'filled' \| 'tonal' \| 'outlined'` | `'standard'` | 外观，见「外观与配色」                                                                            |
| `size`            | `IconButtonSize` = `'xs' \| 's' \| 'm' \| 'l' \| 'xl'`                  | `'s'`        | 尺寸，见「尺寸」                                                                                  |
| `width`           | `IconButtonWidth` = `'narrow' \| 'default' \| 'wide'`                   | `'default'`  | 宽度档位：由图标及两侧留白组成                                                                    |
| `shape`           | `IconButtonShape` = `'round' \| 'square'`                               | `'round'`    | 形状。切换按钮选中后变为另一种形状                                                                |
| `vibrant`         | `boolean`                                                               | —            | 让 `standard` / `outlined` 使用主题颜色；默认 `false`（继承周围内容颜色），未传入时为 `undefined` |
| `disabled`        | `boolean`                                                               | —            | 禁止点按与切换，并显示禁用样式。默认 `false`，未传入时为 `undefined`                              |
| `selected`        | `boolean \| null`                                                       | `null`       | 受控选中值。传入布尔值即成为切换按钮，以父组件传入的值为准                                        |
| `defaultSelected` | `boolean \| null`                                                       | `null`       | 独立切换按钮的初始状态，显式 `false` 也启用切换。仅在 `selected` 为 `null` / 省略时生效           |
| `ariaLabel`       | `string`                                                                | —            | 读屏名称，应始终提供。未传入时为 `undefined`，此时没有 `aria-label`                               |

#### Emits

| 事件              | 参数                                    | 触发时机                                                             |
| ----------------- | --------------------------------------- | -------------------------------------------------------------------- |
| `update:selected` | `(selected: boolean)`                   | 仅切换按钮：点按后第一个发出                                         |
| `change`          | `(selected: boolean)`                   | 仅切换按钮：紧随 `update:selected`，接收用户切换后的布尔值           |
| `tap`             | `(event: WechatMiniprogram.TouchEvent)` | 每次未禁用的点按最后发出（切换与非切换模式都有），参数为微信触摸事件 |

#### Slots

| 插槽      | 作用域参数                            | 说明                                                                                                                   |
| --------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `default` | `{ selected: boolean, size: number }` | 替换内置图标。`selected` 为当前选中态，`size` 为当前尺寸对应的图标像素值（见「尺寸」），自定义图标可据此同步填充和尺寸 |

#### CSS 变量与尺寸

`--md3e-icon-button-internal-*` 系列定义在组件根节点上，随 `variant` / `size` / `width` / 状态计算，下表列出其含义与默认值：

| 变量                                                              | 作用                                   | 默认值 / 说明                                                                                         |
| ----------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `--md3e-button-icon-size`                                         | 图标尺寸，插槽中的 `Md3eIcon` 自动继承 | `xs` 为 `20px`，`s` / `m` 为 `24px`，`l` 为 `32px`，`xl` 为 `40px`                                    |
| `--md3e-icon-button-internal-height`                              | 可见高度                               | `40px`，随 `size` 变化                                                                                |
| `--md3e-icon-button-internal-space-narrow` / `-default` / `-wide` | 三档宽度的单侧留白                     | 见「尺寸」                                                                                            |
| `--md3e-icon-button-internal-space`                               | 当前单侧留白                           | 取自对应 `width` 档位                                                                                 |
| `--md3e-icon-button-internal-width`                               | 可见宽度                               | `图标尺寸 + 留白 × 2`                                                                                 |
| `--md3e-icon-button-internal-round`                               | 圆形圆角                               | `min(宽度, 高度) / 2`                                                                                 |
| `--md3e-icon-button-internal-square`                              | 方形圆角                               | `12px`；`m` 为 `16px`；`l` / `xl` 为 `28px`                                                           |
| `--md3e-icon-button-internal-pressed-radius`                      | 按压圆角                               | `8px`；`m` 为 `12px`；`l` / `xl` 为 `16px`                                                            |
| `--md3e-icon-button-internal-radius`                              | 当前圆角                               | 默认取 `-round`；方形或选中时取 `-square`；方形且选中时取 `-round`；触摸 / 按压时取 `-pressed-radius` |
| `--md3e-icon-button-internal-container`                           | 容器色                                 | 透明；`filled` 为 `primary`，`tonal` 为 `secondary-container`                                         |
| `--md3e-icon-button-internal-content`                             | 内容色（图标与状态层）                 | `currentcolor`；见「外观与配色」                                                                      |
| `--md3e-icon-button-internal-outline`                             | 内描边                                 | `none`；`outlined` 为 `inset 0 0 0 <宽度> <颜色>`                                                     |
| `--md3e-icon-button-internal-outline-width`                       | 描边宽度                               | `1px`；`l` 为 `2px`，`xl` 为 `3px`                                                                    |
| `--md3e-icon-button-internal-outline-color`                       | 描边颜色                               | `currentcolor`；`outlined` + `vibrant` 为 `outline-variant`                                           |
| `--md3e-icon-button-internal-container-opacity`                   | 容器不透明度                           | `1`；禁用的 `filled` / `tonal` / 选中的 `outlined` 为 `0.1`                                           |
| `--md3e-icon-button-internal-content-opacity`                     | 图标不透明度                           | `1`；禁用时 `0.38`                                                                                    |
| `--md3e-icon-button-internal-outline-opacity`                     | 描边不透明度                           | `1`；禁用时 `0.38`                                                                                    |
| `--md3e-icon-button-internal-state-opacity`                       | 状态层不透明度                         | `0`；触摸 / 按压时 `0.1`                                                                              |

消费的主题 token（定义于 [`src/md3e/theme.css`](../../../src/md3e/theme.css)）：`--md3e-color-primary`、`--md3e-color-on-primary`、`--md3e-color-secondary`、`--md3e-color-on-secondary`、`--md3e-color-secondary-container`、`--md3e-color-on-secondary-container`、`--md3e-color-surface-container`、`--md3e-color-on-surface`、`--md3e-color-on-surface-variant`、`--md3e-color-outline-variant`、`--md3e-color-inverse-surface`、`--md3e-color-inverse-on-surface`。

尺寸（可见表面 = `.md3e-icon-button__surface`）：

| `size`      | 图标尺寸（插槽 `size`） | 可见高度 | 单侧留白 narrow / default / wide | 可见宽度 narrow / default / wide | 方形圆角 / 按压圆角 | 描边宽度 |
| ----------- | ----------------------- | -------- | -------------------------------- | -------------------------------- | ------------------- | -------- |
| `xs`        | 20px                    | 32px     | 4px / 6px / 10px                 | 28px / 32px / 40px               | 12px / 8px          | 1px      |
| `s`（默认） | 24px                    | 40px     | 4px / 8px / 14px                 | 32px / 40px / 52px               | 12px / 8px          | 1px      |
| `m`         | 24px                    | 56px     | 12px / 16px / 24px               | 48px / 56px / 72px               | 16px / 12px         | 1px      |
| `l`         | 32px                    | 96px     | 16px / 32px / 48px               | 64px / 96px / 128px              | 28px / 16px         | 2px      |
| `xl`        | 40px                    | 136px    | 32px / 48px / 72px               | 104px / 136px / 184px            | 28px / 16px         | 3px      |

原生 `<button>` 的 `min-width` / `min-height` 均为 `48px`，可见表面居中其中：较小尺寸仍保留至少 48px 的触控区域。

外观与配色（颜色均指 `--md3e-color-*` token）：

| `variant`  | 常规 / 未选中                                                                                                                    | 选中（切换按钮）                                 |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `standard` | 透明容器；图标继承周围文字颜色，`vibrant` 时为 `on-surface-variant`                                                              | 图标为 `primary`                                 |
| `filled`   | 容器 `primary`、图标 `on-primary`；作为切换按钮未选中时为 `surface-container` / `on-surface-variant`                             | `primary` / `on-primary`                         |
| `tonal`    | 容器 `secondary-container`、图标 `on-secondary-container`                                                                        | `secondary` / `on-secondary`                     |
| `outlined` | 透明容器、`currentcolor` 内描边（`vibrant` 时为 `outline-variant`）、图标继承周围文字颜色（`vibrant` 时为 `on-surface-variant`） | `inverse-surface` / `inverse-on-surface`，无描边 |

禁用状态：图标与描边不透明度 `0.38`（内容色回退为 `currentcolor`）；`filled`、`tonal` 与选中的 `outlined` 容器为 `on-surface`、不透明度 `0.1`；`vibrant`、`filled`、`tonal` 与选中的 `outlined` 的图标色为 `on-surface`。

尺寸和形状参考 `m3exp-web`，小程序使用 CSS 过渡呈现变化（圆角 200ms `cubic-bezier(0.2, 0, 0, 1)`，颜色 150ms，状态层 105ms）。

## 行为与约束

- 切换模式：`selected` 为布尔值（受控），或 `defaultSelected` 为布尔值（独立）时进入。受控状态以父组件传入的 `selected` 为准，组件只发出 `update:selected`；独立模式用 `defaultSelected === true` 初始化内部状态，之后自行保存。
- 事件顺序：切换时先发出 `update:selected`，再发出 `change` 和 `tap`；非切换按钮只有 `tap`。`disabled` 时不发出任何事件。
- `tap` 以 `@tap.stop` 绑定，不向父节点冒泡。
- 选中图标：`selected-icon` 仅在选中时替换 `icon`；未设置时选中后填充原图标。
- 形状：圆形按钮选中后变为方形，方形按钮选中后变为圆形，按压时使用更小的圆角。
- 按压反馈：原生 `hover-class="md3e-icon-button--touching"`（`hover-start-time` 0、`hover-stay-time` 80）；`touchstart` 立即置按压态，`touchend` 后保留 105ms，`touchcancel` 与 `disabled` 变为 `true` 时清除。
- 无障碍：按钮统一设置 `aria-role="button"` 并通过 `aria-label` 提供读屏名称（没有内容回退，必须显式传入）；切换模式输出 `aria-pressed`；禁用时输出 `aria-disabled="true"`。图标与状态层 `aria-hidden`。
- 平台：`virtualHost: true`，组件不渲染额外宿主节点；根节点为原生 `<button size="mini">`；触控区域两个方向均至少 48px，可见表面可以更小；单位均为 `px`。

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)；`icon-button-demo__*` 为示例页私有类，定义在示例页底部的 `<style>` 中。示例页没有引用私有子组件。

### 四种外观、继承颜色与 `vibrant`

来源：[`src/pages/icon-button/index.vue`](../../../src/pages/icon-button/index.vue)

```vue
<script setup lang="ts">
import type { IconButtonVariant } from '../../md3e'
import { ref } from 'wevu'
import { Md3eIconButton } from '../../md3e'

const variants: IconButtonVariant[] = ['standard', 'filled', 'tonal', 'outlined']
const lastAction = ref('点按按钮查看操作反馈')
</script>

<template>
  <view class="icon-button-demo__variants">
    <view v-for="variant in variants" :key="variant" class="icon-button-demo__example">
      <Md3eIconButton :variant="variant" icon="settings" aria-label="打开设置" @tap="lastAction = `设置：${variant}`" />
      <text class="component-demo__note">{{ variant }}</text>
    </view>
  </view>
  <text class="component-demo__note">{{ lastAction }}</text>

  <view class="icon-button-demo__inherited-color">
    <view class="component-demo__row">
      <Md3eIconButton icon="favorite" aria-label="喜欢" @tap="lastAction = '继承周围内容颜色'" />
      <Md3eIconButton variant="outlined" icon="favorite" aria-label="喜欢" @tap="lastAction = '继承颜色的描边按钮'" />
      <Md3eIconButton vibrant icon="favorite" aria-label="喜欢" @tap="lastAction = '使用主题图标颜色'" />
      <Md3eIconButton variant="outlined" vibrant icon="favorite" aria-label="喜欢" @tap="lastAction = '使用主题图标及描边颜色'" />
    </view>
  </view>
</template>
```

前两个按钮继承容器颜色，后两个使用 `vibrant` 主题颜色；示例页的私有样式为 `.icon-button-demo__inherited-color { color: var(--md3e-color-tertiary); }`。

### 尺寸与宽度

来源：[`src/pages/icon-button/index.vue`](../../../src/pages/icon-button/index.vue)（示例页用 `scroll-view scroll-x` 横向滚动并附带尺寸标签与点按回调，此处简化为逐行排列）

```vue
<script setup lang="ts">
import type { IconButtonSize, IconButtonWidth } from '../../md3e'
import { Md3eIconButton } from '../../md3e'

const sizes: IconButtonSize[] = ['xs', 's', 'm', 'l', 'xl']
const widths: IconButtonWidth[] = ['narrow', 'default', 'wide']
</script>

<template>
  <view v-for="size in sizes" :key="size" class="component-demo__size-row">
    <Md3eIconButton
      v-for="width in widths"
      :key="width"
      :size="size"
      :width="width"
      variant="filled"
      icon="add"
      aria-label="新建项目"
    />
  </view>
</template>
```

### 切换按钮

来源：[`src/pages/icon-button/index.vue`](../../../src/pages/icon-button/index.vue)

```vue
<script setup lang="ts">
import type { IconButtonVariant } from '../../md3e'
import { ref } from 'wevu'
import { Md3eIconButton } from '../../md3e'

const variants: IconButtonVariant[] = ['standard', 'filled', 'tonal', 'outlined']
const saved = ref(false)
const playing = ref(false)
const lastAction = ref('点按按钮查看操作反馈')
</script>

<template>
  <view class="component-demo__row">
    <Md3eIconButton
      v-for="variant in variants"
      :key="variant"
      v-model:selected="saved"
      :variant="variant"
      icon="bookmark"
      aria-label="收藏"
    />
    <Md3eIconButton
      v-model:selected="playing"
      icon="play_arrow"
      selected-icon="pause"
      variant="tonal"
      :aria-label="playing ? '暂停播放' : '开始播放'"
    />
    <Md3eIconButton
      :default-selected="false"
      icon="favorite"
      aria-label="喜欢"
      @change="lastAction = $event ? '独立按钮：已喜欢' : '独立按钮：取消喜欢'"
    />
  </view>
  <text class="component-demo__note">{{ saved ? '已收藏，图标填充并改变形状' : '未收藏，点按任一按钮同步切换' }}</text>
  <text class="component-demo__note">{{ lastAction }}</text>
</template>
```

前四个按钮共用同一个 `saved`，点按任一按钮同步切换；`selected-icon` 按状态替换图标；最后一个按钮通过 `default-selected` 管理独立切换状态。

### 自定义图标插槽

来源：[`src/pages/icon-button/index.vue`](../../../src/pages/icon-button/index.vue)

```vue
<script setup lang="ts">
import { Md3eIcon, Md3eIconButton } from '../../md3e'
</script>

<template>
  <Md3eIconButton v-slot="{ selected, size }" :default-selected="false" variant="outlined" aria-label="星标">
    <Md3eIcon name="star" :fill="selected" :size="size" :weight="700" />
  </Md3eIconButton>
</template>
```

插槽接收 `selected` 和 `size`，使自定义图标跟随状态和尺寸。

## 主题

- 颜色全部取自 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 的 `--md3e-color-*` 变量；浅色挂在 `page` 与 `.md3e-theme--light`，深色挂在 `.md3e-theme--dark`。
- 在任意容器添加 `md3e-theme--dark` 即可切换该容器内按钮的主题。示例页的深色小节写法为 `<view class="component-demo__section md3e-theme--dark icon-button-demo__dark">`，私有样式 `.icon-button-demo__dark { color: var(--md3e-color-on-surface); background: var(--md3e-color-surface-container-low); }`。
- 需要组件级定制时，覆盖「CSS 变量与尺寸」中的 `--md3e-icon-button-internal-*` 变量。

## 已知限制

- `aria-label` 没有内容回退：图标对读屏隐藏，不传 `aria-label` 的按钮没有可读名称。
- `icon` 与默认插槽都省略时渲染空按钮。
- 受控模式（传入布尔值 `selected`）下 `default-selected` 不参与状态，只用于开启切换模式。
