---
family: split-button
title: SplitButton 分体按钮
components:
  - name: Md3eSplitButton
    source: src/pages/components/split-button/SplitButton.vue
demo: src/pages/split-button/index.vue
screenshot: docs/images/components/split-button.png
pageContainer: true
---

# SplitButton 分体按钮

> 把常用操作和更多选项放在同一组按钮里：左侧主按钮触发 `tap`，右侧箭头段通过 `Md3eMenuTrigger` 弹出 `#menu` 插槽里的 `Md3eMenu`。

## 用途

适用于「主操作 + 相关备选操作」的场景，例如「发送 / 定时发送 / 保存草稿」。两段按钮共享 `variant`、`size` 与 `disabled`，相接一侧使用小圆角拼成一体；箭头段展开时箭头旋转 180° 并保持按压态。菜单的弹出、定位、关闭原因与 `page-container` 生命周期全部沿用 `Md3eMenuTrigger`，见 [menu.md](./menu.md)。

## 导入

```vue
<script setup lang="ts">
import type { ButtonSize, MenuValue, SplitButtonVariant } from '../../md3e'
import { Md3eMenu, Md3eMenuItem, Md3eSplitButton } from '../../md3e'
</script>
```

类型定义于 [`src/pages/components/split-button/types.ts`](../../../src/pages/components/split-button/types.ts)：

- `SplitButtonVariant = Exclude<ButtonVariant, 'text'>`，即 `'filled' | 'tonal' | 'elevated' | 'outlined'`
- `ButtonSize`（`'xs' | 's' | 'm' | 'l' | 'xl'`）来自 `src/md3e/button/types.ts`
- `menuPosition` 使用 menu 组件族的 `MenuPosition`；`dismiss` 事件参数为 `MenuDismissReason`

## 组件一览

| 组件              | 源文件                                                                                                            | 说明                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `Md3eSplitButton` | [`src/pages/components/split-button/SplitButton.vue`](../../../src/pages/components/split-button/SplitButton.vue) | 公开组件。源码位于 `src/pages/components/` 下，随示例页分包打包，对外仍从 `src/md3e/index.ts` 导出 |

`Md3eSplitButton` 内部组合 `Md3eButton`（两段按钮）、`Md3eIcon`（图标）与 `Md3eMenuTrigger`（弹出容器），这三者都是其他组件族的公开组件。样式位于 [`split-button.css`](../../../src/pages/components/split-button/split-button.css)。

## API

### Md3eSplitButton

#### Props

