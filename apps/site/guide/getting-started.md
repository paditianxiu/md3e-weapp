# 快速开始

`@md3e/ui` 是为微信小程序提供的 Material 3 Expressive 组件库。包内的 TypeScript 和 Vue 单文件组件由项目的 weapp-vite 编译，由 wevu 提供运行时。

## 安装 npm 包

在已有的 weapp-vite + wevu 项目中运行其中一条命令。包要求 weapp-vite 和 wevu 的版本符合 `^7.12.2`。

```bash
pnpm add @md3e/ui
# 或
npm install @md3e/ui
```

[查看 npm 包](https://www.npmjs.com/package/@md3e/ui)

## 配置微信小程序

在应用现有的 `defineAppJson({...})` 或 `app.json` 配置中添加 `componentFramework: 'glass-easel'`（JSON 中写作 `"componentFramework": "glass-easel"`）。

将以下选项合并到 `weapp-vite.config.ts`。示例以 `src/` 为源码目录，使用其他目录的项目应保留自己的 `srcRoot`。两个模板选项一起启用微信原生插槽上下文，`cssMinify: false` 避免将 CSS 逻辑属性转换为 WXSS 无法编译的选择器。

```ts
import { defineConfig } from 'weapp-vite'

export default defineConfig({
  build: {
    target: 'es2019',
    cssMinify: false,
  },
  weapp: {
    srcRoot: 'src',
    vue: {
      template: {
        scopedSlotsRequireProps: true,
        nativeSlotContext: true,
      },
    },
  },
})
```

## 引入主题

在应用入口（通常是 `src/app.vue`）的全局样式中引入主题一次。页面默认继承浅色主题，深色模式和局部覆盖见 [主题定制](./theming)。

```vue
<style>
@import '@md3e/ui/theme.css';
</style>
```

## 使用组件

在页面的 `<script setup>` 中按需导入公开组件和类型，响应式 API 从 `wevu` 导入。下面的收藏按钮摘自 Button 示例页。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eIcon } from '@md3e/ui'

const saved = ref(false)
</script>

<template>
  <Md3eButton v-model:selected="saved" variant="tonal" aria-label="收藏">
    <template #icon>
      <Md3eIcon name="favorite" :fill="saved" />
    </template>
    {{ saved ? '已收藏' : '收藏' }}
  </Md3eButton>
</template>
```

运行项目的 weapp-vite 构建，然后在微信开发者工具中预览产物目录。查阅属性、事件、插槽和示例时，从 [组件总览](../components/) 进入对应页面。

## 从复制源码迁移

1. 将公开组件和类型的导入路径从 `../md3e` 等相对路径改为 `@md3e/ui`。
2. 将应用中的 `@import './md3e/theme.css';` 改为 `@import '@md3e/ui/theme.css';`。
3. 核对自定义改动和内部模块引用，确认项目已无旧引用且构建通过后，再移除原先复制的 `src/md3e/`。

## 运行仓库示例

需要 Node.js `^22.23.4 || ^24.22.1 || >=26.12.1`、pnpm ≥ 12.11.0，以及已登录并开启服务端口的微信开发者工具。

```bash
git clone https://github.com/paditianxiu/md3e-weapp.git
cd md3e-weapp
pnpm install
pnpm dev:open
```

也可以先运行 `pnpm build`，再在微信开发者工具中导入项目根目录。`project.config.json` 指定产物目录为 `dist/`，示例配置使用 `touristappid`。该仓库的示例直接引用 `src/md3e/`，方便同时调试组件源码与页面。
