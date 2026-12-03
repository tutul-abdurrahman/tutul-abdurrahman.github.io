import { useEffect, useRef, useState } from "react";
import Arrow from "./Arrow";
import { EMAIL, LINKEDIN, gmailUrl, mailtoUrl } from "../data/site";
import { onOpenEnquiry } from "../lib/enquiry";

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect
        x="5.5"
        y="5.5"
        width="8"
        height="8"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M10.5 5.5V4.2A1.7 1.7 0 0 0 8.8 2.5H4.2A1.7 1.7 0 0 0 2.5 4.2v4.6a1.7 1.7 0 0 0 1.7 1.7h1.3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.2 8.4L6.4 11.6L12.8 4.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function EnquiryDialog() {
  const [payload, setPayload] = useState(null);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    return onOpenEnquiry((detail) => {
      setCopied(false);
      setPayload({
        title: detail.title || "Start a project",
        subject: detail.subject || "Project enquiry",
      });
    });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (payload) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [payload]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="enquiry-dialog"
      aria-label="Contact Abdur Rahman Tutul"
      onClose={() => setPayload(null)}
      onClick={(e) => {
        if (e.target === dialogRef.current) setPayload(null);
      }}
    >
      {payload ? (
        <div className="enquiry-card glass">
          <div className="enquiry-top">
            <div className="stack-sm">
              <span className="label">Direct contact · Dhaka (GMT+6)</span>
              <h2>{payload.title}</h2>
            </div>
            <button
              type="button"
              className="btn btn-ghost enquiry-icon-btn"
              onClick={() => setPayload(null)}
              aria-label="Close"
              title="Close"
            >
              <CloseIcon />
            </button>
          </div>

          <p className="sm">
            Tell me what you are building and when it needs to go live. I reply
            within a day with a one-page scope and fixed price.
          </p>

          <div className="enquiry-copy-row">
            <code>{EMAIL}</code>
            <button
              type="button"
              className={`btn btn-ghost enquiry-icon-btn${copied ? " is-copied" : ""}`}
              onClick={copyEmail}
              aria-label={copied ? "Copied email" : "Copy email"}
              title={copied ? "Copied!" : "Copy email"}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
            </button>
          </div>

          <div className="enquiry-links">
            <a
              className="btn btn-ghost"
              href={gmailUrl(payload.subject)}
              target="_blank"
              rel="noopener"
            >
              Compose in Gmail
              <Arrow diag />
            </a>
            <a className="btn btn-ghost" href={mailtoUrl(payload.subject)}>
              Open mail app
              <Arrow diag />
            </a>
            <a
              className="btn btn-ghost"
              href={LINKEDIN}
              target="_blank"
              rel="noopener"
            >
              LinkedIn DM
              <Arrow diag />
            </a>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
