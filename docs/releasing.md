# 发布 @md3e/ui

`@md3e/ui` 已发布到 npm。使用者可按 [安装指南](../apps/site/guide/getting-started.md) 接入。发布版本由 [`npm/package.json`](../npm/package.json) 管理，包内包含组件源码、主题和许可证。

## 打包

```sh
npm run build:npm
```

产物位于 `.tmp/npm/md3e-ui-<version>.tgz`。可以在使用兼容版本 weapp-vite 和 wevu 的项目中安装这个文件，再运行该项目的微信构建。

## 发布新版本

修改 `npm/package.json` 的版本号，提交并推送。推送与版本匹配的 Git 标签，例如 `v0.1.1`，会启动发布工作流。

```sh
git tag v0.1.1
git push origin v0.1.1
```

工作流使用 GitHub 托管的 runner 和 npm OIDC。`id-token: write` 用于换取发布凭证，无需配置 `NPM_TOKEN`。

## 初始化新包及配置可信发布

`npm trust` 要求包已经存在。若 `npm view @md3e/ui version` 返回 404，先使用拥有 `md3e` 组织发布权限并已启用 2FA 的 npm 账户登录，检查打包产物后发布首个版本。

```sh
npm login --registry https://registry.npmjs.org/
npm run build:npm
npm publish .tmp/npm/md3e-ui-0.1.0.tgz --access public
npm view @md3e/ui version
```

将 `.github/workflows/publish.yml` 提交到 `paditianxiu/md3e-weapp` 后，在 npm 的包设置中添加 GitHub Actions Trusted Publisher，或使用 npm CLI 11.15.0 及以上版本配置。

```sh
npm trust github @md3e/ui --repo paditianxiu/md3e-weapp --file publish.yml --allow-publish
```

网页设置应填写 GitHub 用户 `paditianxiu`、仓库 `md3e-weapp`、工作流文件 `publish.yml`，Environment 留空，启用直接发布。新绑定需在两天内完成第一次 OIDC 发布。参见 [npm Trusted Publishing 文档](https://docs.npmjs.com/trusted-publishers/) 和 [npm trust 文档](https://docs.npmjs.com/cli/v11/commands/npm-trust/) 。
