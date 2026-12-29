import { useId, useMemo, useState } from 'react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import PhoneScreen from './PhoneScreens'
import { baseCards, sessions, visitors, INSTITUTION } from '../data/earlierBases'

function rank(visitor, wFit, wEasy) {
  const total = wFit + wEasy
  const rows = sessions.map((session) => {
    const s = visitor.scores[session.id]
    const score = total === 0 ? 0 : Math.round((s.fit * wFit + s.easy * wEasy) / total)
    return { ...session, score, reason: s.reason, pinned: session.id === visitor.pinned }
  })
  /* pinned first, then by score; ties keep the original order */
  return rows
    .map((row, index) => ({ row, index }))
    .sort(
      (a, b) =>
        Number(b.row.pinned) - Number(a.row.pinned) ||
        b.row.score - a.row.score ||
        a.index - b.index,
    )
    .map(({ row }) => row)
}

function PinIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M9.6 2.4 13.6 6.4l-2 .6-2.2 2.6.2 2.4-1 .6-2.6-2.6-3 3m3.4-3.4-.4-.4 .6-1 2.4.2L9 5l.6-2.6Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Planner() {
  const uid = useId()
  const [visitorId, setVisitorId] = useState(visitors[0].id)
  const [wFit, setWFit] = useState(70)
  const [wEasy, setWEasy] = useState(30)

  const visitor = visitors.find((p) => p.id === visitorId)
  const rows = useMemo(() => rank(visitor, wFit, wEasy), [visitor, wFit, wEasy])
  const isDefault = wFit === 70 && wEasy === 30

  return (
    <Reveal className="eb-planner">
      <div className="eb-planner-side">
        <p className="label">Try it · sample data</p>
        <h3>
          A day plan that <em>explains itself.</em>
        </h3>
        <p className="sm">
          Pick a fictional visitor at {INSTITUTION}. The sessions re-order for
          them and each one gives its reason. A pinned session goes first by
          rule, whatever its score.
        </p>

        <div role="group" aria-label="Choose a visitor" className="eb-personas">
          {visitors.map((p) => (
            <button
              type="button"
              key={p.id}
              className="eb-persona"
              aria-pressed={p.id === visitorId}
              onClick={() => setVisitorId(p.id)}
            >
              <span className="eb-avatar" aria-hidden="true">
                {p.name[0]}
              </span>
              {p.name}
            </button>
          ))}
        </div>
        <p className="eb-blurb">{visitor.blurb}</p>

        <div className="eb-weights">
          <div className="eb-weight">
            <label htmlFor={`${uid}-fit`}>
              Interest match <output>{wFit}</output>
            </label>
            <input
              id={`${uid}-fit`}
              type="range"
              min="0"
              max="100"
              value={wFit}
              onChange={(e) => setWFit(Number(e.target.value))}
            />
          </div>
          <div className="eb-weight">
            <label htmlFor={`${uid}-easy`}>
              Easy to attend <output>{wEasy}</output>
            </label>
            <input
              id={`${uid}-easy`}
              type="range"
              min="0"
              max="100"
              value={wEasy}
              onChange={(e) => setWEasy(Number(e.target.value))}
            />
          </div>
          {!isDefault ? (
            <button
              type="button"
              className="eb-reset"
              onClick={() => {
                setWFit(70)
                setWEasy(30)
              }}
            >
              Reset weights
            </button>
          ) : null}
        </div>
      </div>

      <div className="eb-plan">
        <p className="eb-plan-head">
          <span className="label">Plan for {visitor.name}</span>
          <span className="label">Score /100</span>
        </p>
        <ol className="eb-rows" aria-live="polite" aria-label={`Ranked sessions for ${visitor.name}`}>
          {rows.map((row, i) => (
            <li className={`eb-row${row.pinned ? ' is-pinned' : ''}`} key={row.id}>
              <span className="eb-rank" aria-hidden="true">
                {i + 1}
              </span>
              <div className="eb-row-main">
                <b>{row.title}</b>
                <span className="eb-time">{row.time}</span>
                <span className="eb-reason">{row.reason}</span>
                {row.pinned ? (
                  <span className="eb-pin">
                    <PinIcon />
                    Pinned by rule
                    <span className="eb-pin-note">{visitor.pinNote}</span>
                  </span>
                ) : null}
              </div>
              <div className="eb-score">
                <b>{row.score}</b>
                <span className="eb-bar" aria-hidden="true">
                  <i style={{ transform: `scaleX(${row.score / 100})` }} />
                </span>
              </div>
            </li>
          ))}
        </ol>
        <p className="eb-caption">
          <PinIcon />
          Pinned sessions stay on top regardless of score. The rest are ranked
          by score.
        </p>
        <p className="eb-fine">
          Illustrative scoring I wrote for this page, not a production engine.
        </p>
      </div>
    </Reveal>
  )
}

function BaseCard({ item, index }) {
  return (
    <Reveal as="article" className="eb-card" delay={index * 80}>
      <div className="eb-stage">
        <PhoneScreen id={item.id} label={item.label} />
      </div>
      <div className="eb-card-body">
        <p className="label">{item.tag}</p>
        <h3>{item.name}</h3>
        <p className="sm">{item.lede}</p>
        <ul className="eb-bullets">
          {item.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

export default function EarlierBases() {
  return (
    <section className="section eb-section" id="earlier-work">
      <div className="shell">
        <SectionHead
          label="Earlier work · concept recreations"
          title={
            <>
              Product bases <em>I used to design.</em>
            </>
          }
          note="I was part of the Uniloop team earlier. These are my own redrawn concepts of product bases I designed there, with fictional data. They are not the live products."
        />

        <Planner />

        <div className="eb-grid">
          {baseCards.map((item, index) => (
            <BaseCard item={item} index={index} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  )
}
