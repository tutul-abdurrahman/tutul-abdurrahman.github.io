export const rebelslab = {
  name: "Rebelslab",
  place: "Netherlands",
  role: "Web Designer, remote",
  period: "Nov 2022 to Mar 2026",
  count: "6 projects",
  lede: "Introduced through SR Web Studio. Course platforms, publishing tools and portfolios for Dutch clients, four of them still live.",
  cards: [
    {
      name: "Centrum Hecht Opleidingen",
      client: "Rebelslab · live",
      role: "First designer from zero: the dedicated Opleidingen course academy (separate from the main clinical site), admin view, and non-technical CMS.",
      img: "/assets/clients/centrum.webp",
      href: "https://centrumhechtopleidingen.nl/",
      caseHref: "/case-study/centrum-hecht-opleidingen/",
      live: true,
    },
    {
      name: "Jilster",
      client: "Rebelslab · live",
      role: "Home page and several in-app features for a platform where groups design and print their own magazine.",
      img: "/assets/clients/jilster.webp",
      href: "https://jilster.app/",
      live: true,
    },
    {
      name: "Tim Juffermans",
      client: "Rebelslab · live",
      role: "Illustrator portfolio built in Lindo. Big art, little chrome, and a page order that survives a phone.",
      img: "/assets/clients/timjuffermans.webp",
      href: "https://www.timjuffermans.com/",
      live: true,
    },
    {
      name: "The Musical Connection",
      client: "Rebelslab · live",
      role: "Arts-education site for an inclusive-education charity, with resource requests handled through Tally form flows.",
      img: "/assets/clients/musicalconnection.webp",
      href: "https://www.themusicalconnection.eu/",
      live: true,
    },
  ],
  rows: [
    {
      name: "De Echte Kieswijzer",
      role: "Dutch election guide. Question flow, scoring model and result explanation, designed end to end in Figma and Miro.",
      state: "Between elections",
    },
    {
      name: "Ze-Scan",
      role: "Scanning product for the Dutch market. App and marketing site designed end to end, with the site now offline.",
      state: "Site down",
    },
  ],
};

export const zephyr = {
  name: "Zephyr Events",
  place: "Spain",
  role: "Web Designer & Interface Specialist, remote",
  period: "Dec 2023 to May 2026",
  count: "6 projects",
  lede: "Event platforms and the integration layer underneath, plus Uniloop, their white-label product for Australian universities. The engagement came through SR Web Studio.",
  cards: [
    {
      name: "ZappContact",
      client: "Zephyr · live",
      role: "First designer from zero: lead-scanning PWA for trade shows. Mobile capture, contact dashboard, offline states and native Swoogo sync.",
      img: "/assets/clients/zappcontact.webp",
      href: "https://zappcontact.com/",
      caseHref: "/case-study/zappcontact/",
      live: true,
    },
    {
      name: "Zephyr Dashboard",
      client: "Zephyr · client platform",
      role: "The bridge between Swoogo and everything else. Integration setup, client onboarding and the screens the delivery team runs live events from.",
      state: "Behind a login",
      caseHref: "/case-study/uniloop/",
      flow: [
        ["Swoogo", "Dashboard", "CRM"],
        ["CRM", "Dashboard", "Swoogo"],
      ],
      flowNote:
        "Both directions, and a record can make several passes before it settles.",
      facts: ["Integration flows", "Prototypes and demos", "Developer handoff"],
    },
    {
      name: "Uniloop",
      client: "Zephyr · Australia",
      role: "First designer from zero: white-label multi-tenant event platform for ACU, UOW and Sydney University, plus event pages and themes.",
      state: "Behind a login",
      caseHref: "/case-study/uniloop/",
      facts: ["Multi-tenant UX", "Event themes", "Client support"],
    },
  ],
  rows: [
    {
      name: "Zephyr Events site",
      role: "Marketing site kept current through the CMS. A normal day on the engagement, not the headline.",
      state: "Live",
      live: true,
    },
    {
      name: "Your Invite By Us",
      role: "Client-side event management and the public event pages guests use to register and attend.",
      state: "Offline now",
    },
    {
      name: "Zephyr integration layer",
      role: "The connectors under the dashboard: CRM sync, membership lookups, ticketing and webhooks, each mapped field by field and tested against the live API.",
      state: "Client platform",
    },
  ],
  note: "The white-label platform Zephyr runs for Australian universities. Your Invite By Us and the integration layer came through the same engagement.",
};

