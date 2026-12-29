import "../styles/check-in-concept.css";
import { useRef, useState } from "react";
import Arrow from "./Arrow";
import Reveal from "./Reveal";

const SCREENS = [
  {
    id: "scan",
    tab: "Staff scan",
    kind: "wide",
    src: "/assets/cases/screens/cc-scan.png",
    alt: "Mock screen: staff scan showing a green checked-in result for Nadia Rahman",
    width: 1440,
    height: 900,
    caption:
      "One screen for the door: scan a pass, search a name or tap a recent arrival. The result fills the screen in green, amber or red so it reads from arm's length.",
  },
  {
    id: "pass",
    tab: "Attendee pass",
    kind: "pass",
    src: "/assets/cases/screens/cc-pass.png",
    alt: "Mock screen: attendee phone pass with a QR code for Nadia Rahman, Speaker, Track B",
    width: 780,
    height: 1688,
    caption:
      "A QR pass on the phone with name, ticket type and track. No app install and no badge printer in the critical path.",
  },
  {
    id: "door",
    tab: "Door dashboard",
    kind: "wide",
    src: "/assets/cases/screens/cc-door.png",
    alt: "Mock screen: door dashboard with live counts, an arrivals chart and staff devices",
    width: 1440,
    height: 900,
    caption:
      "Live counts for the door, the queue and staff devices — sample data in the mock.",
  },
  {
    id: "offline",
    tab: "Offline queue",
    kind: "wide",
    src: "/assets/cases/screens/cc-offline.png",
    alt: "Mock screen: offline scan screen with an amber banner and seven queued scans",
    width: 1440,
    height: 900,
    caption:
      "Scans keep working when signal drops. Each one waits in a local queue with a visible count and syncs when the connection returns.",
  },
];

const STEPS = [
  {
    n: "01",
    term: "Import",
    tone: "info",
    desc: "The attendee list arrives before doors open; each pass is generated and sent to the phone.",
  },
  {
    n: "02",
    term: "Scan",
    tone: "go",
    desc: "Staff scan or search. Green goes through, amber needs a check, red stops the line.",
  },
  {
    n: "03",
    term: "Hold",
    tone: "hold",
    desc: "No signal? Scans queue on the device and the queue count stays visible.",
  },
  {
    n: "04",
    term: "Sync",
    tone: "go",
    desc: "Back online, queued scans post and the door counts settle.",
  },
];

const DECISIONS = [
  {
    n: "01",
    head: "The door reads at arm's length",
    body: "A volunteer at the door should not have to read a sentence. The result fills the screen and pairs colour with an icon and one short line, so it still works for colour-blind staff.",
  },
  {
    n: "02",
    head: "Offline is a normal state",
    body: "Weak Wi-Fi in exhibition halls is the default, not the exception. The queue is visible beside every scan and never blocks the next person in line.",
  },
  {
    n: "03",
    head: "Nothing to install on either side",
    body: "Staff work in a browser tab and attendees keep a QR pass on their phone — the same browser-first thinking as the ZappContact PWA, applied to the door instead of the booth.",
  },
];

function ZoomIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 2.5H2.5V6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NoteIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 9.1v4.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="10" cy="6.35" r="0.95" fill="currentColor" />
    </svg>
  );
}

