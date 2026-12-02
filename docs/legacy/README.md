# weapp-vite-wevu-template

`weapp-vite` + `wevu`（Vue SFC）最小模板。

## 使用方式

### 开发

- `pnpm dev`

- `pnpm dev --open` 可以打包并直接启动微信开发者工具

### 推荐写法

- 页面/组件优先使用 Vue `<script setup>`（编译宏）写法
- 配置使用 `<json>` 自定义块
- `weapp-vite/auto-routes` 将 `src/home/` 下的首页登记到主包，将 `src/pages/` 下的示例页登记到分包
- 进度、菜单等组件位于 `src/pages/components/`，随示例页打包。示例页统一从 `src/md3e` 导入组件。
- layout、分包、router 等验证性示例在 `e2e-apps/template-wevu-regression`

### 构建

`pnpm build`

### Web 预览与构建

- `pnpm dev:web`
- `pnpm build:web`

### 打开微信开发者工具

`pnpm open`

## md3e Button

从首页进入 Button 示例页，可以查看五种外观、五档尺寸以及按压、禁用和选中效果。主题变量在 `src/md3e/theme.css` 中，并由 `src/app.vue` 引入。给任意容器添加 `md3e-theme--dark` 可切换该容器内的组件主题。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton } from '../../md3e'

const saved = ref(false)
</script>

<template>
  <Md3eButton variant="tonal" v-model:selected="saved">
    {{ saved ? '已收藏' : '收藏' }}
  </Md3eButton>
</template>
```

| 接口 | 取值或用途 | 默认值 |
| --- | --- | --- |
| `variant` | `filled`、`tonal`、`elevated`、`outlined`、`text` | `filled` |
| `size` | `xs`、`s`、`m`、`l`、`xl` | `s` |
| `shape` | `round`、`square` | `round` |
| `disabled` | 禁止点按与状态切换 | `false` |
| `v-model:selected` | 传入布尔值可开启切换行为，适用于前四种外观 | 常规按钮 |
| `aria-label` | 自定义读屏标签 | 使用按钮内容 |
| `@tap` | 点按事件，回调参数为微信触摸事件 | |
| 默认插槽 | 按钮文案 | |
| `#icon` | 前缀图标，可用 `--md3e-button-icon-size` 跟随尺寸 | |


## md3e SplitButton

从 `src/md3e` 导入 `Md3eSplitButton`。`@tap` 监听主按钮，`#menu` 放置 `Md3eMenu`，并由菜单发出各选项的 `@action`。

```vue
<Md3eSplitButton v-model="menuOpen" label="发送" icon="send" menu-label="更多发送选项" @tap="send">
  <template #menu>
    <Md3eMenu @action="handleSendOption">
      <Md3eMenuItem value="schedule" label="定时发送" icon="schedule" />
      <Md3eMenuItem value="draft" label="保存草稿" icon="draft" />
    </Md3eMenu>
  </template>
</Md3eSplitButton>
```

- `variant` 支持 `filled`（默认）、`tonal`、`elevated` 和 `outlined`。`size` 支持 `xs` 到 `xl`，默认为 `s`。`disabled` 禁用两段按钮。
- `label` 设置主按钮文字，也可以用默认插槽提供内容。`icon` 和 `trailing-icon` 接受 Material Symbols 名称，`menu-label` 设置菜单按钮的读屏名称。
- `v-model` 控制菜单显隐，省略时可通过 `default-open` 设初始状态。菜单默认从箭头下方展开，可用 `menu-position` 和 `menu-width` 调整。`@open-change` 和 `@dismiss` 沿用 `Md3eMenuTrigger` 的事件。

## md3e Button Group

从 `src/md3e` 导入 `Md3eButtonGroup` 和 `Md3eButtonGroupItem`。每个 `Item` 使用组内唯一的字符串或数字 `value`，默认插槽放文案，`#icon` 放前缀图标。

```vue
<Md3eButtonGroup
  v-model="period"
  variant="connected"
  selection-mode="single"
  disallow-empty-selection
  aria-label="时间范围"
>
  <Md3eButtonGroupItem value="day">日</Md3eButtonGroupItem>
  <Md3eButtonGroupItem value="week">周</Md3eButtonGroupItem>
  <Md3eButtonGroupItem value="month">月</Md3eButtonGroupItem>
</Md3eButtonGroup>
```

- `variant` 默认 `standard`，按内容宽度排列。`connected` 等宽排列，选中项显示为胶囊形。
- `selection-mode` 支持 `none`、`single`、`multiple`。`v-model` 是选中值数组，单选时最多一项。省略 `v-model` 时可以用 `default-value` 设初始值。
- `disallow-empty-selection` 会阻止点按取消最后一个选中项。需要初始选中时，用 `v-model` 或 `default-value` 指定初始项。
- 组上的 `size`、`shape`、`button-variant` 和 `disabled` 会传给组内按钮。`Item` 可以指定 `variant` 或单独禁用。选择组中的 `text` 样式会使用 `filled` 切换按钮。
- `@action` 收到点按项的 `value`，`@selection-change` 收到 `{ value, selected, values }`。`Item` 还提供 `@tap`。

## md3e Icon

从 `src/md3e` 导入 `Md3eIcon` 和 `IconName`。内置参考版 Material Symbols Rounded 2.975 的全部 4,301 个名称（4,001 个不同码点）。所有图标都可离线使用，并用 `fill` 切换填充。所有图标默认使用固定的 400 字重、0 灰度和 24 光学尺寸。93 个常用字形及其别名还支持通过 `weight`、`grade` 和 `optical-size` 调节这三个轴。

```vue
<Md3eIcon name="search" :size="24" label="搜索" />
<Md3eButton variant="tonal">
  <template #icon>
    <Md3eIcon name="favorite" fill />
  </template>
  收藏
</Md3eButton>
```

独立使用时默认 24 px。在按钮的 `#icon` 插槽里，默认继承按钮的图标尺寸和颜色。图标默认对读屏隐藏，独立传达含义时可设置 `label`。

全量名称和字体由 `scripts/generate-icon-font.py` 从参考项目的 `packages/m3e-tokens/fonts` 目录生成。需要为更多名称开放其余三个轴时，可以把它们添加到脚本的 `VARIABLE_NAMES` 后重新生成。

## md3e IconButton

从 `src/md3e` 导入 `Md3eIconButton`。通过 `icon` 指定 Material Symbols 名称，并提供 `aria-label` 作为操作名称。首页的 IconButton 页面包含外观、尺寸、宽度、形状、切换、禁用和深色主题示例。

```vue
<Md3eIconButton icon="settings" aria-label="打开设置" @tap="openSettings" />
<Md3eIconButton
  v-model:selected="saved"
  icon="bookmark"
  variant="tonal"
  aria-label="收藏"
/>
<Md3eIconButton :default-selected="false" icon="favorite" aria-label="喜欢" />
```

| 接口 | 用途 | 默认值 |
| --- | --- | --- |
| `variant` | `standard`、`filled`、`tonal`、`outlined` | `standard` |
| `size` | `xs`、`s`、`m`、`l`、`xl`，可见高度分别为 32、40、56、96、136px | `s` |
| `width` | `narrow`、`default`、`wide`，由图标及两侧留白组成 | `default` |
| `shape` | `round`、`square` | `round` |
| `vibrant` | 让 standard / outlined 使用主题颜色，默认继承周围内容颜色 | `false` |
| `disabled` | 禁止点按与切换，并显示禁用样式 | `false` |
| `v-model:selected` | 布尔选中值，提供此属性即成为切换按钮 | 普通操作按钮 |
| `default-selected` | 设置独立切换按钮的初始状态，显式 `false` 也启用切换 | 普通操作按钮 |
| `selected-icon` | 选中时替换图标，默认填充原图标 | |
| `@change` | 接收用户切换后的布尔值 | |
| `@tap` | 接收微信触摸事件 | |

切换时先发出 `update:selected`，再发出 `change` 和 `tap`；受控状态以父组件传入的 `selected` 为准。圆形按钮选中后变为方形，方形按钮选中后变为圆形，按压时使用更小的圆角。尺寸和形状参考 `m3exp-web`，小程序使用 CSS 过渡呈现变化，两个方向的触控区域均至少为 48px。

默认插槽可替换内置图标，接收 `{ selected, size }`（size 为图标像素尺寸）。自定义图标可据此同步填充和尺寸。按钮统一通过 `aria-label` 提供读屏名称，切换模式还会提供 `aria-pressed`。

