# Web 运行时已知问题

weapp-vite 自带实验性的 Web 运行时：同一份 wevu 源码可以通过 `pnpm dev:web` / `pnpm build:web` 在浏览器中运行。
官方文档把它定位为「浏览器兼容验证」用途，并明确「不替代微信 DevTools 或真机验收」。

**结论：本仓库当前无法直接在 Web 上使用。** 以下是 2026-12-01 在 `weapp-vite@7.12.2` / `@weapp-vite/web@2.2.8` 上的实测结果，按严重程度排序。

| #   | 问题                         | 证据                                                                                                                                                                                                                                                                                                                                                                                                             | 修法                                                                                                                |
| --- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1   | **整个应用白屏**             | [`Slider.vue`](../../src/pages/components/slider/Slider.vue) 中 `from './slider'` 被 Web 管线解析成 `Slider.vue` 自身（同目录 `slider.ts` 与 `Slider.vue` 同名），入口模块报 `does not provide an export named 'finiteSliderNumber'`。所有页面由路由清单静态导入，一个导入错误即拖垮整个应用                                                                                                                     | 改为 `from './slider.js'`，或把 `slider.ts` 改名。`'./slider.js'` 写法在微信与 Web 两端构建均通过，微信产物体积不变 |
| 2   | **经桶文件导入的组件不注册** | 35 个文件（全部示例页与首页画廊）经 [`src/md3e/index.ts`](../../src/md3e/index.ts) 导入。Web 插件用 `resolveScriptFile` 解析导入路径，得到 `md3e/index.ts` 并标为 `sourceType: "native"`，不会追踪其中的 `export { default as X } from './x.vue'` 再导出。结果是标签只渲染成裸的 `<md3e-button>` 元素，只剩文字。开发服务器会对这些标签报「未知标签 … 未在 usingComponents 注册」                                | 改为直接导入 `.vue` 文件。对照验证：直接导入的 PullToRefresh 示例页渲染正常                                         |
| 3   | **弹层组件失效**             | `page-container` 与 `root-portal` 在运行时的「已知不支持」名单中（`@weapp-vite/web/dist/shared/nativeComponents.mjs` 的 `KNOWN_UNSUPPORTED_NATIVE_COMPONENTS`）。受影响：AlertDialog、DatePickerDialog、TimePickerDialog、FullScreenDialog、ModalBottomSheet、SideSheet 模态式、ModalWideNavigationRail、MenuTrigger（连带 Menu、SplitButton）。实测对话框在关闭状态下就内联显示在页面流中，没有遮罩、定位与动画 | 为 Web 写一套替代弹层实现，按 `import.meta.env.PLATFORM` 条件分支                                                   |
| 4   | **图标全部空白**             | 运行时把每个组件的样式放进各自的 Shadow DOM，而 Chromium 不会应用 Shadow DOM 内声明的 `@font-face`。隔离测试：同一份字体数据放到文档层可正常渲染，放进 Shadow Root 则空白。Progress 与 LoadingIndicator 的矢量字体是同样写法                                                                                                                                                                                     | 把 `@font-face` 提到文档级样式（例如在 Web 入口注入全局样式）                                                       |
| 5   | **按钮不可点击**             | [`Button.vue`](../../src/md3e/button/Button.vue) 的 `disabled` 是无默认值的可选 prop，未传入时为 `undefined`。微信模板把 `disabled="{{undefined}}"` 视为假值；Web 渲染器却写出空字符串属性 `disabled=""`，运行时 `toBoolean("")` 为 `true`。实测 AlertDialog 示例页 7 个按钮全部被禁用                                                                                                                           | 为 `disabled` 设置默认值 `false`，并排查其他组件中绑定到布尔属性的可选 prop                                         |
| 6   | 次要差异                     | `view` 上的 `hover-class` 在 Web 上未实现（只有 `button` 与 `navigator` 支持）；首页组件列表的箭头被拉伸为贯穿页面的斜线（未定位根因）                                                                                                                                                                                                                                                                           | —                                                                                                                   |

## 在 Web 上正常工作的部分

页面骨架与路由（`<navigator>`、浏览器返回）、主题 CSS 变量、带下拉刷新的 `scroll-view`、Switch、按钮外观。
图标示例页用到的 `wx.pageScrollTo`、`wx.setClipboardData`、`wx.showToast` 在运行时中均有 polyfill。

## 排查方法备忘

- 开发服务器（`pnpm dev:web`）的终端会输出标签诊断：`[@weapp-vite/web] 小程序组件 <page-container> 在 Web 端未实现完整语义（文件:行）`。
- 运行时实现的自定义元素形如 `wv-component-md3e-<目录>-<文件>`；组件已挂载时能在 Shadow Root 中看到 `<weapp-button>` 等内置元素，未注册时只有裸的 `<md3e-*>` 标签。
- 直接输入子页面 URL 不会进入对应页面，需要通过应用内导航（`<navigator>`）进入。

## 建议

- 需要**预览或文档站**：先修复问题 1、2、4、5（均为局部改动），再为问题 3 实现 Web 版弹层。完成后仍属实验性用途。
- 需要**面向终端用户的正式网页**：用标准 Vue 3 重写组件层。CSS token 与交互逻辑可复用，组件本体需要重写。