| 属性           | 类型                 | 默认值                  | 说明                                                                                                                                              |
| -------------- | -------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue`   | `boolean \| null`    | `null`                  | 受控的菜单显隐；`null` 表示非受控                                                                                                                 |
| `defaultOpen`  | `boolean`            | —                       | 非受控模式的初始展开状态。未在 `withDefaults` 中设置，未传入时为 `undefined`（按 `false` 处理）                                                   |
| `variant`      | `SplitButtonVariant` | `'filled'`              | 两段按钮的外观：`filled`、`tonal`、`elevated`、`outlined`（不支持 `text`）                                                                        |
| `size`         | `ButtonSize`         | `'s'`                   | 两段按钮的尺寸：`xs`、`s`、`m`、`l`、`xl`，同时决定圆角、内边距与图标尺寸                                                                         |
| `label`        | `string`             | —                       | 主按钮文字；提供默认插槽时以插槽内容为准。未传入时为 `undefined`                                                                                  |
| `icon`         | `IconName`           | —                       | 主按钮前缀图标，传入 `Md3eButton` 的 `#icon` 插槽。未传入时为 `undefined`                                                                         |
| `trailingIcon` | `IconName`           | `'keyboard_arrow_down'` | 箭头段图标，展开时旋转 180°                                                                                                                       |
| `disabled`     | `boolean`            | —                       | 同时禁用主按钮、箭头段按钮与菜单触发器（已打开的菜单以 `disabled` 原因关闭）。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true` |
| `ariaLabel`    | `string`             | —                       | 主按钮的读屏名称。未传入时为 `undefined`                                                                                                          |
| `menuLabel`    | `string`             | `'更多操作'`            | 箭头段按钮与触发器锚点的读屏名称                                                                                                                  |
| `menuPosition` | `MenuPosition`       | `'below'`               | 弹出位置，透传 `Md3eMenuTrigger` 的 `position`                                                                                                    |
| `menuWidth`    | `number`             | `240`                   | 弹出菜单宽度（px），透传 `Md3eMenuTrigger` 的 `width`                                                                                             |

#### Emits

| 事件                | 参数                                    | 触发时机                                                   |
| ------------------- | --------------------------------------- | ---------------------------------------------------------- |
| `update:modelValue` | `(open: boolean)`                       | 菜单显隐变化时，由 `Md3eMenuTrigger` 的 `open-change` 转发 |
| `open-change`       | `(open: boolean)`                       | 紧随 `update:modelValue`                                   |
| `dismiss`           | `(reason: MenuDismissReason)`           | 菜单关闭时，原样透传 `Md3eMenuTrigger` 的 `dismiss`        |
| `tap`               | `(event: WechatMiniprogram.TouchEvent)` | 点击主按钮时                                               |

#### Slots

| 插槽      | 作用域参数 | 说明                                                               |
| --------- | ---------- | ------------------------------------------------------------------ |
| `default` | —          | 主按钮内容，替代 `label`                                           |
| `menu`    | —          | 放置一个 `Md3eMenu`（及其中的 `Md3eMenuItem` / `Md3eMenuSection`） |

#### CSS 变量与尺寸

| 变量                                                                                                                                                          | 作用                                     | 默认值 / 说明                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `--md3e-split-outer`                                                                                                                                          | 两段按钮外侧圆角                         | 由组件按 `size` 赋值，见下表                                                                                               |
| `--md3e-split-inner`                                                                                                                                          | 两段按钮相接一侧圆角                     | 由组件按 `size` 赋值，见下表                                                                                               |
| `--md3e-split-pressed`                                                                                                                                        | 按压时相接一侧圆角                       | 由组件按 `size` 赋值，见下表                                                                                               |
| `--md3e-split-primary-start` / `--md3e-split-primary-end`                                                                                                     | 主按钮左右内边距                         | 由组件按 `size` 赋值，见下表                                                                                               |
| `--md3e-split-trailing-padding`                                                                                                                               | 箭头段左右内边距                         | 由组件按 `size` 赋值，见下表                                                                                               |
| `--md3e-split-trailing-inner`                                                                                                                                 | 箭头段相接一侧圆角                       | 默认等于 `--md3e-split-inner`；展开时等于 `--md3e-split-outer`                                                             |
| `--md3e-button-radius` / `--md3e-button-pressed-radius` / `--md3e-button-surface-padding` / `--md3e-button-surface-min-width` / `--md3e-button-state-opacity` | 透传给内部 `Md3eButton` 的形状与状态变量 | 由组件用上述 `--md3e-split-*` 拼出；`--md3e-button-surface-min-width` 固定 48px，展开时 `--md3e-button-state-opacity: 0.1` |

| `size`      | `--md3e-split-outer` | `--md3e-split-inner` | `--md3e-split-pressed` | 主按钮内边距 start / end | `--md3e-split-trailing-padding` | 主按钮图标 | 箭头图标 |
| ----------- | -------------------- | -------------------- | ---------------------- | ------------------------ | ------------------------------- | ---------- | -------- |
| `xs`        | 16px                 | 4px                  | 8px                    | 12px / 10px              | 13px                            | 20px       | 22px     |
| `s`（默认） | 20px                 | 4px                  | 12px                   | 16px / 12px              | 13px                            | 20px       | 22px     |
| `m`         | 28px                 | 4px                  | 12px                   | 24px / 24px              | 15px                            | 24px       | 26px     |
| `l`         | 48px                 | 8px                  | 20px                   | 48px / 48px              | 29px                            | 32px       | 38px     |
| `xl`        | 68px                 | 12px                 | 20px                   | 64px / 64px              | 43px                            | 40px       | 50px     |

- 根节点 `inline-flex`，两段之间间距 2px，`max-width: 100%`。
- 视口宽度 `<= 420px` 时，`xl` 尺寸的主按钮内边距收窄为 24px / 24px。
- 箭头变换：`translateX(1px) rotate(0)` → `translateX(0) rotate(180deg)`，200ms `cubic-bezier(0.2, 0, 0, 1)`；`prefers-reduced-motion` 下关闭过渡。

## 行为与约束

- 结构：根节点内依次是 `.md3e-split-button__primary`（主按钮 `Md3eButton`）与 `.md3e-split-button__menu`（`Md3eMenuTrigger`，其 `#trigger` 为箭头段 `Md3eButton`，默认插槽渲染 `<slot name="menu" />`）。
- 显隐：`modelValue` / `defaultOpen` 原样传给内部 `Md3eMenuTrigger`，受控 / 非受控规则、`open-change` / `dismiss` 的触发条件与 `page-container` 的挂载释放均以 `Md3eMenuTrigger` 为准。组件自身只维护箭头段的展开态（`expanded`）：`modelValue` 非 `null` 时跟随 `modelValue && !disabled`，否则跟随内部触发器的 `open-change`。
- 事件顺序：菜单显隐变化 → `update:modelValue` → `open-change`；菜单关闭时再触发 `dismiss`。`Md3eMenuTrigger` 的 `opened` / `closed` 事件不会被转发。
- 主按钮点击只发出 `tap`，不影响菜单；菜单项的 `action` 由 `#menu` 内的 `Md3eMenu` 发出。
- `disabled` 同时作用于两段按钮与触发器。
- 未透传的触发器属性：`offset`、`direction`、`z-index`。
- 无障碍：主按钮 `aria-label` 取 `ariaLabel`；箭头段按钮 `aria-label` 取 `menuLabel`；触发器锚点同样以 `menuLabel` 命名，并输出 `aria-haspopup="menu"` 与 `aria-expanded`。
- 平台限制：启用 `virtualHost` 与 `multipleSlots`；通过 `Md3eMenuTrigger` 使用 `page-container`（微信原生弹层宿主），每页同时只能存在一个展开实例，调用方应避免同时以程序方式展开多个菜单或其他使用该容器的弹层。按钮触控区域沿用 `Md3eButton` 对应 `size` 的尺寸，两段表面最小宽度 48px。

