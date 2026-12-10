/* global chrome */

const APP_SOURCE = "time-tracker-keka-app";
const EXTENSION_SOURCE = "time-tracker-keka-extension";

window.addEventListener("message", (event) => {
  if (
    event.source !== window ||
    event.origin !== window.location.origin ||
    event.data?.source !== APP_SOURCE ||
    event.data?.type !== "FETCH_KEKA_TIMES" ||
    typeof event.data?.requestId !== "string"
  ) {
    return;
  }

  chrome.runtime.sendMessage(
    {
      type: "FETCH_KEKA_TIMES",
      date: event.data.date,
    },
    (response) => {
      const runtimeError = chrome.runtime.lastError;
      window.postMessage(
        {
          source: EXTENSION_SOURCE,
          type: "KEKA_TIMES_RESULT",
          requestId: event.data.requestId,
          ...(runtimeError
            ? { success: false, error: runtimeError.message }
            : response || {
                success: false,
                error: "The Keka extension did not return a response.",
              }),
        },
        window.location.origin
      );
    }
  );
});
