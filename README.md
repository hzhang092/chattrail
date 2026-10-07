# ChatTrail — AI Conversation Timeline

**Jump through long ChatGPT, Gemini, and DeepSeek conversations.**

ChatTrail adds a timeline to the right side of your conversation. Jump to earlier prompts, preview messages, and star important moments without scrolling through the whole chat.

**[Download the latest release](https://github.com/hzhang092/chattrail/releases/latest)** · [Report a bug](https://github.com/hzhang092/chattrail/issues) · [简体中文](./README.zh-CN.md)

<p align="center">
  <img src="public/preview.png" alt="Conversation timeline with clickable message markers">
</p>

## Why ChatTrail?

ChatTrail is an actively maintained continuation of ChatGPT Conversation Timeline, maintained by **hzhang092**. Version **3.3.1**, released September 27, 2026, restores timeline dots, message previews, and scrolling after ChatGPT's message layout changed.

## Features

- **Jump to prompts:** click a timeline marker to return to a user message.
- **Preview messages:** find the moment you need before jumping.
- **Star important moments:** long-press to star a message; stars are saved locally and persist across sessions.
- **Use it across platforms:** supports ChatGPT, Google Gemini, and DeepSeek.
- **Match your theme:** follows the site's light or dark appearance.
- **Control each site:** enable or disable the timeline globally or per site from the extension popup.

## Install in Chrome or Edge

1. Download the extension ZIP from the [latest release](https://github.com/hzhang092/chattrail/releases/latest) and extract it.
2. Open `chrome://extensions/` in Chrome or `edge://extensions/` in Edge.
3. Enable **Developer Mode**.
4. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
5. Open a ChatGPT, Gemini, or DeepSeek conversation. The timeline appears on the right.

If you download or clone the repository instead, select its `extension/` folder in step 4.

**Updating:** download and extract the newer release, replace the files in your installed extension folder, click **Reload** on its extension card, and refresh your conversation page.

ChatTrail is currently distributed through GitHub releases. The original project's Chrome Web Store listing distributes the original extension, not ChatTrail.

## Development

Load the `extension/` folder as an unpacked extension. After editing, reload the extension and refresh the conversation page.

Run the ChatGPT regression checks from the repository root:

```sh
node scripts/test-chatgpt-dom.cjs
node scripts/test-chatgpt-navigation.cjs
```

These checks cover message detection, previews, duplicate prompt IDs, jump targets, and timeline cleanup when switching chats, including slow-loading chats. Version 3.3.1 was also manually verified on ChatGPT for dots, previews, and scrolling.

To test cached chats with real browser rendering, serve the repository with `python -m http.server 8765 --bind 127.0.0.1` and open `http://127.0.0.1:8765/scripts/test-chatgpt-cached-chats.html`. The page reports PASS after checking hidden cached chats, back navigation, and a late-loading chat.

## Credits and license

ChatTrail builds on [Reborn14's ChatGPT Conversation Timeline](https://github.com/Reborn14/chatgpt-conversation-timeline). Thanks to **Reborn14** for creating and open-sourcing the original extension. The timeline navigation was inspired by Google AI Studio.

Released under the [MIT License](LICENSE), with the original author's copyright notice preserved.
