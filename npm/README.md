# @md3e/ui

适用于微信小程序的 Material 3 Expressive 组件库。组件使用 TypeScript 和 Vue SFC，由应用的 weapp-vite 编译。

## 安装

在基于 weapp-vite 和 wevu 的微信小程序项目中运行其中一条命令。两个依赖的版本均需符合 `^7.12.2`。

```sh
pnpm add @md3e/ui
# 或
npm install @md3e/ui
```

## 配置

在应用现有的 `defineAppJson({...})` 或 `app.json` 配置中启用 `glass-easel`。在 `defineAppJson` 中添加 `componentFramework: 'glass-easel'`，JSON 中写作 `"componentFramework": "glass-easel"`。

将以下设置合并到项目的 `weapp-vite.config.ts`。示例以 `src/` 为源码目录，使用其他目录的项目应保留自己的 `srcRoot`。两个模板选项一起启用微信原生插槽上下文，`cssMinify: false` 保留 WXSS 可编译的选择器。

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

## 使用

在 `app.vue` 的全局样式中引入主题。

```vue
<style>
@import '@md3e/ui/theme.css';
</style>
```

在页面中按需导入组件。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton } from '@md3e/ui'

const saved = ref(false)
</script>

<template>
  <Md3eButton v-model:selected="saved" variant="tonal" aria-label="收藏">
    {{ saved ? '已收藏' : '收藏' }}
  </Md3eButton>
</template>
```

公开组件与类型从 `@md3e/ui` 导入。主题的公开入口是 `@md3e/ui/theme.css`。完成 weapp-vite 构建后，在微信开发者工具中预览产物目录。

- [快速开始与源码迁移](https://github.com/paditianxiu/md3e-weapp/blob/main/apps/site/guide/getting-started.md)
- [组件 API 与示例](https://github.com/paditianxiu/md3e-weapp/blob/main/docs/ai/README.md#组件索引)
- [主题定制](https://github.com/paditianxiu/md3e-weapp/blob/main/apps/site/guide/theming.md)

许可证及第三方来源见 `LICENSE`、`NOTICE` 与 `licenses/`。
