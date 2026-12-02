---
family: tabs
title: Tabs 标签页
components:
  - name: Md3eTabs
    source: src/md3e/tabs/Tabs.vue
  - name: Md3eTab
    source: src/md3e/tabs/Tab.vue
  - name: Md3eTabPanel
    source: src/md3e/tabs/TabPanel.vue
demo: src/pages/tabs/index.vue
screenshot: docs/images/components/tabs.png
pageContainer: false
---

# Tabs 标签页

> 在同一页面内切换一组相关内容：`Md3eTabs` 提供标签栏与选中状态，`Md3eTab` 是单个标签，`Md3eTabPanel` 是与标签 `value` 对应的内容面板。

## 用途

用于把同一主题下的多组内容并排组织。支持主标签（`primary`，指示条与标签内容对齐）与次标签（`secondary`，指示条占满标签宽度）；标签可带图标、徽标，可单独或整组禁用；标签较多时开启 `scrollable` 横向滚动。面板通过 `v-show` 切换，未选中的面板保持挂载并保留内部状态。

## 导入

```vue
<script setup lang="ts">
import type { TabIconPosition, TabsVariant, TabValue } from '../../md3e'
import { Md3eTab, Md3eTabPanel, Md3eTabs } from '../../md3e'
</script>
```

类型定义于 [`src/md3e/tabs/types.ts`](../../../src/md3e/tabs/types.ts)：

- `TabValue = string | number`
- `TabsVariant = 'primary' | 'secondary'`
- `TabIconPosition = 'top' | 'leading'`

## 组件一览

| 组件           | 源文件                                                              | 说明                                                                          |
| -------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `Md3eTabs`     | [`src/md3e/tabs/Tabs.vue`](../../../src/md3e/tabs/Tabs.vue)         | 公开组件。标签栏容器，承载 `#tabs` 插槽（标签）与默认插槽（面板），管理选中值 |
| `Md3eTab`      | [`src/md3e/tabs/Tab.vue`](../../../src/md3e/tabs/Tab.vue)           | 公开组件。单个标签，必须放在 `Md3eTabs` 的 `#tabs` 插槽内                     |
| `Md3eTabPanel` | [`src/md3e/tabs/TabPanel.vue`](../../../src/md3e/tabs/TabPanel.vue) | 公开组件。内容面板，必须放在 `Md3eTabs` 的默认插槽内                          |

辅助模块：[`context.ts`](../../../src/md3e/tabs/context.ts) 定义注入键 `tabsContextKey` 与 `TabsContext` / `TabRegistration` 接口；样式位于 [`tabs.css`](../../../src/md3e/tabs/tabs.css) 与 [`tab.css`](../../../src/md3e/tabs/tab.css)。`Md3eTab` 内部使用 `Md3eIcon` 与 `Md3eBadge` 渲染图标和徽标。`Md3eTab` / `Md3eTabPanel` 通过 `inject` 读取父级 `Md3eTabs`，中间可以隔其他组件，但不能脱离 `Md3eTabs` 单独使用（脱离时标签不可点击且始终未选中，面板始终隐藏）。

## API

### Md3eTabs

#### Props

| 属性           | 类型               | 默认值      | 说明                                                                                                                                      |
| -------------- | ------------------ | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue`   | `TabValue \| null` | `null`      | 受控的选中标签值。`null` 表示非受控，由组件管理选中状态                                                                                   |
| `defaultValue` | `TabValue \| null` | `null`      | 非受控模式的初始选中值，只在挂载时读取。指向不存在或已禁用的标签时，回退到第一个未禁用的标签                                              |
| `variant`      | `TabsVariant`      | `'primary'` | `primary`：指示条与标签内容对齐，选中颜色为 `--md3e-color-primary`；`secondary`：指示条占满标签宽度，选中颜色为 `--md3e-color-on-surface` |
| `iconPosition` | `TabIconPosition`  | `'top'`     | `top`：图标排在文字上方（带图标与文字的标签最小高度 72px）；`leading`：图标排在文字前（单行省略）                                         |
| `scrollable`   | `boolean`          | —           | 开启标签栏横向滚动（标签最小宽度 90px，行两侧留白 52px）。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`             |
| `disabled`     | `boolean`          | —           | 禁用整组标签，优先于单个标签的 `disabled`。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                            |
| `ariaLabel`    | `string`           | —           | 标签栏（`tablist` 角色）的读屏名称。未传入时为 `undefined`，不输出 `aria-label`                                                           |

