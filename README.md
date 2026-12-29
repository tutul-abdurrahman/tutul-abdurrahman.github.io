# Abdur Rahman Tutul, portfolio

Personal site for Abdur Rahman Tutul, a product designer in Dhaka. Light-first
layout with glass panels, a dark token swap and one ember accent. React 19, Vite,
hand-written CSS.

## Pages

| Page | File | What it is |
| --- | --- | --- |
| Home | `index.html` | Hero, collaborations, selected work, own products, services, integrations, process, about, contact |
| Client work | `work/index.html` | Full engagement ledger, Rebelslab and Zephyr groups, own products, integrations |
| Prompt kits | `prompt-kit/index.html` | The two prompt kits and 18 live single-file outputs |
| Case studies | `case-study/<slug>/index.html` | Nine walkthrough pages (five client or own, four personal) |
| Demo library | `demos/index.html` | Noindex redirect to Prompt kits; the 18 demo pages live at `/work/<slug>/` |

The 18 demo pages are plain HTML under `public/work/<slug>/`. They are copied
into `dist` unchanged, so their URLs stay `/work/<slug>/`.

## Stack

- React 19 and React DOM
- Vite 8, multi-page build: 13 entry HTML files (`index.html`, `work/`, `prompt-kit/`,
  `demos/` and `case-study/<slug>/`)
- No CSS framework. Tokens, base, chrome, blocks and page rules live in
  `src/styles/`, imported through `src/styles/index.css`.
- Fonts: Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono, Instrument Serif
  (Google Fonts, loaded in each entry HTML).

## Structure

```
src/
  home.jsx  work.jsx  prompt-kit.jsx  case-study.jsx   entry points
  pages/                            Home, Work, PromptKits, CaseStudy
  components/                       Header, Footer, case walkthroughs, product and integration blocks
  data/                             site copy, work ledger, cases, demo list
  lib/                              analytics
  styles/                           tokens.css, base.css, chrome.css, blocks.css, pages.css, per-case CSS
public/
  assets/                           client shots, logos, products, portrait, case screens, OG image
  work/                             18 static demo pages
```

Copy lives in `src/data/`. Edit `site.js`, `work.js`, `cases.js` or `demos.js`
instead of hunting through JSX.

## Local development

```bash
npm install
npm run dev
```

Vite serves every route: `http://localhost:5173/`, `/work/`, `/prompt-kit/`,
`/demos/` and `/case-study/<slug>/`.

Production check:

```bash
npm run build
npm run preview
```

## Deploy

GitHub Pages, built by `.github/workflows/deploy.yml` on every push to `main`.
The workflow uploads `dist` as a Pages artifact; Pages source must be set to
"GitHub Actions" in the repository settings.

URLs are directory paths (`/work/`, `/case-study/<slug>/`), so Pages serves
them without extensions; the 18 `/work/<slug>/` demo URLs keep their paths.

## Analytics and SEO

### Google Analytics 4

1. In Google Analytics, create a property and a **Web** data stream for
   `https://tutul-abdurrahman.github.io/`. Copy its Measurement ID (`G-XXXXXX`).
2. Set it in one of two ways:
   - `GA_MEASUREMENT_ID` in `src/data/site.js` (recommended, one file), or
   - set `VITE_GA_ID` as an environment variable for the build.
3. Build and push to `main`. The tag is inert on `localhost`, `127.0.0.1`,
   `*.local` and `file:` URLs, and while the ID is empty.

`src/lib/analytics.js` loads gtag, sends one page view per page with
`page_location` stripped of `?theme=` and hash, and tracks these events:

| Event | Fires when |
| --- | --- |
| `page_view` | Every page load (automatic) |
| `email_click` | A `mailto:` link is clicked |
| `outbound_click` | A link to another domain is clicked (Gumroad, LinkedIn, GitHub, ...) |
| `enquiry_open` | The "Start a project" contact dialog opens |

See traffic in GA4 under **Reports > Engagement > Pages and screens** and
**Reports > Acquisition > Traffic acquisition**; events under **Reports >
Engagement > Events**. Use **Realtime** right after deploy to confirm the tag
fires. The 18 static demo pages under `public/work/` are not tracked.

### Search Console

1. Add a **URL prefix** property in Google Search Console for
   `https://tutul-abdurrahman.github.io/`.
2. Verify with the **HTML tag** method: copy the `<meta name="google-site-verification" ...>`
   tag into the `<head>` of `index.html` (or download the HTML file and drop
   it in `public/`). Re-verify if the tag ever needs refreshing.
3. Push, wait for the deploy, then submit
   `https://tutul-abdurrahman.github.io/sitemap.xml` under **Sitemaps**.
4. Check **Pages**, **Performance** (queries and clicks) and **URL inspection**
   after a few days.

### SEO files

- `public/robots.txt` allows all crawlers and points to the sitemap.
- `public/sitemap.xml` lists all 30 indexable URLs (12 main pages and 18 demo
  pages). Add a `<url>` entry whenever a new page is added.
- Each of the 12 entry HTML heads carries its canonical link, Open Graph and
  Twitter cards with image dimensions, and JSON-LD structured data (Person and
  WebSite on home, CollectionPage and BreadcrumbList on Work and Prompt kits,
  CreativeWork and BreadcrumbList on case studies).
- The 18 demo pages carry a canonical link and basic Open Graph/Twitter tags.
- Main pages are client-rendered React: Google renders the JS, and static meta
  tags cover social scrapers and basic crawling. Prerendering the React pages
  to HTML at build time is the next step if Bing indexing matters.

## Editing content

- Email and contact links: `src/data/site.js` (`EMAIL`).
- Engagement years and collaborators: `studios` in `site.js`, plus
  `src/data/work.js`.
- Services and prices: `services` in `site.js`.
- Demo list: `src/data/demos.js`; the matching folder is `public/work/<slug>/`.

Photography and client screenshots are in `public/assets/`. Keep the same file
names when replacing an image, or update the path in the data file.
