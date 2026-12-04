---
family: button
title: Button 按钮
components:
  - name: Md3eButton
    source: src/md3e/button/Button.vue
demo: src/pages/button/index.vue
screenshot: docs/images/components/button.png
pageContainer: false
---

# Button 按钮

> `Md3eButton` 是 Material 3 Expressive 风格的文字按钮：五种外观、五档尺寸、圆形 / 方形两种形状，传入布尔值 `selected` 即成为切换按钮。

## 用途

`Md3eButton` 承载页面上的文字操作，例如提交、导航入口、工具栏动作。通过 `v-model:selected` 传入布尔值后，它成为选中态会在圆形与方形之间变换的切换按钮，适合收藏、置顶这类可切换的动作。它也是 `Md3eButtonGroupItem` 内部复用的基础按钮，`connected` 与 `aria-role` 两个属性即为该场景保留。

## 导入

```vue
<script setup lang="ts">
import type { ButtonShape, ButtonSize, ButtonVariant } from '../../md3e'
import { Md3eButton } from '../../md3e'
</script>
```

## 示例（摘自示例页）

示例中的 `component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)；示例页没有引用私有子组件。

### 五种外观与点按反馈

来源：[`src/pages/button/index.vue`](../../../src/pages/button/index.vue)

```vue
<script setup lang="ts">
import type { ButtonVariant } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton } from '../../md3e'

const variants: { value: ButtonVariant, label: string }[] = [
  { value: 'filled', label: 'Filled' },
  { value: 'tonal', label: 'Tonal' },
  { value: 'elevated', label: 'Elevated' },
  { value: 'outlined', label: 'Outlined' },
  { value: 'text', label: 'Text' },
]

const lastAction = ref('点按按钮试试')
</script>

<template>
  <view class="component-demo__row">
    <Md3eButton
      v-for="item in variants"
      :key="item.value"
      :variant="item.value"
      @tap="lastAction = `已点按 ${item.label}`"
    >
      {{ item.label }}
    </Md3eButton>
  </view>
  <text class="component-demo__note">{{ lastAction }}</text>
</template>
```

### 尺寸与 `#icon` 插槽

来源：[`src/pages/button/index.vue`](../../../src/pages/button/index.vue)（示例页为每个尺寸附带标签列与点按回调，此处省略）

```vue
<script setup lang="ts">
import type { ButtonSize } from '../../md3e'
import { Md3eButton, Md3eIcon } from '../../md3e'

const sizes: ButtonSize[] = ['xs', 's', 'm', 'l', 'xl']
</script>

<template>
  <view v-for="size in sizes" :key="size" class="component-demo__size-row">
    <Md3eButton :size="size" variant="tonal">
      <template #icon>
        <Md3eIcon name="add" />
      </template>
      新建
    </Md3eButton>
  </view>
</template>
```

### 方形与禁用状态

来源：[`src/pages/button/index.vue`](../../../src/pages/button/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton } from '../../md3e'

const lastAction = ref('点按按钮试试')
</script>

<template>
  <view class="component-demo__row">
    <Md3eButton shape="square" @tap="lastAction = '已点按方形按钮'">
      方形
    </Md3eButton>
    <Md3eButton variant="elevated" disabled>
      禁用
    </Md3eButton>
    <Md3eButton variant="outlined" disabled>
      禁用描边
    </Md3eButton>
  </view>
</template>
```

### 切换按钮

来源：[`src/pages/button/index.vue`](../../../src/pages/button/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eIcon } from '../../md3e'

const saved = ref(false)
const pinned = ref(true)
</script>

<template>
  <view class="component-demo__row">
    <Md3eButton v-model:selected="saved" variant="tonal" aria-label="收藏">
      <template #icon>
        <Md3eIcon name="favorite" :fill="saved" />
      </template>
      {{ saved ? '已收藏' : '收藏' }}
    </Md3eButton>
    <Md3eButton v-model:selected="pinned" variant="outlined" shape="square" aria-label="置顶">
      {{ pinned ? '已置顶' : '置顶' }}
    </Md3eButton>
  </view>
  <text class="component-demo__note">切换按钮会在圆形和方形之间变换。</text>
</template>
```

