/* global chrome */

const KEKA_URL_PATTERN = "https://*.keka.com/*";
const PRODUCTION_APP_ORIGINS = new Set([
  "https://update-dai-dyo-lyo.netlify.app",
  "https://upadate-dai-dyo-lyo.netlify.app",
]);

function isAllowedAppUrl(value) {
  try {
    const url = new URL(value);
    return (
      PRODUCTION_APP_ORIGINS.has(url.origin) ||
      (url.protocol === "http:" &&
        (url.hostname === "localhost" || url.hostname === "127.0.0.1"))
    );
  } catch {
    return false;
  }
}

function isKekaUrl(value) {
  try {
    const hostname = new URL(value).hostname;
    return hostname === "keka.com" || hostname.endsWith(".keka.com");
  } catch {
    return false;
  }
}

function reloadTab(tabId) {
  return new Promise((resolve, reject) => {
    const handleUpdated = (updatedTabId, changeInfo) => {
      if (updatedTabId !== tabId || changeInfo.status !== "complete") return;
      chrome.tabs.onUpdated.removeListener(handleUpdated);
      resolve();
    };

    chrome.tabs.onUpdated.addListener(handleUpdated);
    chrome.tabs.reload(tabId, {}, () => {
      if (chrome.runtime.lastError) {
        chrome.tabs.onUpdated.removeListener(handleUpdated);
        reject(new Error(chrome.runtime.lastError.message));
      }
    });
  });
}

function extractTimesFromTab(tabId, date, attempts = 12) {
  return new Promise((resolve) => {
    const tryExtract = (attempt) => {
      chrome.tabs.sendMessage(tabId, { type: "EXTRACT_KEKA_TIMES", date }, (response) => {
        const runtimeError = chrome.runtime.lastError;
        if (!runtimeError && response?.success) {
          resolve(response);
          return;
        }

        if (attempt + 1 >= attempts) {
          resolve(response || {
            success: false,
            error: "Keka page did not return attendance data after refreshing.",
          });
          return;
        }

        setTimeout(() => tryExtract(attempt + 1), 1000);
      });
    };

    tryExtract(0);
  });
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== "FETCH_KEKA_TIMES") return;

  if (!sender.tab?.url || !isAllowedAppUrl(sender.tab.url)) {
    sendResponse({ success: false, error: "Request came from an unrecognized TimeTracker page." });
    return;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(message.date || "")) {
    sendResponse({ success: false, error: "The requested attendance date is invalid." });
    return;
  }

  chrome.tabs.query({ url: KEKA_URL_PATTERN }, (tabs) => {
    const matchingTabs = tabs.filter((tab) => isKekaUrl(tab.url || ""));
    const sameWindowTabs = matchingTabs.filter(
      (tab) => tab.windowId === sender.tab.windowId
    );
    const availableTabs = sameWindowTabs.length ? sameWindowTabs : matchingTabs;
    const attendanceTabs = availableTabs.filter((tab) => {
      const url = new URL(tab.url);
      return /\/attendance/i.test(`${url.pathname}${url.hash}`);
    });

    let targetTab;
    if (attendanceTabs.length === 1) {
      targetTab = attendanceTabs[0];
    } else if (attendanceTabs.length > 1) {
      sendResponse({
        success: false,
        error: "More than one Keka Attendance tab is open. Keep today's log open in just one tab and try again.",
      });
      return;
    } else if (availableTabs.length === 1) {
      targetTab = availableTabs[0];
    } else if (availableTabs.length === 0) {
      sendResponse({
        success: false,
        error: "No Keka tab found. Open your logged-in Keka Attendance Log and try again.",
      });
      return;
    } else {
      sendResponse({
        success: false,
        error: "Open today's Keka Attendance Log in one tab and close other Keka tabs before fetching.",
      });
      return;
    }

    reloadTab(targetTab.id)
      .then(() => extractTimesFromTab(targetTab.id, message.date))
      .then(sendResponse)
      .catch(() => {
        sendResponse({
          success: false,
          error: "Could not refresh the Keka page. Check that the Attendance Log is open and try again.",
        });
      });
  });

  return true;
});
