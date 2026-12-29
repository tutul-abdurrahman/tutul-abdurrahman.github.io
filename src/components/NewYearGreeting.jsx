import { Fragment, useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { completeNewYearGreeting, newYearState } from "../lib/greeting"
import Arrow from "./Arrow"
import "../styles/newyear.css"

const END_CARD = "/greeting/newyear-2027-poster.jpg"
const OPENING_STILL = "/greeting/newyear-2027-opening.jpg"
const FILM_DESKTOP = "/greeting/newyear-2027-1080p.mp4"
const FILM_COMPACT = "/greeting/newyear-2027-720p.mp4"

const CLOSE_MS = 220
const DAY_MS = 86400000

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/* The film file is only requested once playback is actually wanted (the
   autoplay attempt, or a Play/Replay click), so reduced-motion and
   blocked-autoplay visitors get just the stills and a Play button. */
function armVideo(video, src) {
  video.preload = "auto"
  if (!video.getAttribute("src")) {
    video.src = src
    video.load()
  }
}

function disarmVideo(video) {
  video.pause()
  video.removeAttribute("src")
  video.load()
}

/* Phones (portrait or landscape) and save-data connections get the 720p
   cut; everyone else the 1080p one. */
function pickFilm() {
  const compact = window.matchMedia(
    "(max-width: 760px), (max-height: 520px) and (pointer: coarse)"
  ).matches
  const connection =
    navigator.connection ||
    navigator.mozConnection ||
    navigator.webkitConnection
  const saveData = Boolean(connection && connection.saveData)
  return compact || saveData ? FILM_COMPACT : FILM_DESKTOP
}

function pad2(value) {
  return String(value).padStart(2, "0")
}

/* Days only appear while a full day or more is left (forced previews before
   Dec 31); the last 24 hours always read Hours : Minutes : Seconds. */
function clockUnits(remainingMs) {
  const units = []
  const days = Math.floor(remainingMs / DAY_MS)
  if (days >= 1) {
    units.push({
      key: "days",
      label: "Days",
      value: days < 100 ? pad2(days) : String(days),
    })
  }
  units.push(
    {
      key: "hours",
      label: "Hours",
      value: pad2(Math.floor(remainingMs / 3600000) % 24),
    },
    {
      key: "minutes",
      label: "Minutes",
      value: pad2(Math.floor(remainingMs / 60000) % 60),
    },
    {
      key: "seconds",
      label: "Seconds",
      value: pad2(Math.floor(remainingMs / 1000) % 60),
    }
  )
  return units
}

function StarMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M6.6 1c.4 3 2.4 5 5.4 5.4-3 .4-5 2.4-5.4 5.4-.4-3-2.4-5-5.4-5.4C4.2 6 6.2 4 6.6 1Z"
        fill="currentColor"
      />
      <path
        d="M12.4 10.2c.2 1.4 1.1 2.3 2.5 2.5-1.4.2-2.3 1.1-2.5 2.5-.2-1.4-1.1-2.3-2.5-2.5 1.4-.2 2.3-1.1 2.5-2.5Z"
        fill="currentColor"
      />
    </svg>
  )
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
  )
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
  )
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
  )
}

