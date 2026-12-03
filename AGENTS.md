# AGENTS Guidelines

<!-- agents-generated: v1 -->
<!-- source: template:wevu; manifest-version: 1; generator-version: 1 -->

本文件是 md3e-weapp 仓库的 AI 工作流契约，进入项目后应先完整阅读再开始改动。工具链行为不明确时，以 `node_modules/weapp-vite/dist/docs/` 的本地文档为准；组件用法以 `docs/ai/` 为准。

## Project Overview

- md3e-weapp 是面向微信小程序的 Material 3 Expressive 组件库，基于 weapp-vite 构建工具链与 wevu（Vue SFC 写法的小程序运行时），并附带一套示例应用（首页画廊 + 每个组件族一个示例页）。
- 全部公开组件与类型从桶文件 `src/md3e/index.ts` 导出。共 35 个组件族；组件本体分布在 `src/md3e/`（主包）与 `src/pages/components/`（随示例页分包打包），调用方不感知差异。
- 目标运行时是微信小程序（WebView 渲染器 + `glass-easel`），不是浏览器。weapp-vite 的 Web 运行时为实验性，本仓库当前无法直接在其上运行，已知问题见 `docs/ai/web-runtime.md`。
- 设计与尺寸参考开源项目 `m3exp-web`（Kyra Labs / AndroidX Compose Material3，Apache-2.0），图标为 Material Symbols Rounded（Apache-2.0）。修改组件外观时保持这些出处说明。

## Reading Order

1. 本文件。
2. `docs/ai/README.md`：组件索引。要使用或修改某个组件时，先读对应的 `docs/ai/components/<family>.md`（用法、API、行为约束、来自示例页的代码）。
3. 要新增组件或示例页时，读 `docs/ai/CONVENTIONS.md`（目录结构、编写规范、验证方式、已知陷阱）与 `docs/ai/_TEMPLATE.md`（文档模板）。
4. `node_modules/weapp-vite/dist/docs/index.md`，按需继续读其他本地文档。
5. `weapp-vite.config.ts`。
6. 再进入 `src/` 与具体代码。

## Repository Map

- `apps/site/`：VitePress 官网工作区，由仓库根目录的 pnpm 锁文件管理。
- `src/app.vue`：应用入口（`defineAppJson`、全局样式，引入 `src/md3e/theme.css`）。
- `src/md3e/`：基础组件库。`index.ts` 是唯一对外出口；`theme.css` 定义 `--md3e-color-*` 设计 token；`icon/` 含生成文件 `glyphs.ts` 与 `icon-font.css`。
- `src/pages/<family>/index.vue`：示例页，由 `weapp-vite/auto-routes` 按 `pages/*/index` 登记到分包；`src/pages/components/` 存放只随示例页分包打包的组件；`src/pages/components/gallery/` 是首页画廊。
- `src/home/index.vue`：首页（主包）。其 `examples` 数组是组件列表的数据源，新增示例页必须在此登记。
- `src/layouts/`、`src/styles/component-demo.css`：布局示例与示例页公共样式。
- `scripts/`：针对构建产物的校验脚本 `check-*.mjs`、文档校验 `check-docs.mjs`、截图采集 `capture-docs-screenshots.mjs`、特写裁剪 `crop-component-shots.mjs`（PNG 编解码在 `png.mjs`）、README 图标生成 `generate-readme-icons.mjs`（形状数据在 `readme-shapes.mjs`）、展示横幅合成 `compose-showcase.mjs`、字体生成脚本。
- `docs/`：`README.md`（本目录文档索引）、`ai/`（AI 文档体系）、`images/`（首页与整页截图 `images/pages/`、README 特写图 `images/components/`、头图与形状图标 `images/icons/`）、`legacy/README.md`（改版前的 README，仅作历史参考）。
- `weapp-vite.config.ts`：构建配置，`weapp` 相关能力的唯一事实来源。`project.config.json`：开发者工具项目配置，`miniprogramRoot` 指向 `dist/`。

## Component Authoring

以下为必须遵守的硬性约定，完整说明与示例见 `docs/ai/CONVENTIONS.md`。