## 组件一览

| 组件         | 源文件                                                              | 说明                                                                                                                         |
| ------------ | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `Md3eButton` | [`src/md3e/button/Button.vue`](../../../src/md3e/button/Button.vue) | 公开组件。类型见 [`types.ts`](../../../src/md3e/button/types.ts)，样式见 [`button.css`](../../../src/md3e/button/button.css) |

## API

### Md3eButton

#### Props

| 属性        | 类型                                                                          | 默认值     | 说明                                                                                                                                                    |
| ----------- | ----------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`   | `ButtonVariant` = `'filled' \| 'tonal' \| 'elevated' \| 'outlined' \| 'text'` | `'filled'` | 外观，见「外观与配色」                                                                                                                                  |
| `size`      | `ButtonSize` = `'xs' \| 's' \| 'm' \| 'l' \| 'xl'`                            | `'s'`      | 尺寸，见「尺寸」                                                                                                                                        |
| `shape`     | `ButtonShape` = `'round' \| 'square'`                                         | `'round'`  | 形状。切换按钮选中后变为另一种形状                                                                                                                      |
| `disabled`  | `boolean`                                                                     | —          | 禁止点按与状态切换，并显示禁用样式。默认 `false`，未传入时为 `undefined`                                                                                |
| `selected`  | `boolean \| null`                                                             | `null`     | 选中值。传入布尔值即成为切换按钮（`text` 外观除外），`null` 表示常规按钮。组件没有内部选中状态，必须由父组件回写，通常配合 `v-model:selected`           |
| `ariaLabel` | `string`                                                                      | —          | 读屏标签。未传入时为 `undefined`，由原生按钮读取按钮内容                                                                                                |
| `ariaRole`  | `'radio'`                                                                     | —          | 无障碍角色，仅接受 `'radio'`；设置后以 `aria-checked` 而非 `aria-pressed` 表达选中态。由 `Md3eButtonGroupItem` 在单选分组中使用。未传入时为 `undefined` |
| `connected` | `boolean`                                                                     | —          | 连接式布局：宽度撑满、两端圆角由分组变量决定、文案单行省略。由 `Md3eButtonGroupItem` 在 `connected` 分组中设置。未传入时为 `undefined`                  |

#### Emits

| 事件              | 参数                                    | 触发时机                                                 |
| ----------------- | --------------------------------------- | -------------------------------------------------------- |
| `update:selected` | `(selected: boolean)`                   | 仅切换按钮：点按后发出，值为取反后的选中状态，早于 `tap` |
| `tap`             | `(event: WechatMiniprogram.TouchEvent)` | 每次未禁用的点按最后发出，参数为微信触摸事件             |

#### Slots

| 插槽      | 作用域参数 | 说明                                                                                    |
| --------- | ---------- | --------------------------------------------------------------------------------------- |
| `default` | —          | 按钮文案，渲染在 `.md3e-button__label` 中                                               |
| `icon`    | —          | 前缀图标，位于文案之前。放入 `Md3eIcon` 时自动继承 `--md3e-button-icon-size` 与文字颜色 |

#### CSS 变量与尺寸

可在祖先容器上覆盖的变量：

| 变量                                                                   | 作用                                          | 默认值 / 说明                                                                                             |
| ---------------------------------------------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `--md3e-button-icon-size`                                              | 图标尺寸，供 `#icon` 插槽中的 `Md3eIcon` 继承 | `xs` / `s` 为 `20px`，`m` 为 `24px`，`l` 为 `32px`，`xl` 为 `40px`                                        |
| `--md3e-button-radius`                                                 | 表面圆角                                      | 未设置时为胶囊形（高度的一半）；方形或切换按钮选中时为方形圆角                                            |
| `--md3e-button-pressed-radius`                                         | 触摸 / 按压时的圆角                           | 未设置时取内部按压圆角：`xs` / `s` 为 `8px`（切换按钮 `s` 为 `6px`），`m` 为 `12px`，`l` / `xl` 为 `16px` |
| `--md3e-button-state-opacity`                                          | 静止时状态层的不透明度                        | 未设置时为 `0`；触摸 / 按压期间固定为 `0.1`                                                               |
| `--md3e-button-surface-min-width`                                      | 表面最小宽度                                  | `58px`                                                                                                    |
| `--md3e-button-surface-padding`                                        | 表面内边距                                    | 未设置时为「垂直内边距 水平内边距」，见下表                                                               |
| `--md3e-button-group-start`、`--md3e-button-group-end`                 | 连接式布局的起始 / 结束圆角                   | 由 `Md3eButtonGroupItem` 写入，回退值 `8px`                                                               |
| `--md3e-button-group-start-pressed`、`--md3e-button-group-end-pressed` | 连接式布局按压时的圆角                        | 由 `Md3eButtonGroupItem` 写入，回退值 `4px`                                                               |

