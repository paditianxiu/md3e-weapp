<script setup>
import '../.vitepress/site/md3e-theme.css'
</script>

# 主题定制

组件通过 `--md3e-color-*` 变量读取颜色。在 `app.vue` 的全局样式中引入 `@md3e/ui/theme.css` 后，页面默认继承浅色主题。完整配置见 [快速开始](./getting-started#引入主题)。

## 浅色与深色主题

在容器上设置 `md3e-theme--dark` 可以让内部组件使用深色配色，也可以用 `md3e-theme--light` 局部恢复浅色配色。

<div class="theme-examples">
  <div class="theme-example md3e-theme--light"><strong>浅色</strong><span>Primary</span><span>Secondary container</span></div>
  <div class="theme-example md3e-theme--dark"><strong>深色</strong><span>Primary</span><span>Secondary container</span></div>
</div>

```vue
<script setup lang="ts">
import { Md3eButton } from '@md3e/ui'
</script>

<template>
  <view class="md3e-theme--dark example-surface">
    <Md3eButton variant="filled">深色按钮</Md3eButton>
  </view>
</template>

<style>
.example-surface {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface);
}
</style>
```

## 局部覆盖

在容器中成对覆盖色彩角色，组件会继承这些变量。更换容器色时，也要检查对应内容色的对比度。

```css
.brand-theme {
  --md3e-color-primary: #355ca8;
  --md3e-color-on-primary: #fff;
  --md3e-color-primary-container: #d8e2ff;
  --md3e-color-on-primary-container: #0f2858;
}
```

| 角色 | 常见用途 |
| --- | --- |
| `primary` / `on-primary` | 主操作的容器与内容 |
| `primary-container` / `on-primary-container` | 较低强调的主色容器与内容 |
| `secondary-container` / `on-secondary-container` | 次级操作或选中状态 |
| `surface` / `on-surface` | 页面背景与正文 |
| `surface-container` / `on-surface-variant` | 表面容器与辅助内容 |
| `outline` / `outline-variant` | 边框与分隔 |
| `error` / `on-error` | 错误状态与内容 |

组件文档的样式章节也列出了相关组件变量。[查看完整主题源码](https://github.com/paditianxiu/md3e-weapp/blob/main/src/md3e/theme.css)
