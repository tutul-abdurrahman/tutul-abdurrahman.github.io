import { useState } from "react";
import Arrow from "./Arrow";
import Reveal from "./Reveal";

export function ZappWalkthrough({ study, onZoom }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const role = study.roles[roleIdx];

  return (
    <>
      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Interactive tour · Four user roles</span>
            <h2>One browser link, four distinct jobs on the event floor.</h2>
            <p className="sm">
              Switch between roles to inspect how the same PWA adapts for organizers, exhibitors, floor staff and attendees.
            </p>
          </Reveal>

          <Reveal className="cs-stage glass">
            <div className="cs-tabs" role="tablist" aria-label="ZappContact user roles">
              {study.roles.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === roleIdx}
                  className={`cs-tab${idx === roleIdx ? " is-on" : ""}`}
                  onClick={() => setRoleIdx(idx)}
                >
                  <span className="cs-tab-step">{item.step}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="cs-stage-grid">
              <div className="cs-stage-copy">
                <span className="chip chip-live">{role.tag}</span>
                <h3>{role.title}</h3>
                <p className="cs-stage-desc">{role.summary}</p>
                <ul className="cs-callouts">
                  {role.callouts.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="cs-screen-btn"
                onClick={() => onZoom({ src: role.img, alt: role.alt, label: `${role.label} · ${role.tag}` })}
                aria-label={`Inspect ${role.label} screen full size`}
              >
                <img src={role.img} alt={role.alt} />
                <span className="case-zoom-hint">Click to zoom</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-deep glass">
            <div className="cs-deep-copy">
              <span className="label">{study.deepDive.eyebrow}</span>
              <h2>{study.deepDive.title}</h2>
              <div className="cs-deep-points">
                {study.deepDive.points.map((pt) => (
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

            <button
              type="button"
              className="cs-screen-btn cs-screen-light"
              onClick={() =>
                onZoom({
                  src: study.deepDive.img,
                  alt: study.deepDive.alt,
                  label: "Swoogo API connection and field mapping",
                })
              }
              aria-label="Inspect Swoogo mapping screen full size"
            >
              <img src={study.deepDive.img} alt={study.deepDive.alt} />
              <span className="case-zoom-hint">Click to zoom</span>
            </button>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function CentrumWalkthrough({ study, onZoom }) {
  const [stageIdx, setStageIdx] = useState(0);
  const [cmsIdx, setCmsIdx] = useState(0);
  const stage = study.stages[stageIdx];
  const activeField = study.cmsFields[cmsIdx];

  return (
    <>
      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Product walkthrough · Learner journey</span>
            <h2>From landing calmly on the academy to booking with zero guesswork.</h2>
          </Reveal>

          <Reveal className="cs-stage glass">
            <div className="cs-tabs" role="tablist" aria-label="Centrum Hecht Opleidingen screens">
              {study.stages.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === stageIdx}
                  className={`cs-tab${idx === stageIdx ? " is-on" : ""}`}
                  onClick={() => setStageIdx(idx)}
                >
                  <span className="cs-tab-step">{item.step}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="cs-stage-grid">
              <div className="cs-stage-copy">
                <h3>{stage.title}</h3>
                <p className="cs-stage-desc">{stage.summary}</p>
                <div className="cs-kv-list">
                  {stage.highlights.map((h) => (
                    <div className="cs-kv" key={h.k}>
                      <b>{h.k}</b>
                      <span>{h.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="cs-screen-btn cs-screen-light"
                onClick={() =>
                  onZoom({ src: stage.img, alt: stage.alt, label: `Centrum Hecht Opleidingen · ${stage.label}` })
                }
                aria-label={`Inspect ${stage.label} screen full size`}
              >
                <img src={stage.img} alt={stage.alt} />
                <span className="case-zoom-hint">Click to zoom</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-cms glass">
            <div className="cs-cms-head">
              <span className="label">Admin &amp; CMS guardrails · cms.hechtopleiding.nl</span>
              <h2>Built so training staff update cohorts without breaking the layout.</h2>
              <p className="sm">
                Select any CMS field on the left to inspect how it binds safely to the public course page.
              </p>
            </div>

            <div className="cs-cms-grid">
              <div className="cs-cms-fields" role="tablist" aria-label="CMS schema bindings">
                {study.cmsFields.map((item, idx) => (
                  <button
                    key={item.field}
                    type="button"
                    role="tab"
                    aria-selected={idx === cmsIdx}
                    className={`cs-cms-btn${idx === cmsIdx ? " is-on" : ""}`}
                    onClick={() => setCmsIdx(idx)}
                  >
                    <span className="cs-tab-step">0{idx + 1}</span>
                    <span>{item.field}</span>
                  </button>
                ))}
              </div>

              <div className="cs-cms-inspector">
                <div className="cs-cms-card">
                  <span className="label">CMS input field</span>
                  <strong>{activeField.field}</strong>
                </div>
                <div className="cs-cms-arrow" aria-hidden="true">
                  <Arrow />
                </div>
                <div className="cs-cms-card">
                  <span className="label">Binds to public UI</span>
                  <strong>{activeField.binds}</strong>
                  <p>{activeField.guard}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function UniloopWalkthrough({ study }) {
  const [tenantIdx, setTenantIdx] = useState(0);
  const [syncIdx, setSyncIdx] = useState(0);
  const tenant = study.tenants[tenantIdx];
  const sync = study.syncStates[syncIdx];

  return (
    <>
      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Interactive blueprint 01 · Uniloop multi-tenant theming</span>
            <h2>One event core, morphed live per Australian university.</h2>
            <p className="sm">
              Because the real admin dashboard sits behind client logins, switch universities below to inspect how design tokens and campus rules re-skin the same engine.
            </p>
          </Reveal>

          <Reveal className="cs-stage glass">
            <div className="cs-tabs" role="tablist" aria-label="Uniloop university tenants">
              {study.tenants.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === tenantIdx}
                  className={`cs-tab${idx === tenantIdx ? " is-on" : ""}`}
                  onClick={() => setTenantIdx(idx)}
                >
                  <span className="cs-tab-step">{t.short}</span>
                  <span>{t.name}</span>
                </button>
              ))}
            </div>

            <div className="cs-tenant-stage">
              <div
                className="cs-tenant-mock"
                style={{
                  "--tenant-accent": tenant.accent,
                  "--tenant-tint": tenant.tint,
                }}
              >
                <div className="cs-tm-bar">
                  <span className="cs-tm-brand">
                    <i />
                    <b>{tenant.short} Events</b>
                  </span>
                  <span className="cs-tm-pill">{tenant.badge}</span>
                </div>
                <div className="cs-tm-hero">
                  <span className="cs-tm-loc">{tenant.campus}</span>
                  <h3>{tenant.portalTitle}</h3>
                  <span className="cs-tm-cta">Register for session</span>
                </div>
                <div className="cs-tm-sessions">
                  {tenant.sessions.map((s) => (
                    <div className="cs-tm-row" key={s}>
                      <span>{s}</span>
                      <b>Open</b>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cs-tenant-notes">
                <span className="label">What stays shared vs swapped</span>
                <div className="cs-kv-list">
                  <div className="cs-kv">
                    <b>Shared engine</b>
                    <span>Registration validation, capacity rules, confirmation emails and analytics.</span>
                  </div>
                  <div className="cs-kv">
                    <b>Swapped per tenant</b>
                    <span>University seal, primary token ({tenant.accent}), campus filters and session copy.</span>
                  </div>
                  <div className="cs-kv">
                    <b>Zero duplicate rebuilds</b>
                    <span>New university launches drop straight onto the proven template system.</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Interactive blueprint 02 · Zephyr sync engine</span>
            <h2>Designing edge states before writing the happy path.</h2>
            <p className="sm">
              Test different sync outcomes between Swoogo, the integration dashboard and CRMs like Salesforce, HubSpot or iMIS.
            </p>
          </Reveal>

          <Reveal className="cs-stage glass">
            <div className="cs-tabs" role="tablist" aria-label="Sync states">
              {study.syncStates.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === syncIdx}
                  className={`cs-tab${idx === syncIdx ? " is-on" : ""}`}
                  onClick={() => setSyncIdx(idx)}
                >
                  <span className="cs-tab-step">0{idx + 1}</span>
                  <span>{st.label}</span>
                </button>
              ))}
            </div>

            <div className="cs-sync-sim">
              <div className="cs-sync-nodes">
                <div className="cs-node">Swoogo / Cvent</div>
                <div className={`cs-wire tone-${sync.tone}`}>{sync.direction}</div>
                <div className="cs-node">CRM / iMIS / HubSpot</div>
              </div>

              <div className="cs-sync-detail">
                <div className="cs-sync-head">
                  <span className={`cs-state-pill tone-${sync.tone}`}>{sync.status}</span>
                  <h3>{sync.label}</h3>
                </div>
                <p>{sync.summary}</p>
                <div className="cs-log-line">{sync.log}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function RentFlowWalkthrough({ study, onZoom }) {
  const [screenIdx, setScreenIdx] = useState(0);
  const [roomIdx, setRoomIdx] = useState(0);
  const screen = study.screens[screenIdx];
  const room = study.rooms[roomIdx];

  return (
    <>
      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-band-head">
            <span className="label">Shipped UI · 36-screen Cobalt-Ivory system</span>
            <h2>Built for Dhaka landlords, scaled to multi-tenant SaaS.</h2>
          </Reveal>

          <Reveal className="cs-stage glass">
            <div className="cs-tabs" role="tablist" aria-label="RentFlow screens">
              {study.screens.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === screenIdx}
                  className={`cs-tab${idx === screenIdx ? " is-on" : ""}`}
                  onClick={() => setScreenIdx(idx)}
                >
                  <span className="cs-tab-step">0{idx + 1}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="cs-stage-grid">
              <div className="cs-stage-copy">
                <h3>{screen.label}</h3>
                <p className="cs-stage-desc">{screen.caption}</p>
                <div className="cs-kv-list">
                  <div className="cs-kv">
                    <b>Bilingual EN / বাংলা &amp; tabular ৳</b>
                    <span>English-first with instant Bangla switching while every ৳ figure aligns column-by-column.</span>
                  </div>
                  <div className="cs-kv">
                    <b>6-up A4 slips &amp; role governance</b>
                    <span>Prints multi-slip A4 sheets alongside Owner, Manager, Caretaker and /admin permissions.</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="cs-screen-btn cs-screen-light"
                onClick={() => onZoom({ src: screen.img, alt: screen.alt, label: `RentFlow · ${screen.label}` })}
                aria-label={`Inspect ${screen.label} full size`}
              >
                <img src={screen.img} alt={screen.alt} />
                <span className="case-zoom-hint">Click to zoom</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cs-band">
        <div className="shell">
          <Reveal className="cs-cms glass">
            <div className="cs-cms-head">
              <span className="label">Interactive domain logic · Inspect real room cases</span>
              <h2>Pick a room to see how dues, loans and vacancies calculate.</h2>
            </div>

            <div className="cs-tabs" role="tablist" aria-label="Mirpur rooms">
              {study.rooms.map((r, idx) => (
                <button
                  key={r.room}
                  type="button"
                  role="tab"
                  aria-selected={idx === roomIdx}
                  className={`cs-tab${idx === roomIdx ? " is-on" : ""}`}
                  onClick={() => setRoomIdx(idx)}
                >
                  <span className="cs-tab-step">Room {r.room}</span>
                  <span>{r.tenant}</span>
                </button>
              ))}
            </div>

            <div className="cs-room-card">
              <div className="cs-room-top">
                <div>
                  <span className="label">Room {room.room}</span>
                  <h3>{room.tenant}</h3>
                </div>
                <span className={`cs-state-pill tone-${room.tone}`}>{room.status}</span>
              </div>

              <div className="cs-room-metrics">
                <div><span>Base rent</span><b>{room.rent}</b></div>
                <div><span>Electricity &amp; water</span><b>{room.meter}</b></div>
                <div><span>Waste</span><b>{room.waste}</b></div>
                <div><span>Previous due</span><b>{room.prevDue}</b></div>
                <div><span>Loan installment</span><b>{room.loan}</b></div>
                <div><span>Monthly total</span><b>{room.total}</b></div>
              </div>

              <p className="cs-room-note">{room.note}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
