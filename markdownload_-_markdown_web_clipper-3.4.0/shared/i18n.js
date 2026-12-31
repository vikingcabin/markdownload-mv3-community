// 轻量 i18n 应用层：把 _locales/<lang>/messages.json 里的文案写到页面上
//
// 用法：在业务脚本之前引入本文件即可，例如
//   <script src="../shared/i18n.js"></script>
// DOM 解析完成后会自动执行一次 applyI18n()；也可以在脚本里手动调用 applyI18n()。
//
// 支持的属性：
//   data-i18n             -> 用译文替换元素的 textContent
//   data-i18n-html        -> 用译文替换元素的 innerHTML（译文里可带 <code>/<em>/<a> 等内联标记）
//   data-i18n-title       -> 用译文设置元素的 title 属性
//   data-i18n-placeholder -> 用译文设置元素的 placeholder 属性
//
// 找不到的 key 会保持原文不动，并在控制台给出一次警告（便于排查漏翻/漏写）。

// 取一条译文；没有该 key 时返回 null（chrome.i18n.getMessage 在缺 key 时返回空字符串）
function i18nGetMessage(key) {
  if (!key) return null;
  const api = (typeof browser !== 'undefined' && browser.i18n) ||
    (typeof chrome !== 'undefined' && chrome.i18n);
  if (!api || typeof api.getMessage !== 'function') return null;
  const message = api.getMessage(key);
  if (message === null || message === undefined || message === '') return null;
  return message;
}

// 把 root 子树（默认整个文档）里的 data-i18n* 文案替换为当前界面语言的译文
function applyI18n(root) {
  if (typeof document === 'undefined') return [];
  const scope = (root && typeof root.querySelectorAll === 'function') ? root : document;
  const missing = [];

  scope.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const message = i18nGetMessage(key);
    if (message === null) {
      missing.push(key);
      return;
    }
    el.textContent = message;
  });

  // 说明段落里带 <code>/<em>/<a> 等内联标记，只能整段替换 innerHTML（文案均为本地静态文本）
  scope.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const message = i18nGetMessage(key);
    if (message === null) {
      missing.push(key);
      return;
    }
    el.innerHTML = message;
  });

  [
    ['data-i18n-title', 'title'],
    ['data-i18n-placeholder', 'placeholder']
  ].forEach(([attr, prop]) => {
    scope.querySelectorAll('[' + attr + ']').forEach(el => {
      const key = el.getAttribute(attr);
      const message = i18nGetMessage(key);
      if (message === null) {
        missing.push(key);
        return;
      }
      el.setAttribute(prop, message);
    });
  });

  const unique = [...new Set(missing)];
  if (unique.length) {
    console.warn('[i18n] 缺少译文，已保留原文: ' + unique.join(', '));
  }
  return unique;
}

// Service Worker 里没有 document，跳过自动执行
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyI18n());
  }
  else {
    applyI18n();
  }
}
