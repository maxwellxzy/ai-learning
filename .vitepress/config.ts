import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'AI 学习指南',
  description: '前端开发者的 AI 学习指南 — 从零开始掌握 AI 辅助开发',
  lang: 'zh-CN',
  cleanUrls: true,
  ignoreDeadLinks: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.svg' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap', rel: 'stylesheet' }],
  ],

  markdown: {
    lineNumbers: true,
  },

  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'AI 学习指南',

    nav: [
      { text: '首页', link: '/' },
      { text: '开始学习', link: '/guide/basics' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '学习路径',
          items: [
            { text: '① 如何学习 AI 基础', link: '/guide/basics' },
            { text: '② Vibe Coding 实战教程', link: '/guide/vibe-coding' },
            { text: '③ MCP 与 Skills 指南', link: '/guide/mcp-skills' },
            { text: '④ AI 辅助调试与测试', link: '/guide/testing' },
            { text: '⑤ AI Agent 自主工作流', link: '/guide/agent' },
            { text: '⑥ AI 设计工作流', link: '/guide/design' },
          ],
        },
      ],
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清除查询',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },

    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '主题',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    lastUpdated: { text: '最后更新' },
  },
})
