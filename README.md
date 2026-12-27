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
      Layout.vue        布局（注入首页 Hero 预览与扩展区块）
      custom.css        全局样式与主题变量
      components/
        HeroMock.vue    首页软件界面预览
        HomeExtra.vue   首页创作流程与底部 CTA
  public/               静态资源（logo、图标等）
  index.md              首页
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
