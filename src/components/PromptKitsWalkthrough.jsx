import { useRef, useState } from "react";
import Arrow from "./Arrow";
import Reveal from "./Reveal";
import { kits, landingPages, portfolioPages } from "../data/demos";
import { KIT_LANDING_URL, KIT_PORTFOLIO_URL } from "../data/site";

const KIT_PANELS = [
  {
    ...kits[0],
    items: landingPages,
    url: KIT_LANDING_URL,
    cta: "Get the landing kit · $49",
  },
  {
    ...kits[1],
    items: portfolioPages,
    url: KIT_PORTFOLIO_URL,
    cta: "Get the portfolio kit · $19",
  },
];

const BRIEF_LINES = [
  {
    n: "01",
    term: "Business",
    desc: "what it sells and who it is for",
  },
  {
    n: "02",
    term: "Type",
    desc: "the display and body pairing, fixed up front",
  },
  {
    n: "03",
    term: "Palette",
    desc: "ink, surface and one accent, named together",
  },
  {
    n: "04",
    term: "Sections",
    desc: "the full page order, hero to FAQ",
  },
  {
    n: "05",
    term: "Footer",
    desc: "links and closing line, no placeholder copy",
  },
];

const DECISIONS = [
  {
    n: "01",
    head: "Style is the variable",
    body: "The twelve landing previews alone run from Art Nouveau and Japanese Zen to Risograph, Blueprint and Pixel arcade; the portfolio previews range from Swiss and Terminal to Editorial serif and Monochrome. The structure stays constant; the visual language changes.",
  },
  {
    n: "02",
    head: "Live proof instead of mockups",
    body: "Every preview is the single-file output of one prompt, hosted at /work/<slug>/ and clickable before purchase. All eighteen run live on this site.",
  },
  {
    n: "03",
    head: "Two readers, one method",
    body: "The landing kit writes a page that sells one thing; the portfolio kit writes a page that sells one person. Same brief-first structure, different job, $49 and $19 on Gumroad.",
  },
];

const COMPARE_ROWS = [
  { label: "Job", landing: "Sells one thing", portfolio: "Sells one person" },
  { label: "Prompts", landing: "30+", portfolio: "13" },
  { label: "Previews shown", landing: "12", portfolio: "6" },
  { label: "Price", landing: "$49", portfolio: "$19" },
];

const RESULT_SHOT = {
  src: "/assets/shots/art-nouveau.webp",
  alt: "Verdure landing page preview, the single-file output of one prompt",
  label: "One prompt out · Verdure landing page",
};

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

function DemoCard({ item, interactive, onZoom }) {
  const src = `/assets/shots/${item.slug}.webp`;
  const alt = `${item.name} preview page`;

  return (
    <div className="pk-card-wrap">
      <a
        className="pk-card glass"
        href={`/work/${item.slug}/`}
        target="_blank"
        rel="noopener"
      >
        <div className="pk-card-shot">
          <img src={src} alt={alt} loading="lazy" width="1440" height="900" />
        </div>
        <div className="pk-card-meta">
          <div>
            <h4>{item.name}</h4>
            <p>{item.kind}</p>
          </div>
          <span className="wcard-arrow" aria-hidden="true">
            <Arrow diag />
          </span>
        </div>
      </a>

      {interactive ? (
        <button
          type="button"
          className="pk-zoom"
          onClick={() => onZoom({ src, alt, label: `${item.name} · ${item.kind}` })}
          aria-label={`Zoom ${item.name} preview`}
        >
          <ZoomIcon />
          <span>Zoom</span>
        </button>
      ) : null}
    </div>
  );
}