```vue
<Md3eIconButton v-slot="{ selected, size }" :default-selected="false" aria-label="星标">
  <Md3eIcon name="star" :fill="selected" :size="size" :weight="700" />
</Md3eIconButton>
```

## md3e BadgedBox

从 `src/md3e` 导入 `Md3eBadgedBox` 和 `Md3eBadge`。默认插槽放图标或按钮，`#badge` 放徽标。徽标显示在锚点右上角，RTL 布局中显示在左上角。

```vue
<Md3eBadgedBox>
  <Md3eIcon name="inbox" label="收件箱" />
  <template #badge>
    <Md3eBadge :count="1200" label="1200 条未读" />
  </template>
</Md3eBadgedBox>
```

`Md3eBadge` 省略 `count` 和 `text` 时显示圆点。有效 `count` 优先于 `text`，超过 `max`（默认 `999`）时显示 `999+` 或自定义上限加 `+`。`text` 适合四个字符以内的短文本。使用 `v-if` 控制徽标是否显示。可用 `label` 提供读屏文案，`label=""` 隐藏徽标的读屏文案。

## md3e Modal Bottom Sheet

从 `src/md3e` 导入 `Md3eModalBottomSheet`。微信端每页放一个实例，通过 `v-model` 控制开关，默认插槽放弹层内容。

```vue
<Md3eButton @tap="open = true">打开弹层</Md3eButton>
<Md3eModalBottomSheet v-model="open" aria-label="分享文件">
  <Md3eButton variant="text" @tap="open = false">关闭</Md3eButton>
</Md3eModalBottomSheet>
```

- 默认以半屏为高度上限，长内容可滚动。点按或上拖顶部把手可展开，展开后可下拖收起。设置 `skip-partially-expanded` 可直接展开。
- 点击遮罩、下拖或按系统返回键可关闭。`@dismiss` 接收 `scrim`、`swipe`、`back` 或 `handle`。直接修改 `v-model` 也可关闭。
- `:gestures-enabled="false"` 可禁用把手交互。`@opened` 和 `@closed` 在进入和退出动画结束时触发。

## md3e SideSheet

从 `src/md3e` 导入 `Md3eSideSheet`，用 `v-model` 绑定显隐，或用 `default-open` 设置初始状态。默认插槽放正文，`#actions` 放底部操作。

```vue
<Md3eSideSheet v-model="filtersOpen" variant="modal" headline="筛选" divider>
  <Md3eCheckbox v-model="inStock" label="有现货" />
  <template #actions>
    <Md3eButton @tap="filtersOpen = false">应用</Md3eButton>
  </template>
</Md3eSideSheet>
```

- 标准式 `standard` 是默认样式。将它放在有高度的横向 flex 容器末端，对面的主体区域可用 `flex: 1` 和 `min-width: 0` 随侧栏伸缩。
- 模态式 `modal` 从右侧滑出并显示遮罩。`dismiss-on-scrim` 控制点按遮罩关闭，默认开启。模态式与其他 `page-container` 弹层依次显示。
- `width` 以像素为单位，默认 256，最大 400。`detached` 添加 16px 外边距和全圆角。`divider` 在标准式的左缘或模态式操作区上方加分隔线。
- `@dismiss` 接收 `close-button`、`scrim`、`back` 或 `hide`。`aria-label` 和 `close-label` 可自定义读屏名称。

## md3e Card

从 `src/md3e` 导入 `Md3eCard`。`variant` 支持 `filled`（默认）、`elevated` 和 `outlined`。默认插槽放正文、图片或自定义布局，内容间距由插槽里的布局设置。

```vue
<Md3eCard variant="outlined" interactive aria-label="打开旅行计划" @action="openPlan">
  <view class="plan-summary">旅行计划</view>
  <template #actions>
    <Md3eButton variant="text" @tap="savePlan">收藏</Md3eButton>
  </template>
</Md3eCard>
```

默认是静态容器。开启 `interactive` 后，点击卡片触发 `@action`，`aria-label` 为主操作提供无障碍名称。次要控件放在 `#actions` 插槽中，可独立操作。`disabled` 只禁用卡片的主操作。

## md3e Carousel

从 `src/md3e` 导入 `Md3eCarousel` 和 `Md3eCarouselItem`。`items` 中的每条数据需要唯一的 `id`。在 `#item` 插槽内使用 `item` 和从零开始的 `index` 渲染任意内容。

```vue
<Md3eCarousel v-model="current" :items="destinations" layout="hero" aria-label="旅行目的地">
  <template #item="{ item }">
    <Md3eCarouselItem interactive :aria-label="item.title" @action="openDestination(item)">
      <view>{{ item.title }}</view>
    </Md3eCarouselItem>
  </template>
</Md3eCarousel>
```

- `layout` 支持 `multi-browse`（默认，大、中、小卡片随拖动连续变化）、`hero`（主卡靠左）、`centered-hero`（主卡居中）、`uncontained`（自由横滑）和 `full-screen`（纵向整页）。`height` 设置视口高度，默认 200 px。`item-spacing` 设置横向卡片间距，默认 8 px。`item-width` 默认 200 px，用作多卡布局的大卡首选宽度和自由横滑布局的卡片宽度。
- 可翻页布局的 `v-model` 表示当前主卡片的索引。从零开始，手势切页触发 `@change`，并更新 `v-model`。Uncontained 的滚动位置由原生滚动组件管理。
- `Md3eCarouselItem` 的默认插槽接受图片、文本和自定义布局。开启 `interactive` 让整张卡片触发 `@action`。静态项可以在插槽内放置独立操作。

## md3e Chips

从 `src/md3e` 导入 `Md3eAssistChip`、`Md3eChipSet`、`Md3eSuggestionChip`、`Md3eFilterChip`、`Md3eInputChip` 和 `Md3eInputChipGroup`。首页的 AssistChip 和 Chips 页面包含快捷操作、布局、选择、移除、禁用及深色主题示例。

四种 Chip 的可见表面高 32 px，触控区域高 48 px。图标为 18 px，InputChip 头像为 24 px。默认插槽放标签，也可以直接传 `label`；自定义内容通过 `aria-label` 提供读屏文案。

```vue
<Md3eChipSet aria-label="快捷操作">
  <Md3eAssistChip leading-icon="event" @tap="addToCalendar">添加到日历</Md3eAssistChip>
  <Md3eSuggestionChip variant="elevated" icon="chat" @tap="reply">稍后回复</Md3eSuggestionChip>
  <Md3eFilterChip v-model="saved" expressive leading-icon="bookmark">已收藏</Md3eFilterChip>
</Md3eChipSet>
```

| 组件 | 接口 |
| --- | --- |
| `Md3eChipSet` | 默认自动换行，`single-line` 使用原生横向滚动；`aria-label` 命名分组 |
| `Md3eAssistChip` | `variant="flat\|elevated"`、`leading-icon`、`trailing-icon`、`disabled`、`@tap` |
| `Md3eSuggestionChip` | `variant="flat\|elevated"`、`icon`、`disabled`、`@tap` |
| `Md3eFilterChip` | `v-model` 布尔值、`default-selected`、`variant`、`expressive`、`leading-icon`、`trailing-icon`、`disabled`、`read-only`；`@change` 接收新布尔值 |
| `Md3eInputChip` | 唯一的 `value`（字符串或数字）、`leading-icon`、`avatar` 图片地址、`avatar-text` 头像文字、`disabled`、`read-only`、`remove-label`；`@tap` 和 `@remove(value)` |
| `Md3eInputChipGroup` | `v-model` 选中值数组、`default-value`、`selection-mode="none\|single\|multiple"`、`disallow-empty-selection`、`disabled-values`、`disabled`、`read-only`、`expressive`、`removable`、`single-line` |

Assist、Suggestion 和 Filter 的 `variant` 默认 `flat`。Filter 选中后显示勾号并替换前缀图标；省略 `v-model` 时使用内部状态。`expressive` 让 Filter 和 Input 的圆角在默认 12 px、选中 16 px、按压 8 px 之间变化。Input 的 `avatar` / `avatar-text` 优先于前缀图标，图片优先于文字。

