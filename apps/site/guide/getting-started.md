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

适用于基于 weapp-vite 和 wevu 的小程序项目。npm 安装与主题入口见 [包说明](https://github.com/paditianxiu/md3e-weapp/blob/main/npm/README.md)。以下为复制源码的接入方式。

1. 从示例工程将完整的 `src/md3e/` 复制到你的项目。如果只复制部分目录，需同步移除未复制的导出并保留用到组件的依赖。
2. 在 `src/app.vue` 的全局样式中引入主题。

```vue
<style>
@import './md3e/theme.css';
</style>
```

3. 在页面中导入要用的组件。下面的路径适用于 `src/pages/example/index.vue`。

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton, Md3eSwitch } from '../../md3e'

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
