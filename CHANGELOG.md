# 更新日志 / Changelog

本文件记录 **vikingcabin/markdownload-mv3-community** 这个社区 MV3 改版的版本演进, 按时间倒序排列。

本仓库基于上游 [deathau/markdownload](https://github.com/deathau/markdownload) 的 MarkDownload 3.4.0 官方发行包 (发布构建的解包内容) 改造, **非官方发布**, 与上游作者之间不存在隶属、合作或背书关系。版权与许可信息见仓库根目录 `LICENSE` 与 `NOTICE`。

## v3.5.0 — 2026-12-31

界面本地化落地为**两个固定语言安装包**。

| 项目 | 内容 |
| --- | --- |
| 版本号 | `version` = `3.5.0` (minor, 新增界面多语言能力) |
| 安装包 | `markdownload_-_markdown_web_clipper-3.5.0-zh_CN.zip` (606,300 字节, 592.1 KB, sha256 `19895bef2909b42871fbb9a803ae5c05fdfcd838359397bdce5da708b585a533`)<br>`markdownload_-_markdown_web_clipper-3.5.0-en.zip` (605,589 字节, 591.4 KB, sha256 `e04e6ec64b29d0678f66edcc824bdc1c8b597b380dc0b41d0c19793fd102d7b8`)<br>两个包各 43 个文件条目, 顶层目录名与 zip 同名 |
| 中文包 | 只含 `_locales/zh_CN/messages.json`, `default_locale` = `zh_CN`, `name` = MarkDownload 网页剪藏（社区 MV3 中文版）, `version_name` = `3.5.0-community-zh` |
| 英文包 | 只含 `_locales/en/messages.json`, `default_locale` = `en`, `name` = MarkDownload - Markdown Web Clipper (Community MV3), `version_name` = `3.5.0-community` |

**新增**

* 引入 `_locales/en` 与 `_locales/zh_CN` 两套 `messages.json`, 各 126 条文案, 两侧 key 集合完全相等、无空值; manifest 的 `name` / `description` 与 7 条快捷键描述改走 `__MSG_*__` 键。
* 新增 `shared/i18n.js` (`applyI18n`), 支持 `data-i18n` (textContent)、`data-i18n-html` (innerHTML, 用于带 `<code>` 的说明段落)、`data-i18n-title`、`data-i18n-placeholder` 四种替换; 缺 key 时保留原文并只在控制台警告一次。
* 弹窗 (popup)、设置页 (options)、右键菜单 15 条标题、两条动态提示、快捷键描述全部双语化; 设置页说明段落 (占位符列表、URL 信息、参数化、Note 段落等 33 处富文本块) 全部中文化, 所有 `{title}` / `{pageTitle}` / `{date:FORMAT}` / `{keywords:SEPARATOR}` 等占位符与代码示例保持原样。
* 新增仓库根目录 `build_packages.py`: 从同一源码树生成两个固定语言 zip (各自只保留一个 `_locales` 子目录并改写 `default_locale` / `name` / `version_name`), 排除 `node_modules` / `.DS_Store` / `*.log`, 幂等可重复执行, 产物落 `dist/` 且不入库。

**说明**

* 界面语言**固定**, 不随浏览器界面语言变化; 非中文环境不会把中文包变成英文, 反之亦然。
* 两个包可同时安装 (扩展 ID 由装载路径派生), 但快捷键建议值相同, 同时安装时需手动改其中一组。
* 许可仍为 Apache-2.0, 随包提供 `LICENSE` 与 `NOTICE`。

## v3.4.1 — 2026-12-31

首个公开发布的社区 MV3 版本, 主要是许可证更正与 MV3 运行时缺陷修复。

* 许可证由上游发行包里误标的 MIT 更正为 **Apache-2.0** (与上游项目实际许可一致), 补入 `LICENSE` 全文与 `NOTICE` (列出相对上游 3.4.0 的修改与新增文件)。
* 版本与名称加社区 MV3 标识: `version` = `3.4.1`, `version_name` = `3.4.1-community`, 名称标注 (Community MV3)。
* 修复 3 处 MV3 运行时缺陷:
  * 图片下载: MV3 service worker 中不存在 `XMLHttpRequest`, 改用 `fetch` 取回 blob, 并用 `FileReader` 生成 data URL 作为图片键, 取代 `URL.createObjectURL`。
  * MathJax 页面剪藏: `URL.createObjectURL` 在 service worker 中不可用, 数学公式元素 id 改用 `crypto.randomUUID()` 生成。
  * 长文档落盘: markdown 的 data URL 由展开式 `btoa(String.fromCharCode(...data))` 改为按 `0x8000` 字节分块 base64 编码, 避免大文件时调用栈溢出 (RangeError)。
* 把 `node_modules` (12,326 个文件, 约 107MB) 与 `.DS_Store` 从**全部 git 历史**中移除, 并重写提交历史; 因此该版本之前的 commit hash 全部失效。
* 资产: `markdownload_-_markdown_web_clipper-3.4.1.zip` (494,460 字节)。

## v3.4.0 — 2024-08-23

上游 [deathau/markdownload](https://github.com/deathau/markdownload) 的官方发行基线版本, **不是本仓库发布的版本**。日期依据上游 Releases 与 Tags 页面 (两者一致): <https://github.com/deathau/markdownload/releases/tag/3.4.0> 、<https://github.com/deathau/markdownload/tags>。

* 本仓库的源码目录 `markdownload_-_markdown_web_clipper-3.4.0/` 即该版本官方发行包 (发布构建) 的解包内容, 目录名保留上游原名以便追溯。
* 许可证: Apache-2.0, 作者 Gordon Pedersen。
* 自 3.4.0 之后的 MV3 移植由 Hugh-Afterlight/markdownload-mv3-community 完成, 本仓库在其基础上继续维护并修复运行时缺陷 (见 3.4.1)。