InputChipGroup 默认 `selection-mode="none"`，点击只触发 `@action(value)`。选择组的 `v-model` 使用数组，单选时最多一个值，`@selection-change` 接收 `{ value, selected, values }`。组内 InputChip 的选择状态由组控制；组上的 `expressive` 和 `removable` 可以被单项显式覆盖，组上的 `disabled` 和 `read-only` 始终生效。

```vue
<Md3eInputChipGroup
  v-model="selectedPeople"
  selection-mode="multiple"
  expressive
  removable
  aria-label="收件人"
  @remove="removePeople"
>
  <Md3eInputChip
    v-for="person in people"
    :key="person.id"
    :value="person.id"
    :label="person.name"
    :avatar-text="person.initials"
  />
</Md3eInputChipGroup>
```

组的 `@remove` 接收待移除值的数组。父组件负责过滤 `people`，并清理 `selectedPeople` 中已移除的值。移除按钮独立处理点击，不会触发标签选择；`removable` 默认关闭。`disallow-empty-selection` 阻止点击取消最后一个选中项，父组件仍可主动更新或移除它。

InputChip 也可以独立使用：`v-model` 绑定布尔值，`default-selected` 设置初始值，`removable` 显示移除按钮。小程序通过原生按钮和滚动组件处理触摸操作，表单值由绑定状态管理。

## md3e Dialog

从 `src/md3e` 导入 `Md3eAlertDialog` 和 `Md3eFullScreenDialog`。两者使用 `v-model` 控制开关，省略绑定时可用 `default-open` 设置初始状态。首页提供独立的 AlertDialog 和 FullScreenDialog 示例页。

```vue
<Md3eAlertDialog v-model="confirmOpen" headline="删除草稿？" icon="delete">
  删除后无法恢复。
  <template #dismiss-button>
    <Md3eButton variant="text" @tap="confirmOpen = false">取消</Md3eButton>
  </template>
  <template #confirm-button>
    <Md3eButton variant="text" @tap="deleteDraft">删除</Md3eButton>
  </template>
</Md3eAlertDialog>

<Md3eFullScreenDialog v-model="editorOpen" headline="新建活动">
  <Md3eTextField v-model="eventTitle" label="活动名称" />
  <template #action>
    <Md3eButton variant="text" @tap="saveEvent">保存</Md3eButton>
  </template>
</Md3eFullScreenDialog>
```

- AlertDialog 的 `headline` 是标题，`icon` 为可选图标，默认插槽是正文；纯文本正文也可以传 `supporting-text`。`#dismiss-button` 在前，`#confirm-button` 在后，窄空间内操作向上换行。面板最大宽度 560px、四周留白 24px、圆角 28px，长正文单独滚动。
- FullScreenDialog 的默认插槽是正文，`#action` 是保存等主要操作。窄屏使用 56px 标题栏，关闭按钮的读屏名称通过 `close-label` 设置。正文滚动时标题栏改变背景；宽度达到 600px 后使用居中面板，主要操作移至底部。
- 按钮插槽由页面处理，不自动提交或关闭；完成校验、保存或取消后自行修改 `v-model`。`@dismiss` 接收 `scrim`、`back` 或 `close-button`，关闭操作会先同步本地显隐并发出 `update:modelValue(false)`。直接修改绑定值不会触发 `dismiss`。
- `dismiss-on-scrim` 默认开启，可设为 `false` 禁止点击遮罩关闭。`@opened`、`@closed` 在原生进出动画完成时触发。`aria-label` 可以覆盖标题提供的读屏名称，`z-index` 默认 1000。
- 沿用项目现有 `page-container` 弹层方式及原生动画，系统返回关闭弹层。每页使用一个此类原生弹层实例；需要多种提示时复用同一实例并切换内容。全屏范围是小程序页面内容区，保留宿主导航栏；浅色及 `md3e-theme--dark` 主题均可用。

## md3e Fab / ExtendedFab

从 `src/md3e` 导入 `Md3eFab` 和 `Md3eExtendedFab`。首页的 Fab / ExtendedFab 页面包含尺寸、六种配色、按压反馈、展开收起、滚动联动和深色主题示例。

```vue
<Md3eFab icon="add" aria-label="新建文件" @tap="createFile" />

<Md3eExtendedFab
  icon="edit"
  label="撰写消息"
  color="tertiary-container"
  :is-expanded="expanded"
  @tap="composeMessage"
/>

<Md3eExtendedFab label="保存草稿" @tap="saveDraft" />
```

| 接口 | Fab | ExtendedFab |
| --- | --- | --- |
| `size` | `baseline`（默认，56px）、`medium`（80px）、`large`（96px）、`small`（40px 兼容尺寸） | `small`（默认，56px）、`medium`（80px）、`large`（96px） |
| `color` | 两者均支持 `primary-container`（默认）、`secondary-container`、`tertiary-container`、`primary`、`secondary`、`tertiary` | 同左 |
| `icon` | Material Symbols 名称，默认 `add` | 可选前缀图标，省略时显示纯文字 |
| `label` | | 必填操作文案，收起后仍作为读屏名称 |
| `aria-label` | 必填操作名称 | 可覆盖 `label` 的读屏名称 |
| `is-expanded` | | 默认 `true`，设置 `false` 时收起文字；纯文字按钮保持展开 |
| `@tap` | 两者均传出微信触摸事件 | 同左 |

图标尺寸随按钮为 24px、28px 和 36px；40px 的兼容 Fab 仍使用至少 48px 的触控区域。默认阴影对应参考版三级高度，按压时叠加内容色状态层。展开收起使用 250ms 布局过渡及 150ms 文字淡入淡出，连续切换会从当前过渡状态继续。

布局和悬浮定位由页面控制，例如在定位容器内用 `position: absolute; inset-inline-end: 16px; bottom: 16px` 放置按钮。将 `scroll-view` 的 `@scroll` 或页面滚动位置映射到 `is-expanded` 即可实现滚动收起，示例页展示了向下收起、向上展开的做法。

## md3e Divider

从 `src/md3e` 导入 `Md3eDivider`。默认显示横向分隔线，厚度为 1px，颜色跟随主题的 `outline-variant`。首页的 Divider 页面包含通栏、单侧与双侧缩进、纵向、自定义样式和深色主题示例。

```vue
<Md3eDivider />

<view style="margin-inline: 16px;">
  <Md3eDivider />
</view>

<view style="display: flex; align-items: center; gap: 16px; height: 48px;">
  <text>左侧</text>
  <Md3eDivider orientation="vertical" />
  <text>右侧</text>
</view>
```

- `orientation` 支持 `horizontal`（默认）和 `vertical`，类型为 `DividerOrientation`。横向填满可用宽度；纵向在横向 flex 容器内拉伸至行高，父容器需有内容或高度。
- 缩进和分隔线周围的间距由外层容器设置。容器上的 `--md3e-divider-thickness` 和 `--md3e-divider-color` 可分别覆盖厚度和颜色，两种方向均生效。
- 组件提供 `separator` 无障碍角色和对应方向，可用 `aria-label` 命名分隔线。没有交互和插槽。

## md3e Checkbox

从 `src/md3e` 导入 `Md3eCheckbox`。`v-model` 绑定布尔值，`@change` 接收用户切换后的新值。首页的 Checkbox 示例页包含选择状态、全选联动、错误、禁用、只读和深色主题。

```vue
<Md3eCheckbox v-model="accepted" label="同意条款" :invalid="!accepted" required />
<Md3eCheckbox
  :model-value="all"
  :indeterminate="some"
  label="全选"
  @change="toggleAll"
/>
```

- 省略 `v-model` 时通过 `default-checked` 设置初始选中状态。`default-indeterminate` 设置独立控件的初始半选状态，点击后会清除半选。
- `indeterminate` 的显示优先于选中状态，可用 `v-model:indeterminate` 控制。点击会发出 `update:indeterminate(false)`，然后更新选中值并触发 `change`；受控属性以父组件传入的值为准。
- `invalid` 使用错误颜色；`disabled` 优先使用禁用颜色并阻止交互。`read-only` 保留正常外观并阻止交互。`required` 提供无障碍必填语义。
- `label` 提供整行可点击的文本，`label-position="start"` 将标签放在起始侧。独立图形通过 `aria-label` 提供读屏名称。
- 图形采用参考项目的 18 px 方框、2 px 描边、40 px 状态层和 48 px 触控区域。勾选与半选使用小程序视图和 CSS 过渡绘制，支持现有浅色和深色主题。表单值由 `v-model` 管理。