`--md3e-button-internal-*` 系列为组件内部变量，随 `variant` / `size` / 状态在组件根节点上计算，上表的可覆盖变量是它们的入口。

消费的主题 token（定义于 [`src/md3e/theme.css`](../../../src/md3e/theme.css)）：`--md3e-color-primary`、`--md3e-color-on-primary`、`--md3e-color-secondary`、`--md3e-color-on-secondary`、`--md3e-color-secondary-container`、`--md3e-color-on-secondary-container`、`--md3e-color-surface-container`、`--md3e-color-surface-container-low`、`--md3e-color-on-surface`、`--md3e-color-on-surface-variant`、`--md3e-color-outline-variant`、`--md3e-color-inverse-surface`、`--md3e-color-inverse-on-surface`。

尺寸（可见表面 = `.md3e-button__surface`，高度为最小值）：

| `size`      | 可见高度 | 内边距（水平 / 垂直） | 字号 / 行高 / 字重 | 字距  | 图标尺寸 | 图标与文案间距 | 描边宽度 | 方形圆角 / 按压圆角 |
| ----------- | -------- | --------------------- | ------------------ | ----- | -------- | -------------- | -------- | ------------------- |
| `xs`        | 32px     | 12px / 6px            | 14px / 20px / 500  | 0.1px | 20px     | 4px            | 1px      | 12px / 8px          |
| `s`（默认） | 40px     | 16px / 10px           | 14px / 20px / 500  | 0.1px | 20px     | 8px            | 1px      | 12px / 8px          |
| `m`         | 56px     | 24px / 16px           | 16px / 24px / 500  | 0.2px | 24px     | 8px            | 1px      | 16px / 12px         |
| `l`         | 96px     | 48px / 32px           | 24px / 32px / 400  | 0     | 32px     | 12px           | 2px      | 28px / 16px         |
| `xl`        | 136px    | 64px / 48px           | 32px / 40px / 400  | 0     | 40px     | 16px           | 3px      | 28px / 16px         |

原生 `<button>` 的 `min-height` 为 `48px`：`xs` / `s` 的可见表面（32px / 40px）小于触控高度，`m` 及以上以可见高度为准。字体为 `Roboto, system-ui, sans-serif`。

外观与配色：

| `variant`  | 常规按钮                                                      | 切换按钮未选中                                      | 切换按钮选中                                              |
| ---------- | ------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------- |
| `filled`   | 容器 `primary`，内容 `on-primary`                             | 容器 `surface-container`，内容 `on-surface-variant` | 容器 `primary`，内容 `on-primary`                         |
| `tonal`    | 容器 `secondary-container`，内容 `on-secondary-container`     | 同常规按钮                                          | 容器 `secondary`，内容 `on-secondary`                     |
| `elevated` | 容器 `surface-container-low`，内容 `primary`，带阴影          | 同常规按钮                                          | 容器 `primary`，内容 `on-primary`                         |
| `outlined` | 容器透明，内容 `on-surface-variant`，`outline-variant` 内描边 | 同常规按钮                                          | 容器 `inverse-surface`，内容 `inverse-on-surface`，无描边 |
| `text`     | 容器透明，内容 `primary`                                      | 不支持切换                                          | 不支持切换                                                |

