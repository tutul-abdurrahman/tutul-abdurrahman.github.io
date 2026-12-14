/* Earlier work, redrawn. Every name, line of copy and number here is written
   for this page. The institution is fictional and the scoring is illustrative. */

export const INSTITUTION = 'Kestrel Vale College'

export const baseCards = [
  {
    id: 'planner',
    tag: 'Before they apply',
    name: 'Open day planner',
    lede: 'A visitor answers a handful of questions and gets a schedule that fits them.',
    label:
      'Concept phone screen for an open day planner: a greeting, an up-next card for an engineering lab tour, two more sessions and a row of shortcuts.',
    bullets: [
      'Short questions become a personal schedule',
      'Each suggestion says why it was chosen',
      'A QR pass and welcome note for the day',
      'Staff adjust wording and rules in an admin view',
    ],
  },
  {
    id: 'hub',
    tag: 'Once they are in',
    name: 'Campus life hub',
    lede: 'Clubs post, staff approve, students find things worth turning up to.',
    label:
      'Concept phone screen for a campus life hub: a greeting, a top-pick event card for a film society night, filter chips and a short list of events.',
    bullets: [
      'A simple flow for clubs to publish events',
      'An approvals queue for staff',
      'A feed that surfaces events by interest',
      'Registration with a pass kept on the phone',
    ],
  },
  {
    id: 'guide',
    tag: 'First week',
    name: 'First-week guide',
    lede: 'The same family of screens, trimmed down to what a new student needs this week.',
    label:
      'Concept phone screen for a first-week guide: a welcome card with a QR pass, a short checklist with one item done, and day chips.',
    bullets: [
      'Starts from what the college already knows',
      'Asks for less and shows a clear checklist',
      'A day-by-day plan for week one',
      'Shares its admin view with the planner',
    ],
  },
]

/* ---- day-plan demo ----
   fit  = how well a session matches the visitor's interests (0-100)
   easy = how easy it is for them to attend (0-100)
   Score is a weighted mean, so moving the sliders visibly re-ranks.
   One session per visitor is pinned by a rule and stays on top. */

export const sessions = [
  { id: 'lab', title: 'Engineering lab tour', time: '10:30 · Building C' },
  { id: 'fees', title: 'Funding and fees Q&A', time: '12:00 · Main hall' },
  { id: 'media', title: 'Creative media taster', time: '13:30 · Studio 2' },
  { id: 'halls', title: 'Residence walk-through', time: '15:00 · North Court' },
]

export const visitors = [
  {
    id: 'priya',
    name: 'Priya',
    blurb: 'Year 12, loves building things, visiting with her parents.',
    pinned: 'lab',
    pinNote: 'booked at sign-up',
    scores: {
      lab: { fit: 95, easy: 80, reason: 'You said you like building and testing things' },
      fees: { fit: 55, easy: 70, reason: 'Your parents asked about costs' },
      media: { fit: 40, easy: 60, reason: 'Close to the lab, but a lighter match' },
      halls: { fit: 50, easy: 35, reason: 'Late in the day for a long drive home' },
    },
  },
  {
    id: 'marcus',
    name: 'Marcus',
    blurb: 'Changing careers, works weekdays, wants to see what evening study looks like.',
    pinned: 'fees',
    pinNote: 'flagged as a priority',
    scores: {
      lab: { fit: 60, easy: 45, reason: 'Relevant to a move into engineering' },
      fees: { fit: 85, easy: 90, reason: 'You asked about part-time fees and credit' },
      media: { fit: 70, easy: 55, reason: 'Fits a portfolio-first career change' },
      halls: { fit: 20, easy: 40, reason: 'You live locally, so this ranks low' },
    },
  },
  {
    id: 'lena',
    name: 'Lena',
    blurb: 'Moving countries for study, needs funding and a place to live.',
    pinned: 'halls',
    pinNote: 'needs housing',
    scores: {
      lab: { fit: 45, easy: 65, reason: 'A good look at the campus, not your main goal' },
      fees: { fit: 92, easy: 85, reason: 'You asked about international scholarships' },
      media: { fit: 62, easy: 60, reason: 'Matches the course you shortlisted' },
      halls: { fit: 88, easy: 75, reason: 'You need housing from the first week' },
    },
  },
]
