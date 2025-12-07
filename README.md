# MarkDownload (Unofficial MV3 Build) / MarkDownload 非官方 MV3 版本

> Based on MarkDownload 3.4.0 by Gordon Pedersen. This is an unofficial community rebuild for Chrome Manifest V3 with bug fixes.
> 基于 Gordon Pedersen 的 MarkDownload 3.4.0。此版本为社区维护的 Chrome Manifest V3 兼容版并包含若干修复。

Original project: [MarkDownload - Markdown Web Clipper](https://github.com/deathau/markdownload) by Gordon Pedersen.
原项目地址：[MarkDownload - Markdown Web Clipper](https://github.com/deathau/markdownload)，作者 Gordon Pedersen。

## What’s inside / 项目简介

* Ported to Manifest V3 (service worker, scripting API).
  迁移到 Manifest V3（使用 service worker 与 scripting API）。

* Fixed MathJax detection, DOM parsing in worker, and `URL.createObjectURL` availability.
  修复 MathJax 检测、后台 DOM 解析以及 `URL.createObjectURL` 可用性问题。

* Popup and content script injection updated to MV3 friendly `chrome.scripting.executeScript`.
  弹窗与内容脚本注入改用 MV3 支持的 `chrome.scripting.executeScript`。

* Context menu toggles now tolerate Chrome’s lack of tab context menus.
  右键菜单切换项在 Chrome 不支持标签页菜单时不再报错。

本仓库仅在原项目基础上提供 MV3 兼容适配與少量修复, 不新增功能設計。

## Credits & License / 致谢与许可

* Original project: MarkDownload - Markdown Web Clipper by Gordon Pedersen.
  原项目: MarkDownload - Markdown Web Clipper, 作者 Gordon Pedersen。

* All original copyrights and trademarks belong to their respective owners.
  原版权与商标归原作者及相关权利人所有。

* This repository only provides Manifest V3 compatibility fixes and is not an official release.
  本仓库仅提供 Manifest V3 兼容修复, 非官方发布版本。

* Please retain existing copyright and license notices when redistributing.
  重新分发时请保留原有版权與许可声明。

* License: same as the upstream project (MIT).
  许可协议: 与上游项目一致 (MIT)。

## Installation (Chrome / Edge) / 安装

1. Download or clone this repository.
   下载或克隆本仓库。

2. Open `chrome://extensions` and enable Developer Mode.
   打开 `chrome://extensions`，启用「开发者模式」。

3. Click **Load unpacked** and select the folder `markdownload_-_markdown_web_clipper-3.4.0`.
   点击「加载已解压的扩展程序」，选择 `markdownload_-_markdown_web_clipper-3.4.0` 目录。

4. Pin the extension and use the toolbar icon to clip pages.
   在浏览器工具栏中固定扩展图标, 之后即可点击进行网页剪藏。

> Microsoft Edge 安装方式与 Chrome 基本一致, 只需在 Edge 地址栏输入 `edge://extensions` 即可。

## Usage tips / 使用提示

* Default downloads go to the browser’s default download folder. Enable **Save As** in options if you want to choose the location each time.
  默认保存路径为浏览器的下载目录。若希望每次手动选择保存位置, 可在扩展选项中勾选 **Save As**。

* **Download Images** will create subfolders named after the page title when possible.
  勾选 **Download Images** 时, 在可能的情况下会按照页面标题创建子文件夹用于保存图片。

* If a page blocks script injection, for example special or privileged pages, clipping may fail.
  如果页面禁止脚本注入 (例如某些受保护页面), 剪藏可能失败。

* Some websites use heavy client side rendering or complex DOM structures, in these cases the exported Markdown may require manual cleanup.
  对于前端渲染特别重或 DOM 结构非常复杂的网站, 导出的 Markdown 可能需要手动稍作整理。

## Building (optional) / 构建 (可选)

如果你希望自行打包或进行二次开发, 可以使用下列命令:

```bash
npm install
npm run build   # uses web-ext build (Firefox tooling but works for packaging)
```

构建流程基于 `web-ext` 工具, 方便打包测试與发布, 即便主要目标是 Chromium 浏览器也可以正常工作。

## Known issues / 已知问题

* This MV3 build is tested primarily on Chrome. Firefox and other Chromium based browsers may require additional adjustments.
  本 MV3 版本主要在 Chrome 上测试。Firefox 及其他基於 Chromium 的浏览器可能需要额外适配。

* No web store listing is provided. You need to load the extension as unpacked manually.
  当前未在任何浏览器应用商店上架, 使用时请通过开发者模式以「加载已解压扩展」方式手动安装。

* Upstream issues such as site specific quirks or Markdown rendering differences are generally out of scope for this fork.
  上游项目本身存在的站点兼容性問題或 Markdown 渲染差异, 原则上不在本仓库维护范围内。

## Contact / 联系

* For original feature requests or bugs, please refer to the upstream project:
  功能需求或原始问题请前往上游项目反馈:
  [https://github.com/deathau/markdownload](https://github.com/deathau/markdownload)

* For Manifest V3 specific issues in this community build, feel free to open an issue in this repository.
  对于本社区 MV3 版本相关的兼容性問題, 欢迎在本仓库的 issue 区反馈。
