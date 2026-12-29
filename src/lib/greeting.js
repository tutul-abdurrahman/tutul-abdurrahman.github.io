/* Seasonal greeting gates for the portfolio (New Year 2027).
   - Countdown modal (live clock + greeting film): Dec 29 00:00 through Jan 7
     23:59:59 local time, once per browser, keyed by the New Year being
     celebrated (tutul-newyear-2027). ?greeting=1 previews it on any date
     without persisting; ?greeting=0 hides it.
   - January ribbon: Jan 8 through Jan 31 local time, dismissed once per
     browser (tutul-newyear-ribbon-2027). ?ribbon=1 previews it without
     persisting; ?ribbon=0 hides it. */

const MODAL_PREFIX = "tutul-newyear-";
const RIBBON_PREFIX = "tutul-newyear-ribbon-";

function queryMode(param) {
  if (typeof window === "undefined") return "auto";

  let value = null;
  try {
    value = new URLSearchParams(window.location.search).get(param);
  } catch {
    value = null;
  }

  if (value === "0") return "off";
  if (value === "1") return "force";
  return "auto";
}

export function greetingMode() {
  return queryMode("greeting");
}

export function ribbonMode() {
  return queryMode("ribbon");
}

/* The New Year an event belongs to: Dec 2026 and Jan 2027 both count down to
   (or celebrate) 2027. Outside those months it is the next Jan 1. */
export function newYearEventYear(now = new Date()) {
  return now.getMonth() === 0 ? now.getFullYear() : now.getFullYear() + 1;
}

/* Dec 29 00:00:00 through Jan 7 23:59:59.999 local time: the modal window. */
export function inNewYearGreetingWindow(now = new Date()) {
  const month = now.getMonth();
  const day = now.getDate();
  if (month === 11) return day >= 29;
  return month === 0 && day <= 7;
}

/* Jan 8 00:00:00 through Jan 31 23:59:59.999 local time: the ribbon window. */
export function inNewYearRibbonWindow(now = new Date()) {
  return now.getMonth() === 0 && now.getDate() >= 8;
}

/* Countdown state for the modal: remaining time until local midnight and
   whether the celebration has started. `remainingMs` never goes negative. */
export function newYearState(now = new Date()) {
  const eventYear = newYearEventYear(now);
  const target = new Date(eventYear, 0, 1, 0, 0, 0, 0);
  const remainingMs = Math.max(0, target.getTime() - now.getTime());
  return {
    eventYear,
    target,
    remainingMs,
    phase: remainingMs > 0 ? "countdown" : "celebrate",
  };
}

function readSeen(prefix, year) {
  if (typeof window === "undefined") return false;

  const key = `${prefix}${year}`;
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

function writeSeen(prefix, year) {
  if (typeof window === "undefined") return;

  const key = `${prefix}${year}`;
  try {
    window.localStorage.setItem(key, "1");
  } catch {
    /* storage blocked: sessionStorage below still covers this tab */
  }
  try {
    window.sessionStorage.setItem(key, "1");
  } catch {
    /* storage blocked: the card may return next page load */
  }
}

export function hasSeenNewYearGreeting(eventYear) {
  return readSeen(MODAL_PREFIX, eventYear);
}

export function hasDismissedNewYearRibbon(eventYear) {
  return readSeen(RIBBON_PREFIX, eventYear);
}

export function shouldShowNewYearGreeting(now = new Date()) {
  const mode = greetingMode();
  if (mode === "off") return false;
  if (mode === "force") return true;
  return (
    inNewYearGreetingWindow(now) &&
    !hasSeenNewYearGreeting(newYearEventYear(now))
  );
}

/* { eventYear } while the January ribbon should show, otherwise null. */
export function newYearRibbonInfo(now = new Date()) {
  const mode = ribbonMode();
  if (mode === "off") return null;

  const eventYear = newYearEventYear(now);
  if (mode === "force") return { eventYear };
  if (inNewYearRibbonWindow(now) && !hasDismissedNewYearRibbon(eventYear)) {
    return { eventYear };
  }
  return null;
}

/* Called when the visitor enters the portfolio or skips. Forced previews
   (?greeting=1) never persist, so testing does not hide the real greeting. */
export function completeNewYearGreeting(now = new Date()) {
  if (typeof window === "undefined") return;
  if (greetingMode() === "force") return;
  writeSeen(MODAL_PREFIX, newYearEventYear(now));
}

/* Called when the visitor closes the January ribbon. Forced previews
   (?ribbon=1) never persist. Takes the event year the ribbon displayed so a
   click after local midnight still files it under the year that was on screen. */
export function dismissNewYearRibbon(
  eventYear = newYearEventYear()
) {
  if (typeof window === "undefined") return;
  if (ribbonMode() === "force") return;
  writeSeen(RIBBON_PREFIX, eventYear);
}