export default function NewYearGreeting({ onClose }) {
  const [now, setNow] = useState(() => new Date())
  const [film] = useState(pickFilm)
  const [reduced] = useState(prefersReducedMotion)
  const [phase, setPhase] = useState(() =>
    prefersReducedMotion() ? "idle" : "pending"
  )
  const [soundOn, setSoundOn] = useState(false)
  const [closing, setClosing] = useState(false)
  const [celebrateNote, setCelebrateNote] = useState("")

  const rootRef = useRef(null)
  const videoRef = useRef(null)
  const barRef = useRef(null)
  const enterRef = useRef(null)
  const soundRef = useRef(null)
  const replayRef = useRef(null)
  const closingRef = useRef(false)
  const celebratedRef = useRef(false)
  const moveFocusToSoundRef = useRef(false)
  const moveFocusToReplayRef = useRef(false)
  const closeTimerRef = useRef(0)

  /* One live clock: the countdown (and the midnight flip) comes straight
     from the library's state for the real time of day. */
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 250)
    return () => window.clearInterval(id)
  }, [])

  const clock = newYearState(now)
  const { eventYear, remainingMs, phase: clockPhase } = clock
  const celebrate = clockPhase === "celebrate"
  const units = clockUnits(remainingMs)

  /* Lock the page behind the card, start muted autoplay (unless reduced
     motion), and land focus on the primary action. */
  useEffect(() => {
    const video = videoRef.current
    const root = document.getElementById("root")
    const html = document.documentElement
    const body = document.body

    const previousFocus = document.activeElement
    const previousOverflow = html.style.overflow
    const previousPad = body.style.paddingRight
    const previousInert = root ? root.inert : undefined
    const scrollbar = window.innerWidth - html.clientWidth

    html.style.overflow = "hidden"
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    if (root) root.inert = true

    const focusFrame = requestAnimationFrame(() => {
      enterRef.current?.focus({ preventScroll: true })
    })

    if (video && !reduced) {
      video.muted = true
      armVideo(video, film)
      const attempt = video.play()
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch((error) => {
          if (closingRef.current || error?.name === "AbortError") return
          if (videoRef.current !== video) return
          disarmVideo(video)
          setPhase((current) => (current === "pending" ? "idle" : current))
        })
      }
    }

    return () => {
      cancelAnimationFrame(focusFrame)
      window.clearTimeout(closeTimerRef.current)
      if (video) video.pause()
      html.style.overflow = previousOverflow
      body.style.paddingRight = previousPad
      if (root) root.inert = previousInert === undefined ? false : previousInert
      if (
        previousFocus instanceof HTMLElement &&
        previousFocus !== document.body &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({ preventScroll: true })
      }
    }
  }, [film, reduced])

  useEffect(() => {
    const video = videoRef.current
    if (video) video.muted = !soundOn
  }, [soundOn])

  /* A single polite announcement the moment the countdown reaches midnight. */
  useEffect(() => {
    if (!celebrate || celebratedRef.current) return
    celebratedRef.current = true
    setCelebrateNote(`Happy New Year ${eventYear}`)
  }, [celebrate, eventYear])

  /* The play/replay button turns into the sound toggle once playback starts;
     keep keyboard focus in a sensible place across that swap. */
  useEffect(() => {
    if (phase !== "playing" || !moveFocusToSoundRef.current) return
    moveFocusToSoundRef.current = false
    soundRef.current?.focus({ preventScroll: true })
  }, [phase])

  /* When the film ends the sound toggle unmounts; hand focus to Replay. */
  useEffect(() => {
    if (phase !== "ended" || !moveFocusToReplayRef.current) return
    moveFocusToReplayRef.current = false
    replayRef.current?.focus({ preventScroll: true })
  }, [phase])

  const close = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true
    completeNewYearGreeting()

    const video = videoRef.current
    if (video) video.pause()

    if (prefersReducedMotion()) {
      onClose()
      return
    }

    setClosing(true)
    closeTimerRef.current = window.setTimeout(onClose, CLOSE_MS)
  }, [onClose])

  const start = useCallback(
    ({ withSound = false, restart = false } = {}) => {
      const video = videoRef.current
      if (!video) return

      if (withSound && !soundOn) {
        setSoundOn(true)
        video.muted = false
      }
      armVideo(video, film)
      if (restart) {
        try {
          video.currentTime = 0
        } catch {
          /* metadata not ready: playback starts from the top anyway */
        }
        if (barRef.current) barRef.current.style.transform = "scaleX(0)"
      }

      moveFocusToSoundRef.current = true
      const attempt = video.play()
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch((error) => {
          moveFocusToSoundRef.current = false
          /* pause() during close rejects a pending play() with AbortError */
          if (closingRef.current || error?.name === "AbortError") return
          disarmVideo(video)
          setPhase((current) => {
            if (current === "pending") return "idle"
            if (current === "idle" || current === "ended") return "error"
            return current
          })
        })
      }
    },
    [film, soundOn]
  )

  const handleTimeUpdate = () => {
    const video = videoRef.current
    const bar = barRef.current
    if (!video || !bar) return
    const total = video.duration
    if (!Number.isFinite(total) || total <= 0) return
    const ratio = Math.min(1, Math.max(0, video.currentTime / total))
    bar.style.transform = `scaleX(${ratio})`
  }

  const handleEnded = () => {
    if (barRef.current) barRef.current.style.transform = "scaleX(1)"
    if (document.activeElement === soundRef.current) {
      moveFocusToReplayRef.current = true
    }
    setPhase("ended")
  }

  /* Escape closes; Tab stays inside the card even if focus was dropped. */
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.defaultPrevented) return

      if (event.key === "Escape") {
        event.preventDefault()
        close()
        return
      }
      if (event.key !== "Tab") return

      const root = rootRef.current
      if (!root) return
      const focusable = Array.from(
        root.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((node) => node.getClientRects().length > 0)
      if (!focusable.length) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (!root.contains(active)) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const onFocusIn = (event) => {
      const root = rootRef.current
      if (root && !root.contains(event.target)) {
        enterRef.current?.focus({ preventScroll: true })
      }
    }

    document.addEventListener("keydown", onKeyDown, true)
    document.addEventListener("focusin", onFocusIn)
    return () => {
      document.removeEventListener("keydown", onKeyDown, true)
      document.removeEventListener("focusin", onFocusIn)
    }
  }, [close])

  const filmNote =
    phase === "pending"
      ? "Loading the greeting\u2026"
      : phase === "error"
        ? "The film couldn\u2019t play here."
        : ""
  const statusText = [filmNote, celebrateNote].filter(Boolean).join(" ")

  return createPortal(
    <div
      ref={rootRef}
      className={`ny${celebrate ? " is-celebrate" : ""}${
        closing ? " is-closing" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="A New Year greeting from Tutul"
      aria-describedby="ny-desc"
    >
      <div className="ny-inner">
        <header className="ny-head">
          <div className="ny-brand" aria-hidden="true">
            <StarMark />
            <span className="ny-brand-title">New Year {eventYear}</span>
            <span className="ny-brand-sep" />
            <span className="ny-brand-sub">A greeting from Tutul</span>
          </div>
          <button type="button" className="ny-skip" onClick={close}>
            Skip to portfolio
          </button>
        </header>

        <div className="ny-stage">
          <div className="ny-clock-block">
            <h2 className="ny-title">
              {celebrate ? (
                <>
                  <span className="ny-title-main">
                    Happy New Year {eventYear}
                  </span>{" "}
                  <span className="ny-title-by">
                    from <em>Tutul</em>
                  </span>
                </>
              ) : (
                <>
                  <span className="ny-title-dot" aria-hidden="true" />
                  <span className="ny-title-main">New Year {eventYear} in</span>
                </>
              )}
            </h2>

            <div className="ny-clock" role="timer" aria-live="off">
              {units.map((unit, index) => (
                <Fragment key={unit.key}>
                  {index > 0 ? (
                    <span className="ny-colon" aria-hidden="true">
                      :
                    </span>
                  ) : null}
                  <span className="ny-unit" data-unit={unit.key}>
                    <span key={unit.value} className="ny-num">
                      {unit.value}
                    </span>
                    <span className="ny-unit-label">{unit.label}</span>
                  </span>
                </Fragment>
              ))}
            </div>
          </div>

          <div className="ny-filmcol">
            <div
              className={`ny-frame${phase === "playing" ? " is-playing" : ""}${
                phase === "idle" || phase === "ended" || phase === "error"
                  ? " is-card"
                  : ""
              }`}
            >
              <img
                className="ny-poster"
                src={OPENING_STILL}
                alt=""
                aria-hidden="true"
                draggable="false"
              />
              <video
                ref={videoRef}
                className="ny-video"
                preload="none"
                playsInline
                muted={!soundOn}
                tabIndex={-1}
                aria-hidden="true"
                onPlaying={() => setPhase("playing")}
                onEnded={handleEnded}
                onError={() => {
                  const video = videoRef.current
                  if (
                    closingRef.current ||
                    !video ||
                    !video.getAttribute("src")
                  ) {
                    return
                  }
                  setPhase("error")
                }}
                onTimeUpdate={handleTimeUpdate}
              />
              <img
                className="ny-endcard"
                src={END_CARD}
                alt=""
                aria-hidden="true"
                draggable="false"
              />
              <div className="ny-progress" aria-hidden="true">
                <span ref={barRef} className="ny-progress-bar" />
              </div>
            </div>

            <div className="ny-bar">
              <div className="ny-bar-left">
                {phase === "pending" && (
                  <span className="ny-note" aria-hidden="true">
                    Loading the greeting&hellip;
                  </span>
                )}
                {phase === "error" && (
                  <span className="ny-note" aria-hidden="true">
                    The film couldn&rsquo;t play here.
                  </span>
                )}
                {phase === "playing" && (
                  <button
                    ref={soundRef}
                    type="button"
                    className="ny-btn ny-btn-ghost ny-sound"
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
                    className="ny-btn ny-btn-soft ny-play"
                    onClick={() => start({ withSound: true })}
                  >
                    <PlayIcon />
                    <span>
                      Play film<span className="ny-dur"> &middot; 8s</span>
                    </span>
                  </button>
                )}
                {phase === "ended" && (
                  <button
                    ref={replayRef}
                    type="button"
                    className="ny-btn ny-btn-ghost ny-replay"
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
                className="ny-btn ny-btn-primary ny-enter"
                onClick={close}
              >
                Enter portfolio
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="ny-sr" role="status">
        {statusText}
      </p>

      <p id="ny-desc" className="ny-sr">
        A New Year countdown and a short greeting film from Tutul. Sound is
        optional. Enter the portfolio or skip at any time.
      </p>
    </div>,
    document.body
  )
}