## md3e Snackbar

从 `src/md3e` 导入 `Md3eSnackbar`。在页面放置一个实例，通过 `v-model` 打开或关闭。

```vue
<Md3eSnackbar
  v-model="showFeedback"
  message="邮件已归档"
  action-label="撤销"
  @action="undoArchive"
/>
```

- `duration` 支持 `short`（4 秒）、`long`（10 秒）和 `indefinite`（持续显示）。无操作时默认 `short`，带操作时默认 `indefinite`。页面隐藏期间暂停计时。
- `action-on-new-line` 让操作另起一行。持续显示时默认提供关闭按钮，也可用 `dismissible` 控制。`@dismiss` 收到 `timeout`、`close` 或 `action`。
- `bottom-offset` 默认 16px，并叠加设备底部安全区。可增加这个值为自定义底栏留出空间。
- 修改 `message` 或 `message-key` 会更新当前提示并重置计时。重复展示相同的提示时，可以递增 `message-key`。

## md3e Switch

从 `src/md3e` 导入 `Md3eSwitch`。`v-model` 绑定布尔值，用户切换时 `@change` 收到新值。独立使用时可用 `default-checked` 设初始值。`disabled` 禁用交互。

```vue
<Md3eSwitch
  v-model="notifications"
  label="消息通知"
  label-position="start"
  checked-icon="check"
  unchecked-icon="close"
/>
```

`checked-icon` 和 `unchecked-icon` 接受 `Md3eIcon` 的图标名称，可分别省略。标签默认显示在轨道末侧，`label-position="start"` 将它放到起始侧。只有开关图形时可用 `aria-label` 提供读屏名称。

## md3e Slider

从 `src/md3e` 导入 `Md3eSlider`，使用 `v-model` 绑定数字。首页的 Slider 页面展示连续调整、步进刻度、五档尺寸、居中轨道、图标、纵向、反向及深色主题。

```vue
<Md3eSlider v-model="volume" aria-label="音量" />
<Md3eSlider v-model="percentage" :max="100" :step="10" aria-label="百分比" />
<Md3eSlider v-model="balance" variant="centered" :min="-50" :max="50" aria-label="声道平衡" />
<Md3eSlider :default-value="0.6" size="m" icon="volume_up" aria-label="媒体音量" />
<Md3eSlider v-model="brightness" orientation="vertical" :length="240" aria-label="亮度" />
```

| 属性 | 用途 | 默认值 |
| --- | --- | --- |
| `model-value` / `v-model` | 受控数值；省略或 `null` 时由组件管理 | `null` |
| `default-value` | 独立组件的初始值 | `min` |
| `min` / `max` | 数值范围；`max <= min` 时固定在最小值 | 0 / 1 |
| `step` | 步进；省略、0 或负数为连续调整 | 0 |
| `size` | `xs`、`s`、`m`、`l`、`xl` | `xs` |
| `variant` | `standard` 或从范围中点延伸高亮的 `centered` | `standard` |
| `orientation` | `horizontal` 或最小值在底部的 `vertical` | `horizontal` |
| `direction` | `ltr` / `rtl`；控制横向滑块的增加方向 | `ltr` |
| `length` | 主轴长度，单位 px | 横向填满容器，纵向 240px |
| `icon` | 标准轨道的内嵌图标，仅 `m` / `l` / `xl` 显示 | 无 |
| `disabled` | 禁止交互并使用禁用配色 | `false` |
| `show-value` | 拖动时显示浮动数值 | `true` |
| `value-text` | 自定义浮动提示和无障碍数值文本，如 `40%` | 当前值，最多两位小数 |
| `aria-label` | 读屏名称，建议按任务设置 | 滑块 |

`update:modelValue` 和 `change` 在交互中的数值变化时触发；`change-end` 在松手且最终值与按下时不同时触发一次。事件参数均为数字。外部属性更新不触发这些事件。取消触摸、页面隐藏、禁用或卸载会结束当前手势，不发出完成事件。

步进采用参考项目的规则：`round((max - min) / step)` 等分范围，至少存在一个内部停靠点时启用吸附；不能整除范围时使用最接近的均匀间距，正好处于两个停靠点中间时选择较小值。数值始终限制在有效范围内，`NaN` 视为最小值。密集刻度会减少绘制点数，实际吸附精度不变。

轨道厚度为 16 / 24 / 40 / 56 / 96px，手柄长度为 44 / 44 / 44 / 68 / 108px；按住时手柄由 4px 变为 2px。轨道与手柄保留 6px 间隙，数值气泡位于手柄外侧 12px。组件提供 `slider` 角色、范围、当前值和方向等无障碍属性。表单值由页面中的 `v-model` 管理。

可在祖先容器设置 `--md3e-slider-length`、`--md3e-slider-active-color`、`--md3e-slider-inactive-color` 和 `--md3e-slider-handle-color` 覆盖长度及配色；`length` 属性优先于继承的长度变量。

## md3e LinearProgress / CircularProgress

从 `src/md3e` 导入 `Md3eLinearProgress`、`Md3eCircularProgress`。`value` 为 0–1 的确定进度；省略或传入 `null` 时循环加载。首页的 Progress 页面用 `Md3eSlider` 实时联动两个组件，并展示形状、粗细、边界值、配色和深色主题。

```vue
<Md3eLinearProgress :value="0.4" aria-label="下载进度" />
<Md3eLinearProgress shape="wavy" aria-label="正在加载列表" />
<Md3eCircularProgress :value="0.4" shape="wavy" aria-label="下载进度" />
<Md3eCircularProgress thickness="thick" aria-label="正在同步" />
```

| 属性 | 用途 | 默认值 |
| --- | --- | --- |
| `value` | 0–1 的进度；省略 / `null` 为不确定模式，`0` 为零进度 | `null` |
| `shape` | `flat` 直线 / 圆弧，或 `wavy` 波浪 | `flat` |
| `thickness` | `default` 4px 或 `thick` 8px | `default` |
| `amplitude` | 波浪振幅比例，0–1；按 0.05 的间隔绘制 | 自动 |
| `wave-speed` | 波浪移动速度，单位 px/s；0 或负数静止 | 每秒一个波长 |
| `reduced-motion` | 停止循环、波浪和进度过渡，保留实际数值 | `false` |
| `aria-label` | 读屏名称 | 加载中 |
| `width` | LinearProgress 宽度，px；最大为容器宽度 | 240 |
| `direction` | LinearProgress 的 `ltr` / `rtl` | `ltr` |
| `size` | CircularProgress 的正方形尺寸，px；等比缩放绘图 | 40 / 48 / 52 |

默认环形尺寸：普通 40px、波浪 48px、加粗 52px。线性普通高度为 4 / 8px，波浪容器为 10 / 14px。两种组件的进度均限制在 0–1，`NaN` 为 0；确定进度从当前位置平滑过渡，读屏数值立即反映目标百分比。波浪在进度 ≤10% 或 ≥95% 时自动收平，循环模式默认使用完整振幅。线性保留轨道间隙和末端停止圆点，环形从顶部顺时针增加。

颜色继承主题，可在祖先设置 `--md3e-progress-color`、`--md3e-progress-track-color` 和线性末端的 `--md3e-progress-stop-color`。线性自适应宽度可设置 `--md3e-linear-progress-width: 100%`，`width` 属性优先。父容器宽度变化后，可通过原生页面 resize 或更新 `width` 重新测量。

动画在页面隐藏、卸载时停止，显示后从暂停位置继续。组件提供 `progressbar` 角色；确定模式提供 0–100 范围和当前百分比，不确定模式省略数值属性。通过 `reduced-motion` 显式控制减少动态效果。

波浪由参考项目的路径离线生成矢量字体，配合原生 view 裁剪绘制，不依赖浏览器 SVG、Canvas 或动画帧 API。维护时可用 `node scripts/generate-progress.mjs ../m3exp-web [python路径]` 再生；仅生成脚本需要 Python 的 `fonttools` / `brotli`。来源和修改说明见 `src/pages/components/progress/NOTICE` 与 `LICENSE`。

## md3e LoadingIndicator

从 `src/md3e` 导入 `Md3eLoadingIndicator`。默认以七种形状循环变换，`contained` 添加圆形主题容器。首页的 LoadingIndicator 页面提供进度滑块、模式切换、尺寸、配色和深色主题示例。