以上颜色均指 `--md3e-color-*` token。`elevated` 的阴影为固定的 `0 1px 2px rgb(0 0 0 / 30%), 0 1px 3px 1px rgb(0 0 0 / 15%)`，不随主题变化。

禁用状态：容器与内容均使用 `on-surface`，容器不透明度为 `0.1`（`tonal` 为 `0.12`，`tonal` 切换按钮为 `0.1`），内容不透明度 `0.38`，阴影移除；`outlined`（未选中）与 `text` 的容器保持透明。

## 行为与约束

- 切换模式：`selected` 为布尔值且 `variant` 不是 `text` 时进入。组件不保存选中状态，点按时只发出 `update:selected`（取反后的值），外观等待父组件回写；不回写则形状与配色不变。
- 事件顺序：切换按钮为 `update:selected` → `tap`；常规按钮只有 `tap`。`disabled` 时不发出任何事件。
- `tap` 以 `@tap.stop` 绑定，不向父节点冒泡。
- 形状：圆形按钮选中后变为方形，方形按钮选中后变为圆形；触摸与按压期间使用更小的按压圆角。
- 按压反馈：原生 `hover-class="md3e-button--touching"`（`hover-start-time` 0、`hover-stay-time` 80），并在点按后保留 `md3e-button--pressed` 105ms，确保同帧松手时仍能看到按压态。`disabled` 变为 `true` 时立即清除按压态。
- 无障碍：`aria-label` 透传；`aria-role="radio"` 时输出 `aria-checked`，否则切换按钮输出 `aria-pressed`。只放图标的按钮应显式提供 `aria-label`。
- 平台：`virtualHost: true`，组件不渲染额外宿主节点；根节点为原生 `<button>`；触控高度至少 48px，表面最小宽度 58px；单位均为 `px`。

## 主题

- 颜色全部取自 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 的 `--md3e-color-*` 变量，该文件由 [`src/app.vue`](../../../src/app.vue) 引入；浅色挂在 `page` 与 `.md3e-theme--light`，深色挂在 `.md3e-theme--dark`。
- 在任意容器添加 `md3e-theme--dark` 即可切换该容器内按钮的主题；`elevated` 的阴影是固定的 `rgb` 值，不随主题变化。
- Button 示例页本身没有深色小节；`md3e-theme--dark` 的容器写法见 [IconButton](./icon-button.md) 与 [SegmentedButton](./segmented-button.md) 示例页。
- 需要组件级定制时，覆盖「CSS 变量与尺寸」中的 `--md3e-button-*` 变量。

## 已知限制

- 没有非受控模式：切换按钮必须由父组件回写 `selected`，组件不提供 `default-selected` 之类的初始值属性。
- `text` 外观不能作为切换按钮；传入布尔值 `selected` 时仍表现为常规按钮。
- `aria-role` 只接受 `'radio'`。
- 连接式布局（`connected`）依赖 `Md3eButtonGroupItem` 写入的分组变量，不建议在分组之外单独设置。

## 与旧文档的差异

- `aria-role`：旧文档接口表未列出该属性；源码 [`Button.vue`](../../../src/md3e/button/Button.vue) 声明了 `ariaRole?: 'radio'`，用于单选分组的 `aria-checked`。
- `connected`：旧文档接口表未列出该属性；源码声明了 `connected?: boolean`，由 `Md3eButtonGroupItem` 在 `connected` 分组中设置。
- `update:selected`：旧文档只以 `v-model:selected` 提及；源码 `defineEmits` 显式声明 `'update:selected': [selected: boolean]`，先于 `tap` 发出。
