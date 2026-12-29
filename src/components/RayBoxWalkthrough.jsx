import { useRef, useState } from "react";
import Arrow from "./Arrow";
import Reveal from "./Reveal";
import { RAYBOX_URL } from "../data/site";
import "../styles/raybox.css";

const SCREENS = [
  {
    id: "daily",
    src: "/assets/products/raybox-1.png",
    tab: "Daily grid · Light optics",
    alt: "RayBox daily 5×5 grid in Light optics",
    caption:
      "A Daily 5×5 board part-way through in Light optics: stars, the exit portal and the row and column counts around the grid. Tap a cell to cycle / → \\ → ×, arrow keys move, and right-click or X marks a cell as empty.",
    tone: "light",
    mode: "Daily",
  },
  {
    id: "campaign",
    src: "/assets/products/raybox-2.png",
    tab: "Campaign level · Dark optics",
    alt: "RayBox campaign level in Dark optics",
    caption:
      "The same rule in Dark optics, with the level list and move count in the top bar.",
    tone: "dark",
    mode: "Campaign",
  },
  {
    id: "solved",
    src: "/assets/products/raybox-3.png",
    tab: "Solved beam · Linked exit",
    alt: "RayBox solved beam leaving through the exit portal",
    caption:
      "Prisms placed: the beam passes the stars and leaves through the exit portal.",
    tone: "dark",
    mode: "Daily",
  },
];

const MODES = ["Daily", "Campaign", "Practice"];

const RULES = [
  {
    kind: "prisms",
    head: "Prisms",
    body: "Two orientations, / and \\. Tap a cell to cycle / → \\ → ×; right-click or X marks a cell as empty.",
  },
  {
    kind: "counts",
    head: "Counts",
    body: "Row and column counts sit along the edges of the grid and must match exactly.",
  },
  {
    kind: "exit",
    head: "Stars & exit",
    body: "The beam has to pass through every star and leave through the exit portal.",
  },
];

const PLAY_MODES = [
  { head: "Daily", body: "One grid a day with a streak counter." },
  {
    head: "Campaign",
    body: "Progressive levels that get harder as you go.",
  },
  { head: "Practice", body: "Open boards any time, no streak on the line." },
];

