# 快速开始

md3e-weapp 面向微信小程序，使用 weapp-vite 构建，组件采用 wevu 的 Vue 单文件组件写法。当前示例工程通过引用源码接入组件库。

## 运行示例工程

1. 安装 Node.js `^22.23.4`、`^24.22.1` 或 `>=26.12.1`，以及支持工作区 `skills` 配置的 pnpm。安装微信开发者工具并开启服务端口。
2. 获取源码并启动开发构建。

```bash
git clone https://github.com/paditianxiu/md3e-weapp.git
cd md3e-weapp
pnpm install
pnpm dev:open
```

也可以先运行 `pnpm build`，再在微信开发者工具中导入项目根目录。`project.config.json` 指定产物目录为 `dist/`，示例配置使用 `touristappid`。

## 接入已有项目

在基于 weapp-vite 和 wevu 的小程序项目中安装。

```bash
npm i @md3e/ui
```

使用 7.12.2 或兼容版本的 weapp-vite 和 wevu，并启用 `glass-easel`。插槽和 WXSS 构建配置见 [npm 包说明](https://github.com/paditianxiu/md3e-weapp/blob/main/npm/README.md)。

在 `src/app.vue` 的全局样式中引入主题。

```vue
<style>
@import '@md3e/ui/theme.css';
</style>
```

在页面中按需导入组件。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eSwitch } from '@md3e/ui'

const notifications = ref(false)
</script>

<template>
  <view>
    <Md3eSwitch v-model="notifications" aria-label="开启消息通知" />
    <Md3eButton variant="filled" @tap="notifications = true">
      开启通知
    </Md3eButton>
  </view>
</template>
```

## 继续阅读

- 在组件总览中查找 API、插槽、事件及来自示例工程的代码。[组件总览](../components/)
- 了解深色模式、主题变量与局部覆盖。[主题定制](./theming)
- 查看原生弹层限制、受控与非受控用法等开发约定。[源码仓库](https://github.com/paditianxiu/md3e-weapp/blob/main/AGENTS.md)