- 每个组件声明 `defineOptions({ name: 'Md3eXxx', options: { virtualHost: true } })`（有具名插槽时加 `multipleSlots: true`）与 `defineComponentJson({ component: true })`；样式通过 `<style src="./xxx.css"></style>` 外链，只写 CSS。
- 运行时 API 一律从 `wevu` 导入。命名：组件 `Md3e` + PascalCase；类名 `md3e-<组件>` + BEM；变量 `--md3e-<组件>-*`；示例页私有类 `<组件族>-demo__*`。
- 样式只用 `px`，颜色只引用主题 token；不得依赖 `@property`、`color-mix()`、SVG、Canvas、`requestAnimationFrame` 或 DOM API；触控区域不小于 48px。
- `v-model` 统一约定：`modelValue` 为 `null` 或省略时是非受控模式，`default-value` 仅在挂载时读取；用户操作先发 `update:modelValue`，再发语义事件；外部改值不触发语义事件；数字 `0` 与字符串 `'0'` 视为不同值。
- 使用 `<page-container>` 的弹层组件（AlertDialog、FullScreenDialog、DatePickerDialog、TimePickerDialog、ModalBottomSheet、SideSheet 模态式、ModalWideNavigationRail、MenuTrigger）每页只能展开一个实例。
- 新增组件：在 `src/md3e/index.ts` 追加导出 → 新建示例页 → 在 `src/home/index.vue` 的 `examples` 登记 → 按 `docs/ai/_TEMPLATE.md` 新建 `docs/ai/components/<family>.md` → 运行 `node scripts/check-docs.mjs`。
- 不要手工编辑生成文件：`src/md3e/icon/glyphs.ts`、`icon-font.css`、`src/pages/components/progress/frames.ts`、`progress-font.css`、`src/pages/components/loading-indicator/frames.ts`、`loading-indicator-font.css`、`docs/images/icons/*.svg`、`.weapp-vite/**`。

## Documentation Sync

文档与代码同等重要，改动组件时必须在同一提交内同步文档。

- 修改组件的 props、事件、插槽、CSS 变量或行为：更新 `docs/ai/components/<family>.md` 与示例页；必要时更新 `README.md` 中对应的说明。
- 文档中的每个 API 事实都必须能在源码中找到依据；示例代码必须来自 `src/pages/<family>/index.vue`，不得凭空创造示例页没有的用法。
- `docs/legacy/README.md` 是历史备份，不要再修改它。
- README 截图由 `node scripts/capture-docs-screenshots.mjs` 生成到 `docs/images/pages/`（整页）与 `docs/images/components/`（特写，由 `node scripts/crop-component-shots.mjs` 从整页裁出）；示例页外观有可见变化时重新采集并重新裁剪。
- README 的头图、胶囊按钮与章节标题里的形状图标由 `node scripts/generate-readme-icons.mjs` 生成到 `docs/images/icons/`，配色取自 `src/md3e/theme.css`。新增或改名 README 的章节标题时，在脚本的 `SECTION_ICONS` 中同步映射，再重新生成；标题图标放在 Markdown 标题内部，不要用图片替代标题。
- 官网通过 `pnpm docs:dev`、`pnpm docs:build` 从 `docs/ai/components/`、`docs/images/components/` 和 `src/md3e/theme.css` 生成页面及资源。新增组件族时同步更新 `apps/site/.vitepress/site/catalog.mjs` 的分类。
- 提交文档前运行 `node scripts/check-docs.mjs`（加 `--strict` 同时要求截图存在）。核对 API 时可用 `node scripts/dump-component-api.mjs` 从源码机械提取组件清单。

## Mini-program Runtime Host APIs

- 小程序 AppService 不是浏览器或 Node.js。新增 `queueMicrotask`、Web API、DOM/Node 全局或现代内建前，必须先在目标平台的真实 IDE、目标基础库和 renderer 中探测存在性与最小调用语义；浏览器、Node、类型声明和 headless simulator 结果都不能替代真实 IDE 证据。
- 微信运行时不得假定存在 `queueMicrotask`。即使某个 DevTools 版本探测为可用，也必须使用显式兼容层，或确认项目已经启用对应的 weapp-vite runtime global 注入。
- 项目 ESLint 配置应接入 `@weapp-vite/eslint` 的 `miniProgramRuntimeRecommended` 或 `createMiniProgramRuntimeConfig()`，只检查会进入小程序运行时的 `src` 代码；config、构建脚本、测试、Web-only、WXS 和生成产物不纳入该规则。

