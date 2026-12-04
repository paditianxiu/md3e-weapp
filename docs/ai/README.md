# md3e-weapp AI 文档

本目录是 md3e-weapp 的 AI 文档体系：说明有哪些组件、每个组件怎么用，并按现有示例页给出可直接使用的代码。
入口就是本文件。组件的每个属性、事件、插槽与 CSS 变量都以源码为准，文档只是源码的结构化说明。

在已有的 weapp-vite + wevu 项目中，可安装 `@md3e/ui`。安装步骤、宿主配置和迁移方式见 [接入指南](../../apps/site/guide/getting-started.md)。

## 阅读顺序

1. 本文件：了解文档体系、通用约定与组件索引。
2. 要**使用**某个组件：读 [`components/<family>.md`](./components/) 的「导入」「示例」「行为与约束」。
3. 要**修改或新增**组件：读 [`CONVENTIONS.md`](./CONVENTIONS.md)（编写规范、验证方式、已知陷阱）与 [`_TEMPLATE.md`](./_TEMPLATE.md)（文档模板）。
4. 涉及 Web 运行时：读 [`web-runtime.md`](./web-runtime.md)。
5. 工具链行为不明确时：读 `node_modules/weapp-vite/dist/docs/index.md`。

## 文档体系

| 文件                                 | 内容                                                                        |
| ------------------------------------ | --------------------------------------------------------------------------- |
| `README.md`                          | 本文件：阅读顺序、通用约定速查、组件索引、维护规则                          |
| [`CONVENTIONS.md`](./CONVENTIONS.md) | 目录结构、组件编写规范、示例页规范、构建与验证、生成文件、已知陷阱          |
| [`web-runtime.md`](./web-runtime.md) | Web 运行时在本仓库上的已知问题（实测于 2026-12-01）                         |
| [`_TEMPLATE.md`](./_TEMPLATE.md)     | 组件文档模板与写作规则                                                      |
| `components/<family>.md`             | 一个组件族一份：用途、导入、示例、组件一览、API、行为与约束、主题、已知限制 |

## 通用约定速查

- **导入**：npm 用户从 `@md3e/ui` 导入公开组件和类型。本目录摘录的代码使用仓库示例页的相对路径 `../../md3e`，复制到使用 npm 包的项目时将它替换为 `@md3e/ui`，并参考示例说明处理仓库私有模块和演示样式。
- **运行时**：`ref`、`computed`、`watch`、`onDetached` 等一律从 `wevu` 导入。
- **`v-model`**：`modelValue` 为 `null` 或省略 → 非受控，`default-value` 仅挂载时读取；用户操作先发 `update:modelValue`，再发语义事件（`change`、`action`、`selection-change` 等）；外部改值不触发语义事件；数字 `0` 与字符串 `'0'` 不同。
- **禁用与只读**：`disabled` 改变外观并阻止交互；`read-only` 保留正常外观、阻止交互。两者都不触发事件，外部仍可更新值。
- **无障碍**：交互组件都有 `aria-label`（必要时 `aria-role`）；没有可见文字的控件必须提供 `aria-label`。
- **主题**：颜色取自 `src/md3e/theme.css` 的 `--md3e-color-*`；任意容器加 `md3e-theme--dark` 切换深色主题；组件级覆盖变量形如 `--md3e-<组件>-*`。
- **弹层**：AlertDialog、FullScreenDialog、DatePickerDialog、TimePickerDialog、ModalBottomSheet、SideSheet（模态式）、ModalWideNavigationRail、MenuTrigger 使用微信原生 `<page-container>`，同一页面同时只能展开一个，每页只放一个实例并复用。
- **尺寸**：单位一律 `px`；触控区域不小于 48px。

## 组件索引

共 35 个组件族、60 个公开组件。「弹层」一列标 `是` 的组件族依赖 `<page-container>`。

<!-- INDEX_START -->