#### Emits

| 事件                | 参数                | 触发时机                                   |
| ------------------- | ------------------- | ------------------------------------------ |
| `update:modelValue` | `(value: TabValue)` | 用户点击可用且未选中的标签后               |
| `change`            | `(value: TabValue)` | 紧随 `update:modelValue`，参数为新标签的值 |

#### Slots

| 插槽      | 作用域参数 | 说明                |
| --------- | ---------- | ------------------- |
| `tabs`    | —          | 放置 `Md3eTab`      |
| `default` | —          | 放置 `Md3eTabPanel` |

#### CSS 变量与尺寸

| 变量                           | 作用                  | 默认值 / 说明  |
| ------------------------------ | --------------------- | -------------- |
| `--md3e-color-surface`         | 标签栏背景            | 取自主题 token |
| `--md3e-color-outline-variant` | 标签栏底部 1px 分隔线 | 取自主题 token |

- 标签栏行（`.md3e-tabs__row`）最小高度 48px，`display: flex`，子项等比拉伸；`scrollable` 时改为 `inline-flex`、`min-width: 100%`、`padding: 0 52px`。
- `scrollable` 由原生 `scroll-view` 的 `scroll-x` 实现，滚动条隐藏（`show-scrollbar="false"`）。

### Md3eTab

#### Props

| 属性        | 类型                                  | 默认值    | 说明                                                                                                                  |
| ----------- | ------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------- |
| `value`     | `TabValue`                            | —（必填） | 标签值，同一组内唯一，与对应 `Md3eTabPanel` 的 `value` 相同                                                           |
| `label`     | `string`                              | —         | 标签文字；提供默认插槽时以插槽内容为准。未传入时为 `undefined`                                                        |
| `icon`      | `IconName`                            | —         | Material Symbols 图标名，24px，选中时填充。未传入时为 `undefined`                                                     |
| `badge`     | `boolean \| number \| string \| null` | `null`    | `true` 显示圆点，数字显示计数（超过 `Md3eBadge` 默认上限 999 时显示 `999+`），字符串显示文本；`null` / `false` 不显示 |
| `disabled`  | `boolean`                             | —         | 禁用单个标签。未在 `withDefaults` 中设置，未传入时为 `undefined`，提供即为 `true`                                     |
| `ariaLabel` | `string`                              | —         | 读屏名称，默认取 `label`；纯图标标签应提供。未传入时为 `undefined`                                                    |

#### Emits

无。

#### Slots

| 插槽      | 作用域参数 | 说明                         |
| --------- | ---------- | ---------------------------- |
| `default` | —          | 自定义标签文字，替代 `label` |

#### CSS 变量与尺寸

| 变量                              | 作用                                      | 默认值 / 说明                                                                                         |
| --------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `--md3e-tab-selected-color`       | 选中标签的文字与图标颜色                  | 由组件在标签根节点赋值：`primary` 为 `--md3e-color-primary`，`secondary` 为 `--md3e-color-on-surface` |
| `--md3e-color-primary`            | 选中指示条颜色（两种 `variant` 均使用）   | 取自主题 token                                                                                        |
| `--md3e-color-on-surface-variant` | 未选中标签的文字与图标颜色                | 取自主题 token                                                                                        |
| `--md3e-color-on-surface`         | 禁用标签的文字颜色（内容整体透明度 0.38） | 取自主题 token                                                                                        |

- 标签基于原生 `button`（`size="mini"`），`flex: 1 1 0`，最小高度 48px，内边距 `0 16px`，字号 14px / 行高 20px / 字重 500；带图标与文字且 `iconPosition="top"` 时最小高度 72px；`scrollable` 时 `flex: none`、最小宽度 90px。
- 标签文字默认最多两行（`-webkit-line-clamp: 2`）；`leading` 或 `scrollable` 时单行省略。
- 指示条高 3px、顶部圆角 3px；`primary` 宽度为标签内容宽度（最小 24px），`secondary` 占满标签宽度。
- 徽标定位在图标或文字的右上角（`top: -4px; left: calc(100% - 6px)`）。
- 动效：文字颜色 160ms；指示条透明度 140ms、缩放 240ms（`cubic-bezier(0.2, 0, 0, 1)`）；按压状态层 45ms；`prefers-reduced-motion` 下关闭过渡。