export function PromptKitsWalkthrough({ onZoom }) {
  const [kitIdx, setKitIdx] = useState(0);
  const tabRefs = useRef([]);
  const interactive = typeof onZoom === "function";

  function handleTabKey(event, idx) {
    const last = KIT_PANELS.length - 1;
    let next = null;

    if (event.key === "ArrowRight") next = idx === last ? 0 : idx + 1;
    else if (event.key === "ArrowLeft") next = idx === 0 ? last : idx - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;

    if (next === null) return;

    event.preventDefault();
    setKitIdx(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <>
      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Interactive tour · Two kits, one method</span>
            <h2>43 prompts. Eighteen of them are live on this site.</h2>
            <p className="sm">
              Switch kits, then open any output. Every preview below shipped from
              one prompt and is the real page, not a mockup.
            </p>
          </Reveal>

          <Reveal className="cs-stage glass">
            <div className="pk-tabs" role="tablist" aria-label="Prompt kits">
              {KIT_PANELS.map((panel, idx) => (
                <button
                  key={panel.key}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`pk-tab-${panel.key}`}
                  aria-selected={idx === kitIdx}
                  aria-controls={`pk-panel-${panel.key}`}
                  tabIndex={idx === kitIdx ? 0 : -1}
                  className={`pk-tab${idx === kitIdx ? " is-on" : ""}`}
                  onClick={() => setKitIdx(idx)}
                  onKeyDown={(event) => handleTabKey(event, idx)}
                >
                  <span className="pk-tab-step">0{idx + 1}</span>
                  <span>
                    {panel.label} · {idx === 0 ? "$49" : "$19"}
                  </span>
                </button>
              ))}
            </div>

            {KIT_PANELS.map((panel, idx) => (
              <div
                key={panel.key}
                className="pk-panel"
                role="tabpanel"
                id={`pk-panel-${panel.key}`}
                aria-labelledby={`pk-tab-${panel.key}`}
                hidden={idx !== kitIdx}
              >
                <div className="pk-panel-head">
                  <div className="pk-panel-copy">
                    <span className="chip chip-live">{panel.label}</span>
                    <h3>{panel.title}</h3>
                    <p className="cs-stage-desc">{panel.note}</p>
                    <span className="chip pk-count">
                      {panel.prompts} prompts · {panel.items.length} shown
                    </span>
                  </div>

                  <div className="pk-panel-actions">
                    <a
                      className="btn btn-primary"
                      href={panel.url}
                      target="_blank"
                      rel="noopener"
                    >
                      {panel.cta}
                      <Arrow diag />
                    </a>
                    <a className="btn btn-ghost" href="/prompt-kit/">
                      See both kits
                      <Arrow />
                    </a>
                  </div>
                </div>

                <div className={`pk-grid pk-grid--${panel.key}`}>
                  {panel.items.map((item) => (
                    <DemoCard
                      key={item.slug}
                      item={item}
                      interactive={interactive}
                      onZoom={onZoom}
                    />
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Anatomy of one prompt</span>
            <h2>The brief is written before the first section exists.</h2>
            <p className="sm">
              Each prompt closes five decisions up front, so the model has
              nothing left to improvise.
            </p>
          </Reveal>

          <Reveal className="pk-anatomy glass">
            <div className="pk-anatomy-in">
              <span className="pk-side-label">One prompt in</span>

              <figure className="pk-doc">
                <figcaption className="pk-doc-bar">
                  <span className="pk-doc-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="pk-doc-title">The brief · five decisions</span>
                  <span className="pk-doc-kind">Text only</span>
                </figcaption>

                <ol className="pk-doc-list">
                  {BRIEF_LINES.map((line) => (
                    <li key={line.n}>
                      <span className="pk-doc-num">{line.n}</span>
                      <span className="pk-doc-term">{line.term}</span>
                      <span className="pk-doc-desc">{line.desc}</span>
                    </li>
                  ))}
                </ol>
              </figure>
            </div>

            <div className="pk-anatomy-link" aria-hidden="true">
              <span className="pk-anatomy-rule" />
              <span className="pk-anatomy-arrow">
                <Arrow />
              </span>
              <span className="pk-anatomy-rule" />
            </div>

            <div className="pk-anatomy-out">
              <span className="pk-side-label">
                One self-contained HTML file out
              </span>

              <figure className="pk-result">
                <figcaption className="pk-doc-bar">
                  <span className="pk-doc-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="pk-doc-title">index.html</span>
                  <span className="pk-doc-kind">One file</span>
                </figcaption>

                {interactive ? (
                  <button
                    type="button"
                    className="cs-screen-btn pk-result-shot"
                    onClick={() => onZoom(RESULT_SHOT)}
                    aria-label="Inspect the Art Nouveau landing page output full size"
                  >
                    <img
                      src={RESULT_SHOT.src}
                      alt={RESULT_SHOT.alt}
                      loading="lazy"
                      width="1440"
                      height="900"
                    />
                    <span className="case-zoom-hint">Click to zoom</span>
                  </button>
                ) : (
                  <div className="cs-screen-btn pk-result-shot">
                    <img
                      src={RESULT_SHOT.src}
                      alt={RESULT_SHOT.alt}
                      loading="lazy"
                      width="1440"
                      height="900"
                    />
                  </div>
                )}
              </figure>

              <p className="pk-result-note">Opens, edits and deploys as it is.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-deep glass pk-decisions">
            <div className="cs-deep-copy pk-decisions-copy">
              <span className="label">Decisions that made it a product</span>
              <h2>Proof, not mockups — and two readers, one method.</h2>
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

            <div className="pk-compare-wrap">
              <span className="pk-compare-label" aria-hidden="true">
                Both kits side by side
              </span>
              <div className="pk-compare-box">
                <table className="pk-compare">
                  <caption className="pk-sr">Both kits side by side</caption>
                  <thead>
                    <tr>
                      <th scope="col">
                        <span className="pk-compare-kicker">Kit</span>
                      </th>
                      <th scope="col">
                        <span className="pk-compare-kicker">
                          Landing page kit
                        </span>
                        <span className="pk-compare-price">$49</span>
                      </th>
                      <th scope="col">
                        <span className="pk-compare-kicker">Portfolio kit</span>
                        <span className="pk-compare-price">$19</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE_ROWS.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        <td>{row.landing}</td>
                        <td>{row.portfolio}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pk-cta-row">
              <a
                className="btn btn-primary"
                href={KIT_LANDING_URL}
                target="_blank"
                rel="noopener"
              >
                Get the landing kit · $49
                <Arrow diag />
              </a>
              <a
                className="btn btn-ghost"
                href={KIT_PORTFOLIO_URL}
                target="_blank"
                rel="noopener"
              >
                Get the portfolio kit · $19
                <Arrow diag />
              </a>
              <a className="btn btn-ghost" href="/prompt-kit/">
                Open all 18 live outputs
                <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
