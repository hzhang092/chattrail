<p align="center">
  <img src="public/preview.png" alt="Plugin Preview">
</p>

# 🕰️ ChatGPT 对话时间轴插件

> 🇺🇸 English version available in [here](./README.md)

本仓库 fork 自 [Reborn14 的 ChatGPT Conversation Timeline](https://github.com/Reborn14/chatgpt-conversation-timeline)，原插件由 **Reborn14** 创建。**hzhang092** 在原作者的工作基础上继续维护、开发和修复此分支，沿用 MIT 开源协议。

**3.3.1** 版本修复了 ChatGPT 更新消息布局后时间轴圆点、预览和滚动失效的问题。请从[此分支的发布页面](https://github.com/hzhang092/chatgpt-conversation-timeline/releases/latest)下载。

为你的 AI 对话添加一个交互式的时间轴。**现已同时支持 ChatGPT、DeepSeek 与 Google Gemini！**

本插件为 ChatGPT、DeepSeek 与 Google Gemini 的对话页面添加了时间轴导航功能，让你能轻松地跳转至任意消息，提升浏览效率。

---

## ✨ 插件功能特色

- **🌐 支持多平台**: 同时为 **ChatGPT**、**DeepSeek** 和 **Google Gemini** 提供无缝的时间轴导航体验。
- **📍 一键跳转**: 为每条用户消息生成可点击锚点，支持一键跳转任意消息位置。
- **⭐ 标记重点**: 支持长按标记重点内容，并在时间轴上高亮显示。标记将保存在本地，刷新后依然保留。
- **🌗 自动主题**: 自动适应各个平台的深色/浅色主题。
- **⚙️ 完全控制**: 通过简洁的弹窗菜单，你可以一键全局启用/禁用，或为每个网站单独设置。

---

## 🧩 安装方式（适用于 Chrome / Edge 浏览器）

### 原作者的 Chrome 应用商店版本

下面的商店链接属于原项目。安装此分支及其修复，请使用下方的手动安装步骤。

👉 [前往 Chrome 应用商店安装插件](https://chromewebstore.google.com/detail/ickndngbbabdllekmflaaogkpmnloalg?utm_source=item-share-cb)

---

### 🛠 手动安装方式（抢先体验新功能）

此方法可以让你立即使用最新版本，无需等待应用商店的审核。

1. 从[此分支的最新发布页面](https://github.com/hzhang092/chatgpt-conversation-timeline/releases/latest)下载扩展 ZIP 并解压，或下载本仓库并找到 `extension/` 文件夹。
2. 打开浏览器，访问：`chrome://extensions/`
3. 右上角开启「开发者模式」。
4. 点击「加载已解压的扩展程序」。
5. 选择解压后包含 `manifest.json` 的文件夹，或仓库中的 `extension/` 文件夹进行加载。

更新已加载的扩展后，请在扩展卡片上点击「重新加载」，并刷新 ChatGPT 页面。

> 安装成功后，打开任意 ChatGPT、DeepSeek 或 Gemini 的会话页面，即可看到页面右侧出现对话时间轴。


## 🙏 致谢

感谢原作者 **Reborn14** 创建并开源本插件，使此分支能够在其工作基础上继续开发。

本项目的灵感来源于 Google AI Studio 中优雅直观的对话时间线。  
我们希望将这种高效的时间轴式导航方式带给更多 AI 聊天平台的用户。

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 协议。

## 开发检查

在仓库根目录运行 `node scripts/test-chatgpt-dom.cjs`，检查新版 ChatGPT 的消息识别、预览、重复消息标识及跳转目标。3.3.1 的圆点、预览和滚动也已在 ChatGPT 页面上人工验证。