### Md3eTabPanel

#### Props

| 属性        | 类型       | 默认值    | 说明                                                      |
| ----------- | ---------- | --------- | --------------------------------------------------------- |
| `value`     | `TabValue` | —（必填） | 面板值，与对应 `Md3eTab` 的 `value` 相同                  |
| `ariaLabel` | `string`   | —         | 面板（`tabpanel` 角色）的读屏名称。未传入时为 `undefined` |

#### Emits

无。

#### Slots

| 插槽      | 作用域参数 | 说明     |
| --------- | ---------- | -------- |
| `default` | —          | 面板内容 |

#### CSS 变量与尺寸

无样式文件，不定义 CSS 变量；面板为普通 `view`，尺寸由内容决定。

## 行为与约束

- 受控 / 非受控：`modelValue` 为 `null`（默认）时非受控，组件用 `defaultValue` 初始化内部值并在点击时更新；`modelValue` 非 `null` 时受控，点击只发出事件，显示跟随父级回写。受控模式下 `modelValue` 不做校验：指向禁用或不存在的标签时，没有标签显示为选中。
- 选中值解析（非受控）：在未禁用的标签中查找等于内部值的标签，找不到则取第一个未禁用的标签；所有标签都禁用时选中值为 `null`。
- 事件顺序：点击可用且未选中的标签 → `update:modelValue` → `change`。点击已选中、单个禁用或整组禁用的标签不触发任何事件。
- 面板：`Md3eTabPanel` 使用 `v-show` 切换，切换时只显示选中面板；其余面板保持挂载，保留已有状态。
- 徽标位置：有图标且（图标在文字上方，或没有文字）时徽标挂在图标上，否则挂在文字上。
- 无障碍：标签栏 `aria-role="tablist"`，`aria-label` 取 `Md3eTabs` 的 `ariaLabel`；标签 `aria-role="tab"`，`aria-label` 取 `ariaLabel`，否则取 `label`（默认插槽不参与读屏名称），并输出 `aria-selected` 与（禁用时）`aria-disabled`；面板 `aria-role="tabpanel"`，`aria-label` 取 `ariaLabel`。
- 平台限制：三个组件均启用 `virtualHost`，`Md3eTabs` 另启用 `multipleSlots`；不使用 `page-container`。标签触控区域最小高度 48px（图标在上时 72px）。按压反馈通过 105ms 的内部按压状态与 `hover-class` 共同实现，页面隐藏（`onHide`）时清除。

## 示例（摘自示例页）

### 主标签：受控选中、图标与徽标

来源：[`src/pages/tabs/index.vue`](../../../src/pages/tabs/index.vue)（「主标签」一节）

```vue
<script setup lang="ts">
import type { TabValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eTab, Md3eTabPanel, Md3eTabs } from '../../md3e'

const travel = ref<TabValue>('flights')
const tripNotes = ref(0)
</script>

<template>
  <Md3eTabs v-model="travel" aria-label="旅行">
    <template #tabs>
      <Md3eTab value="flights" label="航班" icon="flight" />
      <Md3eTab value="trips" label="行程" icon="luggage" :badge="3" />
      <Md3eTab value="explore" label="探索" icon="explore" />
    </template>
    <Md3eTabPanel value="flights"><view class="tabs-demo__panel">暂时没有即将出发的航班。</view></Md3eTabPanel>
    <Md3eTabPanel value="trips">
      <view class="tabs-demo__panel">
        <text>已规划三段行程，已添加 {{ tripNotes }} 条备注。</text>
        <Md3eButton variant="text" @tap="tripNotes++">添加备注</Md3eButton>
      </view>
    </Md3eTabPanel>
    <Md3eTabPanel value="explore"><view class="tabs-demo__panel">发现适合下一次旅行的目的地。</view></Md3eTabPanel>
  </Md3eTabs>
  <Md3eButton variant="text" @tap="travel = 'trips'">切换到行程</Md3eButton>
</template>

<style>
.tabs-demo__panel {
  padding: 12px 8px;
  font-size: 14px;
  line-height: 22px;
}
</style>
```

