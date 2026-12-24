/* Seasonal greeting gate for the "11:59 PM" Christmas card.
   Auto: shows only Dec 24-26 in the visitor's local time, once per browser
   (localStorage, sessionStorage fallback). ?greeting=1 previews it on any
   date without persisting; ?greeting=0 hides it. */

const STORAGE_PREFIX = "tutul-greeting-";

export function greetingMode() {
  if (typeof window === "undefined") return "auto";

  let param = null;
  try {
    param = new URLSearchParams(window.location.search).get("greeting");
  } catch {
    param = null;
  }

  if (param === "0") return "off";
  if (param === "1") return "force";
  return "auto";
}

/* Dec 24 00:00:00 through Dec 26 23:59:59.999, local time. */
export function inGreetingWindow(now = new Date()) {
  const day = now.getDate();
  return now.getMonth() === 11 && day >= 24 && day <= 26;
}

function storageKey(year) {
  return `${STORAGE_PREFIX}${year}`;
}

export function hasSeenGreeting(year) {
  if (typeof window === "undefined") return false;

  const key = storageKey(year);
  try {
    if (window.localStorage.getItem(key) === "1") return true;
  } catch {
    /* storage blocked: fall through to sessionStorage */
  }
  try {
    if (window.sessionStorage.getItem(key) === "1") return true;
  } catch {
    /* storage blocked: treat as not seen */
  }
  return false;
}

export function shouldShowGreeting(now = new Date()) {
  const mode = greetingMode();
  if (mode === "off") return false;
  if (mode === "force") return true;
  return inGreetingWindow(now) && !hasSeenGreeting(now.getFullYear());
}

/* Called when the visitor enters the portfolio or skips. Forced previews
   (?greeting=1) never persist, so testing does not hide the real greeting. */
export function completeGreeting(now = new Date()) {
  if (typeof window === "undefined") return;
  if (greetingMode() === "force") return;

  const key = storageKey(now.getFullYear());
  try {
    window.localStorage.setItem(key, "1");
  } catch {
    /* storage blocked: sessionStorage below still covers this tab */
  }
  try {
    window.sessionStorage.setItem(key, "1");
  } catch {
    /* storage blocked: the greeting may return next page load */
  }
}
