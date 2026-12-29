import { GA_MEASUREMENT_ID } from "../data/site";

const ID_PATTERN = /^G-[A-Z0-9]{4,}$/;
const SCRIPT_SRC = "https://www.googletagmanager.com/gtag/js?id=";
const ENQUIRY_EVENT = "tutul:open-enquiry";
const LOCAL_HOSTS = ["localhost", "127.0.0.1", "[::1]", "::1"];
const MAX_TEXT = 80;

let started = false;
let active = false;

function measurementId() {
  const raw = import.meta.env.VITE_GA_ID || GA_MEASUREMENT_ID || "";
  const id = String(raw).trim();
  return ID_PATTERN.test(id) ? id : "";
}

function isLocalHost(hostname) {
  return LOCAL_HOSTS.includes(hostname) || hostname.endsWith(".local");
}

function load(id) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args) => {
    window.dataLayer.push(args);
  };
  window.gtag("js", new Date());

  if (!document.querySelector(`script[src^="${SCRIPT_SRC}"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = SCRIPT_SRC + encodeURIComponent(id);
    document.head.appendChild(script);
  }

  window.gtag("config", id, {
    page_location: window.location.origin + window.location.pathname,
    anonymize_ip: true,
  });
}

function linkText(link) {
  return (link.textContent || "").replace(/\s+/g, " ").trim().slice(0, MAX_TEXT);
}

function onClick(event) {
  try {
    const target = event.target instanceof Element ? event.target : null;
    const link = target ? target.closest("a") : null;
    if (!link) return;

    const href = link.getAttribute("href") || "";
    if (href.toLowerCase().startsWith("mailto:")) {
      trackEvent("email_click", {
        link_url: href.split("?")[0],
        link_text: linkText(link),
      });
      return;
    }

    if (!/^https?:\/\//i.test(href)) return;

    const url = new URL(href, window.location.href);
    if (url.hostname === window.location.hostname) return;

    trackEvent("outbound_click", {
      link_url: href,
      link_domain: url.hostname.replace(/^www\./, ""),
      link_text: linkText(link),
    });
  } catch {
    /* analytics must never break a click */
  }
}

function onEnquiry(event) {
  try {
    const detail = (event && event.detail) || {};
    trackEvent("enquiry_open", {
      subject: detail.subject || "Project enquiry",
    });
  } catch {
    /* analytics must never break the enquiry dialog */
  }
}

export function initAnalytics() {
  if (started) return;
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.location.protocol === "file:") return;
  if (isLocalHost(window.location.hostname)) return;

  const id = measurementId();
  if (!id) return;

  started = true;
  load(id);
  active = true;
  document.addEventListener("click", onClick);
  window.addEventListener(ENQUIRY_EVENT, onEnquiry);
}

export function trackEvent(name, params = {}) {
  if (!active || typeof window.gtag !== "function") return;
  window.gtag("event", name, { ...params, transport_type: "beacon" });
}