## Local Docs First

- After dependencies are installed, prefer reading local package docs under `node_modules/weapp-vite/dist/docs/` first.
- Start with `node_modules/weapp-vite/dist/docs/index.md`, then read `README.md` and `mcp.md` as needed.
- Prefer local package docs over stale model memory or old web pages when command behavior is unclear.

## CLI Entry

- This project supports both `weapp-vite` and `wv` CLI commands.
- Treat `weapp-vite dev` and `wv dev` as equivalent forms.
- Prefer project scripts before ad-hoc shell commands.本仓库定义的脚本：`pnpm dev`、`pnpm dev:open`、`pnpm build`、`pnpm open`、`pnpm lint`、`pnpm typecheck`、`pnpm stylelint`、`pnpm dev:web`、`pnpm build:web`。模板文档提到的 `pnpm g` 在本仓库未定义。
- `pnpm` 不在 PATH 时，用 `pnpm exec wv <命令>` 或 `./node_modules/.bin/wv <命令>` 调用 CLI。
- Use `weapp-vite prepare` or `wv prepare` when managed support files under `.weapp-vite/` need to be refreshed.
- Prefer `weapp-vite screenshot` or `wv screenshot` for mini-program screenshot acceptance.
- Prefer `weapp-vite compare` or `wv compare` for mini-program screenshot diff, baseline comparison, and visual regression checks.
- Prefer `weapp-vite ide logs --open` or `wv ide logs --open` for DevTools terminal log bridging.
- Do not default to generic browser screenshot tools when the target is the mini-program runtime in WeChat DevTools.

## AI Intent Routing

- When the request mentions screenshot, 截图, 页面快照, runtime screenshot, or capture the current mini-program page, default to `weapp-vite screenshot` / `wv screenshot`.
- When the request mentions screenshot compare, 截图对比, diff, baseline, visual regression, 像素对比, or acceptance comparison, default to `weapp-vite compare` / `wv compare`.
- Treat these commands as the primary screenshot contract for AI workflows in this project.
- Only fall back to generic browser screenshot tools when the target is explicitly the web runtime instead of WeChat DevTools.

## Weapp-vite Workflow

- 本仓库的配置入口是 `weapp-vite.config.ts`（没有 `vite.config.ts`）。Keep it as the source of truth for `weapp` config, output behavior, and IDE/MCP automation.
- 不要改动 `build.cssMinify: false`：CSS 压缩会把逻辑属性降级为 WXSS 无法编译的 `:lang()` / `:is()` 选择器。`build.target: 'es2019'` 用于为微信预览降低可选链与空值合并语法。
- Confirm `weapp.srcRoot`, routes, subpackages, and auto-import strategy before broad refactors.
- Prefer minimal scoped verification: targeted `pnpm build`, targeted tests, then broader checks only when required.
- If editing package source in a monorepo dependency, rebuild the touched package before validating downstream apps to avoid stale `dist`.
- Keep CLI ownership explicit: native `weapp-vite` commands first, IDE passthrough second.
- For Rust/native acceleration, treat JS ↔ Rust boundary crossings as a primary performance cost. Prefer batch analysis that sends source once, parses once, and returns structured results; only put fine-grained native APIs on hot paths when profiling proves a net win.
- Keep native AST fast paths optional and explicitly enabled. They must fall back to Babel/Oxc/Vue compiler behavior on load, parse, or runtime failure, and new native coverage needs correctness tests plus real profiling.

## WeChat DevTools