```vue
<Md3eLoadingIndicator aria-label="正在加载内容" />
<Md3eLoadingIndicator contained aria-label="正在加载内容" />
<Md3eLoadingIndicator :progress="0.4" aria-label="文件上传进度" />
<Md3eLoadingIndicator contained :size="64" reduced-motion aria-label="正在加载内容" />
```

| 属性 | 用途 | 默认值 |
| --- | --- | --- |
| `contained` | 显示容器，使用 `primary-container` / `on-primary-container` | `false` |
| `progress` | 0–1 的实际进度；省略或传入 `null` 时循环加载 | `null` |
| `size` | 正方形容器尺寸，单位 px | 48 |
| `reduced-motion` | 停止循环，显示初始形状；实际进度仍随属性变化 | `false` |
| `aria-label` | 读屏名称，建议按加载任务设置 | 加载中 |

`progress` 被限制在 0–1，`NaN` 视为 0；传入 0 是实际零进度。实际进度从圆形变为 SoftBurst，同时逆时针转过 180°，不会自动循环。组件提供 `progressbar` 角色，实际进度下提供 0–100 的无障碍数值。

采用参考项目的 38 / 48 图形比例、650ms 变形间隔、弹簧形变和 4666ms 全局旋转。形状预生成为离线矢量字体，循环每段采样 20 帧，实际进度按 1% 采样，运行时约每 33ms 更新循环帧。页面隐藏和组件卸载时清理计时器，页面显示时继续。`reduced-motion` 由调用方根据用户设置传入。

在祖先容器设置 `--md3e-loading-indicator-size`、`--md3e-loading-indicator-color` 和 `--md3e-loading-indicator-container-color` 可覆盖尺寸、形状颜色和容器颜色，`size` 属性优先于继承的尺寸变量。当前提供参考项目的默认形状序列。

矢量字体及动画数据可用 `node scripts/generate-loading-indicator.mjs ../m3exp-web [python路径]` 重新生成；仅该维护脚本需要 Python 的 `fonttools` 和 `brotli`，小程序运行与常规构建不需要它们。来源及许可见 `src/pages/components/loading-indicator/NOTICE` 和 `LICENSE`。

## md3e Menu / MenuItem / MenuSection / MenuTrigger

从 `src/md3e` 导入 `Md3eMenu`、`Md3eMenuItem`、`Md3eMenuSection`、`Md3eMenuTrigger`。首页 Menu 页面展示弹出菜单、三种外观、分组、选择、禁用、长列表、RTL 和深色主题。

```vue
<Md3eMenuTrigger v-model="menuOpen" aria-label="文件操作">
  <template #trigger>
    <Md3eButton>文件操作</Md3eButton>
  </template>
  <Md3eMenu aria-label="文件操作" @action="onAction">
    <Md3eMenuSection title="文件" divider>
      <Md3eMenuItem value="edit" icon="edit" label="编辑" />
      <Md3eMenuItem value="share" icon="share" label="分享" supporting-text="发送给其他人" />
      <Md3eMenuItem value="delete" icon="delete" label="删除" disabled />
    </Md3eMenuSection>
  </Md3eMenu>
</Md3eMenuTrigger>

<!-- Menu 单独使用时就地展示；选中值统一使用 string | number 数组。 -->
<Md3eMenu v-model="sortKeys" selection-mode="single" disallow-empty-selection>
  <Md3eMenuItem value="recent" label="最近修改" checked-icon="check" />
  <Md3eMenuItem value="name" label="名称" checked-icon="check" />
</Md3eMenu>
```

| Menu 属性 | 用途 | 默认值 |
| --- | --- | --- |
| `variant` | `standard`、`vibrant` 或 `baseline` | `standard` |
| `selection-mode` | `none` 操作菜单、`single` 单选、`multiple` 多选 | `none` |
| `v-model` | 受控的选中值数组，单选最多使用第一项 | `null`，由组件管理 |
| `default-value` | 非受控模式的初始选中值数组 | `[]` |
| `disabled-values` | 禁用指定值的条目 | `[]` |
| `disallow-empty-selection` | 已有选择时，不允许取消最后一项 | `false` |
| `disabled` | 禁用所有条目 | `false` |
| `close-on-select` | 激活条目后关闭弹出菜单 | 操作 / 单选为 `true`，多选为 `false` |
| `direction` | `ltr` / `rtl`，省略时继承触发器 | `ltr` |
| `width` | 就地菜单宽度，单位 px；最大为父容器宽度 | 240；弹出时适应触发器宽度 |
| `aria-label` | 菜单读屏名称 | 菜单 |

`Menu` 的 `@action` 收到条目值；选择发生变化时依次触发 `update:modelValue` 和 `selection-change`，后者参数为 `{ value, selected, values }`。父级属性更新不会主动发出选择事件。`default-value` 只在挂载时读取，传入 `v-model` 后由父级决定选中状态。`disallow-empty-selection` 不会自动选择第一项。

`MenuItem` 必须提供唯一的 `value`，支持 `label` 或默认插槽作为标签，以及 `icon`、`checked-icon`、`supporting-text`、`trailing-icon`、`trailing-text`、`disabled`、`aria-label`。选中时 `checked-icon` 替换前导图标；没有常驻图标时，选中图标区域随选择展开或收起。尾部文字优先于尾部图标。`close-on-select` 可覆盖所属菜单的关闭策略。`@action` 收到当前值，`@tap` 收到原生触摸事件；禁用时均不触发。操作菜单、单选、多选条目分别提供 `menuitem`、`menuitemradio`、`menuitemcheckbox` 角色及对应无障碍状态。

`MenuSection` 接受 `title`、`divider`、`aria-label`，默认插槽放置条目。`divider` 在标题下方显示分隔线。Expressive 外观使用相隔 2px 的独立分组容器，首尾分组和条目有对应圆角；`baseline` 使用连续的菜单表面。

| MenuTrigger 属性 | 用途 | 默认值 |
| --- | --- | --- |
| `v-model` | 菜单开关，关闭时同步原生弹层状态 | `null` |
| `default-open` | 初始展开 | `false` |
| `position` | `below`、`above`、`start`、`end`、`left`、`right` | `below` |
| `offset` | `{ x, y }` 像素偏移，RTL 下镜像 x | `{ x: 0, y: 0 }` |
| `direction` | 锚点布局方向 `ltr` / `rtl` | `ltr` |
| `width` | 弹出菜单宽度，单位 px，受视口限制 | 240 |
| `disabled` | 禁止打开，禁用时关闭已打开的菜单 | `false` |
| `z-index` | 原生 page-container 层级 | 1100 |
| `aria-label` | 触发器名称及默认按钮文字 | 打开菜单 |

`#trigger` 放置按钮或自定义触发内容，省略时显示内置按钮；默认插槽放置一个 `Menu`。触发器在点击释放时切换，支持会阻止冒泡的 `Md3eButton` / `Md3eIconButton`。使用自定义按钮时，将同一禁用状态传给触发器和按钮。提供 `aria-haspopup` / `aria-expanded` 状态。

`@open-change` 和 `update:modelValue` 收到布尔值；`@dismiss` 收到关闭原因 `outside`、`back`、`select`、`trigger`、`disabled` 或 `hide`。`@opened` 在原生弹层进入且定位完成后触发，`@closed` 在离开后触发，页面隐藏时直接释放弹层并触发。外部修改开关只改变显示，不额外触发 `open-change` / `dismiss`。原生 `page-container` 仅在展开时挂载，关闭完成或页面隐藏时释放，避免多个触发器常驻容器导致后面的菜单无法打开。微信同页最多一个 `page-container`，调用方应避免同时以程序方式展开多个菜单或其他使用该容器的弹层。关闭后弹出内容卸载；需跨次打开保留的选择请使用 `v-model`。

菜单通过原生布局查询测量锚点、内容和视口，按参考项目候选位置依次翻转，并限制在屏幕内；长内容使用明确高度的原生纵向滚动区域。弹出表面的阴影和描边放在滚动区域外，配合浅色遮罩区分页面与弹层。页面隐藏和卸载会使未完成的查询失效。样式与定位改编自 `m3exp-web` 的 Menu 系列组件、CSS tokens 和 `packages/m3e-motion/src/menu-position.ts`（Kyra Labs / AndroidX Compose Material3，Apache-2.0）。

## md3e Radio / RadioGroup

