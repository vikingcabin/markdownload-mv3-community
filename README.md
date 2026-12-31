# MarkDownload (Unofficial MV3 Build) / MarkDownload 非官方 MV3 版本

> ## 本版本由 vikingcabin 修改并维护
>
> 本版本由 **vikingcabin** 修改并维护, 是基于上游 MarkDownload 3.4.0 的社区 Manifest V3 改版。**非官方发布**, 与上游作者之间不存在隶属、合作或背书关系。
>
> **下载安装包**: [Releases](https://github.com/vikingcabin/markdownload-mv3-community/releases) — 当前为 [v3.4.1](https://github.com/vikingcabin/markdownload-mv3-community/releases/tag/v3.4.1), 资产文件 `markdownload_-_markdown_web_clipper-3.4.1.zip`。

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

* MV3 port: Hugh-Afterlight/markdownload-mv3-community.
  MV3 移植: Hugh-Afterlight/markdownload-mv3-community。

* The Manifest V3 porting work in this repository is not original to this repository, and it carries no endorsement from the upstream author.
  本仓库中的 MV3 移植工作并非本仓库原创, 也不代表上游作者的认可或背书。

* License: Apache License 2.0, the same as the upstream project. The full license text is bundled with this repository as `LICENSE` (a copy is also placed inside `markdownload_-_markdown_web_clipper-3.4.0/`).
  许可协议: Apache License 2.0, 与上游项目一致。许可证全文已随本仓库提供 (根目录 `LICENSE`, 扩展源码目录内另存一份)。

## 仓库现状与来源

**本仓库是什么**: 上游 deathau/markdownload v3.4.0 官方发行包(发布构建)的解包内容, 加上 Manifest V3 兼容补丁。非官方发布, 未在任何浏览器应用商店上架, 需以「加载已解压的扩展程序」方式手动安装。

**来源链**:

1. [deathau/markdownload](https://github.com/deathau/markdownload) - 原项目 MarkDownload - Markdown Web Clipper, Apache-2.0 许可, 现由 Gordon Pedersen 维护, 最初由 Enrico Kaack 发起。
2. Hugh-Afterlight/markdownload-mv3-community - 在上述 3.4.0 发行包基础上完成 Manifest V3 移植。
3. 本仓库 - 在 3.4.0 + MV3 移植的基础上继续维护, 并修复了下列运行时缺陷。

**本仓库修复的 3 处 MV3 运行时缺陷**:

* 图片下载: MV3 service worker 中不存在 `XMLHttpRequest`, 改用 `fetch` 取回 blob, 并用 `FileReader` 生成 data URL 作为图片键, 取代 `URL.createObjectURL`。
* MathJax 页面剪藏: `URL.createObjectURL` 在 service worker 中不可用, 数学公式元素 id 改用 `crypto.randomUUID()` 生成 (取值与原 blob URL 末 36 位等价)。
* 长文档落盘: markdown 的 data URL 由展开式 `btoa(String.fromCharCode(...data))` 改为按 `0x8000` 字节分块编码, 避免大文件时展开超大数组导致调用栈溢出 (RangeError)。

**版本**: `3.4.1`, `version_name` 为 `3.4.1-community`。补丁级版本号表示 "在 3.4.0 基础上修复缺陷", 后缀仅用于区分社区版本。

**仓库历史说明**: 2026-12-31 本仓库把 `node_modules`(12,326 个文件, 约 107MB)与 `.DS_Store` 从**全部历史**中移除, 并因此重写了提交历史。由此带来的后果:

* 本仓库此前的 commit hash 已全部失效, 与 fork 时的上游 fork 历史不再逐一对应。
* 当前工作区**不含第三方依赖**, 若需要执行 `npm run build`, 请先自行在 `markdownload_-_markdown_web_clipper-3.4.0/` 目录下 `npm install`。
* 依赖版本由 `package.json` 与 `package-lock.json` 固定, 重新安装即可还原构建环境。

**界面语言**: 同一份源码产出**两个固定语言包**, 每个包内部只保留一种语言, 界面语言固定、不随浏览器界面语言变化:

* `dist/markdownload_-_markdown_web_clipper-3.5.0-zh_CN.zip`: 纯中文界面, manifest `default_locale` 为 `zh_CN`, `version_name` 为 `3.5.0-community-zh`。
* `dist/markdownload_-_markdown_web_clipper-3.5.0-en.zip`: 纯英文界面, manifest `default_locale` 为 `en`, `version_name` 为 `3.5.0-community`。

两个包由仓库根目录的 `build_packages.py` 从同一源码树生成 (纯 python3 标准库, 跨平台): 执行 `python3 build_packages.py` 重建两个包, `python3 build_packages.py --clean` 只清理中间构建树与旧包。界面文案统一维护在 `markdownload_-_markdown_web_clipper-3.4.0/_locales/` 下的 `messages.json` 里, 改完文案重跑脚本即可同步两个包。`dist/` 已在 `.gitignore` 中, 安装包不进仓库。版本号 `3.5.0` 为新增界面多语言能力, 走 minor。

**UI language**: the source tree produces two fixed-language builds from one codebase; each zip contains only one locale and the interface language does not follow the browser:

* `dist/markdownload_-_markdown_web_clipper-3.5.0-zh_CN.zip` — Chinese UI only, `default_locale` is `zh_CN`, `version_name` is `3.5.0-community-zh`.
* `dist/markdownload_-_markdown_web_clipper-3.5.0-en.zip` — English UI only, `default_locale` is `en`, `version_name` is `3.5.0-community`.

Both zips are generated from the same source tree by `build_packages.py` in the repository root (python3 standard library only, cross-platform): run `python3 build_packages.py` to rebuild both, or `python3 build_packages.py --clean` to remove the intermediate build trees and old zips. UI strings live in `markdownload_-_markdown_web_clipper-3.4.0/_locales/<lang>/messages.json`, so re-running the script after editing them keeps both builds in sync. `dist/` is git-ignored, the install packages are not committed. Version `3.5.0` is a minor bump for the new multi-language UI.

## 本仓库对上游文件的修改

上游 MarkDownload 3.4.0 官方发行包中, 下列文件在本仓库中被修改, 其余文件未做改动。完整的改动说明另见 `NOTICE` 文件。

* `background/background.js`: MV3 service worker 兼容改动, 含图片下载改用 `fetch`、数学公式元素 id 改用 `crypto.randomUUID()`、markdown 的 data URL 改用分块 base64 编码。
* `background/turndown.js`: MV3 / Worker 环境兼容改动。
* `popup/popup.js`: MV3 兼容改动 (脚本注入方式)。
* `contentScript/pageContext.js`: MV3 兼容改动。
* `manifest.json`: 改为 `manifest_version: 3` 与 service worker 后台, 以及本社区版本的名称与版本号。
* `package.json`: 构建依赖调整。

本仓库新增的文件:

* `background/service-worker.js`: MV3 service worker 入口。
* `background/linkedom-bundle.js`、`background/linkedom.js`: 用于在 Worker 中解析 DOM 的 linkedom 构建。
* `background/dom-parser.js`: Worker 侧 `DOMParser` 兼容层。
* `background/xmldom.min.js`: 精简 XML DOM 兜底实现。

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
