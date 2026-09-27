<p align="center">
  <img src="public/preview.png" alt="Plugin Preview">
</p>

# 🕰 ChatGPT Conversation Timeline Extension

> 🇨🇳 查看中文版：[README.zh-CN.md](./README.zh-CN.md)

This repository is a fork of [Reborn14's ChatGPT Conversation Timeline](https://github.com/Reborn14/chatgpt-conversation-timeline). The original extension was created by **Reborn14**. This fork is maintained by **hzhang092**, continuing development and fixes on top of the original author's work under the MIT License.

Version **3.3.1** restores timeline dots, previews, and scrolling for ChatGPT's updated message layout. Download this fork from [its releases](https://github.com/hzhang092/chatgpt-conversation-timeline/releases/latest).

An extension that adds an interactive timeline to your AI chat conversations. **Now supports ChatGPT, DeepSeek, and Google Gemini!**

This extension adds an interactive timeline bar to your conversation pages, helping you quickly understand the structure of the dialogue and jump to any message with a single click.

---

## ✨ Features

- **🌐 Multi-Platform Support**: Works seamlessly on **ChatGPT**, **DeepSeek**, and **Google Gemini**.
- **📍 Clickable Markers**: Instantly jump to any point in the conversation via clickable markers for each user message.
- **⭐ Star Messages**: Long-press a message to star it, and see it highlighted on the timeline. Stars are saved locally and persist across sessions.
- **🌗 Auto-Theming**: Automatically adapts to the light/dark theme of each platform.
- **⚙️ Full Control**: A simple popup menu allows you to enable or disable the timeline globally or for each site individually.

---

## 🧩 How to Install (Chrome / Edge)

### Original author's Chrome Web Store version

The listing below belongs to the original project. To install this fork and its fixes, use the manual installation steps below.

👉 [Install from Chrome Web Store](https://chromewebstore.google.com/detail/ickndngbbabdllekmflaaogkpmnloalg?utm_source=item-share-cb)

---

### 🛠 Manual Installation (Get new features faster)

This method allows you to use the latest version immediately, without waiting for the Chrome Web Store review process.

1. Download the extension ZIP from [this fork's latest release](https://github.com/hzhang092/chatgpt-conversation-timeline/releases/latest) and extract it, or download this repository and locate the `extension/` folder.
2. In your browser, go to: `chrome://extensions/`
3. Enable “Developer Mode” (top right).
4. Click **“Load unpacked”**.
5. Select the extracted folder containing `manifest.json` (or the repository's `extension/` folder) to install.

After updating an unpacked installation, click **Reload** on the extension's card and refresh ChatGPT.

> After installation, open any ChatGPT, DeepSeek, or Gemini conversation and the timeline will appear on the right.

## 🙏 Acknowledgement

Thanks to **Reborn14**, the original author, for creating and open-sourcing the extension that this fork continues to develop.

Inspired by the clean and efficient timeline navigation interface from **Google AI Studio**.  
We aim to bring the same intuitive experience to more AI chat platforms.

---

## 📄 License

This project is open-sourced under the [MIT License](LICENSE).

## Development check

Run `node scripts/test-chatgpt-dom.cjs` from the repository root to check the updated ChatGPT message detection, previews, duplicate prompt IDs, and jump targets. Version 3.3.1 was also manually verified on ChatGPT for dots, previews, and scrolling.
