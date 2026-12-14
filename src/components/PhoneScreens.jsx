import { INSTITUTION } from '../data/earlierBases'

/* Original concept screens, drawn in HTML/CSS. Fictional data throughout.
   The wrapper in EarlierBases gives each one role="img" and a text label, so
   the markup inside is presentational. */

/* A decorative pass pattern. It is not a real code and encodes nothing. */
const QR_SIZE = 11
function qrCells() {
  const cells = []
  let seed = 7
  for (let y = 0; y < QR_SIZE; y += 1) {
    for (let x = 0; x < QR_SIZE; x += 1) {
      const inFinder = (x < 3 && y < 3) || (x > 7 && y < 3) || (x < 3 && y > 7)
      if (inFinder) continue
      seed = (seed * 31 + x * 7 + y * 13) % 97
      if (seed % 3 !== 0) cells.push([x, y])
    }
  }
  return cells
}
const CELLS = qrCells()

function Pass({ size = 56 }) {
  const finders = [
    [0, 0],
    [8, 0],
    [0, 8],
  ]
  return (
    <svg
      className="ph-qr"
      width={size}
      height={size}
      viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect width={QR_SIZE} height={QR_SIZE} fill="#fff" />
      {finders.map(([x, y]) => (
        <g key={`${x}${y}`}>
          <rect x={x} y={y} width="3" height="3" fill="#1b1411" />
          <rect x={x + 0.6} y={y + 0.6} width="1.8" height="1.8" fill="#fff" />
          <rect x={x + 1} y={y + 1} width="1" height="1" fill="#1b1411" />
        </g>
      ))}
      {CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#1b1411" />
      ))}
    </svg>
  )
}

function Bar({ title }) {
  return (
    <div className="ph-bar">
      <span className="ph-dot" />
      <span>{title}</span>
    </div>
  )
}

function PlannerScreen() {
  return (
    <>
      <Bar title={INSTITUTION} />
      <p className="ph-hi">
        Morning, Maya <small>Your open day, 4 sessions</small>
      </p>
      <div className="ph-card is-hot">
        <span className="ph-k">Up next · 10:30</span>
        <b>Engineering lab tour</b>
        <span className="ph-s">Building C · 40 min</span>
        <span className="ph-why">You like building things</span>
      </div>
      <ul className="ph-list">
        <li>
          <i>12:00</i>
          <span>Funding and fees Q&amp;A</span>
        </li>
        <li>
          <i>13:30</i>
          <span>Creative media taster</span>
        </li>
      </ul>
      <div className="ph-chips">
        <span className="is-on">Plan</span>
        <span>Map</span>
        <span>Pass</span>
      </div>
    </>
  )
}

function HubScreen() {
  return (
    <>
      <Bar title="Campus life" />
      <p className="ph-hi">
        Hi Maya <small>Three things for you this week</small>
      </p>
      <div className="ph-chips">
        <span className="is-on">For you</span>
        <span>Clubs</span>
        <span>Free</span>
      </div>
      <div className="ph-card is-hot">
        <span className="ph-k">Top pick · Thu 18:00</span>
        <b>Film society: short cuts night</b>
        <span className="ph-s">Arts Annex · 62 going</span>
        <span className="ph-btn">Save my spot</span>
      </div>
      <ul className="ph-list">
        <li>
          <i>Fri</i>
          <span>Climbing club taster</span>
        </li>
        <li>
          <i>Sat</i>
          <span>Community garden day</span>
        </li>
      </ul>
    </>
  )
}

function GuideScreen() {
  return (
    <>
      <Bar title="Week one" />
      <div className="ph-card is-pass">
        <div>
          <span className="ph-k">Welcome, Amara</span>
          <b>Student pass</b>
          <span className="ph-s">{INSTITUTION}</span>
        </div>
        <Pass size={58} />
      </div>
      <ul className="ph-check">
        <li className="is-done">Confirm enrolment</li>
        <li>Collect student card</li>
        <li>Join your faculty welcome</li>
      </ul>
      <div className="ph-chips">
        <span className="is-on">Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
      </div>
    </>
  )
}

const SCREENS = {
  planner: PlannerScreen,
  hub: HubScreen,
  guide: GuideScreen,
}

export default function PhoneScreen({ id, label }) {
  const Screen = SCREENS[id]
  return (
    <div className="ph" role="img" aria-label={label}>
      <span className="ph-notch" />
      <div className="ph-screen" aria-hidden="true">
        <Screen />
      </div>
    </div>
  )
}
