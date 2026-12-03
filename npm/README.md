# md3e-weapp

适用于微信小程序的 Material 3 Expressive 组件库。组件使用 TypeScript 和 Vue SFC，由应用的 weapp-vite 编译。

## 安装

```sh
pnpm add md3e-weapp
```

使用 weapp-vite 和 wevu 7.12.2 或兼容版本，并在 `app.json` 中启用 `glass-easel`。对于使用 `defineAppJson` 的工程，将 `componentFramework: 'glass-easel'` 放到宏的配置中。

在 `app.vue` 的全局样式中引入主题。

```vue
<style>
@import 'md3e-weapp/theme.css';
</style>
```

在页面中按需导入组件。

```vue
<script setup lang="ts">
import { Md3eButton } from 'md3e-weapp'
</script>

<template>
  <Md3eButton variant="filled">确认</Md3eButton>
</template>
```

在 `weapp-vite.config.ts` 中启用具名插槽的原生上下文，并保留 WXSS 的逻辑属性。

```ts
import { defineConfig } from 'weapp-vite'

export default defineConfig({
  build: { target: 'es2019', cssMinify: false },
  weapp: { vue: { template: { scopedSlotsRequireProps: true, nativeSlotContext: true } } },
})
```

组件文档和示例见 [GitHub 仓库](https://github.com/paditianxiu/md3e-weapp)。许可证及第三方来源见 `LICENSE`、`NOTICE` 与 `licenses/`。
