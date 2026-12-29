import { useEffect, useRef, useState } from "react";
import Atmosphere from "../components/Atmosphere";
import Arrow from "../components/Arrow";
import {
  CentrumWalkthrough,
  RentFlowWalkthrough,
  UniloopWalkthrough,
  ZappWalkthrough,
} from "../components/CaseWalkthroughs";
import ContactPanel from "../components/ContactPanel";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { PromptKitsWalkthrough } from "../components/PromptKitsWalkthrough";
import { PortfolioRebuildWalkthrough } from "../components/PortfolioRebuildWalkthrough";
import { RayBoxWalkthrough } from "../components/RayBoxWalkthrough";
import { EarlierBasesWalkthrough } from "../components/EarlierBasesWalkthrough";
import { ConceptCheckInWalkthrough } from "../components/ConceptCheckInWalkthrough";
import Reveal from "../components/Reveal";
import { caseStudies } from "../data/cases";

function getSlug() {
  if (typeof document !== "undefined") {
    const attr = document.getElementById("root")?.dataset.case;
    if (attr && caseStudies[attr]) return attr;
  }
  if (typeof window !== "undefined") {
    const parts = window.location.pathname.split("/").filter(Boolean);
    const last = parts[parts.length - 1];
    if (last && caseStudies[last]) return last;
  }
  return "zappcontact";
}

function Walkthrough({ slug, study, onZoom }) {
  if (slug === "zappcontact") return <ZappWalkthrough study={study} onZoom={onZoom} />;
  if (slug === "centrum-hecht-opleidingen") return <CentrumWalkthrough study={study} onZoom={onZoom} />;
  if (slug === "uniloop") return <UniloopWalkthrough study={study} />;
  if (slug === "prompt-kits") return <PromptKitsWalkthrough study={study} onZoom={onZoom} />;
  if (slug === "portfolio-rebuild") return <PortfolioRebuildWalkthrough study={study} onZoom={onZoom} />;
  if (slug === "raybox") return <RayBoxWalkthrough study={study} onZoom={onZoom} />;
  if (slug === "earlier-bases") return <EarlierBasesWalkthrough study={study} onZoom={onZoom} />;
  if (slug === "check-in-concept") return <ConceptCheckInWalkthrough study={study} onZoom={onZoom} />;
  return <RentFlowWalkthrough study={study} onZoom={onZoom} />;
}

export default function CaseStudy() {
  const slug = getSlug();
  const study = caseStudies[slug] || caseStudies.zappcontact;
  const [zoomed, setZoomed] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (zoomed) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [zoomed]);

  return (
    <>
      <Atmosphere />
      <Header current="work" />

      <main
        className="cs-page"
        style={{ "--case-hue": study.hue, "--case-hue-soft": study.hueSoft }}
      >
        <section className="cs-hero">
          <div className="shell">
            <a className="back" href="/work/">
              ← Back to work
            </a>

            <div className="cs-opener">
              <div className="cs-opener-copy">
                <p className="eyebrow">{study.eyebrow}</p>
                <h1 className="display">
                  {study.title} <em>{study.em}</em>
                </h1>
                <p className="lede">{study.hook}</p>

                <div className="work-chips">
                  {study.chips.map((chip, idx) => (
                    <span
                      className={`chip${idx === 0 ? " chip-live" : ""}`}
                      key={chip}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="cs-hero-cta">
                  {study.liveUrl ? (
                    <a
                      className="btn btn-primary"
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener"
                    >
                      {study.liveLabel || "Open live site"}
                      <Arrow diag />
                    </a>
                  ) : null}
                  <a
                    className="btn btn-ghost"
                    href={`/case-study/${study.nextSlug}/`}
                  >
                    Next: {study.nextTitle}
                    <Arrow />
                  </a>
                </div>
              </div>

              {study.heroImg ? (
                <button
                  type="button"
                  className="cs-hero-stage"
                  onClick={() =>
                    setZoomed({
                      src: study.heroImg,
                      alt: study.heroAlt,
                      label: study.title,
                    })
                  }
                  aria-label={`Inspect ${study.title} overview full size`}
                >
                  <img src={study.heroImg} alt={study.heroAlt} />
                  <span className="case-zoom-hint">Click to zoom</span>
                </button>
              ) : (
                <div className="cs-arch-stage glass" aria-label="Uniloop and Zephyr Bridge topology">
                  <div className="cs-arch-head">
                    <span className="label">System topology · Behind client login</span>
                    <span className="chip chip-live">6 shipped products</span>
                  </div>
                  <div className="cs-arch-block">
                    <span className="cs-arch-tag">Multi-tenant core</span>
                    <div className="cs-arch-row">
                      <span>ACU</span>
                      <span>UOW</span>
                      <span>USYD</span>
                    </div>
                  </div>
                  <div className="cs-arch-block">
                    <span className="cs-arch-tag">Two-way sync bridge</span>
                    <div className="cs-arch-flow">
                      <b>Swoogo / Cvent</b>
                      <i>⇄</i>
                      <b>Zephyr Bridge</b>
                      <i>⇄</i>
                      <b>CRM / iMIS</b>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="cs-band">
          <div className="shell">
            <Reveal className="cs-origin-grid">
              <div className="cs-origin-quote">
                <span className="label">{study.origin.beforeLabel}</span>
                <blockquote>{study.origin.beforeQuote}</blockquote>
              </div>

              <div className="cs-origin-bet glass">
                <span className="label">{study.origin.betLabel}</span>
                <h2>{study.origin.betTitle}</h2>
                <div className="cs-kv-list">
                  {study.origin.constraints.map((c) => (
                    <div className="cs-kv" key={c.k}>
                      <b>{c.k}</b>
                      <span>{c.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <Walkthrough slug={slug} study={study} onZoom={setZoomed} />

        <section className="cs-band">
          <div className="shell">
            <Reveal className="cs-outcome glass">
              <div className="cs-outcome-copy">
                <span className="label">Shipped outcome</span>
                <p>{study.outcome}</p>
              </div>
              {study.liveUrl ? (
                <a
                  className="btn btn-primary"
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener"
                >
                  {study.liveLabel || "Open live site"}
                  <Arrow diag />
                </a>
              ) : (
                <a className="btn btn-ghost" href="/work/">
                  Back to all 12 projects
                  <Arrow />
                </a>
              )}
            </Reveal>

            <Reveal className="case-next-wrap">
              <a
                className="case-next glass"
                href={`/case-study/${study.nextSlug}/`}
              >
                <div className="case-next-thumb">
                  <img src={study.nextImg} alt={study.nextTitle} loading="lazy" />
                </div>
                <div className="stack-sm">
                  <span className="label">Next case study</span>
                  <h2>{study.nextTitle}</h2>
                  <p className="sm">{study.nextTag}</p>
                </div>
                <span className="arrow-link">
                  Open story
                  <Arrow />
                </span>
              </a>
            </Reveal>
          </div>
        </section>

        <section className="contact">
          <div className="shell">
            <ContactPanel />
          </div>
        </section>
      </main>

      <dialog
        ref={dialogRef}
        className="case-lightbox"
        aria-label={zoomed ? zoomed.label : "Screen preview"}
        onClose={() => setZoomed(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setZoomed(null);
        }}
      >
        {zoomed ? (
          <div className="case-lightbox-inner">
            <div className="case-lightbox-bar">
              <span>{zoomed.label}</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setZoomed(null)}
              >
                Close
              </button>
            </div>
            <img src={zoomed.src} alt={zoomed.alt} />
          </div>
        ) : null}
      </dialog>

      <Footer />
    </>
  );
}
