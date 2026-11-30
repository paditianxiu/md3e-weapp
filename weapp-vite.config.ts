import { defineConfig } from 'weapp-vite'

export default defineConfig(() => ({
  build: {
    // Lower optional chaining and nullish coalescing for WeChat preview.
    target: 'es2019',
    minify: true,
    // CSS minification lowers logical properties to selectors WXSS cannot compile.
    cssMinify: false,
  },
  weapp: {
    srcRoot: 'src',
    autoRoutes: { include: ['home/**', 'pages/*/index'] },
    // Keep demo pages and their larger components in the same subpackage.
    subPackages: { pages: {} },
    chunks: {
      // Keep the shared chip helper at the same path in full and incremental builds.
      preserveModules: ['md3e/chip/use-chip-press.ts'],
    },
    hmr: { runtime: 'classic' },
    vue: {
      template: { scopedSlotsRequireProps: true, nativeSlotContext: true },
    },
  },
  // weapp-vite 内置的 Vue 支持会自动处理 .vue 文件，不需要额外插件
}))