`tabs-demo__panel` 是示例页的私有样式类。在「行程」面板内点击「添加备注」后切到其他标签再切回，计数保留。

### 次标签：非受控与单个标签禁用

来源：[`src/pages/tabs/index.vue`](../../../src/pages/tabs/index.vue)（「次标签」一节）

```vue
<script setup lang="ts">
import { Md3eTab, Md3eTabPanel, Md3eTabs } from '../../md3e'
</script>

<template>
  <Md3eTabs variant="secondary" aria-label="行程详情">
    <template #tabs>
      <Md3eTab value="overview">总览</Md3eTab>
      <Md3eTab value="schedule" label="日程" />
      <Md3eTab value="tickets" label="门票" disabled />
    </template>
    <Md3eTabPanel value="overview"><view class="tabs-demo__panel">在山间度过五天。</view></Md3eTabPanel>
    <Md3eTabPanel value="schedule"><view class="tabs-demo__panel">第一天抵达后入住营地。</view></Md3eTabPanel>
    <Md3eTabPanel value="tickets"><view class="tabs-demo__panel">门票尚未开售。</view></Md3eTabPanel>
  </Md3eTabs>
</template>
```

未绑定 `v-model` 时默认选中第一个未禁用的标签「总览」；第一个标签用默认插槽提供文字。

### 横向滚动、图标前置与深色主题

来源：[`src/pages/tabs/index.vue`](../../../src/pages/tabs/index.vue)（「横向滚动」一节）

```vue
<script setup lang="ts">
import { Md3eTab, Md3eTabPanel, Md3eTabs } from '../../md3e'

const library = [
  { value: 'all', label: '全部', icon: 'apps', description: '查看媒体库中的所有文件。' },
  { value: 'photos', label: '照片', icon: 'photo', description: '查看已保存的照片。' },
  { value: 'videos', label: '视频', icon: 'movie', description: '查看已保存的视频。' },
  { value: 'music', label: '音乐', icon: 'music_note', description: '查看下载的音乐。' },
  { value: 'books', label: '书籍', icon: 'menu_book', description: '查看加入书架的书籍。' },
  { value: 'files', label: '文档', icon: 'description', description: '查看已下载的文档。' },
] as const
</script>

<template>
  <view class="md3e-theme--dark tabs-demo__dark">
    <Md3eTabs scrollable default-value="photos" icon-position="leading" aria-label="媒体库">
      <template #tabs>
        <Md3eTab v-for="item in library" :key="item.value" :value="item.value" :label="item.label" :icon="item.icon" />
      </template>
      <Md3eTabPanel v-for="item in library" :key="item.value" :value="item.value">
        <view class="tabs-demo__panel">{{ item.description }}</view>
      </Md3eTabPanel>
    </Md3eTabs>
  </view>
</template>

<style>
.tabs-demo__panel {
  padding: 12px 8px;
  font-size: 14px;
  line-height: 22px;
}

.tabs-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
```

## 主题

支持浅色与深色主题。所有颜色取自 [`src/md3e/theme.css`](../../../src/md3e/theme.css) 定义的 `--md3e-color-*` token（由 `src/app.vue` 全局引入）；在任意容器添加 `md3e-theme--dark` 即可切换该容器内组件的主题，示例页的「横向滚动」一节即这样做。`--md3e-tab-selected-color` 由组件在标签根节点按 `variant` 赋值，祖先容器上的同名声明不会生效；需要自定义时，请用更高优先级的选择器作用于 `.md3e-tab` 根节点。

## 已知限制

- 不支持滑动切换面板，也不支持键盘方向键在标签间移动。
- 指示条属于各自的标签，切换时做缩放过渡，没有跨标签滑动的共享指示条。
- `scrollable` 不提供选中标签自动滚动到可视区域的逻辑。
- 未选中的面板始终挂载，面板内容较重时需自行做懒加载（例如用 `v-if` 包裹内容）。