export function ConceptCheckInWalkthrough({ onZoom }) {
  const [screenIdx, setScreenIdx] = useState(0);
  const tabRefs = useRef([]);
  const interactive = typeof onZoom === "function";

  function handleTabKey(event, idx) {
    const last = SCREENS.length - 1;
    let next = null;

    if (event.key === "ArrowRight") next = idx === last ? 0 : idx + 1;
    else if (event.key === "ArrowLeft") next = idx === 0 ? last : idx - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;

    if (next === null) return;

    event.preventDefault();
    setScreenIdx(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <>
      <section className="cs-band cc-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">
              Self-initiated concept · Not a client project
            </span>
            <h2>
              Four screens for the <span className="cc-keep">worst-timed</span>{" "}
              moment of an event.
            </h2>
            <p className="sm">
              The door at a conference: people arrive in bursts, badges go
              missing and the hall Wi-Fi drops right when the queue is longest.
              Fictional brand, sample data, no client.
            </p>
          </Reveal>

          <Reveal className="cc-note">
            <span className="cc-note-mark" aria-hidden="true">
              <NoteIcon />
            </span>
            <span className="label">About these screens</span>
            <p>
              This is a design exercise. Lanyard is a fictional brand, the
              people and counts on the screens are sample data, and nothing here
              is built or shipped.
            </p>
          </Reveal>

          <Reveal className="cs-stage glass cc-stage">
            <div
              className="cc-tabs"
              role="tablist"
              aria-label="Lanyard concept screens"
            >
              {SCREENS.map((screen, idx) => (
                <button
                  key={screen.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`cc-tab-${screen.id}`}
                  aria-selected={idx === screenIdx}
                  aria-controls={`cc-panel-${screen.id}`}
                  tabIndex={idx === screenIdx ? 0 : -1}
                  className={`cc-tab${idx === screenIdx ? " is-on" : ""}`}
                  onClick={() => setScreenIdx(idx)}
                  onKeyDown={(event) => handleTabKey(event, idx)}
                >
                  <span className="cc-tab-step" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span>{screen.tab}</span>
                </button>
              ))}
            </div>

            {SCREENS.map((screen, idx) => (
              <div
                key={screen.id}
                className="cc-panel"
                role="tabpanel"
                id={`cc-panel-${screen.id}`}
                aria-labelledby={`cc-tab-${screen.id}`}
                hidden={idx !== screenIdx}
              >
                <figure className="cc-figure">
                  <div className={`cc-frame cc-frame--${screen.kind}`}>
                    {screen.kind === "pass" ? (
                      <div className="cc-phone">
                        <img
                          src={screen.src}
                          alt={screen.alt}
                          width={screen.width}
                          height={screen.height}
                          loading={idx === 0 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </div>
                    ) : (
                      <img
                        src={screen.src}
                        alt={screen.alt}
                        width={screen.width}
                        height={screen.height}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    )}
                  </div>

                  <figcaption className="cc-caption">
                    <div className="cc-caption-meta">
                      <span className="chip chip-mute">Sample data</span>
                      {interactive ? (
                        <button
                          type="button"
                          className="btn btn-ghost cc-zoom"
                          onClick={() =>
                            onZoom({
                              src: screen.src,
                              alt: screen.alt,
                              label: screen.tab,
                            })
                          }
                          aria-label={`Zoom screenshot: ${screen.tab}`}
                        >
                          <ZoomIcon />
                          <span>Zoom</span>
                        </button>
                      ) : null}
                    </div>
                    <p className="cs-stage-desc cc-caption-text">
                      {screen.caption}
                    </p>
                  </figcaption>
                </figure>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="cs-band cc-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">How it would work</span>
            <h2>Before the doors, at the door, after.</h2>
            <p className="sm">
              Four steps, written as the flow I would hand a team if this moved
              past concept.
            </p>
          </Reveal>

          <Reveal as="ol" className="cc-flow">
            {STEPS.map((step) => (
              <li key={step.n} className="cc-step" data-tone={step.tone}>
                <span className="cc-step-dot" aria-hidden="true" />
                <span className="cc-step-num">{step.n}</span>
                <h3 className="cc-step-term">{step.term}</h3>
                <p className="cc-step-desc">{step.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="cs-band cc-band">
        <div className="shell">
          <Reveal className="cs-deep glass cc-decisions">
            <div className="cs-deep-copy cc-decisions-copy">
              <span className="label">Decisions in the concept</span>
              <h2>Designed for the worst minute, not the demo.</h2>

              <div className="cs-deep-points cc-decisions-points">
                {DECISIONS.map((pt) => (
                  <div className="cs-deep-pt cc-decision" key={pt.n}>
                    <span className="cs-pt-num">{pt.n}</span>
                    <div>
                      <b>{pt.head}</b>
                      <p>{pt.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cc-cta-row">
              <a className="btn btn-primary" href="/case-study/zappcontact/">
                Read ZappContact, the client PWA
                <Arrow />
              </a>
              <a className="btn btn-ghost" href="/work/">
                Back to Work
                <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
