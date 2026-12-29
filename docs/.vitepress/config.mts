import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'CharacterCenter · 角色中心',
  description: '基于 AI 的虚拟角色外观创作工具，支持参考图与参数搭配，生成角色设定图与三视图。',
  appearance: 'force-dark',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '192x192', href: '/favicon-192.png' }],
    ['meta', { name: 'theme-color', content: '#f7f7f4' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:title', content: 'CharacterCenter · 角色中心' }],
    ['meta', { name: 'og:description', content: '基于 AI 的虚拟角色外观创作工具，一键生成角色设定图与三视图。' }]
  ],
  themeConfig: {
    logo: '/icon.png',
    siteTitle: 'CharacterCenter',
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/', activeMatch: '/guide/' },
      { text: '下载', link: '/download' },
      {
        text: '预设库',
        link: 'https://github.com/CharacterCenter/CharacterCenter-Preset'
      },
      { text: '关于', link: '/about' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/guide/' },
            { text: '功能特性', link: '/guide/features' },
            { text: '界面与操作', link: '/guide/workspace' },
            { text: '常见问题', link: '/guide/faq' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/CharacterCenter' }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    footer: {
      message: '本软件为开源免费软件，请勿相信任何收费行为。',
      copyright: '基于 GPL-3.0 协议开源 · Copyright © 2026 CharacterCenter'
    }
  }
})