## 示例（摘自示例页）

以下 `.component-demo__*` 类来自示例页公共样式 [`src/styles/component-demo.css`](../../../src/styles/component-demo.css)。

### 基本用法：主操作与菜单操作

来源：[`src/pages/split-button/index.vue`](../../../src/pages/split-button/index.vue)

```vue
<script setup lang="ts">
import type { MenuValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eMenu, Md3eMenuItem, Md3eSplitButton } from '../../md3e'

const open = ref(false)
const lastAction = ref('')

function send() {
  lastAction.value = '已发送'
}

function onMenuAction(value: MenuValue) {
  lastAction.value = value === 'schedule' ? '已设为定时发送' : '已保存草稿'
}
</script>

<template>
  <Md3eSplitButton v-model="open" label="发送" icon="send" menu-label="更多发送选项" @tap="send">
    <template #menu>
      <Md3eMenu aria-label="发送选项" @action="onMenuAction">
        <Md3eMenuItem value="schedule" label="定时发送" icon="schedule" />
        <Md3eMenuItem value="draft" label="保存草稿" icon="draft" />
      </Md3eMenu>
    </template>
  </Md3eSplitButton>
  <text v-if="lastAction" class="component-demo__note" aria-live="polite">{{ lastAction }}</text>
</template>
```

