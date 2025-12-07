# MarkDownload (Unofficial MV3 Build) / MarkDownload 非官方 MV3 版本

> Based on MarkDownload 3.4.0 by Gordon Pedsersen. This is an unofficial community rebuild for Chrome Manifest V3 with bug fixes.  
> 基于 Gordon Pedsersen 的 MarkDownload 3.4.0。此版本为社区维护的 Chrome Manifest V3 兼容版并包含若干修复。

## What’s inside / 项目简介
- Ported to Manifest V3 (service worker, scripting API).  
  迁移到 Manifest V3（使用 service worker 与 scripting API）。
- Fixed MathJax detection, DOM parsing in worker, and `URL.createObjectURL` availability.  
  修复 MathJax 检测、后台 DOM 解析以及 `URL.createObjectURL` 可用性问题。
- Popup/content-script injection updated to MV3-friendly `scripting.executeScript`.  
  弹窗与内容脚本注入改用 MV3 支持的 `scripting.executeScript`。
- Context menu toggles now tolerate Chrome’s lack of tab context menus.  
  右键菜单切换项在 Chrome 不支持标签页菜单时不再报错。

## Credits & License / 致谢与许可
- Original project: MarkDownload - Markdown Web Clipper by Gordon Pedsersen.  
  原项目：MarkDownload - Markdown Web Clipper（作者 Gordon Pedsersen）。
- All original copyrights and trademarks belong to their respective owners.  
  原版权与商标归原作者及权利人所有。
- This repository only provides MV3 compatibility fixes and is not an official release.  
  本仓库仅提供 MV3 兼容修复，非官方发布版本。
- Please retain existing copyright/license notices when redistributing.  
  重新分发时请保留原有版权/许可声明。

## Installation (Chrome/Edge) / 安装
1. Download or clone this repository.  
   下载或克隆本仓库。
2. Open `chrome://extensions` and enable Developer Mode.  
   打开 `chrome://extensions`，启用“开发者模式”。
3. Click “Load unpacked” and select the folder `markdownload_-_markdown_web_clipper-3.4.0`.  
   点击“加载已解压的扩展程序”，选择 `markdownload_-_markdown_web_clipper-3.4.0` 目录。
4. Pin the extension and use the toolbar icon to clip pages.  
   固定扩展图标后即可在工具栏使用。

## Usage tips / 使用提示
- Default downloads go to the browser’s default download folder; enable “Save As” in options to choose each time.  
  默认保存到浏览器的下载目录；在选项中勾选 “Save As” 可每次选择保存位置。
- “Download Images” will create subfolders named after the page title when possible.  
  勾选 “Download Images” 时，会在可能的情况下按页面标题创建子文件夹保存图片。
- If a page blocks script injection (e.g., special or privileged pages), clipping may fail.  
  如果页面禁止脚本注入（如特殊/受保护页面），剪藏可能失败。

## Building (optional) / 构建（可选）
```bash
npm install
npm run build   # uses web-ext build (Firefox tooling but works for packaging)
```

## Known issues / 已知问题
- This MV3 build is tested primarily on Chrome; Firefox/other Chromium variants may need adjustments.  
  本 MV3 版本主要在 Chrome 测试，Firefox/其他 Chromium 浏览器可能需要额外调整。
- Web store listing is not provided; load unpacked manually.  
  未提供商店上架版本，请手动加载解压版。

## Contact / 联系
- For original feature requests/bugs, please refer to the upstream project.  
  功能需求或原始问题请前往上游项目反馈。
- For MV3-specific issues in this fork, feel free to open an issue in this repository.  
  对于此 MV3 版本的兼容问题，可在本仓库提交 issue。