| 组件族                          | 公开组件                                                                                         | 说明                                                                                                                                                                                                | 弹层 | 文档                                                     |
| ------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | -------------------------------------------------------- |
| AlertDialog 提示对话框          | `Md3eAlertDialog`                                                                                | 页面中央的模态对话框：标题、可选图标、可滚动正文与由页面提供的操作按钮，基于微信原生 `<page-container>`。                                                                                           | 是   | [alert-dialog](./components/alert-dialog.md)             |
| AssistChip 辅助标签             | `Md3eAssistChip`                                                                                 | 提供与当前内容相关的快捷操作标签。                                                                                                                                                                  | 否   | [assist-chip](./components/assist-chip.md)               |
| BadgedBox 徽标容器              | `Md3eBadgedBox`、`Md3eBadge`                                                                     | `Md3eBadgedBox` 把 `Md3eBadge` 徽标叠放在图标或按钮的右上角，用于展示未读计数、圆点或短文本状态。                                                                                                   | 否   | [badged-box](./components/badged-box.md)                 |
| ButtonGroup 按钮组              | `Md3eButtonGroup`、`Md3eButtonGroupItem`                                                         | `Md3eButtonGroup` 把若干 `Md3eButtonGroupItem` 排成一组：标准式用于并排操作，连接式等宽相连，并可作为单选或多选的切换组。                                                                           | 否   | [button-group](./components/button-group.md)             |
| Button 按钮                     | `Md3eButton`                                                                                     | `Md3eButton` 是 Material 3 Expressive 风格的文字按钮：五种外观、五档尺寸、圆形 / 方形两种形状，传入布尔值 `selected` 即成为切换按钮。                                                               | 否   | [button](./components/button.md)                         |
| Card 卡片                       | `Md3eCard`                                                                                       | `Md3eCard` 把相关内容和操作组织在同一张卡片里：默认是静态容器，开启 `interactive` 后整张卡片成为一个主操作按钮。                                                                                    | 否   | [card](./components/card.md)                             |
| Carousel 轮播                   | `Md3eCarousel`、`Md3eCarouselItem`                                                               | `Md3eCarousel` 以五种布局横向或纵向浏览一组卡片，`Md3eCarouselItem` 提供卡片的容器与整卡点击能力。                                                                                                  | 否   | [carousel](./components/carousel.md)                     |
| Checkbox 复选框                 | `Md3eCheckbox`                                                                                   | 支持选中、未选中与半选三种状态的复选框。                                                                                                                                                            | 否   | [checkbox](./components/checkbox.md)                     |
| Chips 标签                      | `Md3eChipSet`、`Md3eSuggestionChip`、`Md3eFilterChip`、`Md3eInputChip`、`Md3eInputChipGroup`     | 建议回复、筛选条件，以及可选择、可移除的输入项标签组件族。                                                                                                                                          | 否   | [chips](./components/chips.md)                           |
| DatePicker 日期选择器           | `Md3eDatePicker`、`Md3eDatePickerDialog`                                                         | 选择单个日期：内嵌的 `Md3eDatePicker`（日历 / 手动输入两种模式）与由原生 `page-container` 承载的 `Md3eDatePickerDialog`。                                                                           | 是   | [date-picker](./components/date-picker.md)               |
| Divider 分隔线                  | `Md3eDivider`                                                                                    | `Md3eDivider` 用一条 1px 细线划分相关内容，支持横向与纵向两种方向。                                                                                                                                 | 否   | [divider](./components/divider.md)                       |
| FabMenu 悬浮操作按钮菜单        | `Md3eFabMenu`                                                                                    | `Md3eFabMenu` 从一个悬浮按钮展开一组相关操作，点击选项后自动收起。                                                                                                                                  | 否   | [fab-menu](./components/fab-menu.md)                     |
| Fab / ExtendedFab 悬浮操作按钮  | `Md3eFab`、`Md3eExtendedFab`                                                                     | `Md3eFab` 与 `Md3eExtendedFab` 用于突出页面的主要操作：前者只显示图标，后者附带操作文案并可收起文字。                                                                                               | 否   | [fab](./components/fab.md)                               |
| FullScreenDialog 全屏对话框     | `Md3eFullScreenDialog`                                                                           | 铺满页面的模态对话框：固定标题栏（关闭按钮与主要操作）、可滚动正文，宽屏下自动变为居中面板，基于微信原生 `<page-container>`。                                                                       | 是   | [full-screen-dialog](./components/full-screen-dialog.md) |
| IconButton 图标按钮             | `Md3eIconButton`                                                                                 | `Md3eIconButton` 是只显示图标的操作按钮：四种外观、五档尺寸、三档宽度、圆形 / 方形两种形状，传入布尔值即成为切换按钮，两个方向的触控区域均至少为 48px。                                             | 否   | [icon-button](./components/icon-button.md)               |
| Icon 图标                       | `Md3eIcon`                                                                                       | `Md3eIcon` 离线渲染 Material Symbols Rounded 图标：内置全部 4,301 个名称，支持填充切换，其中 93 个常用字形及其别名还可调节字重、灰度与光学尺寸。                                                    | 否   | [icon](./components/icon.md)                             |
| LoadingIndicator 加载指示器     | `Md3eLoadingIndicator`                                                                           | Material 3 Expressive 的形变加载指示器：默认以七种形状循环变换表达等待，也可随实际进度从圆形变为 SoftBurst。                                                                                        | 否   | [loading-indicator](./components/loading-indicator.md)   |
| Menu 菜单                       | `Md3eMenu`、`Md3eMenuItem`、`Md3eMenuSection`、`Md3eMenuTrigger`                                 | `Md3eMenu` 承载一组操作或选项条目（`Md3eMenuItem`），可用 `Md3eMenuSection` 分组；单独使用时就地展示，放进 `Md3eMenuTrigger` 则锚定在触发控件下方弹出。                                             | 是   | [menu](./components/menu.md)                             |
| Modal Bottom Sheet 模态底部弹层 | `Md3eModalBottomSheet`                                                                           | 从屏幕底部滑出的模态弹层：半屏与展开两种高度、把手拖动、遮罩 / 手势 / 系统返回关闭，内容区可滚动。                                                                                                  | 是   | [modal-bottom-sheet](./components/modal-bottom-sheet.md) |
| NavigationBar 导航栏            | `Md3eNavigationBar`、`Md3eShortNavigationBar`                                                    | 底部主导航：80px 的标准 `Md3eNavigationBar` 与 64px、支持横向布局的 `Md3eShortNavigationBar`，共用同一套目的地、单值选中与徽标逻辑。                                                                | 否   | [navigation-bar](./components/navigation-bar.md)         |
| NavigationRail 导航轨道         | `Md3eNavigationRail`、`Md3eWideNavigationRail`、`Md3eModalWideNavigationRail`                    | 页面侧边的主导航：固定 80px 的 `Md3eNavigationRail`、可收起 / 展开的 `Md3eWideNavigationRail`，以及以原生 `page-container` 覆盖页面的 `Md3eModalWideNavigationRail`。                               | 是   | [navigation-rail](./components/navigation-rail.md)       |
| Progress 进度指示器             | `Md3eLinearProgress`、`Md3eCircularProgress`                                                     | Material 3 Expressive 的线性进度 `Md3eLinearProgress` 与环形进度 `Md3eCircularProgress`，支持直线 / 波浪两种形状、确定 / 循环两种模式。                                                             | 否   | [progress](./components/progress.md)                     |
| PullToRefresh 下拉刷新          | `Md3ePullToRefresh`                                                                              | `Md3ePullToRefresh` 为一块固定高度的纵向滚动区域提供 Material 3 风格的下拉刷新指示器，刷新状态由页面通过 `v-model` 控制。                                                                           | 否   | [pull-to-refresh](./components/pull-to-refresh.md)       |
| Radio / RadioGroup 单选按钮     | `Md3eRadioGroup`、`Md3eRadio`                                                                    | 从一组互斥选项中选择一项的单选按钮组。                                                                                                                                                              | 否   | [radio](./components/radio.md)                           |
| SegmentedButton 分段按钮        | `Md3eSegmentedButton`、`Md3eSingleChoiceSegmentedButtonRow`、`Md3eMultiChoiceSegmentedButtonRow` | `Md3eSegmentedButton` 是连接成组的描边按钮，必须放在 `Md3eSingleChoiceSegmentedButtonRow`（互斥单选）或 `Md3eMultiChoiceSegmentedButtonRow`（多选）中；选中时显示勾号，并保留完整的 48px 点击区域。 | 否   | [segmented-button](./components/segmented-button.md)     |
| SideSheet 侧边面板              | `Md3eSideSheet`                                                                                  | 贴在页面侧边的面板：标准式作为内联侧栏随布局展开，模态式通过原生 `page-container` 从右侧滑出并显示遮罩。                                                                                            | 是   | [side-sheet](./components/side-sheet.md)                 |
| Slider 滑块                     | `Md3eSlider`                                                                                     | 拖动手柄或点按轨道调整数值的滑块，支持连续值、离散刻度、居中轨道、纵向与反向布局。                                                                                                                  | 否   | [slider](./components/slider.md)                         |
| Snackbar 反馈条                 | `Md3eSnackbar`                                                                                   | 在页面底部显示带可选操作的简短反馈，`v-model` 控制显隐，支持自动关闭、撤销操作与关闭按钮。                                                                                                          | 否   | [snackbar](./components/snackbar.md)                     |
| SplitButton 分体按钮            | `Md3eSplitButton`                                                                                | 把常用操作和更多选项放在同一组按钮里：左侧主按钮触发 `tap`，右侧箭头段通过 `Md3eMenuTrigger` 弹出 `#menu` 插槽里的 `Md3eMenu`。                                                                     | 是   | [split-button](./components/split-button.md)             |
| Switch 开关                     | `Md3eSwitch`                                                                                     | 打开或关闭一项设置的开关。                                                                                                                                                                          | 否   | [switch](./components/switch.md)                         |
| Tabs 标签页                     | `Md3eTabs`、`Md3eTab`、`Md3eTabPanel`                                                            | 在同一页面内切换一组相关内容：`Md3eTabs` 提供标签栏与选中状态，`Md3eTab` 是单个标签，`Md3eTabPanel` 是与标签 `value` 对应的内容面板。                                                               | 否   | [tabs](./components/tabs.md)                             |
| TextField 文本输入框            | `Md3eTextField`                                                                                  | Material 3 风格的单行 / 多行文本输入：支持填充式与描边式外观、浮动标签、说明与错误文字、前后缀、字符计数和禁用状态。                                                                                | 否   | [text-field](./components/text-field.md)                 |
| TimePicker 时间选择器           | `Md3eTimePicker`、`Md3eTimeInput`、`Md3eTimePickerDialog`                                        | 以 24 小时制 `HH:mm` 字符串为唯一绑定值的时间选择：拨盘 `Md3eTimePicker`、文本输入 `Md3eTimeInput` 与原生弹层 `Md3eTimePickerDialog`。                                                              | 是   | [time-picker](./components/time-picker.md)               |
| Tooltip 提示                    | `Md3eTooltipTrigger`、`Md3ePlainTooltip`、`Md3eRichTooltip`                                      | `Md3eTooltipTrigger` 包裹触发控件并在长按或点击时显示一个提示组件：`Md3ePlainTooltip` 是纯文字提示，`Md3eRichTooltip` 是带副标题与操作按钮的丰富提示。                                              | 否   | [tooltip](./components/tooltip.md)                       |
| TopAppBar 顶部应用栏            | `Md3eTopAppBar`                                                                                  | Material 3 顶部应用栏 `Md3eTopAppBar`：五种变体、可选的滚动联动与吸附，`#navigation` 放导航按钮，`#actions` 放尾部操作。                                                                            | 否   | [top-app-bar](./components/top-app-bar.md)               |

<!-- INDEX_END -->

## 使用组件时的检查清单

- [ ] 已从 `@md3e/ui` 导入组件和类型，或在仓库示例中从 `src/md3e` 导入。
- [ ] 应用入口已引入 `@md3e/ui/theme.css`，或在仓库示例中引入 `./md3e/theme.css`。
- [ ] 需要用户操作反馈的地方提供了 `aria-label`。
- [ ] 使用弹层组件时，同一页面只放一个实例。
- [ ] 写法与示例页一致；不确定时回到 [`src/pages/<family>/index.vue`](../../src/pages/) 对照真实代码。

## 维护规则

- 修改组件的 props、事件、插槽、CSS 变量或行为时，同一提交内更新对应文档与示例页。
- 新增组件族：按 [`_TEMPLATE.md`](./_TEMPLATE.md) 新建文档，然后运行 `node scripts/check-docs.mjs`（它会校验桶文件的每个导出都有文档，并可用 `--index` 重新生成本文件的索引表）。
- 示例页外观有可见变化时，运行 `node scripts/capture-docs-screenshots.mjs` 更新 `docs/images/`。
- `docs/legacy/README.md` 是改版前 README 的备份，只作历史参考，不再更新。