export const ownProducts = [
  {
    name: "RentFlow",
    href: "/case-study/rentflow/",
    ctaLabel: "Read case study",
    tags: ["Live", "Own product"],
    lede: "Multi-tenant rent and utility SaaS built for Dhaka landlords. Redesigned into a Cobalt-Ivory 36-screen system with live EN / বাংলা switching.",
    body: "Sub-meter electricity and owner-shared water splits, carried dues, 6-up A4 slip printing, multi-property /admin governance, and 147 automated tests. Built end to end with React 19, TypeScript, Tailwind v4 and Supabase.",
    facts: ["React 19", "Supabase RLS", "36 screens"],
    images: {
      alt: "RentFlow Cobalt-Ivory SaaS screens",
      slides: [
        {
          src: "/assets/cases/screens/rf-dashboard.png",
          label: "Dashboard & due queue",
        },
        {
          src: "/assets/cases/screens/rf-summary.png",
          label: "Monthly ledger",
        },
        {
          src: "/assets/cases/screens/rf-bills.png",
          label: "6-up A4 slip print",
        },
        {
          src: "/assets/cases/screens/rf-welcome.png",
          label: "Landing & room calculator",
        },
      ],
    },
  },
  {
    name: "Prompt kits",
    href: "/prompt-kit/",
    caseHref: "/case-study/prompt-kits/",
    tags: ["On sale", "Own product"],
    lede: "Two prompt kits on Gumroad: 30+ landing page prompts at $49, and 13 one-page portfolio prompts at $19. Paste one prompt, get a finished page instead of a mood board.",
    body: "Swiss, Luxury, Bauhaus, NeoBrutalism, Editorial Serif and 25 more on the landing side. BentoBox, TerminalCLI, GalleryDark and 10 more for portfolios. Type, colour, spacing, components and motion are set before a single section gets written.",
    facts: ["30+ landing prompts", "13 portfolio prompts", "Instant download"],
    images: {
      alt: "Prompt kit live output previews",
      slides: [
        {
          src: "/assets/shots/japanese-zen.webp",
          label: "Landing kit · Japanese Zen ($49)",
        },
        {
          src: "/assets/shots/editorial-serif.webp",
          label: "Portfolio kit · Editorial Serif ($19)",
        },
        {
          src: "/assets/shots/bento.webp",
          label: "Landing kit · Bento ($49)",
        },
      ],
    },
  },
  {
    name: "RayBox",
    href: "https://tutul-abdurrahman.itch.io/raybox",
    external: true,
    ctaLabel: "Play on itch.io",
    caseHref: "/case-study/raybox/",
    tags: ["Live · Free", "Own game"],
    lede: "60-second 5×5 laser and glass-prism logic puzzle playable free in the browser. Every grid has a verified unique solution with zero guesswork.",
    body: "Place 3D prisms (/ or \\) to bend the beam through every star to the exit portal while matching exact row and column counts. Ships with Daily Grid streaks, progressive Campaign Levels, Practice mode, synthesized sound, and Light/Dark optics themes.",
    facts: ["HTML5 Puzzle", "Daily + Campaign", "No generative AI"],
    images: {
      alt: "RayBox laser logic puzzle",
      slides: [
        {
          src: "/assets/products/raybox-1.png",
          label: "Daily 5×5 grid · Light optics",
        },
        {
          src: "/assets/products/raybox-2.png",
          label: "Campaign level · Dark optics",
        },
        {
          src: "/assets/products/raybox-3.png",
          label: "Solved beam · Linked exit",
        },
      ],
    },
  },
];

export const featured = [
  {
    name: "Centrum Hecht Opleidingen",
    client: "Rebelslab · Netherlands",
    role: "0-to-1 course platform, admin view and non-tech CMS for a Dutch therapy academy.",
    img: "/assets/clients/centrum.webp",
    href: "/case-study/centrum-hecht-opleidingen/",
    isCase: true,
    size: "wide",
  },
  {
    name: "ZappContact",
    client: "Zephyr · Spain",
    role: "0-to-1 trade-show lead PWA across four user roles, offline queue and Swoogo sync.",
    img: "/assets/clients/zappcontact.webp",
    href: "/case-study/zappcontact/",
    isCase: true,
    size: "half",
  },
  {
    name: "Jilster",
    client: "Rebelslab · Netherlands",
    role: "Publishing platform home and in-app features for group magazines.",
    img: "/assets/clients/jilster.webp",
    href: "https://jilster.app/",
    size: "even",
  },
  {
    name: "Uniloop & Zephyr Bridge",
    client: "Zephyr · Australia & Spain",
    role: "0-to-1 multi-tenant university event platform (ACU, UOW, Sydney) and the two-way Swoogo-CRM integration dashboard.",
    href: "/case-study/uniloop/",
    isCase: true,
    size: "text",
    flow: [
      ["Swoogo", "Dashboard", "CRM"],
      ["CRM", "Dashboard", "Swoogo"],
    ],
    flowNote:
      "Both directions, and a record can make several passes before it settles.",
    facts: ["Multi-tenant UX", "Integration flows", "Developer handoff"],
  },
  {
    name: "12 projects. One ground.",
    client: "The full ledger",
    size: "all",
  },
];