从 `src/md3e` 导入 `Md3eRadio`、`Md3eRadioGroup`、`RadioValue` 和 `RadioOrientation`。首页 Radio / RadioGroup 页面提供互斥选择、默认值、横向排列、禁用、只读、必选错误、标签插槽和深色主题示例。

```vue
<script setup lang="ts">
import type { RadioValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eRadio, Md3eRadioGroup } from '../../md3e'

const channel = ref<RadioValue>('email')
</script>

<template>
  <Md3eRadioGroup v-model="channel" aria-label="联系渠道">
    <Md3eRadio value="email" label="电子邮件" />
    <Md3eRadio value="sms">短信</Md3eRadio>
    <Md3eRadio value="phone" label="电话（暂不可用）" disabled />
  </Md3eRadioGroup>
</template>
```

| RadioGroup 属性 | 用途 | 默认值 |
| --- | --- | --- |
| `v-model` | 受控的单个 `string \| number` 值 | `null`，由组件管理 |
| `default-value` | 非受控模式的初始值，只在挂载时读取 | `null`，无选择 |
| `orientation` | `vertical` 纵向整行、`horizontal` 横向换行 | `vertical` |
| `disabled` | 禁用整组，保留当前选择 | `false` |
| `read-only` | 禁止用户修改选择 | `false` |
| `required` | 标记必选，不会自动选择第一项 | `false` |
| `invalid` | 错误颜色及无障碍状态 | `false` |
| `aria-label` | 分组的读屏名称 | 无 |

`RadioGroup` 的 `v-model` 使用单值，不使用数组；数字 `0` 和字符串 `'0'` 是不同值。与现有组件一致，`null` 表示非受控模式；受控时可传入不匹配任何选项的值（例如所有选项均非空时传入 `''`）清空选择。用户选择新项时依次触发 `update:modelValue` 和 `change`，参数均为新值；受控显示等待父级回写。再次点击已选项不会取消选择或重复触发 `change`。外部修改值不触发选择事件，不同组各自独立。

`Radio` 必须放在 `RadioGroup` 内，`value` 必填且组内唯一。支持 `label`、`label-position="start | end"`、`disabled`、`aria-label`，默认插槽可覆盖标签内容；没有可见标签时应提供 `aria-label`。整个按钮和标签区域都能选择，单项禁用与整组禁用同时生效。`@change` 在该项引起选择变化时收到条目值，`@tap` 在可交互项点按时收到原生触摸事件；禁用或只读时均不触发。嵌套分组中的条目使用最近一层分组。

提供 `radiogroup` / `radio` 角色以及选中、禁用、只读、必选和错误状态。`required` / `invalid` 是状态和外观标记，业务方负责校验。交互适配微信原生按钮点按，不包含参考 Web 实现的 DOM 键盘导航与 HTML 表单提交。

尺寸和配色参考 `m3exp-web` 的 `RadioButton.tsx`、`radio-button.css` 及生成 tokens：20px 圆环、2px 描边、10px 可见选中圆点、40px 按压层、48px 点击区域、纵向 56px 选项行。圆点使用 CSS 缩放与弹性缓动，禁用时圆环及圆点透明度为 0.38，按钮背景保持透明；不依赖 Web 的 `@property` 或 `color-mix()`。

## md3e ShortNavigationBar / NavigationBar

从 `src/md3e` 导入 `Md3eShortNavigationBar`、`Md3eNavigationBar` 和 `NavigationDestination`。首页 Navigation Bar 页面提供双向绑定、横向布局、独立默认值、禁用、徽标、仅图标和深色主题示例。

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { ref } from 'wevu'
import { Md3eNavigationBar, Md3eShortNavigationBar } from '../../md3e'

const destination = ref<NavigationKey>('home')
const destinations: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '消息', badge: 12, badgeLabel: '12 条未读消息' },
  { key: 'person', icon: 'person', label: '我的' },
]
</script>

<template>
  <Md3eShortNavigationBar v-model="destination" :items="destinations" aria-label="主导航" />
  <Md3eNavigationBar :items="destinations" default-value="home" :safe-area="false" />
</template>
```

| 共用属性 | 用途 | 默认值 |
| --- | --- | --- |
| `items` | `NavigationDestination[]`，条目的 `key` 必须唯一 | 必填 |
| `v-model` | 受控的单个 `string \| number` 选中值 | `null`，由组件管理 |
| `default-value` | 非受控模式的初始值，只在挂载时读取 | `null`，无选择 |
| `disabled` | 禁用所有条目，保留当前选择 | `false` |
| `safe-area` | 为底部及左右安全区增加内边距 | `true` |
| `aria-label` | 导航区域的读屏名称 | `主导航` |

`ShortNavigationBar` 高 64px，额外支持 `layout="vertical | horizontal"`（默认 `vertical`）：纵向布局图标在标签上方，各项等宽；横向布局图标在标签前方，条目居中，适合较宽空间或较少目的地。`NavigationBar` 高 80px，条目等宽、间隔 8px。安全区内边距另计；放进展示卡片时可设置 `:safe-area="false"`。

每个条目包含 `key`、`icon`、`label`，可选 `selectedIcon`（选中图标）、`disabled`、`labelHidden`、`badge`、`badgeLabel` 和 `ariaLabel`。`icon` / `selectedIcon` 使用现有 Material Symbols 名称，选中时使用填充图标。隐藏可见标签后，读屏仍能读取条目名称。禁用图标和标签透明度为 0.38，原生按钮背景保持透明。

`badge` 为 `true` 或 `''` 时显示圆点，非负数字或纯数字字符串显示计数，超过 999 显示 `999+`，其他短文字原样显示；`null` / `false` / 省略表示隐藏。`badgeLabel` 默认使用可见文字，圆点默认“新通知”，传 `''` 可省略徽标读屏说明。条目读屏名称按“标签、徽标说明”顺序组合。选择不会自动清除徽标。

选择新项依次触发 `update:modelValue`、`selection-change`、`action`，参数均为条目 `key`；重复点击已选项只触发 `action`。父级更新选中值不触发这些事件；受控时显示等待父级回写。数字 `0` 和字符串 `'0'` 不同；与现有组件一致，`null` 表示非受控模式，受控时可传入不匹配条目的值清空选择。没有初始值时不自动选择第一项。

组件按正常文档流布局；业务通过 `v-model` 切换内容，或在 `@action` 中执行跳转、刷新、回到顶部等操作，并自行决定页面固定定位。提供 `navigation` 区域、原生按钮、`aria-current="page"` 和禁用状态。

尺寸与配色改编自 `m3exp-web` 的 `ShortNavigationBar.tsx`、`NavigationBar.tsx`、`NavigationItem.tsx` 及 CSS tokens：56×32px 纵向选中胶囊、40px 高横向胶囊、24px 图标、12/16px 标签，以及 `surface-container` / `secondary-container` 色板。动画使用 CSS 缩放与弹性缓动近似参考效果，支持减少动态效果的系统偏好。

## md3e WideNavigationRail / ModalWideNavigationRail / NavigationRail

从 `src/md3e` 导入 `Md3eWideNavigationRail`、`Md3eModalWideNavigationRail`、`Md3eNavigationRail`。首页 Navigation Rail 页面包含展开切换、模态覆盖、长列表、右侧展开、禁用、顶部按钮/FAB、徽标和深色主题示例。

三者复用导航栏的 `NavigationDestination[]`、单值 `v-model`、`default-value` 和 `update:modelValue` / `selection-change` / `action` 事件。新选项触发三个事件，重复点击当前项只触发 `action`；数字和字符串键严格区分。`null` 表示非受控模式，没有默认值时不自动选中第一项。条目禁用、选中图标、隐藏标签、徽标及无障碍名称与导航栏相同。

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../../md3e'
import { ref } from 'wevu'
import { Md3eIconButton, Md3eModalWideNavigationRail, Md3eWideNavigationRail } from '../../md3e'

const destination = ref<NavigationKey>('home')
const expanded = ref(false)
const modalExpanded = ref(false)
const destinations: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: '首页' },
  { key: 'mail', icon: 'mail', label: '邮件', badge: 12 },
]
</script>

<template>
  <Md3eWideNavigationRail v-model="destination" :items="destinations" :expanded="expanded">
    <template #header>
      <Md3eIconButton icon="menu" aria-label="切换导航展开状态" @tap="expanded = !expanded" />
    </template>
  </Md3eWideNavigationRail>
  <Md3eModalWideNavigationRail v-model="destination" v-model:expanded="modalExpanded" :items="destinations" close-on-select>
    <template #header>
      <Md3eIconButton icon="menu" aria-label="切换导航菜单" @tap="modalExpanded = !modalExpanded" />
    </template>
  </Md3eModalWideNavigationRail>
</template>
```

