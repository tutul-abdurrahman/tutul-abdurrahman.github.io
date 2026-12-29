import { useEffect, useRef, useState } from "react";
import { newYearRibbonInfo, dismissNewYearRibbon } from "../lib/greeting";
import "../styles/newyear-ribbon.css";

function Spark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M8 .7c.5 3.9 3.4 6.8 7.3 7.3-3.9.5-6.8 3.4-7.3 7.3-.5-3.9-3.4-6.8-7.3-7.3C4.6 7.5 7.5 4.6 8 .7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="m3.6 3.6 8.8 8.8m0-8.8-8.8 8.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Slim January ribbon shown after the New Year modal's window closes
   (Jan 8-31 local time). Dismissible once per browser; no modal, no media. */
export default function NewYearRibbon() {
  const [info, setInfo] = useState(() => newYearRibbonInfo());
  const dismissedRef = useRef(false);

  /* a tab left open across midnight (Jan 7->8 or Jan 31->Feb 1) picks up or
     drops the ribbon on the next minute tick, without polling anything costly */
  useEffect(() => {
    const sync = () => {
      setInfo(dismissedRef.current ? null : newYearRibbonInfo());
    };
    const id = window.setInterval(sync, 60000);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  if (!info) return null;

  const dismiss = () => {
    dismissedRef.current = true;
    dismissNewYearRibbon(info.eventYear);
    setInfo(null);
    /* the close button unmounts with the ribbon; hand focus to the header
       brand instead of letting it drop to the page body */
    document
      .querySelector(".site-head .brand")
      ?.focus({ preventScroll: true });
  };

  return (
    <aside className="nyr" aria-label="New Year greeting">
      <div className="nyr-inner">
        <span className="nyr-mark" aria-hidden="true">
          <Spark />
        </span>
        <p className="nyr-text">
          <span className="nyr-title">Happy New Year {info.eventYear}</span>{" "}
          <span className="nyr-sub">from Tutul</span>
        </p>
        <button
          type="button"
          className="nyr-close"
          onClick={dismiss}
          aria-label="Dismiss New Year greeting"
        >
          <CloseIcon />
        </button>
      </div>
    </aside>
  );
}
