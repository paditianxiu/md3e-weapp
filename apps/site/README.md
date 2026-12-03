# md3e-weapp 组件库官网

官网位于 pnpm 工作区的 `apps/site/`。组件页收录小程序示例工程的 API 文档、示例代码和微信开发者工具截图。首页使用浏览器控件演示组件交互。

## 本地开发

在仓库根目录运行以下命令。

```powershell
pnpm install
pnpm docs:dev
```

构建并预览官网。

```powershell
pnpm docs:build
pnpm docs:preview
```

构建产物位于 `apps/site/.vitepress/dist/`，可部署到静态网站托管服务。

## 组件文档与资源

官网从仓库中的 [`docs/ai/components/`](../../docs/ai/components/)、[`docs/images/components/`](../../docs/images/components/) 和 [`src/md3e/theme.css`](../../src/md3e/theme.css) 生成文档、截图和主题资源。`pnpm docs:dev` 与 `pnpm docs:build` 会自动同步，也可以单独运行 `pnpm docs:sync`。新增组件族时，在 [分类配置](.vitepress/site/catalog.mjs) 中登记。

## 资源出处

交互预览使用 Material Symbols Rounded 子集和 Material Shapes 的 Clover8Leaf 形状，详见 [项目致谢与许可](../../README.md#-致谢与许可)。Material Symbols Rounded 为 Google 的 Apache-2.0 字体。