| 属性 | 用途 | 默认值 |
| --- | --- | --- |
| `items` / `v-model` / `default-value` | 导航条目与当前目的地 | 同导航栏 |
| `disabled` | 禁用所有目的地；模态组件同时关闭弹层 | `false` |
| `safe-area` | 为顶部、底部及起始侧安全区预留空间 | `true` |
| `direction` | `ltr` / `rtl`，模态从左侧/右侧出现 | `ltr` |
| `aria-label` | 导航区域读屏名称 | `主导航` |
| `expanded` | WideNavigationRail 的展开状态；模态可用 `v-model:expanded` | 普通 `false`；模态 `null`，由组件管理 |
| `expanded-width` | 两种宽轨道展开时的宽度，限制在 220–360px | `220` |

`#header` 插槽放置顶部菜单按钮、FAB 等内容；没有插槽时不保留标题区间距。`NavigationRail` 始终为 80px 宽，图标在标签上方；`WideNavigationRail` 收起为 96px，顶部留白 44px，条目间隔 4px；展开后图标位于标签前方，胶囊高 56px、间隔为 0。为适配小程序布局，展开宽度由 `expanded-width` 明确控制，过长标签省略；可以自行设置该属性响应窗口大小。普通轨道按文档流布局，业务决定高度、固定位置及内容滚动方式。

模态组件额外支持：

| 属性 | 用途 | 默认值 |
| --- | --- | --- |
| `default-expanded` | 非受控模式的初始展开状态，只在挂载时读取 | `false` |
| `hide-on-collapse` | 收起时隐藏侧栏且不占宽度 | `false` |
| `dismiss-on-scrim` | 允许点击遮罩关闭 | `true` |
| `close-on-select` | 点按任意可用目的地后请求关闭，包含重复点按 | `false` |
| `z-index` | 原生弹层层级 | `1000` |
| `dialog-label` | 模态窗口读屏名称 | `导航菜单` |

模态展开使用条件挂载的原生 `page-container`、0.32 透明度遮罩和全高滚动区域；收起时释放原生弹层宿主，多个收起的实例不会抢占该宿主。默认保留收起侧栏的位置，`hide-on-collapse` 则完全隐藏。顶部插槽随当前侧栏渲染，选中状态在收起与模态之间保留。

关闭请求依次发出 `update:expanded(false)`、`expanded-change(false)` 和 `dismiss(reason)`；原因包含 `scrim`、`back`、`selection`、`disabled`、`hide`。非受控模式自行关闭，受控模式的遮罩/选择关闭等待父级回写；系统返回、整组禁用和页面隐藏会立即关闭原生宿主并通知父级。外部直接修改 `expanded` 不发出请求事件。`opened` / `closed` 对应原生进入/离开完成；页面隐藏立即释放宿主。`hide-on-collapse` 且没有顶部侧栏时，应由页面上的外部按钮控制 `expanded`。

布局、尺寸、配色参考 `m3exp-web` 的 WideNavigationRail / ModalWideNavigationRail / NavigationRail、`wide-navigation-rail.css`、`navigation-rail.css` 及生成 tokens（Kyra Labs / AndroidX Compose Material3，Apache-2.0）。使用 `surface` 侧栏、`surface-container` 模态表面、16px 模态圆角和 56×32px 纵向胶囊；仅图标条目使用 56px 圆形指示器。展开宽度使用 CSS 弹性缓动，模态使用原生滑入/滑出；动画不依赖 Web 的逐帧布局、DOM 焦点或 Popover API。

生产构建启用 JavaScript 压缩，以将持续增加的组件展示页控制在微信主包体积限制内。显式设置 `build.cssMinify: false`，避免 CSS 压缩将逻辑定位属性转换为微信 WXSS 无法编译的 `:lang()` / `:is()` 选择器。

## md3e SegmentedButton

从 `src/md3e` 导入 `Md3eSegmentedButton`、`Md3eSingleChoiceSegmentedButtonRow` 和 `Md3eMultiChoiceSegmentedButtonRow`。按钮必须置于其中一种分组内；首页的 SegmentedButton 入口展示单选、多选、默认值、禁用、只读、RTL 和深色主题。

```vue
<Md3eSingleChoiceSegmentedButtonRow v-model="range" aria-label="时间范围">
  <Md3eSegmentedButton value="day" label="日" />
  <Md3eSegmentedButton value="week" label="周" />
  <Md3eSegmentedButton value="month" label="月" />
</Md3eSingleChoiceSegmentedButtonRow>

<Md3eMultiChoiceSegmentedButtonRow v-model="filters" aria-label="筛选">
  <Md3eSegmentedButton value="favorites" label="收藏" icon="star" />
  <Md3eSegmentedButton value="saved" label="已存" icon="bookmark" />
</Md3eMultiChoiceSegmentedButtonRow>
```

| 组件 | 属性与事件 |
| --- | --- |
| 单选行 | `v-model` / `default-value` 为 `string \| number`；已选按钮再次点按保持选中。`required` 提供必选语义，实际校验由调用方处理。 |
| 多选行 | `v-model` / `default-value` 为 `(string \| number)[]`；允许全部取消，重复值去重且不修改传入数组。 |
| 两种分组 | `disabled`、`read-only`、`aria-label`、`direction="ltr\|rtl"`（默认 `ltr`）；`change` 接收更新后的值，同时发出 `update:modelValue`。 |
| 按钮 | 必传 `value`，支持 `label`、`icon`、`disabled`、`aria-label`；默认插槽替换标签，`#icon` 替换未选中图标（默认 18px）。 |
| 按钮事件 | `change` 接收这次请求的选中状态（布尔值），`tap` 接收原生点击事件；再次点击单选已选项只发出 `tap`。 |

不传 `v-model`（或值为 `null`）时使用内部状态，`default-value` 只在挂载时读取。受控模式等待父级回写后更新外观；外部修改值不发出变更事件。单选需要从外部清空时，可写入不匹配任何按钮的值，例如 `''`；多选写入 `[]`。数字 `0` 与字符串 `'0'` 是不同选项。禁用、只读均阻止点击产生的选择和按钮事件，外部仍可更新值。

布局和配色参考 `m3exp-web` 的 SegmentedButton、单选/多选行、`segmented-button.css` 及生成 tokens（Kyra Labs / AndroidX Compose Material3，Apache-2.0）：40px 表面、48px 点击区域、等宽分段、1px 重叠描边、18px 图标、选中 `secondary-container` 和禁用内容/描边的 0.38/0.12 透明度。小程序使用显式状态类与原生按钮事件，勾号和标签采用 CSS 过渡。

## 文档地址

0. `weapp-vite`: https://vite.weapp.dev/
1. `wevu`: https://vite.weapp.dev/wevu/

## md3e TextField

从 `src/md3e` 导入 `Md3eTextField`。通过 `v-model` 双向绑定字符串，或使用 `default-value` 设置组件的初始值。首页的 TextField 示例页展示了两种外观和常用输入状态。

```vue
<Md3eTextField
  v-model="bio"
  variant="outlined"
  label="个人简介"
  supporting-text="向大家介绍自己"
  :max-length="120"
  multiline
/>
```

- `variant` 默认 `filled`，也可选 `outlined`。填充式的标签默认在容器内部浮动，描边式默认浮到顶部描边的缺口。设置 `label-position="above"` 可让标签始终位于容器上方。
- `supporting-text` 显示说明，`error` 由调用方控制错误样式，`error-message` 可在错误状态替换说明。`required` 显示必填标记，校验由调用方处理。
- `leading-icon`、`trailing-icon` 接受 Material Symbols 名称。`prefix`、`suffix` 和 `placeholder` 在标签浮起时显示。没有内部标签时也会显示。
- `multiline` 使用自动增高的原生多行输入。设置 `max-length` 会限制长度并显示计数。`disabled` 禁止编辑。
- 单行的 `type` 支持 `text`、`number`、`digit`、`idcard`、`password`。`@input` 和 `@confirm` 收到字符串，`@focus` 和 `@blur` 分别在获焦和失焦时触发。

