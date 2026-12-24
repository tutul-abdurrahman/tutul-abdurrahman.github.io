import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { completeGreeting } from "../lib/greeting";
import Arrow from "./Arrow";
import "../styles/greeting.css";

const END_CARD = "/greeting/poster.jpg";
const OPENING_STILL = "/greeting/opening.jpg";
const FILM_DESKTOP = "/greeting/santa-1159-site-1080p.mp4";
const FILM_COMPACT = "/greeting/santa-1159-site-720p.mp4";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* The film file is only requested once playback is actually wanted (the
   autoplay attempt, or a Play/Replay click), so reduced-motion and
   blocked-autoplay visitors get just the poster and a Play button. */
function armVideo(video, src) {
  video.preload = "auto";
  if (!video.getAttribute("src")) {
    video.src = src;
    video.load();
  }
}

function disarmVideo(video) {
  video.pause();
  video.removeAttribute("src");
  video.load();
}

/* Phones (portrait or landscape) and save-data connections get the 2.5 MB
   720p cut; everyone else the 1080p one. */
function pickFilm() {
  const compact = window.matchMedia(
    "(max-width: 760px), (max-height: 520px) and (pointer: coarse)"
  ).matches;
  const connection =
    navigator.connection ||
    navigator.mozConnection ||
    navigator.webkitConnection;
  const saveData = Boolean(connection && connection.saveData);
  return compact || saveData ? FILM_COMPACT : FILM_DESKTOP;
}

function StarMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M8 .7c.5 3.9 3.4 6.8 7.3 7.3-3.9.5-6.8 3.4-7.3 7.3-.5-3.9-3.4-6.8-7.3-7.3C4.6 7.5 7.5 4.6 8 .7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SpeakerIcon({ on }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 5 6 9H2v6h4l5 4V5Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {on ? (
        <>
          <path
            d="M15.6 8.6a4.8 4.8 0 0 1 0 6.8"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M18.6 5.8a9 9 0 0 1 0 12.4"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </>
      ) : (
        <path
          d="m16 9.4 5 5.2m0-5.2-5 5.2"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 4.6 19 12 7 19.4V4.6Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReplayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 5v5h5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.2 15.2a8 8 0 1 0 .9-8.4L3.5 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Greeting({ onClose }) {
  const [film] = useState(pickFilm);
  const [reduced] = useState(prefersReducedMotion);
  const [phase, setPhase] = useState(() =>
    prefersReducedMotion() ? "idle" : "pending"
  );
  const [soundOn, setSoundOn] = useState(false);
  const [closing, setClosing] = useState(false);

  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const enterRef = useRef(null);
  const soundRef = useRef(null);
  const replayRef = useRef(null);
  const closingRef = useRef(false);
  const moveFocusToSoundRef = useRef(false);
  const moveFocusToReplayRef = useRef(false);
  const closeTimerRef = useRef(0);

  /* Lock the page behind the card, start muted autoplay (unless reduced
     motion), and land focus on the primary action. */
  useEffect(() => {
    const video = videoRef.current;
    const root = document.getElementById("root");
    const html = document.documentElement;
    const body = document.body;

    const previousFocus = document.activeElement;
    const previousOverflow = html.style.overflow;
    const previousPad = body.style.paddingRight;
    const previousInert = root ? root.inert : undefined;
    const scrollbar = window.innerWidth - html.clientWidth;

    html.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    if (root) root.inert = true;

    const focusFrame = requestAnimationFrame(() => {
      enterRef.current?.focus({ preventScroll: true });
    });

    if (video && !reduced) {
      video.muted = true;
      armVideo(video, film);
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch((error) => {
          if (closingRef.current || error?.name === "AbortError") return;
          if (videoRef.current !== video) return;
          disarmVideo(video);
          setPhase((current) => (current === "pending" ? "idle" : current));
        });
      }
    }

    return () => {
      cancelAnimationFrame(focusFrame);
      window.clearTimeout(closeTimerRef.current);
      if (video) video.pause();
      html.style.overflow = previousOverflow;
      body.style.paddingRight = previousPad;
      if (root) root.inert = previousInert === undefined ? false : previousInert;
      if (
        previousFocus instanceof HTMLElement &&
        previousFocus !== document.body &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [film, reduced]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = !soundOn;
  }, [soundOn]);

  /* The play/replay button turns into the sound toggle once playback starts;
     keep keyboard focus in a sensible place across that swap. */
  useEffect(() => {
    if (phase !== "playing" || !moveFocusToSoundRef.current) return;
    moveFocusToSoundRef.current = false;
    soundRef.current?.focus({ preventScroll: true });
  }, [phase]);

  /* When the film ends the sound toggle unmounts; hand focus to Replay. */
  useEffect(() => {
    if (phase !== "ended" || !moveFocusToReplayRef.current) return;
    moveFocusToReplayRef.current = false;
    replayRef.current?.focus({ preventScroll: true });
  }, [phase]);

  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    completeGreeting();

    const video = videoRef.current;
    if (video) video.pause();

    if (prefersReducedMotion()) {
      onClose();
      return;
    }

    setClosing(true);
    closeTimerRef.current = window.setTimeout(onClose, 220);
  }, [onClose]);

  const start = useCallback(
    ({ withSound = false, restart = false } = {}) => {
      const video = videoRef.current;
      if (!video) return;

      if (withSound && !soundOn) {
        setSoundOn(true);
        video.muted = false;
      }
      armVideo(video, film);
      if (restart) {
        try {
          video.currentTime = 0;
        } catch {
          /* metadata not ready: playback starts from the top anyway */
        }
        if (barRef.current) barRef.current.style.transform = "scaleX(0)";
      }

      moveFocusToSoundRef.current = true;
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch((error) => {
          moveFocusToSoundRef.current = false;
          /* pause() during close rejects a pending play() with AbortError */
          if (closingRef.current || error?.name === "AbortError") return;
          disarmVideo(video);
          setPhase((current) => {
            if (current === "pending") return "idle";
            if (current === "idle" || current === "ended") return "error";
            return current;
          });
        });
      }
    },
    [film, soundOn]
  );

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    const bar = barRef.current;
    if (!video || !bar) return;
    const total = video.duration;
    if (!Number.isFinite(total) || total <= 0) return;
    const ratio = Math.min(1, Math.max(0, video.currentTime / total));
    bar.style.transform = `scaleX(${ratio})`;
  };

  const handleEnded = () => {
    if (barRef.current) barRef.current.style.transform = "scaleX(1)";
    if (document.activeElement === soundRef.current) {
      moveFocusToReplayRef.current = true;
    }
    setPhase("ended");
  };

  /* Escape closes; Tab stays inside the card even if focus was dropped. */
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.defaultPrevented) return;

      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;

      const root = rootRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((node) => node.getClientRects().length > 0);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!root.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onFocusIn = (event) => {
      const root = rootRef.current;
      if (root && !root.contains(event.target)) {
        enterRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [close]);

  return createPortal(
    <div
      ref={rootRef}
      className={`gr${closing ? " is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="A Christmas greeting from Tutul"
      aria-describedby="gr-desc"
    >
      <div className="gr-inner">
        <header className="gr-head">
          <div className="gr-brand" aria-hidden="true">
            <StarMark />
            <span className="gr-brand-title">11:59 PM</span>
            <span className="gr-brand-sep" />
            <span className="gr-brand-sub">A Christmas greeting</span>
          </div>
          <button type="button" className="gr-skip" onClick={close}>
            Skip to portfolio
          </button>
        </header>

        <div className="gr-stage">
          <div
            className={`gr-frame${phase === "playing" ? " is-playing" : ""}${
                phase === "idle" || phase === "ended" || phase === "error"
                  ? " is-card"
                  : ""
              }`}
          >
            <img
              className="gr-poster"
              src={OPENING_STILL}
              alt=""
              aria-hidden="true"
              draggable="false"
            />
            <video
              ref={videoRef}
              className="gr-video"
              preload="none"
              playsInline
              muted={!soundOn}
              tabIndex={-1}
              aria-hidden="true"
              onPlaying={() => setPhase("playing")}
              onEnded={handleEnded}
              onError={() => {
                const video = videoRef.current;
                if (closingRef.current || !video || !video.getAttribute("src")) {
                  return;
                }
                setPhase("error");
              }}
              onTimeUpdate={handleTimeUpdate}
            />
            <img
              className="gr-endcard"
              src={END_CARD}
              alt=""
              aria-hidden="true"
              draggable="false"
            />
            <div className="gr-progress" aria-hidden="true">
              <span ref={barRef} className="gr-progress-bar" />
            </div>
          </div>

          <div className="gr-bar">
            <div className="gr-bar-left">
              {phase === "pending" && (
                <span className="gr-note" aria-hidden="true">
                  Loading the film&hellip;
                </span>
              )}
              {phase === "error" && (
                <span className="gr-note" aria-hidden="true">
                  The film couldn&rsquo;t play here.
                </span>
              )}
              {phase === "playing" && (
                <button
                  ref={soundRef}
                  type="button"
                  className="gr-btn gr-btn-ghost"
                  aria-pressed={soundOn}
                  onClick={() => setSoundOn((on) => !on)}
                >
                  <SpeakerIcon on={soundOn} />
                  <span>{soundOn ? "Sound on" : "Sound off"}</span>
                </button>
              )}
              {phase === "idle" && (
                <button
                  type="button"
                  className="gr-btn gr-btn-gold"
                  onClick={() => start({ withSound: true })}
                >
                  <PlayIcon />
                  <span>
                    Play film<span className="gr-dur"> &middot; 15s</span>
                  </span>
                </button>
              )}
              {phase === "ended" && (
                <button
                  ref={replayRef}
                  type="button"
                  className="gr-btn gr-btn-ghost"
                  onClick={() => start({ restart: true })}
                >
                  <ReplayIcon />
                  <span>Replay film</span>
                </button>
              )}
            </div>
            <button
              ref={enterRef}
              type="button"
              className="gr-btn gr-btn-primary gr-enter"
              onClick={close}
            >
              Enter portfolio
              <Arrow />
            </button>
          </div>
        </div>
      </div>

      <p className="gr-sr" role="status">
        {phase === "pending"
          ? "Loading the film\u2026"
          : phase === "error"
            ? "The film couldn\u2019t play here."
            : ""}
      </p>

      <p id="gr-desc" className="gr-sr">
        A 15-second Christmas film: Santa&rsquo;s delivery console counts down
        to midnight. Sound is optional. Enter the portfolio or skip at any
        time.
      </p>
    </div>,
    document.body
  );
}
