# 下载 CharacterCenter

CharacterCenter 是开源免费的桌面软件，所有安装包与源码均通过 GitHub 发布。

<div class="dl-card">
  <div class="dl-info">
    <div class="dl-tag">LATEST RELEASE</div>
    <div class="dl-title">CharacterCenter 角色中心</div>
    <div class="dl-desc">Windows 桌面端 · 基于 GPL-3.0 协议开源 · 永久免费</div>
  </div>
  <div class="dl-actions">
    <a class="dl-btn primary" href="https://github.com/CharacterCenter/CharacterCenter/releases" target="_blank" rel="noreferrer">前往 GitHub Releases 下载</a>
    <a class="dl-btn" href="https://github.com/CharacterCenter/CharacterCenter" target="_blank" rel="noreferrer">查看源码仓库</a>
  </div>
</div>

## 系统要求

| 项目 | 要求 |
| --- | --- |
| 操作系统 | Windows 10 / 11（x64） |
| 运行环境 | 本地生成引擎（推荐 ComfyUI）及对应模型文件 |
| 磁盘空间 | 软件本身占用较小；模型文件视所选方案而定 |
| 网络 | 首次拉取预设需要访问 GitHub，日常使用可完全离线 |

::: warning 关于收费
**本软件为开源免费软件，请勿相信任何收费行为。** 任何以本软件名义要求付费下载、付费激活或付费解封的行为均与项目无关。
:::

## 首次安装说明

1. 安装并启动软件后，先到「编辑 → 设置」配置本地生成引擎。
2. 软件默认不携带预设，请在设置的高级设置或预设管理页拉取官方预设。
3. 新建角色工程，即可开始创作。

## 从源码构建

```bash
git clone https://github.com/CharacterCenter/CharacterCenter.git
cd CharacterCenter
npm install
npm run dev    # 开发模式
npm start      # 构建前端并启动桌面程序
```

## 预设库

官方预设单独托管在 [CharacterCenter-Preset](https://github.com/CharacterCenter/CharacterCenter-Preset)，由软件内一键拉取，也可以手动查看其中的清单与参考图。
