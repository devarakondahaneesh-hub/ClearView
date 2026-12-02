// Listen whenever ClearView blocks a request
chrome.declarativeNetRequest.onRuleMatchedDebug.addListener(() => {
  chrome.storage.local.get(["blockedCount"], (data) => {
    const currentCount = data.blockedCount || 0;
    chrome.storage.local.set({ blockedCount: currentCount + 1 });
  });
});