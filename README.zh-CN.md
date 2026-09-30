# ChatTrail — AI 对话时间轴

**快速浏览 ChatGPT、Gemini 和 DeepSeek 中的长对话。**

ChatTrail 在对话右侧添加时间轴，让你快速跳转到之前的提问、预览消息并收藏重要内容，无需反复滚动整个页面。

**[下载最新版本](https://github.com/hzhang092/chattrail/releases/latest)** · [反馈问题](https://github.com/hzhang092/chattrail/issues) · [English](./README.md)

<p align="center">
  <img src="public/preview.png" alt="带有可点击消息标记的对话时间轴">
</p>

## 为什么选择 ChatTrail？

ChatTrail 由 **hzhang092** 持续维护，在 ChatGPT Conversation Timeline 的基础上继续开发。2026 年 9 月 27 日发布的 **3.3.1** 版本修复了 ChatGPT 更新消息布局后时间轴圆点、消息预览和滚动失效的问题。

## 功能

- **快速跳转：** 点击时间轴标记，返回对应的用户消息。
- **消息预览：** 跳转前查看内容，找到需要的对话位置。
- **收藏重点：** 长按标记重要消息；收藏保存在本地，刷新后依然保留。
- **多平台支持：** 适用于 ChatGPT、Google Gemini 和 DeepSeek。
- **自动主题：** 跟随网站的浅色或深色主题。
- **按网站控制：** 在扩展弹窗中全局启用或禁用，也可单独设置每个网站。

## 在 Chrome 或 Edge 中安装

1. 从[最新发布页面](https://github.com/hzhang092/chattrail/releases/latest)下载扩展 ZIP 并解压。
2. Chrome 打开 `chrome://extensions/`，Edge 打开 `edge://extensions/`。
3. 开启「开发者模式」。
4. 点击「加载已解压的扩展程序」，选择解压后包含 `manifest.json` 的文件夹。
5. 打开 ChatGPT、Gemini 或 DeepSeek 的会话页面，时间轴将显示在右侧。

如果下载或克隆的是整个仓库，第 4 步请选择仓库中的 `extension/` 文件夹。

**更新：** 下载并解压新版本，替换已安装扩展文件夹中的文件，在扩展卡片上点击「重新加载」，然后刷新会话页面。

ChatTrail 目前通过 GitHub 发布页面分发。原项目的 Chrome 应用商店页面提供的是原版扩展，而非 ChatTrail。

## 开发

将 `extension/` 文件夹作为已解压的扩展加载。修改后重新加载扩展并刷新会话页面。

在仓库根目录运行 ChatGPT 回归检查：

```sh
node scripts/test-chatgpt-dom.cjs
```

检查覆盖消息识别、消息预览、重复消息标识及跳转目标。3.3.1 的圆点、预览和滚动也已在 ChatGPT 页面上人工验证。

## 致谢与协议

ChatTrail 基于 [Reborn14 的 ChatGPT Conversation Timeline](https://github.com/Reborn14/chatgpt-conversation-timeline) 开发。感谢 **Reborn14** 创建并开源原版扩展。时间轴导航的灵感来源于 Google AI Studio。

本项目采用 [MIT License](LICENSE)，保留原作者的版权声明。