`@tap` 监听主按钮，`#menu` 放置 `Md3eMenu`，各选项的动作由菜单的 `@action` 发出。

### 四种外观与禁用

来源：[`src/pages/split-button/index.vue`](../../../src/pages/split-button/index.vue)（「外观」一节）

```vue
<script setup lang="ts">
import type { MenuValue, SplitButtonVariant } from '../../md3e'
import { ref } from 'wevu'
import { Md3eMenu, Md3eMenuItem, Md3eSplitButton } from '../../md3e'

const lastAction = ref('')
const variants: { value: SplitButtonVariant, label: string }[] = [
  { value: 'filled', label: '填充' },
  { value: 'tonal', label: '色调' },
  { value: 'elevated', label: '浮起' },
  { value: 'outlined', label: '描边' },
]

function send() {
  lastAction.value = '已发送'
}

function onMenuAction(value: MenuValue) {
  lastAction.value = value === 'schedule' ? '已设为定时发送' : '已保存草稿'
}
</script>

<template>
  <view class="component-demo__row">
    <Md3eSplitButton v-for="variant in variants" :key="variant.value" :variant="variant.value" :label="variant.label" @tap="send">
      <template #menu>
        <Md3eMenu @action="onMenuAction">
          <Md3eMenuItem value="draft" label="保存草稿" icon="draft" />
        </Md3eMenu>
      </template>
    </Md3eSplitButton>
    <Md3eSplitButton label="禁用" disabled>
      <template #menu>
        <Md3eMenu><Md3eMenuItem value="draft" label="保存草稿" /></Md3eMenu>
      </template>
    </Md3eSplitButton>
  </view>
</template>
```

### 五档尺寸

来源：[`src/pages/split-button/index.vue`](../../../src/pages/split-button/index.vue)（「尺寸」一节）

```vue
<script setup lang="ts">
import type { ButtonSize, MenuValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eMenu, Md3eMenuItem, Md3eSplitButton } from '../../md3e'

const lastAction = ref('')
const sizes: ButtonSize[] = ['xs', 's', 'm', 'l', 'xl']

function send() {
  lastAction.value = '已发送'
}

function onMenuAction(value: MenuValue) {
  lastAction.value = value === 'schedule' ? '已设为定时发送' : '已保存草稿'
}
</script>

<template>
  <view v-for="size in sizes" :key="size" class="component-demo__size-row">
    <text class="component-demo__size-label">{{ size.toUpperCase() }}</text>
    <Md3eSplitButton variant="tonal" :size="size" label="发送" @tap="send">
      <template #menu>
        <Md3eMenu @action="onMenuAction">
          <Md3eMenuItem value="schedule" label="定时发送" icon="schedule" />
        </Md3eMenu>
      </template>
    </Md3eSplitButton>
  </view>
</template>

<style>
.component-demo__size-label {
  flex-basis: 28px;
}
</style>
```

示例页在页面级样式里把 `.component-demo__size-label` 的 `flex-basis` 覆盖为 28px。

## 主题

支持浅色与深色主题。组件自身不定义颜色，两段按钮的外观取自 `Md3eButton` 各 `variant` 在 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 中映射的 `--md3e-color-*` token；在任意容器添加 `md3e-theme--dark` 即可切换该容器内组件的主题。`--md3e-split-*` 由组件按 `size` 在根节点赋值，祖先容器上的同名声明不会生效。

## 已知限制

- 菜单依赖 `page-container`，每页同时只能展开一个；与其他 `page-container` 弹层共用这一限制。
- 不透传 `Md3eMenuTrigger` 的 `offset`、`direction`、`z-index`，也不转发 `opened` / `closed`；需要这些能力时请直接组合 `Md3eMenuTrigger`。
- `#menu` 应只放置一个 `Md3eMenu`。
- 两段按钮必须同尺寸、同外观，不支持单独设置。
