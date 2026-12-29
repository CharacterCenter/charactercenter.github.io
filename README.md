# charactercenter.github.io

CharacterCenter（角色中心）项目官网，基于 [VitePress](https://vitepress.dev/) 构建。

## 本地开发

需要 Node.js 18 及以上版本。

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 构建生产版本（输出到 docs/.vitepress/dist）
npm run build

# 本地预览构建结果
npm run preview
```

## 目录结构

```
docs/
  .vitepress/
    config.mts          站点配置（导航、侧边栏、搜索、页脚）
    theme/
      index.ts          自定义主题入口
      Layout.vue        布局（首页渲染官网模板，其余页面使用默认文档布局）
      custom.css        文档页全局样式与主题变量
      components/
        cursor/         首页：cursor.com 复刻模板（layout: cursor-home）
          content.ts    模板全部文案与链接（替换内容只改这里）
          cursor.css    设计变量、导航、按钮与版式
          CursorHome.vue  页面组装与滚动进入动画
          CursorNav.vue   顶部导航（悬停下拉 + 移动端面板）
          CursorAnnounce.vue  首屏全屏品牌公告
          CursorHero.vue      主 Hero
          CursorLogos.vue     客户 Logo 墙
          CursorFeatures.vue  四段交替特性（含终端安装命令卡片）
          CursorVoices.vue    用户评价（3×2 卡片）
          CursorFrontier.vue  Stay on the frontier 三列卡片
          CursorTeam.vue      团队介绍条
          CursorCta.vue       底部行动号召
          CursorFooter.vue    页脚（5 列链接）
          CursorMark.vue      Logo 标识
          FitBox.vue          等比缩放画盒（示意画按设计稿尺寸绘制）
          mocks/              各区块的界面示意（纯 HTML/CSS 占位）
            HeroMock.vue / MockMission.vue / MockCloud.vue / MockTools.vue
            MockBot.vue / MockModels.vue / MockMobile.vue / MockCode.vue
        HeroMock.vue    旧版首页界面预览（仅默认 layout: home 时使用）
        HomeExtra.vue   旧版首页扩展区块（仅默认 layout: home 时使用）
  public/               静态资源（logo、图标等）
  index.md              首页（frontmatter: layout: cursor-home）
  guide/                使用指南（快速开始、功能特性、界面与操作、常见问题）
  download.md           下载页
  about.md              关于页
.github/workflows/
  deploy.yml            推送到 main 时自动构建并部署到 GitHub Pages
```

## 部署

仓库已包含 GitHub Actions 工作流：推送到 `main` 分支后会自动执行 `npm ci && npm run build`，并将 `docs/.vitepress/dist` 部署到 GitHub Pages。

首次部署前需要在 GitHub 仓库的 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。

## 相关仓库

- 主程序：[CharacterCenter/CharacterCenter](https://github.com/CharacterCenter/CharacterCenter)
- 预设库：[CharacterCenter/CharacterCenter-Preset](https://github.com/CharacterCenter/CharacterCenter-Preset)

## 开源协议

基于 GNU General Public License v3.0（GPL-3.0）开源。