## md3e Tabs

从 `src/md3e` 导入 `Md3eTabs`、`Md3eTab`、`Md3eTabPanel`。将标签放到 `#tabs`，面板放到默认插槽。每个标签使用唯一的 `value`，对应面板使用相同的值。

```vue
<Md3eTabs v-model="currentTab" aria-label="旅行">
  <template #tabs>
    <Md3eTab value="flights" label="航班" icon="flight" />
    <Md3eTab value="trips" label="行程" icon="luggage" :badge="3" />
  </template>
  <Md3eTabPanel value="flights"><text>暂无即将出发的航班。</text></Md3eTabPanel>
  <Md3eTabPanel value="trips"><text>已规划三段行程。</text></Md3eTabPanel>
</Md3eTabs>
```

- `Tabs` 支持 `variant="primary"`（默认，指示条与标签内容对齐）和 `variant="secondary"`（指示条占满标签宽度）。`scrollable` 开启横向滚动。`icon-position="leading"` 让图标排在文字前，默认排在文字上方。
- `v-model`、`default-value` 和 `value` 支持字符串或数字。省略 `v-model` 或传入 `null` 时，组件使用可用的 `default-value` 或第一个未禁用的标签。点击其他可用标签时依次触发 `update:modelValue` 和 `change`，参数为新标签的值。
- `Tab` 可通过 `label` 或默认插槽提供文字。纯图标标签可以用 `aria-label` 命名。`badge` 接受 `true`（圆点）、数字（计数）或文本。`disabled` 可用于单个标签或整组。
- 切换时只显示选中面板。其余面板保持挂载，保留已有状态。

## md3e Tooltip

从 `src/md3e` 导入 `Md3eTooltipTrigger`、`Md3ePlainTooltip` 和 `Md3eRichTooltip`。`#trigger` 插槽放触发控件，默认插槽放一个提示组件。

```vue
<Md3eTooltipTrigger trigger="tap" position="below">
  <template #trigger><Md3eButton>权限说明</Md3eButton></template>
  <Md3eRichTooltip subhead="管理权限" action-label="申请访问" caret @action="requestAccess">
    访问共享文件前，请先向管理员申请权限。
  </Md3eRichTooltip>
</Md3eTooltipTrigger>
```

- 默认长按显示，定位完成后 1500ms 自动关闭。可用 `duration` 修改毫秒数，用 `persistent` 保持显示。`trigger="tap"` 时点击打开，再点锚点或外部关闭。
- `position` 支持 `above`、`below`、`left`、`right`、`start` 和 `end`，默认为 `above`。`direction="rtl"` 会反转 `start` 和 `end`。空间不足时提示自动换边。
- 显隐支持 `v-model`、`default-open` 和 `disabled`。触发后发出 `open-change`，关闭时可通过 `dismiss` 获取原因。
- 两种提示都支持 `text`、默认插槽和 `caret`。丰富提示还支持 `subhead` 和 `action-label`。点击操作按钮发出 `action` 并关闭提示。

## md3e TopAppBar

从 `src/md3e` 导入 `Md3eTopAppBar`。`#navigation` 放导航按钮，`#actions` 放尾部操作。

```vue
<Md3eTopAppBar variant="large-flexible" title="收件箱" subtitle="8 条消息"
  scroll-behavior="exit-until-collapsed" :scroll-top="scrollTop">
  <template #navigation><Md3eIconButton icon="arrow_back" aria-label="返回" @tap="goBack" /></template>
  <template #actions><Md3eIconButton icon="search" aria-label="搜索" @tap="openSearch" /></template>
</Md3eTopAppBar>
```

- `variant` 支持 `small`（默认）、`center-aligned`、`medium-flexible`、`large-flexible` 和 `two-rows`。双行变体可用 `expanded-title` 与 `expanded-subtitle` 单独设置展开后的内容。
- 从页面滚动事件或 `scroll-view` 的 `@scroll` 取得 `scrollTop`，并传给 `scroll-top`。`pinned` 只改变底色，`enter-always` 在回滚时立即展开，`exit-until-collapsed` 在回到顶部时恢复为完整高度。双行变体折叠时保留顶部操作行。
- `sticky` 让组件吸附在滚动容器顶部。也可把它放在独立的 `scroll-view` 上方。应用栏默认在小程序页面内容区内使用。

## md3e FabMenu

从 `src/md3e` 导入 `Md3eFabMenu`。通过 `items` 传入带唯一 `key` 的操作项。每项包含 `label`，也可以添加 `icon` 或设置 `disabled`。

```vue
<Md3eFabMenu v-model="open" :items="actions" aria-label="新建" fixed @select="handleAction" />
```

- `v-model` 控制显隐，也可以用 `default-open` 指定初始状态。点击关闭按钮、菜单外部或可用选项都会收起菜单。`select` 接收完整的选项对象，`dismiss` 接收关闭原因。
- `size` 支持 `baseline`、`medium` 和 `large`，对应关闭前的 FAB 尺寸。`color` 支持 `primary`、`secondary` 和 `tertiary`。`align` 支持 `start`、`center` 和 `end`，默认为 `end`。
- 默认随布局放置，添加 `fixed` 后固定在页面底部，并可用 `bottom-offset` 调整距离。`scrim` 默认显示半透明遮罩，设为 `false` 时仍可点外部收起。


## md3e DatePicker / DatePickerDialog

从 `src/md3e` 导入 `Md3eDatePicker` 和 `Md3eDatePickerDialog`。日期使用 `YYYY-MM-DD` 字符串，空字符串表示未选择。

```vue
<Md3eDatePicker v-model="date" min-date="2026-01-01" max-date="2027-12-31" />
<Md3eDatePickerDialog v-model="open" v-model:date="confirmedDate" @confirm="onConfirm" />
```

- `DatePicker` 支持按月浏览、快速选年和手动输入。`default-mode="input"` 以输入模式打开，`disabled-dates` 接受禁用日期数组。可通过 `first-day-of-week` 指定每周起始日（`0` 为周日，默认 `1` 为周一）。
- `DatePickerDialog` 用 `v-model` 控制显隐，用 `v-model:date` 绑定已确认的日期。选中日期后，点击「确定」会写入日期并触发 `confirm`。取消、点击遮罩或系统返回会丢弃本次修改，并通过 `dismiss` 返回关闭原因。


## md3e TimePicker / TimeInput / TimePickerDialog

从 `src/md3e` 导入 `Md3eTimePicker`、`Md3eTimeInput` 和 `Md3eTimePickerDialog`。绑定值统一使用 24 小时制 `HH:mm` 字符串。默认显示 24 小时制，设置 `:is24-hour="false"` 可显示 12 小时制和上午/下午。

```vue
<Md3eTimePicker v-model="time" />
<Md3eTimeInput v-model="time" :is24-hour="false" />
<Md3eTimePickerDialog v-model="open" v-model:time="confirmedTime" @confirm="onConfirm" />
```

- `TimePicker` 支持点选和拖动，选完小时后默认切到分钟。点选分钟按 5 分钟刻度吸附，拖动可精确到 1 分钟。
- `TimeInput` 在小时和分钟都有效时更新绑定值，并通过 `validity-change` 通知输入有效性。
- `TimePickerDialog` 用 `v-model` 绑定显隐，用 `v-model:time` 绑定已确认时间。支持 `default-mode="input"`。点击「确定」会提交时间，取消、点击遮罩和系统返回会丢弃修改。


## md3e PullToRefresh

从 `src/md3e` 导入 `Md3ePullToRefresh`。将列表放进默认插槽，用 `v-model` 绑定刷新状态。用户触发刷新时组件会将状态设为 `true` 并发出 `refresh` 事件。请求结束后在 `finally` 里将状态设为 `false`，让指示器收起。

```vue
<Md3ePullToRefresh v-model="refreshing" :height="320" @refresh="reload">
  <view v-for="item in items" :key="item.id">{{ item.title }}</view>
</Md3ePullToRefresh>
```

- `height` 接受像素数值或 CSS 高度字符串，默认 `320px`。`threshold` 用于调整触发距离，默认为 `80px`。
- `indicator="loading-indicator"` 使用形变指示器，`disabled` 禁用下拉手势。
- 通过按钮刷新时，可调用同一个请求函数，并自行设置 `refreshing` 来显示和关闭指示器。
