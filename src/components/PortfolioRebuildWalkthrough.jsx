import "../styles/portfolio-rebuild.css";
import { useRef, useState } from "react";
import Arrow from "./Arrow";
import Reveal from "./Reveal";

const PAGES = [
  { id: "home", label: "Home", path: "/" },
  { id: "work", label: "Work", path: "/work/" },
  {
    id: "case",
    label: "Case study",
    path: "/case-study/prompt-kits/",
  },
];

const PALETTES = [
  {
    theme: "light",
    label: "Light",
    scope: ":root",
    swatches: [
      { name: "Ink", token: "--ink", hex: "#191410", ink: "#f6f3ea" },
      { name: "Paper", token: "--bg", hex: "#f6f3ea", ink: "#191410" },
      { name: "Panel", token: "--panel", hex: "#fdfbf5", ink: "#191410" },
      { name: "Ember", token: "--accent", hex: "#ff5a2b", ink: "#1f0d06" },
    ],
  },
  {
    theme: "dark",
    label: "Dark",
    scope: '[data-theme="dark"]',
    swatches: [
      { name: "Ink", token: "--ink", hex: "#f4efe6", ink: "#0b0908" },
      { name: "Paper", token: "--bg", hex: "#0b0908", ink: "#f4efe6" },
      { name: "Panel", token: "--panel", hex: "#14100e", ink: "#f4efe6" },
      { name: "Ember", token: "--accent", hex: "#ff6a3d", ink: "#1f0d06" },
    ],
  },
];

const TYPE_ROLES = [
  {
    role: "Display",
    font: "Bricolage Grotesque",
    token: "--font-display",
    sample: "Shipped, not shelved.",
    cls: "pf-type-display",
  },
  {
    role: "Body",
    font: "IBM Plex Sans",
    token: "--font-body",
    sample: "Dashboards, event systems and sites that hold up on a phone.",
    cls: "pf-type-body",
  },
  {
    role: "Mono",
    font: "IBM Plex Mono",
    token: "--font-mono",
    sample: 'data-theme="dark"',
    cls: "pf-type-mono",
  },
  {
    role: "Italic em",
    font: "Instrument Serif italic",
    token: "--font-serif",
    sample: "light first, built by hand.",
    cls: "pf-type-em",
  },
];

const RADII = [
  { px: 26, token: "--radius" },
  { px: 16, token: "--radius-sm" },
  { px: 11, token: "--radius-xs" },
  { px: 8, token: "--radius-btn" },
];

const DECISIONS = [
  {
    n: "01",
    head: "Light is the default, not the afterthought",
    body: "The old build started dark and bolted a light preview on later. The rebuild makes light the base palette and dark a token swap, chosen in the HTML head before the first paint.",
  },
  {
    n: "02",
    head: "One HTML entry per route",
    body: "The build is a multi-page Vite app: home, Work, Prompt kits and every case study ship as their own entry with a title, canonical, Open Graph tags and JSON-LD — twelve indexable pages, plus the old demos entry as a noindex redirect.",
  },
  {
    n: "03",
    head: "Measured, not guessed",
    body: "GA4 tracks outbound clicks, email clicks and enquiry opens, and stays off the eighteen demo pages. robots.txt, a thirty-URL sitemap and JSON-LD ship with the site.",
  },
];

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

