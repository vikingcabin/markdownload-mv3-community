// 先保留原生 URL（带 createObjectURL）
const NativeURL = self.URL || self.webkitURL;
const NativeCreateObjectURL = NativeURL && typeof NativeURL.createObjectURL === "function"
  ? NativeURL.createObjectURL.bind(NativeURL)
  : null;
const NativeRevokeObjectURL = NativeURL && typeof NativeURL.revokeObjectURL === "function"
  ? NativeURL.revokeObjectURL.bind(NativeURL)
  : null;

// 提前注入一个可在 worker 环境使用的 DOM 实现
importScripts("/background/linkedom-bundle.js");
if (typeof DOMParser === "undefined" && typeof linkedom !== "undefined") {
  const {
    DOMParser,
    Document,
    Node,
    Element,
    Event,
    EventTarget,
    HTMLElement,
    HTMLDocument
  } = linkedom;
  globalThis.DOMParser = DOMParser;
  // 暴露常用构造器，避免第三方库查找失败
  globalThis.Document = Document;
  globalThis.Node = Node;
  globalThis.Element = Element;
  globalThis.Event = Event;
  globalThis.EventTarget = EventTarget;
  globalThis.HTMLElement = HTMLElement;
  globalThis.HTMLDocument = HTMLDocument;
}

// 恢复带 createObjectURL 的原生 URL
if (NativeURL) {
  globalThis.URL = NativeURL;
  if (NativeCreateObjectURL) globalThis.URL.createObjectURL = NativeCreateObjectURL;
  if (NativeRevokeObjectURL) globalThis.URL.revokeObjectURL = NativeRevokeObjectURL;
}
// 将原来的 MV2 background 脚本串联到 MV3 Service Worker 中
importScripts(
  "/browser-polyfill.min.js",
  "/background/apache-mime-types.js",
  "/background/moment.min.js",
  "/background/turndown.js",
  "/background/turndown-plugin-gfm.js",
  "/background/Readability.js",
  "/shared/i18n.js",
  "/shared/context-menus.js",
  "/shared/default-options.js",
  "/background/background.js"
);

// 若 polyfill 覆盖了 URL，恢复 createObjectURL 能力
if (!globalThis.URL || typeof globalThis.URL.createObjectURL !== "function") {
  globalThis.URL = NativeURL;
}
