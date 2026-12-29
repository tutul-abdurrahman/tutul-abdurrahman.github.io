import "../styles/earlier-bases-case.css";
import Arrow from "./Arrow";
import Reveal from "./Reveal";
import { Planner } from "./EarlierBases";
import PhoneScreen from "./PhoneScreens";
import { baseCards } from "../data/earlierBases";

const DECISIONS = [
  {
    n: "01",
    head: "Redrawn, not screenshotted",
    body: "The Uniloop product bases belong to a client product. Each screen here is my own redrawn concept with fictional data, labelled a concept recreation wherever it appears — not the live product.",
  },
  {
    n: "02",
    head: "The rule is the demo",
    body: "A static mock cannot show why a schedule ranks the way it does. The planner lets you switch between three visitors, reweight interest match against ease of attendance, and reads out the reason for every row.",
  },
  {
    n: "03",
    head: "A pinned rule on top",
    body: "One session per visitor is pinned and stays first whatever its score, so the demo behaves like a policy rather than a sort — and the page says plainly that the scoring is illustrative.",
  },
];

export function EarlierBasesWalkthrough({ study, onZoom }) {
  return (
    <>
      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Interactive tour · The planner</span>
            <h2>Change the visitor, move the weights, watch the order change.</h2>
            <p className="sm">
              A working demo of the open-day planner: pick a fictional visitor at
              Kestrel Vale College, reweight interest match against ease of
              attendance, and read the reason beside every score. Pinned
              sessions stay first by rule.
            </p>
          </Reveal>

          <div className="ebc-planner">
            <Planner />
            <Reveal as="p" className="ebc-note">
              Fictional college, fictional visitors, illustrative scoring — not
              the live Uniloop product.
            </Reveal>
          </div>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">The base cards</span>
            <h2>Three moments in one student journey.</h2>
            <p className="sm">
              Before they apply, once they are in, and their first week — one
              concept phone screen each, with the thinking written beside it.
            </p>
          </Reveal>

          <div className="eb-grid">
            {baseCards.map((item, index) => (
              <Reveal
                as="article"
                className="eb-card"
                delay={index * 80}
                key={item.id}
              >
                <div className="eb-stage">
                  <PhoneScreen id={item.id} label={item.label} />
                </div>
                <div className="eb-card-body">
                  <p className="label">{item.tag}</p>
                  <h3>{item.name}</h3>
                  <p className="sm">{item.lede}</p>
                  <ul className="eb-bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal as="p" className="ebc-note">
            Concept recreations. I was part of the Uniloop team earlier; these
            are my own redrawn concepts with fictional data, not the live
            products.
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-deep glass ebc-decisions">
            <div className="cs-deep-copy">
              <span className="label">Decisions that kept it honest</span>
              <h2>Redrawn, labelled, and honest about the limits.</h2>
            </div>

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

            <div className="ebc-cta-row">
              <a className="btn btn-primary" href="/work/">
                See client work
                <Arrow />
              </a>
              <a className="btn btn-ghost" href="/work/#own">
                Jump to Built by me
                <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