export function PortfolioRebuildWalkthrough({ study, onZoom }) {
  const [pageIdx, setPageIdx] = useState(0);
  const [theme, setTheme] = useState("light");
  const tabRefs = useRef([]);
  const interactive = typeof onZoom === "function";

  function handleTabKey(event, idx) {
    const last = PAGES.length - 1;
    let next = null;

    if (event.key === "ArrowRight") next = idx === last ? 0 : idx + 1;
    else if (event.key === "ArrowLeft") next = idx === 0 ? last : idx - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;

    if (next === null) return;

    event.preventDefault();
    setPageIdx(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <>
      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Interactive tour · The live site</span>
            <h2>Same site, two palettes, every route for real.</h2>
            <p className="sm">
              These are live screenshots of this site in light and dark. Pick a
              page, flip the theme, and the same screen swaps palettes.
            </p>
          </Reveal>

          <Reveal className="cs-stage glass pf-stage">
            <div className="pf-controls">
              <div
                className="pf-tabs"
                role="tablist"
                aria-label="Screenshot pages"
              >
                {PAGES.map((page, idx) => (
                  <button
                    key={page.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`pf-tab-${page.id}`}
                    aria-selected={idx === pageIdx}
                    aria-controls={`pf-panel-${page.id}`}
                    tabIndex={idx === pageIdx ? 0 : -1}
                    className={`pf-tab${idx === pageIdx ? " is-on" : ""}`}
                    onClick={() => setPageIdx(idx)}
                    onKeyDown={(event) => handleTabKey(event, idx)}
                  >
                    {page.label}
                  </button>
                ))}
              </div>

              <div
                className="pf-theme"
                role="group"
                aria-label="Screenshot theme"
              >
                <button
                  type="button"
                  className={`pf-theme-btn pf-theme-btn-light${
                    theme === "light" ? " is-on" : ""
                  }`}
                  aria-pressed={theme === "light"}
                  onClick={() => setTheme("light")}
                >
                  <SunIcon />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  className={`pf-theme-btn pf-theme-btn-dark${
                    theme === "dark" ? " is-on" : ""
                  }`}
                  aria-pressed={theme === "dark"}
                  onClick={() => setTheme("dark")}
                >
                  <MoonIcon />
                  <span>Dark</span>
                </button>
              </div>
            </div>

            {PAGES.map((page, idx) => {
              const src = `/assets/cases/screens/pf-${page.id}-${theme}.jpg`;
              const alt = `${page.label} page in the ${theme} theme`;
              const label = `${page.label}, ${theme} theme`;

              return (
                <div
                  key={page.id}
                  className="pf-panel"
                  role="tabpanel"
                  id={`pf-panel-${page.id}`}
                  aria-labelledby={`pf-tab-${page.id}`}
                  hidden={idx !== pageIdx}
                >
                  <figure className="pf-frame" data-pf-theme={theme}>
                    <figcaption className="pf-frame-bar">
                      <span className="pf-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="pf-url">
                        <span className="pf-url-host">
                          tutul-abdurrahman.github.io
                        </span>
                        <span className="pf-url-path">{page.path}</span>
                      </span>
                      <span className="pf-frame-tag">
                        {theme === "light" ? "Light theme" : "Dark theme"}
                      </span>
                      {interactive ? (
                        <button
                          type="button"
                          className="pf-zoom"
                          onClick={() => onZoom({ src, alt, label })}
                          aria-label={`Zoom screenshot: ${page.label}, ${theme} theme`}
                        >
                          <ZoomIcon />
                          <span>Zoom</span>
                        </button>
                      ) : null}
                    </figcaption>
                    <div className="pf-shot">
                      <img
                        key={`${page.id}-${theme}`}
                        src={src}
                        alt={alt}
                        width="1440"
                        height="900"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </figure>
                </div>
              );
            })}
          </Reveal>

          <p className="pf-note">
            Screenshots: the live build of this site, captured at 1440×900.
          </p>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Design tokens · real values</span>
            <h2>One file decides ink, paper, ember and glass.</h2>
            <p className="sm">
              Light is the default palette.{" "}
              <code className="pf-code">[data-theme="dark"]</code> redefines the
              same names, so no component needs to know which theme is on.
            </p>
          </Reveal>

          <Reveal className="pf-tokens glass">
            <div className="pf-block">
              <div className="pf-block-head">
                <span className="pf-block-num">01</span>
                <h3 className="pf-block-title">Palette</h3>
              </div>

              <div className="pf-palette">
                {PALETTES.map((palette) => (
                  <div className="pf-palette-col" key={palette.theme}>
                    <div className="pf-palette-head">
                      <h4 className="pf-palette-name">{palette.label}</h4>
                      <span className="pf-palette-scope">{palette.scope}</span>
                    </div>

                    <div className="pf-swatches">
                      {palette.swatches.map((swatch) => (
                        <div
                          className="pf-swatch"
                          key={swatch.name}
                          style={{ background: swatch.hex, color: swatch.ink }}
                        >
                          <span className="pf-swatch-top">
                            <span className="pf-swatch-name">
                              {swatch.name}
                            </span>
                            <span className="pf-swatch-token">
                              {swatch.token}
                            </span>
                          </span>
                          <span className="pf-swatch-hex">{swatch.hex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pf-block">
              <div className="pf-block-head">
                <span className="pf-block-num">02</span>
                <h3 className="pf-block-title">Type roles</h3>
              </div>

              <div className="pf-types">
                {TYPE_ROLES.map((row) => (
                  <div className="pf-type-row" key={row.role}>
                    <div className="pf-type-meta">
                      <span className="pf-type-role">{row.role}</span>
                      <span className="pf-type-font">
                        {row.font}
                        <span className="pf-type-token">{row.token}</span>
                      </span>
                    </div>
                    <p className={`pf-type-sample ${row.cls}`}>{row.sample}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pf-block">
              <div className="pf-block-head">
                <span className="pf-block-num">03</span>
                <h3 className="pf-block-title">Measures</h3>
              </div>

              <div className="pf-radii">
                {RADII.map((radius) => (
                  <div className="pf-radius" key={radius.token}>
                    <span
                      className="pf-radius-box"
                      style={{ "--pf-r": `${radius.px}px` }}
                    >
                      <span>{radius.px}px</span>
                    </span>
                    <span className="pf-radius-token">{radius.token}</span>
                  </div>
                ))}
              </div>

              <p className="pf-boot">
                Theme bootstrap: an inline script in every app page head reads{" "}
                <code className="pf-code">?theme=</code> or{" "}
                <code className="pf-code">localStorage "tutul-theme"</code>{" "}
                before first paint, so the page never flashes the wrong
                palette.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-deep glass pf-decisions">
            <div className="cs-deep-copy pf-decisions-copy">
              <span className="label">Decisions that shaped the build</span>
              <h2>Light first, multi-page, and measured from day one.</h2>

              <div className="cs-deep-points pf-decisions-points">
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

            <div className="pf-cta-row">
              <a className="btn btn-primary" href="/">
                Open the live site
                <Arrow />
              </a>
              <a className="btn btn-ghost" href="/work/">
                See Work
                <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