- Before using screenshot, preview, upload, automator, or `--open`, ensure WeChat DevTools is logged in and the service port is enabled.
- `wv open`, `wv dev -o`, and `wv build -o` use the official DevTools CLI first, then connect automator; if the IDE is open but automator is unavailable, run `wv ide doctor --json` before retrying.
- Use `--ide-open-strategy automator` only for explicit compatibility debugging; do not treat it as the default startup path.
- Prefer writing screenshots to workspace paths such as `.tmp/acceptance.png`.
- 开发者工具是单实例：`wv` 或官方 CLI 的命令会重新拉起 IDE。若有其他会话（人或代理）正在使用同一个 DevTools，不要并发执行截图、打开项目等命令，否则双方的 automator 命令都会超时。先用 `wv ide doctor --json` 确认状态。
- 打开项目或截图前必须先完成 `pnpm build`。IDE 读取的是 `dist/`，在 `dist/` 被清空重写的过程中启动模拟器会使其停留在失败状态。

## AI Skills

- Manual installation: `npx --yes skills add sonofmagic/skills --skill weapp-vite-best-practices weapp-vite-vue-sfc-best-practices wevu-best-practices` (npm, Yarn, or any pnpm version). Selected skills:
  - `$weapp-vite-best-practices`
  - `$weapp-vite-vue-sfc-best-practices`
  - `$wevu-best-practices`
- Optional dependency installation (pnpm >=12.11.0): add `skills: { dirs: [".agents/skills"] }` to `pnpm-workspace.yaml` while preserving team settings.
- Run `pnpm install`, then interactive `pnpm approve`; keep approval manual and leave native links to pnpm, not consumer postinstall scripts.
- Native skills come from included direct dependencies and the highest resolved package version per workspace. Preserve manual entries; see the [AI Skills guide](https://vite.weapp.dev/guide/skills) for version-specific approval, names and cleanup.
- Optional migration: `npx skills add sonofmagic/skills --skill native-to-weapp-vite-wevu-migration`. Repository maintenance skills are not consumer defaults.

## Wevu Authoring

- Import runtime APIs from `wevu` in business code.
- Register lifecycle hooks synchronously in `setup()` and avoid hook registration after `await`.
- Prefer `ref`, `reactive`, `computed`, and explicit event contracts over large opaque state writes.
- Use `storeToRefs` when destructuring store state/getters.
- Treat mini-program runtime constraints as primary; do not assume Vue web-only behavior.

## Verification

- 代码检查：`pnpm lint`、`pnpm typecheck`、`pnpm stylelint`；构建：`pnpm build`（输出主包与分包体积）。
- 组件行为：`pnpm build` 后运行 `node scripts/check-<name>.mjs dist`。现有脚本覆盖 icon-defaults、loading-indicator、menu、navigation-bar（含 NavigationRail 系列）、progress、radio、segmented-button、slider。它们在 Node `vm` 中验证编译产物的插槽、上下文与事件桥接，不验证布局、无障碍输出与绘制。
- 视觉验收必须在微信开发者工具中完成：`wv screenshot` 截图，`wv compare` 做基线对比。不要用 Web 运行时或普通浏览器截图代替。
- 文档：`node scripts/check-docs.mjs`。

## Known Pitfalls

- `.gitignore` 中有一行 `scripts`，新增的脚本会被 Git 忽略，需要 `git add -f scripts/<file>`。
- 同一目录下不要同时存在 `foo.ts` 与 `Foo.vue`（仅扩展名或大小写不同）。微信构建能区分，Web 构建会把 `./foo` 解析到 `Foo.vue` 并导致白屏。
- 示例页统一从桶文件 `src/md3e` 导入组件（现有例外：`pull-to-refresh` 示例页直接导入 `.vue` 路径）。不要改成直接导入 `.vue`，除非同时理解 Web 运行时的注册差异（见 `docs/ai/web-runtime.md`）。
- `package.json` 的 `engines.node` 为 `^22.23.4 || ^24.22.1 || >=26.12.1`；低于该范围时工具链只给出警告，但应优先使用受支持的 Node 版本。

## Local Overlay

- If `AGENTS.local.md` exists in this project or directory, read it after this file and apply its project-specific additions.
- 当前版本的 weapp-vite 不再改写本文件，`AGENTS.md` 由本仓库维护：修改时保留顶部的生成标记注释与全部既有规则。若将来工具链重新提供生成能力，把用户自定义规则放到 `AGENTS.local.md`，不要写进生成文件。
