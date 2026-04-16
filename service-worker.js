chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
      id: "read-selection",
      title: "Read selection",
      contexts: ["selection"]
    });
  });
  
  chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId !== "read-selection") return;
    if (!tab?.id) return;
  
    chrome.tabs.sendMessage(tab.id, {
      type: "READ_SELECTION",
      selectedText: info.selectionText || ""
    });
  });