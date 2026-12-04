# 组件文档模板与写作规则

本文件是 `docs/ai/components/*.md` 的统一模板。每个组件族（对应 `src/pages/` 下的一个示例页目录）一份文档。
新增或修改组件时，按本模板同步更新对应文档；`docs/ai/README.md` 的组件总表由这些文档的 front matter 汇总而来。

## 写作规则

1. **事实来源优先级**：源码 > `node scripts/dump-component-api.mjs` 的提取结果（props、默认值、emits、slots、CSS 变量的机械清单，默认写到 `.tmp/api-dump.md`）> `docs/legacy/README.md`（旧版说明）。文档中的每个属性、事件、插槽、CSS 变量都必须能在源码中找到依据。
2. **不得编造**。未在源码中确认的内容不要写入。旧文档与源码不一致时以源码为准，并在文末「与旧文档的差异」逐条列出（旧文档原文 + 源码实际情况），不得静默删除。
3. **示例代码必须来自示例页** `src/pages/<family>/index.vue`。可以裁剪、合并同一示例页内的片段，使其可独立运行；不要凭空创造示例页没有的用法。每个示例标注来源文件。示例页引用的私有子组件（如 `PullToRefreshDemo`）要说明。
4. **代码风格**与项目一致：单引号、无分号、2 空格缩进、`<script setup lang="ts">`、运行时 API 从 `wevu` 导入、组件从 `../../md3e`（桶文件）导入。路径按示例页所在深度书写。
5. **语言**：简体中文。组件名、属性名、事件名、文件路径用反引号。语气正式、简洁，面向 AI 代理与开发者。
6. **表格必填**：Props 的「类型」写 TS 类型；「默认值」写源码 `withDefaults` 的值，没有默认值写 `—` 并在说明里注明「未传入时为 `undefined`」。布尔属性注明「提供即为 true」或「默认 `false`」。
7. **平台限制要写明**：是否使用 `page-container`（微信原生弹层宿主，每页同时只能存在一个展开实例）、`virtualHost`、触控区域尺寸、无障碍（aria）约定。
8. **引用不存在的文件要标注**。旧文档引用的 `NOTICE` / `LICENSE` 等文件在本仓库不存在的，保留原说明并写明「本仓库当前不含该文件」。

## 模板

````markdown
---
family: <与 src/pages/<family> 同名>
title: <英文名> <中文名>
components:
  - name: <组件导出名>
    source: <源文件路径>
    internal: <可选；true 表示内部实现组件，未经 src/md3e/index.ts 导出>
demo: src/pages/<family>/index.vue
screenshot: docs/images/components/<family>.png
pageContainer: <true | false>
---

# <英文名> <中文名>

> 一句话定位。

## 用途

<解决什么问题、典型场景，2–4 句。>

## 导入

```vue
<script setup lang="ts">
import type { <导出的类型> } from '../../md3e'
import { <组件> } from '../../md3e'
</script>
```

## 示例（摘自示例页）

### <示例标题>

来源：[`src/pages/<family>/index.vue`](../../../src/pages/<family>/index.vue)

```vue
<script setup lang="ts">
import { ref } from 'wevu'
// ...
</script>

<template>
  <!-- ... -->
</template>
```

<2–4 个示例，覆盖该组件族的主要用法；每个示例可独立复制使用。>

## 组件一览

| 组件        | 源文件                        | 说明                     |
| ----------- | ----------------------------- | ------------------------ |
| `Md3eX`     | [`src/...`](../../../src/...) | 公开组件                 |
| `Md3eXBase` | [`src/...`](../../../src/...) | 内部实现组件，不对外导出 |

## API

### Md3eX

#### Props

| 属性      | 类型                  | 默认值     | 说明 |
| --------- | --------------------- | ---------- | ---- |
| `variant` | `'filled' \| 'tonal'` | `'filled'` | 外观 |

#### Emits

| 事件     | 参数               | 触发时机   |
| -------- | ------------------ | ---------- |
| `change` | `(value: boolean)` | 用户切换后 |

#### Slots

| 插槽      | 作用域参数 | 说明     |
| --------- | ---------- | -------- |
| `default` | —          | 标签内容 |

#### CSS 变量与尺寸

| 变量             | 作用   | 默认值 / 说明  |
| ---------------- | ------ | -------------- |
| `--md3e-x-color` | 前景色 | 取自主题 token |

<每个公开组件重复以上四节；顺序与「组件一览」一致。>

## 行为与约束

- 受控 / 非受控规则、`v-model` 绑定值类型、`null` 的含义。
- 事件触发顺序；禁用、只读时是否触发。
- 无障碍：`aria-label`、`aria-role` 的默认值与建议。
- 平台限制：`page-container`、每页一个实例、`virtualHost`、触控区域。

## 主题

<浅色 / 深色主题支持；在任意容器添加 `md3e-theme--dark` 可切换该容器内的组件主题；可覆盖的变量。>

## 已知限制

<没有则写「无」。>

## 与旧文档的差异

<逐条列出旧 README 与源码不一致之处。没有差异时删除本节。>
````

## 维护流程

1. 新增组件：在 `src/md3e/index.ts` 导出 → 新建示例页 → 执行 `node scripts/check-docs.mjs` 确认总表覆盖。
2. 修改组件 API：同一提交内更新对应 `docs/ai/components/<family>.md`。
3. 更新截图：`node scripts/capture-docs-screenshots.mjs`（需微信开发者工具已登录且开启服务端口）。