const DECISIONS = [
  {
    n: "01",
    head: "A proven board beats a bigger board",
    body: "Every 5×5 grid ships with a verified unique solution. The board stays small enough for a 60-second round, and the proof keeps it from turning into a guessing game.",
  },
  {
    n: "02",
    head: "Daily, Campaign and Practice share one rule",
    body: "Three ways in — a streak-driven Daily Grid, progressive Campaign Levels and open Practice mode — all teach the same rule instead of three separate tutorials.",
  },
  {
    n: "03",
    head: "Made to run in a tab",
    body: "A browser puzzle with synthesized sound and two optics themes: free on itch.io, no install, no account, and no generative AI assets.",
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

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="m3.5 8.4 3 3 6-6.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RuleGlyph({ kind }) {
  if (kind === "prisms") {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect
          x="6"
          y="12"
          width="13"
          height="16"
          rx="4.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="21"
          y="12"
          width="13"
          height="16"
          rx="4.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M9.5 24.5 15.5 15.5"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24.5 15.5 30.5 24.5"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "counts") {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect
          x="15"
          y="15"
          width="7"
          height="7"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="23.5"
          y="15"
          width="7"
          height="7"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="15"
          y="23.5"
          width="7"
          height="7"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="23.5"
          y="23.5"
          width="7"
          height="7"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="15"
          y="8"
          width="7"
          height="3.2"
          rx="1.6"
          fill="var(--mint)"
        />
        <rect
          x="23.5"
          y="8"
          width="7"
          height="3.2"
          rx="1.6"
          fill="var(--mint)"
          opacity="0.45"
        />
        <rect
          x="8"
          y="15"
          width="3.2"
          height="7"
          rx="1.6"
          fill="var(--mint)"
        />
        <rect
          x="8"
          y="23.5"
          width="3.2"
          height="7"
          rx="1.6"
          fill="var(--mint)"
          opacity="0.45"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M3 20h8M23 20h6"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M17 12.4 19.2 17.8 24.6 20 19.2 22.2 17 27.6 14.8 22.2 9.4 20 14.8 17.8Z"
        fill="var(--amber)"
      />
      <circle
        cx="32"
        cy="20"
        r="4"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <circle cx="32" cy="20" r="1.4" fill="var(--accent)" />
    </svg>
  );
}

export function RayBoxWalkthrough({ study, onZoom }) {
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
      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Interactive tour · One rule</span>
            <h2>Bend the beam through every star, then out the exit.</h2>
            <p className="sm">
              Every RayBox board is a 5×5 grid under one rule. Switch between
              the three screens to compare Light optics, Dark optics and a
              solved beam.
            </p>
          </Reveal>

          <Reveal className="cs-stage glass rb-stage">
            <div className="rb-tabs" role="tablist" aria-label="RayBox screens">
              {SCREENS.map((panel, idx) => (
                <button
                  key={panel.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`rb-tab-${panel.id}`}
                  aria-selected={idx === screenIdx}
                  aria-controls={`rb-panel-${panel.id}`}
                  tabIndex={idx === screenIdx ? 0 : -1}
                  className={`rb-tab${idx === screenIdx ? " is-on" : ""}`}
                  onClick={() => setScreenIdx(idx)}
                  onKeyDown={(event) => handleTabKey(event, idx)}
                >
                  <span className="rb-tab-step">0{idx + 1}</span>
                  <span>{panel.tab}</span>
                </button>
              ))}
            </div>

            {SCREENS.map((panel, idx) => (
              <div
                key={panel.id}
                className="rb-panel"
                role="tabpanel"
                id={`rb-panel-${panel.id}`}
                aria-labelledby={`rb-tab-${panel.id}`}
                hidden={idx !== screenIdx}
              >
                <figure className="rb-shot" data-tone={panel.tone}>
                  <img
                    src={panel.src}
                    alt={panel.alt}
                    width="1280"
                    height="720"
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                </figure>

                <div className="rb-panel-foot">
                  <div className="rb-info">
                    <div
                      className="rb-chips"
                      role="group"
                      aria-label="Game modes"
                    >
                      {MODES.map((mode) => (
                        <span
                          key={mode}
                          className={`rb-chip${mode === panel.mode ? " is-on" : ""}`}
                        >
                          {mode}
                          {mode === panel.mode ? (
                            <span className="rb-sr"> (shown)</span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                    <p className="rb-caption">{panel.caption}</p>
                  </div>

                  {interactive ? (
                    <button
                      type="button"
                      className="rb-zoom"
                      onClick={() =>
                        onZoom({
                          src: panel.src,
                          alt: panel.alt,
                          label: panel.tab,
                        })
                      }
                      aria-label={`Zoom screenshot: ${panel.tab}`}
                    >
                      <ZoomIcon />
                      <span>Zoom screenshot</span>
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">The rule · Broken down</span>
            <h2>Small board, single rule, nothing to guess.</h2>
            <p className="sm">
              A round takes about a minute because the rule fits on one line —
              and every grid is checked to have exactly one solution before it
              ships.
            </p>
          </Reveal>

          <Reveal className="cs-stage glass rb-rules-stage">
            <div className="rb-rules">
              {RULES.map((rule, idx) => (
                <article className="rb-rule" key={rule.kind}>
                  <div className="rb-rule-top">
                    <span className="rb-glyph" aria-hidden="true">
                      <RuleGlyph kind={rule.kind} />
                    </span>
                    <span className="rb-rule-num">0{idx + 1}</span>
                  </div>
                  <h3>{rule.head}</h3>
                  <p>{rule.body}</p>
                </article>
              ))}
            </div>

            <div className="rb-modes">
              {PLAY_MODES.map((mode, idx) => (
                <div className="rb-mode" key={mode.head}>
                  <span className="rb-mode-num">Mode 0{idx + 1}</span>
                  <h3>{mode.head}</h3>
                  <p>{mode.body}</p>
                </div>
              ))}
            </div>

            <p className="rb-note">
              <span className="rb-note-icon" aria-hidden="true">
                <CheckIcon />
              </span>
              <span>
                <b>Verified unique solution</b> — Every grid ships with a
                verified unique solution, so there is nothing to guess.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-deep glass rb-decisions">
            <div className="cs-deep-copy">
              <span className="label">Decisions that made the game</span>
              <h2>A proven board, three ways in, one browser tab.</h2>
              <div className="cs-deep-points">
                {DECISIONS.map((pt) => (
                  <div className="cs-deep-pt" key={pt.n}>
                    <span className="cs-pt-num">{pt.n}</span>
                    <div>
                      <b>{pt.head}</b>
                      <p>{pt.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rb-cta-row">
              <a
                className="btn btn-primary"
                href={RAYBOX_URL}
                target="_blank"
                rel="noopener"
              >
                Play RayBox free on itch.io
                <Arrow diag />
              </a>
              <a className="btn btn-ghost" href="/work/#own">
                See own products
                <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
