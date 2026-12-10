/* global chrome */

const TIME_PATTERN = /\b(1[0-2]|0?[1-9]):([0-5]\d):([0-5]\d)\s*([AP])M\b/gi;

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasDateMarker(text, dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const shortMonth = date.toLocaleString("en-US", { month: "short" });
  const paddedDay = String(day).padStart(2, "0");
  const monthNumber = String(month).padStart(2, "0");
  const dateMarkers = [
    `${day} ${shortMonth}`,
    `${paddedDay} ${shortMonth}`,
    `${shortMonth} ${day}`,
    `${shortMonth} ${paddedDay}`,
    `${year}-${monthNumber}-${paddedDay}`,
    `${paddedDay}/${monthNumber}/${year}`,
    `${monthNumber}/${paddedDay}/${year}`,
  ];

  return dateMarkers.some((marker) =>
    new RegExp(`\\b${escapeRegExp(marker)}\\b`, "i").test(text)
  );
}

function normalizeTimes(text) {
  const times = [];
  for (const match of text.matchAll(TIME_PATTERN)) {
    const hour = Number(match[1]);
    const minute = match[2];
    const second = match[3];
    const meridiem = match[4].toUpperCase();
    const formatted = `${hour}:${minute}:${second} ${meridiem}M`;
    if (!times.includes(formatted)) times.push(formatted);
  }
  return times;
}

function isVisible(element) {
  const style = window.getComputedStyle(element);
  const bounds = element.getBoundingClientRect();
  return (
    style.display !== "none" &&
    style.visibility !== "hidden" &&
    bounds.width > 0 &&
    bounds.height > 0
  );
}

function extractTodayPunches(dateString) {
  const candidates = [];

  for (const element of document.querySelectorAll("body *")) {
    if (!isVisible(element)) continue;

    const text = element.innerText?.trim();
    if (!text || text.length > 1600 || !hasDateMarker(text, dateString)) continue;

    const times = normalizeTimes(text);
    if (times.length) candidates.push({ textLength: text.length, times });
  }

  candidates.sort(
    (left, right) =>
      right.times.length - left.times.length ||
      left.textLength - right.textLength
  );

  return candidates[0]?.times || [];
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== "EXTRACT_KEKA_TIMES") return;

  const times = extractTodayPunches(message.date);
  if (times.length === 0) {
    sendResponse({
      success: false,
      error: "Today's punches were not found. Open today's Attendance Log details in Keka, then fetch again.",
    });
    return;
  }

  sendResponse({ success: true, times });
});
