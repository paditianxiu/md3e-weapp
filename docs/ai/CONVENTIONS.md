# 项目约定（md3e-weapp）

本文档面向在本仓库中工作的 AI 代理与开发者，说明代码组织、组件编写规范、示例页规范、验证方式与已知陷阱。
单个组件的用法见 [`components/`](./README.md#组件索引)；工具链本身的行为以 `node_modules/weapp-vite/dist/docs/` 的本地文档为准。

## 1. 仓库定位

md3e-weapp 是面向**微信小程序**的 Material 3 Expressive 组件库，基于 [weapp-vite](https://vite.weapp.dev/) 构建工具链与 [wevu](https://vite.weapp.dev/wevu/)（Vue SFC 写法的小程序运行时）。仓库同时包含一套示例应用（首页画廊 + 每个组件族一个示例页）。

- 公开组件统一从桶文件 [`src/md3e/index.ts`](../../src/md3e/index.ts) 导出，共 35 个组件族。
- 目标运行时是微信小程序（WebView 渲染器 + `glass-easel` 组件框架）。**不是**浏览器组件库；weapp-vite 提供的 Web 运行时为实验性，当前限制见 [`web-runtime.md`](./web-runtime.md)。
- 设计与尺寸参考开源项目 `m3exp-web`（Kyra Labs / AndroidX Compose Material3，Apache-2.0）；图标为 Material Symbols Rounded（Apache-2.0）。

## 2. 目录结构

```text
md3e-weapp/
├── weapp-vite.config.ts        # 构建配置，weapp 相关能力的唯一事实来源
├── project.config.json         # 微信开发者工具项目配置：miniprogramRoot 指向 dist/
├── index.html                  # Web 运行时的 HTML 入口（引用 /@weapp-vite/web/entry）
├── src/
│   ├── app.vue                 # 应用入口：defineAppJson + 全局样式（引入 md3e/theme.css）
│   ├── home/index.vue          # 首页（主包）：组件画廊、组件列表、底部导航
│   ├── md3e/                   # 基础组件库（主包）
│   │   ├── index.ts            # 桶文件：全部公开组件与类型的唯一出口
│   │   ├── theme.css           # 设计 token（CSS 变量）
│   │   └── <family>/           # 每个组件族一个目录
│   ├── pages/
│   │   ├── <family>/index.vue  # 示例页（分包 pages），每个组件族一页
│   │   └── components/<family>/ # 仅随示例页分包打包的组件（选择器、进度、菜单、各类弹层等）
│   ├── layouts/                # 布局示例（default.vue、admin.vue）
│   └── styles/component-demo.css # 示例页公共样式
├── scripts/                    # 针对构建产物的校验脚本、字体生成脚本
├── docs/
│   ├── ai/                     # AI 文档体系（本目录）
│   │   ├── README.md           # 入口与组件索引
│   │   ├── CONVENTIONS.md      # 本文件
│   │   ├── web-runtime.md      # Web 运行时已知问题
│   │   ├── _TEMPLATE.md        # 组件文档模板与写作规则
│   │   └── components/         # 每个组件族一份
│   ├── images/                 # README 截图
│   └── legacy/README.md        # 改版前的 README（历史参考）
├── AGENTS.md                   # AI 工作流契约
└── README.md                   # 面向人的项目说明
```

### 组件放在哪里

- 体积小、被首页或多数页面用到的组件放在 `src/md3e/<family>/`，进入主包。
- 体积较大或只被示例页使用的组件（Slider、Progress、LoadingIndicator、Menu、SplitButton、Carousel、PullToRefresh、DatePicker、TimePicker、AlertDialog、FullScreenDialog、NavigationRail 系列、ShortNavigationBar）放在 `src/pages/components/<family>/`，随 `pages` 分包打包，以控制微信主包体积。
- 两类组件**都**从 `src/md3e/index.ts` 导出，调用方不感知差异。

## 3. 组件编写规范

### 文件组织

每个组件族一个目录，包含：

| 文件         | 作用                                                                                  |
| ------------ | ------------------------------------------------------------------------------------- |
| `Xxx.vue`    | 组件本体，样式通过 `<style src="./xxx.css"></style>` 外链                             |
| `xxx.css`    | 组件样式，只写 CSS，不使用预处理器                                                    |
| `types.ts`   | 对外导出的类型（联合类型、接口），在桶文件中一并导出                                  |
| `context.ts` | 可选。父子联动组件（RadioGroup、Tabs、Menu、Chip 组等）的 `provide` / `inject` 上下文 |

### 单文件组件结构

```vue
<script setup lang="ts">
import type { XVariant } from './types' // 1. 类型导入
import { computed, ref } from 'wevu' // 2. wevu 运行时 API
import Md3eIcon from '../icon/Icon.vue' // 3. 相对路径导入

defineOptions({ name: 'Md3eX', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  variant?: XVariant // 属性类型：引用 types.ts 中的联合类型
  disabled?: boolean // 可选布尔属性要给出默认值
}>(), {
  variant: 'filled',
  disabled: false,
})

const emit = defineEmits<{
  change: [value: boolean] // 事件名与参数类型
}>()

defineComponentJson({ component: true })
</script>

<template>
  <view class="md3e-x">
    <!-- 模板 -->
  </view>
</template>

<style src="./x.css"></style>
```

硬性规则：

- 运行时 API（`ref`、`computed`、`watch`、生命周期钩子等）一律从 `wevu` 导入，不得从 `vue` 或 DOM 导入。
- 每个组件都声明 `defineOptions({ name: 'Md3eXxx', options: { virtualHost: true } })`；有具名插槽时再加 `multipleSlots: true`。`virtualHost` 让组件不渲染额外宿主节点，布局表现与 Vue 一致。
- 每个组件都声明 `defineComponentJson({ component: true })`。
- 页面使用 `definePageJson({ navigationBarTitleText: 'Xxx' })`；应用使用 `defineAppJson`。
- 生命周期钩子在 `setup()` 中同步注册，不要在 `await` 之后注册。

### 命名

| 对象         | 约定                                        | 示例                                       |
| ------------ | ------------------------------------------- | ------------------------------------------ |
| 组件名       | `Md3e` + PascalCase                         | `Md3eRadioButton`                          |
| CSS 类       | `md3e-<组件>` + BEM 元素 `__` / 修饰符 `--` | `md3e-button__label`、`md3e-button--tonal` |
| CSS 变量     | `--md3e-<组件>-<用途>`                      | `--md3e-button-icon-size`                  |
| 示例页私有类 | `<组件族>-demo__*`                          | `switch-demo__examples`                    |
| 事件处理函数 | `on` + PascalCase                           | `onTriggerTap`                             |
| props        | camelCase；模板中使用 kebab-case            | `leadingIcon` / `leading-icon`             |

### 样式

- 单位一律用 `px`，不使用 `rpx`。
- 颜色只引用主题 token `var(--md3e-color-*)`；需要组件级覆盖时定义 `--md3e-<组件>-*` 变量并给默认值。
- 允许使用 CSS 逻辑属性（`inset-inline`、`margin-inline` 等）。
- 不得依赖 Web 专有能力：`@property`、`color-mix()`、SVG、Canvas、`requestAnimationFrame`、DOM API。动画用 CSS 过渡与 `setTimeout`。
- 触控区域不小于 48px；可见表面可以更小。
- 样式与模板中的无障碍属性（`aria-label`、`aria-role`、`aria-checked` 等）随组件一并提供。

### 受控 / 非受控约定

全库统一的 `v-model` 规则：

- props 名 `modelValue`，事件 `update:modelValue`；额外模型用 `v-model:<name>`（如 `v-model:selected`、`v-model:date`、`v-model:expanded`）。
- `modelValue` 为 `null` 或省略时进入**非受控**模式，组件内部管理状态；`default-value` 仅在挂载时读取一次。
- 受控模式下，用户操作先发出 `update:modelValue`，再发出语义事件（`change`、`action`、`selection-change` 等）；外观等待父级回写。
- 外部修改绑定值不触发语义事件。
- 数字 `0` 与字符串 `'0'` 是不同的值；受控时写入一个不匹配任何选项的值可清空选择。

### 平台约束

- **`<page-container>`**：模态弹层（AlertDialog、FullScreenDialog、DatePickerDialog、TimePickerDialog、ModalBottomSheet、SideSheet 模态式、ModalWideNavigationRail、MenuTrigger）使用微信原生弹层宿主。同一页面同时只能有一个处于展开状态，因此**每页只放一个此类弹层实例**，需要多种内容时复用实例并切换内容。组件通过 `@beforeleave` 感知系统返回并发出原因为 `back` 的 `dismiss`。
- 只使用小程序内置组件（`view`、`text`、`button`、`scroll-view`、`swiper`、`input`、`textarea`、`navigator` 等）与 `wx.*` API。
- 新增任何运行时全局或 Web API 前，必须在真实开发者工具与目标基础库中探测其存在性（见 `AGENTS.md`）。

### 新增组件的步骤

1. 在合适的位置创建组件目录（见「组件放在哪里」）。
2. 在 [`src/md3e/index.ts`](../../src/md3e/index.ts) 追加组件与类型的导出。
3. 新建示例页 `src/pages/<family>/index.vue`（见第 4 节），并在 [`src/home/index.vue`](../../src/home/index.vue) 的 `examples` 数组中登记名称、简介与路径。
4. 按 [`_TEMPLATE.md`](./_TEMPLATE.md) 新建 `docs/ai/components/<family>.md`。
5. 执行 `node scripts/check-docs.mjs` 确认文档覆盖。

## 4. 示例页规范

每个组件族一个示例页 `src/pages/<family>/index.vue`，由 `weapp-vite/auto-routes` 按 `pages/*/index` 自动登记到 `pages` 分包。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eSwitch } from '../../md3e' // 统一从桶文件导入

definePageJson({ navigationBarTitleText: 'Switch' })
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Switch</text>
      <text class="component-demo__intro">一句话介绍。</text>
    </view>
    <view class="component-demo__section">
      <text class="component-demo__heading">小节标题</text>
      <!-- 组件示例 -->
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.switch-demo__examples {
  /* 页面私有样式 */
}
</style>
```

- 公共类定义在 [`src/styles/component-demo.css`](../../src/styles/component-demo.css)：`component-demo`（最大宽 640px）、`__hero` / `__title` / `__intro`、`__section` / `__heading` / `__note`、`__row`、`__size-row` / `__size-label`、`__group-example` / `__group-label`。
- 示例应覆盖：基本用法、外观与尺寸变体、禁用 / 只读状态；适用时展示深色主题（容器加 `md3e-theme--dark`）。
- 组件统一从桶文件 `src/md3e` 导入。现有的例外是 `pull-to-refresh` 示例页，它直接从 `.vue` 与 `types` 路径导入；新示例页仍应使用桶文件导入。
- 示例页是从真实运行的小程序，所有示例都必须能在微信开发者工具中正常渲染。

## 5. 主题

- 设计 token 定义在 [`src/md3e/theme.css`](../../src/md3e/theme.css)，以 CSS 变量形式提供 `--md3e-color-primary`、`--md3e-color-on-surface` 等 Material 3 角色。
- 浅色主题挂在 `page` 与 `.md3e-theme--light`；深色主题挂在 `.md3e-theme--dark`。给任意容器添加 `md3e-theme--dark` 即可切换该容器内所有组件的主题。
- [`src/theme.json`](../../src/theme.json) 预留给微信原生深色模式，当前为空映射。

## 6. 构建与验证

### 常用命令

| 命令                                    | 作用                                                   |
| --------------------------------------- | ------------------------------------------------------ |
| `pnpm dev`                              | 开发构建并监听                                         |
| `pnpm dev:open`                         | 构建并打开微信开发者工具                               |
| `pnpm build`                            | 生产构建到 `dist/`，并输出主包 / 分包体积              |
| `pnpm open`                             | 打开微信开发者工具（导入根目录 `project.config.json`） |
| `pnpm lint` / `pnpm lint:fix`           | ESLint（已接入小程序运行时规则）                       |
| `pnpm typecheck`                        | `vue-tsc` 类型检查                                     |
| `pnpm stylelint` / `pnpm stylelint:fix` | 样式检查                                               |
| `pnpm dev:web` / `pnpm build:web`       | Web 运行时预览 / 构建（实验性，见 `web-runtime.md`）   |

### 构建配置要点（`weapp-vite.config.ts`）

- `build.target: 'es2019'`：为微信预览降低可选链与空值合并语法。
- `build.minify: true`：压缩 JavaScript，把不断增长的示例页控制在微信主包体积限制内。
- `build.cssMinify: false`：CSS 压缩会把逻辑属性降级为 `:lang()` / `:is()` 选择器，WXSS 无法编译，因此必须关闭。
- `weapp.autoRoutes.include: ['home/**', 'pages/*/index']`：`src/home/` 登记到主包，`src/pages/*/index` 登记到分包。
- `weapp.subPackages: { pages: {} }`：示例页与其组件保持在同一分包。
- `weapp.chunks.preserveModules: ['md3e/chip/use-chip-press.ts']`：让共享的 chip 辅助模块在全量与增量构建中保持同一路径。

### 校验脚本

`scripts/check-*.mjs` 针对**构建产物**运行（默认读取 `dist/`，可用第一个参数指定目录）。它们在 Node `vm` 中加载编译后的组件 JS 与 WXML，用断言验证 wevu 的插槽、上下文与事件桥接：

```bash
pnpm build && node scripts/check-radio.mjs dist
```

| 脚本                          | 覆盖                                                                                                |
| ----------------------------- | --------------------------------------------------------------------------------------------------- |
| `check-icon-defaults.mjs`     | 图标默认属性                                                                                        |
| `check-loading-indicator.mjs` | LoadingIndicator                                                                                    |
| `check-menu.mjs`              | Menu / MenuItem / MenuTrigger                                                                       |
| `check-navigation-bar.mjs`    | NavigationBar / ShortNavigationBar 与 NavigationRail / WideNavigationRail / ModalWideNavigationRail |
| `check-progress.mjs`          | LinearProgress / CircularProgress                                                                   |
| `check-radio.mjs`             | Radio / RadioGroup                                                                                  |
| `check-segmented-button.mjs`  | SegmentedButton 与单选 / 多选行                                                                     |
| `check-slider.mjs`            | Slider                                                                                              |

这些脚本**不**验证原生布局、无障碍输出与绘制；这部分必须在微信开发者工具中用 `wv screenshot` / `wv compare` 验收。

## 7. 生成文件与维护脚本

以下文件由脚本生成，不要手工编辑：

| 文件                                                                             | 生成方式                                                                                                                                                                                           |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/md3e/icon/glyphs.ts`、`icon-font.css`                                       | `scripts/generate-icon-font.py`，从参考项目 `m3exp-web` 的 `packages/m3e-tokens/fonts` 生成；为更多名称开放 `weight` / `grade` / `optical-size` 轴时，把名称加入脚本的 `VARIABLE_NAMES` 后重新生成 |
| `src/pages/components/progress/frames.ts`、`progress-font.css`                   | `node scripts/generate-progress.mjs ../m3exp-web [python路径]`（辅助脚本 `progress-font.py`）                                                                                                      |
| `src/pages/components/loading-indicator/frames.ts`、`loading-indicator-font.css` | `node scripts/generate-loading-indicator.mjs ../m3exp-web [python路径]`（辅助脚本 `loading-indicator-font.py`）                                                                                    |
| `docs/images/icons/*.svg`                                                        | `node scripts/generate-readme-icons.mjs`，配色取自 `src/md3e/theme.css`，形状数据在 `scripts/readme-shapes.mjs`                                                                                    |
| `.weapp-vite/**`                                                                 | `weapp-vite prepare`（`pnpm install` 的 postinstall 会自动执行）                                                                                                                                   |

- 字体生成脚本依赖参考项目 `m3exp-web` 位于仓库同级目录，且本机 Python 安装了 `fonttools` 与 `brotli`。只有维护这些字体时才需要；小程序运行与常规构建不依赖它们。
- `src/pages/components/loading-indicator/NOTICE` 记录了矢量字体的来源与许可。

## 8. 文档维护

- 组件文档：[`components/`](./README.md#组件索引)，一个组件族一份，模板见 [`_TEMPLATE.md`](./_TEMPLATE.md)。
- 修改组件 API 时，同一提交内更新对应组件文档；新增组件按第 3 节的步骤同步文档与首页列表。
- `node scripts/check-docs.mjs` 校验文档覆盖（桶文件的每个导出都出现在某份文档的 front matter 中）并检查引用的源码、示例页、截图路径是否存在；加 `--index` 可重新生成 `docs/ai/README.md` 的索引表。
- `node scripts/dump-component-api.mjs` 从源码机械提取全部组件的 props、默认值、emits、slots 与 CSS 变量，用于编写或核对组件文档。
- README 截图由 `node scripts/capture-docs-screenshots.mjs` 采集到 `docs/images/pages/`（整页原图），再由 `node scripts/crop-component-shots.mjs` 按 `SHOT_PLAN` 裁出每个组件的特写图到 `docs/images/components/`（README 引用的是特写图），并由 `node scripts/compose-showcase.mjs` 把其中四张拼成 README 头部的展示横幅 `docs/images/showcase.png`。裁剪脚本读 `pages/` 写 `components/`，不要对特写图重复裁剪。
- README 的头图、胶囊按钮与章节形状图标（`docs/images/icons/`）由 `node scripts/generate-readme-icons.mjs` 生成；章节与形状的对应关系在该脚本的 `SECTION_ICONS` 中维护。

## 9. 已知陷阱

- **同目录下不要同时存在 `foo.ts` 与 `Foo.vue`**（仅扩展名或大小写不同）。微信构建能正确区分，但 Web 构建会把 `./foo` 解析到 `Foo.vue`，导致整个 Web 入口白屏（`slider.ts` / `Slider.vue` 目前就是这样，详见 [`web-runtime.md`](./web-runtime.md)）。
- **`.gitignore` 中有一行 `scripts`**。已有的 13 个脚本因先于该规则被跟踪而仍然在仓库中，但**新增**的脚本默认会被忽略，需要 `git add -f scripts/<file>`。修改 `.gitignore` 前请先确认这行规则的来源。
- `pnpm` 未在 PATH 时，用 `pnpm exec wv <命令>` 或 `./node_modules/.bin/wv <命令>` 调用 CLI。
- `package.json` 的 `engines.node` 要求 `^22.23.4 || ^24.22.1 || >=26.12.1`；低于该范围只有警告，但应优先使用受支持的版本。
