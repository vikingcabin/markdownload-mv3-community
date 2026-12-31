// create the context menus
// 菜单标题统一走 i18n（contextMenus 的 title 不支持 __MSG_ 自动解析，必须用 getMessage 取值）
// i18nGetMessage 由 shared/i18n.js 提供；缺失时回落到英文原文，保证不出现空标题
const menuText = (key, fallback) => (typeof i18nGetMessage === 'function' ? (i18nGetMessage(key) || fallback) : fallback);

async function createMenus() {
  const options = await getOptions();

  browser.contextMenus.removeAll();

  if (options.contextMenus) {

    // tab menu (chrome does not support this)
    try {
      browser.contextMenus.create({
        id: "download-markdown-tab",
        title: menuText("menuDownloadTabAsMarkdown", "Download Tab as Markdown"),
        contexts: ["tab"]
      }, () => { });

      browser.contextMenus.create({
        id: "tab-download-markdown-alltabs",
        title: menuText("menuDownloadAllTabsAsMarkdown", "Download All Tabs as Markdown"),
        contexts: ["tab"]
      }, () => { });

      browser.contextMenus.create({
        id: "copy-tab-as-markdown-link-tab",
        title: menuText("menuCopyTabUrlAsMarkdownLink", "Copy Tab URL as Markdown Link"),
        contexts: ["tab"]
      }, () => { });

      browser.contextMenus.create({
        id: "copy-tab-as-markdown-link-all-tab",
        title: menuText("menuCopyAllTabUrlsAsMarkdownLinkList", "Copy All Tab URLs as Markdown Link List"),
        contexts: ["tab"]
      }, () => { });

      browser.contextMenus.create({
        id: "copy-tab-as-markdown-link-selected-tab",
        title: menuText("menuCopySelectedTabUrlsAsMarkdownLinkList", "Copy Selected Tab URLs as Markdown Link List"),
        contexts: ["tab"]
      }, () => { });

      browser.contextMenus.create({
        id: "tab-separator-1",
        type: "separator",
        contexts: ["tab"]
      }, () => { });

      browser.contextMenus.create({
        id: "tabtoggle-includeTemplate",
        type: "checkbox",
        title: menuText("menuIncludeTemplate", "Include front/back template"),
        contexts: ["tab"],
        checked: options.includeTemplate
      }, () => { });

      browser.contextMenus.create({
        id: "tabtoggle-downloadImages",
        type: "checkbox",
        title: menuText("menuDownloadImages", "Download Images"),
        contexts: ["tab"],
        checked: options.downloadImages
      }, () => { });
    } catch {

    }
    // add the download all tabs option to the page context menu as well
    browser.contextMenus.create({
      id: "download-markdown-alltabs",
      title: menuText("menuDownloadAllTabsAsMarkdown", "Download All Tabs as Markdown"),
      contexts: ["all"]
    }, () => { });
    browser.contextMenus.create({
      id: "separator-0",
      type: "separator",
      contexts: ["all"]
    }, () => { });

    // download actions
    browser.contextMenus.create({
      id: "download-markdown-selection",
      title: menuText("menuDownloadSelectionAsMarkdown", "Download Selection As Markdown"),
      contexts: ["selection"]
    }, () => { });
    browser.contextMenus.create({
      id: "download-markdown-all",
      title: menuText("menuDownloadTabAsMarkdown", "Download Tab As Markdown"),
      contexts: ["all"]
    }, () => { });

    browser.contextMenus.create({
      id: "separator-1",
      type: "separator",
      contexts: ["all"]
    }, () => { });

    // copy to clipboard actions
    browser.contextMenus.create({
      id: "copy-markdown-selection",
      title: menuText("menuCopySelectionAsMarkdown", "Copy Selection As Markdown"),
      contexts: ["selection"]
    }, () => { });
    browser.contextMenus.create({
      id: "copy-markdown-link",
      title: menuText("menuCopyLinkAsMarkdown", "Copy Link As Markdown"),
      contexts: ["link"]
    }, () => { });
    browser.contextMenus.create({
      id: "copy-markdown-image",
      title: menuText("menuCopyImageAsMarkdown", "Copy Image As Markdown"),
      contexts: ["image"]
    }, () => { });
    browser.contextMenus.create({
      id: "copy-markdown-all",
      title: menuText("menuCopyTabAsMarkdown", "Copy Tab As Markdown"),
      contexts: ["all"]
    }, () => { });
    browser.contextMenus.create({
      id: "copy-tab-as-markdown-link",
      title: menuText("menuCopyTabUrlAsMarkdownLink", "Copy Tab URL as Markdown Link"),
      contexts: ["all"]
    }, () => { });
    browser.contextMenus.create({
      id: "copy-tab-as-markdown-link-all",
      title: menuText("menuCopyAllTabUrlsAsMarkdownLinkList", "Copy All Tab URLs as Markdown Link List"),
      contexts: ["all"]
    }, () => { });
    browser.contextMenus.create({
      id: "copy-tab-as-markdown-link-selected",
      title: menuText("menuCopySelectedTabUrlsAsMarkdownLinkList", "Copy Selected Tab URLs as Markdown Link List"),
      contexts: ["all"]
    }, () => { });
  
    browser.contextMenus.create({
      id: "separator-2",
      type: "separator",
      contexts: ["all"]
    }, () => { });

    if(options.obsidianIntegration){
      // copy to clipboard actions
      browser.contextMenus.create({
        id: "copy-markdown-obsidian",
        title: menuText("menuSendSelectionToObsidian", "Send Text selection to Obsidian"),
        contexts: ["selection"]
      }, () => { });
      browser.contextMenus.create({
        id: "copy-markdown-obsall",
        title: menuText("menuSendTabToObsidian", "Send Tab to Obsidian"),
        contexts: ["all"]
      }, () => { });
    }
    browser.contextMenus.create({
      id: "separator-3",
      type: "separator",
      contexts: ["all"]
    }, () => { });

    // options
    browser.contextMenus.create({
      id: "toggle-includeTemplate",
      type: "checkbox",
      title: menuText("menuIncludeTemplate", "Include front/back template"),
      contexts: ["all"],
      checked: options.includeTemplate
    }, () => { });

    browser.contextMenus.create({
      id: "toggle-downloadImages",
      type: "checkbox",
      title: menuText("menuDownloadImages", "Download Images"),
      contexts: ["all"],
      checked: options.downloadImages
    }, () => { });
  }
}