import { defineConfig } from 'vitepress'
import { categories, repository } from './site/catalog.mjs'
import components from './site/components.json' with { type: 'json' }

const componentById = new Map(components.map(component => [component.id, component]))

export default defineConfig({
  lang: 'zh-CN',
  srcExclude: ['README.md'],
  title: 'md3e-weapp',
  description: '面向微信小程序的 Material 3 Expressive 组件库',
  head: [
    ['meta', { name: 'theme-color', content: '#f9f8ff' }],
  ],
  themeConfig: {
    skipToContentLabel: '跳到正文',
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/getting-started', activeMatch: '^/guide/' },
      { text: '组件', link: '/components/', activeMatch: '^/components/' },
    ],
    sidebar: {
      '/guide/': [
        { text: '开发指南', items: [
          { text: '快速开始', link: '/guide/getting-started' },
          { text: '主题定制', link: '/guide/theming' },
        ] },
      ],
      '/components/': [
        { text: '组件总览', link: '/components/' },
        ...categories.map(category => ({
          text: category.label,
          collapsed: false,
          items: category.families.map(id => ({
            text: componentById.get(id)!.title,
            link: `/components/${id}`,
          })),
        })),
      ],
    },
    socialLinks: [{ icon: 'github', link: repository }],
    outline: { level: [2, 3], label: '本页目录' },
    lastUpdated: false,
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '清除搜索',
            backButtonTitle: '返回',
            noResultsText: '未找到结果',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车键',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '向上箭头',
              navigateDownKeyAriaLabel: '向下箭头',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc 键',
            },
          },
        },
      },
    },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换浅色模式',
    darkModeSwitchTitle: '切换深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    docFooter: { prev: '上一页', next: '下一页' },
    footer: {
      message: '基于 Material 3 Expressive，为微信小程序设计。',
      copyright: 'md3e-weapp · MIT License',
    },
  },
})
