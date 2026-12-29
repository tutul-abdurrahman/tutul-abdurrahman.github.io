import Arrow from "../components/Arrow";
import Atmosphere from "../components/Atmosphere";
import ContactPanel from "../components/ContactPanel";
import Footer from "../components/Footer";
import Header from "../components/Header";
import IntegrationPanel from "../components/IntegrationPanel";
import ProductCards from "../components/ProductCards";
import Reveal from "../components/Reveal";
import SrLogo from "../components/SrLogo";
import Flow from "../components/Flow";
import { rebelslab, zephyr } from "../data/work";
import { studios } from "../data/site";

function Card({ item, index = 0 }) {
  const delay = Math.min(index * 80, 240);

  if (item.img && item.caseHref) {
    return (
      <Reveal as="article" className="pcard pcard-linked glass" delay={delay}>
        <div className="pcard-shot">
          <img src={item.img} alt={item.name} loading="lazy" />
          {item.live ? <span className="chip chip-live">Live</span> : null}
        </div>
        <div className="pcard-body">
          <span className="label">{item.client}</span>
          <h3>{item.name}</h3>
          <p>{item.role}</p>
          <div className="pcard-actions">
            <span className="arrow-link">
              Case study
              <Arrow />
            </span>
            {item.href ? (
              <a
                className="pcard-live-link"
                href={item.href}
                target="_blank"
                rel="noopener"
              >
                Live site
                <Arrow diag />
              </a>
            ) : null}
          </div>
        </div>
        <a
          className="product-hit"
          href={item.caseHref}
          aria-label={`${item.name}: open case study`}
        />
      </Reveal>
    );
  }

  if (item.img) {
    return (
      <Reveal
        as="a"
        className="pcard glass"
        href={item.href}
        target="_blank"
        rel="noopener"
        delay={delay}
      >
        <div className="pcard-shot">
          <img src={item.img} alt={item.name} loading="lazy" />
          {item.live ? <span className="chip chip-live">Live</span> : null}
        </div>
        <div className="pcard-body">
          <span className="label">{item.client}</span>
          <h3>{item.name}</h3>
          <p>{item.role}</p>
        </div>
      </Reveal>
    );
  }

  const Tag = item.caseHref ? "a" : "article";

  return (
    <Reveal
      as={Tag}
      className="pcard pcard-plain glass"
      href={item.caseHref}
      delay={delay}
    >
      <div className="body">
        <span className="label">{item.client}</span>
        <h3>{item.name}</h3>
        <p>{item.role}</p>
      </div>
      {item.flow ? (
        <Flow
          rows={item.flow}
          label="Two-way sync between Swoogo and the CRM, through the dashboard"
        />
      ) : null}
      <div className="body">
        {item.facts ? (
          <ul className="mini-facts">
            {item.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        ) : null}
        <div className="wcard-foot-row">
          {item.state ? (
            <span className="chip chip-mute">{item.state}</span>
          ) : null}
          {item.caseHref ? (
            <span className="arrow-link">
              Case study
              <Arrow />
            </span>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}

function Rows({ rows }) {
  return (
    <div className="row-list">
      {rows.map((row, rowIndex) => (
        <Reveal as="article" key={row.name} delay={Math.min(rowIndex * 60, 240)}>
          <h3>{row.name}</h3>
          <p>{row.role}</p>
          <span className={`chip ${row.live ? "chip-live" : "chip-mute"}`}>
            {row.state}
          </span>
        </Reveal>
      ))}
    </div>
  );
}

function GroupHead({ label, title, tag }) {
  return (
    <Reveal className="group-head">
      <div>
        <p className="label">{label}</p>
        <h2>{title}</h2>
      </div>
      <p className="group-tag">{tag}</p>
    </Reveal>
  );
}

export default function Work() {
  return (
    <>
      <Atmosphere />
      <Header current="work" />

      <main>
        <section className="page-hero">
          <div className="shell">
            <a className="back" href="/">
              ← Back to home
            </a>

            <div className="work-hero-grid">
              <div className="work-title">
                <p className="eyebrow">Selected ledger · 12 featured · 2022 to now</p>
                <h1 className="display">
                  Twelve projects. <em>Built to keep running.</em>
                </h1>
                <p className="lede">
                  Twelve featured builds from over a hundred client projects
                  delivered since 2022. Course platforms, event systems and
                  integration dashboards for teams in the Netherlands, Spain and
                  Australia, starting from SR Web Studio in Dhaka.
                </p>
                <div className="work-chips">
                  <span className="chip">12 featured builds</span>
                  <span className="chip">3 studio teams</span>
                  <span className="chip">6 live products</span>
                  <span className="chip chip-live">Open for EU &amp; AU teams</span>
                </div>
              </div>

              <Reveal as="aside" className="ledger glass" aria-label="Engagement index" delay={120}>
                <div className="ledger-head">
                  <span>Engagement index</span>
                  <span>2022 to now</span>
                </div>
                <ul className="ledger-list">
                  {studios.map((studio) => (
                    <li
                      key={studio.name}
                      className={studio.current ? "is-ground" : ""}
                    >
                      <div className="ledger-top">
                        <b>{studio.name}</b>
                        <i>{studio.period}</i>
                      </div>
                      <span>{studio.role}</span>
                      <span className="ledger-count">{studio.place}</span>
                    </li>
                  ))}
                </ul>
                <div className="ledger-foot">
                  <span className="ledger-avatar">
                    <img src="/assets/tutul.png" alt="Abdur Rahman Tutul" />
                  </span>
                  <span className="ledger-who">
                    <b>Abdur Rahman Tutul</b>
                    <span>Product designer · Dhaka</span>
                  </span>
                  <span className="ledger-total">
                    12 projects
                    <br />
                    delivered by 2026
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="ground-block" id="sr">
          <div className="shell">
            <Reveal className="ground-card glass">
              <div className="ground-head">
                <span className="ground-logo">
                  <SrLogo />
                </span>
                <span className="ground-flag">Current team</span>
              </div>
              <div className="ground-body">
                <p className="label">SR Web Studio · Dhaka</p>
                <h2>Where the work started.</h2>
                <p>
                  Web Designer and UI/UX Designer since January 2022, and still
                  on the team. Responsive builds, usability testing and Tailwind,
                  plus the V1 and V2 dashboards. The onboarding redesign cut
                  setup time by 30%. Rebelslab and Zephyr both came through this
                  team.
                </p>
              </div>
              <ul className="ground-facts">
                <li>Jan 2022 to now</li>
                <li>Web Designer &amp; UI/UX Designer</li>
                <li>Dashboards V1 and V2</li>
                <li>Onboarding cut by 30%</li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="group-block" id="rebelslab">
          <div className="shell">
            <GroupHead
              label="Through SR Web Studio · 6 projects"
              title="Rebelslab"
              tag={
                <>
                  Netherlands · <b>Nov 2022 to Mar 2026</b>
                </>
              }
            />

            <Reveal as="p" className="group-lede" delay={80}>
              {rebelslab.lede}
            </Reveal>

            <div className="pgrid two">
              {rebelslab.cards.map((item, itemIndex) => (
                <Card item={item} key={item.name} index={itemIndex} />
              ))}
            </div>

            <Rows rows={rebelslab.rows} />
          </div>
        </section>

        <section className="group-block" id="zephyr">
          <div className="shell">
            <GroupHead
              label="Through SR Web Studio · 6 projects"
              title="Zephyr Events"
              tag={
                <>
                  Spain · <b>Dec 2023 to May 2026</b>
                </>
              }
            />

            <Reveal as="p" className="group-lede" delay={80}>
              {zephyr.lede}
            </Reveal>

            <div className="pgrid">
              {zephyr.cards.map((item, itemIndex) => (
                <Card item={item} key={item.name} index={itemIndex} />
              ))}
            </div>

            <Rows rows={zephyr.rows} />

            <Reveal as="p" className="group-note">
              <strong>Uniloop is Zephyr work.</strong> {zephyr.note}
            </Reveal>
          </div>
        </section>

        <section className="group-block" id="own">
          <div className="shell">
            <GroupHead
              label="Products of my own"
              title="Built by me"
              tag="Three products"
            />

            <ProductCards />

            <div className="own-more">
              <p className="label">More from my own desk</p>
              <div className="own-more-grid">
                <a className="own-more-card glass" href="/case-study/portfolio-rebuild/">
                  <span className="label">This site</span>
                  <h3>Portfolio rebuild</h3>
                  <p className="sm">Light-first tokens, hand-written CSS and one route per project.</p>
                  <span className="arrow-link">Read case study <Arrow /></span>
                </a>
                <a className="own-more-card glass" href="/case-study/earlier-bases/">
                  <span className="label">Earlier work</span>
                  <h3>Earlier bases</h3>
                  <p className="sm">Product bases I used to design, redrawn as labelled concept recreations.</p>
                  <span className="arrow-link">Read case study <Arrow /></span>
                </a>
                <a className="own-more-card glass" href="/case-study/check-in-concept/">
                  <span className="label">Self-initiated concept</span>
                  <h3>Check-in concept</h3>
                  <p className="sm">Conference check-in designed as an exercise. Fictional brand, not a client project.</p>
                  <span className="arrow-link">Read case study <Arrow /></span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="group-block" id="integrations">
          <div className="shell">
            <IntegrationPanel />
          </div>
        </section>

        <section className="contact">
          <div className="shell">
            <ContactPanel />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
