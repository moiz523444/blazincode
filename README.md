# Blazin Code — Website

React + Vite build of the Figma file *Blazin-Code* (Figma page `Homepage`):

| Route       | Figma frame            |
| ----------- | ---------------------- |
| `/`         | Homepage `779:6404`    |
| `/services` | Services `833:7052`    |
| `/about`    | About Us `853:9634`    |
| `/contact`  | Contact Us `874:11351` |
| `/case-studies` | Case Study `874:13414` — built from a full-size PNG export (API quota was exhausted); images/icons cropped from that export at 1× |

Routing uses `react-router-dom`. When deploying, configure the host to serve
`index.html` for all routes (SPA fallback) — e.g. Netlify `_redirects`: `/* /index.html 200`,
Vercel does this automatically for Vite.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  main.jsx, App.jsx        router + routes
  pages/                   Home, ServicesPage, AboutPage (section order = Figma order)
  styles/global.css        design tokens, buttons, pills, cards, type scale
  data/content.js          ALL copy (services, industries, process, team, FAQs, links…)
  components/
    Layout Header Footer   shared shell (grid lines, scroll-to-top / #hash scrolling)
    Hero About Services CtaBanner AboutGrid Testimonials CaseStudies   homepage sections
    PageHero ActionLinks SectionHeading ServiceList Ribbons ProcessCards
    QuoteCard TeamGrid WorkCards Faq Contact                            shared / inner-page sections
  assets/images, icons     exported from Figma (images optimised to WebP)
```

Links in `content.js`: `"/page"` = route, `"/page#id"` = section on another page,
`"#id"` = section on the current page (every page has `#faq` and `#contact`).

## Design notes

- **Scale:** Figma is 1920px wide. `1rem = 10px` at 1920px and scales down with the
  viewport (min 8px), so Figma `50px` is written as `5rem`. Tablet / mobile layouts
  switch at `1023px` and `767px`.
- **Colours:** blue `#000DFF`, grey `#F8F8F8 / #999 / #444`, star `#FFAE00`.
- **Fonts:** Figma uses *Helvetica Neue* and *Degular Display* (commercial). They are
  used automatically when installed; otherwise the site falls back to **Inter Tight** and
  **Archivo** (narrowed to 87.5% — within ~1% of Degular's width, with the light 200 weight
  the quote cards need).
  To ship the real fonts, add `@font-face` rules with the licensed files in `global.css`.
- **Interactions:** service rows fill blue on hover (Figma "Variant2"), FAQ accordion,
  testimonial slider, full-screen menu, case-study hover zoom.

## Premium motion layer (`src/premium/`)

| Feature | Where |
| --- | --- |
| Smooth inertial scrolling (Lenis) + smooth `#anchor` jumps | `scroll.js` |
| First-visit intro (once per session) | `Preloader.jsx` |
| Page-change curtain + page fade-in | `Layout.jsx`, `premium.css` |
| Letter-by-letter hero titles | `SplitText.jsx` (Hero, PageHero) |
| Scroll reveals with stagger (auto-applied to headings, cards, rows…) | `usePremiumEffects.js` → `useScrollReveal` |
| Custom cursor ("View" bubble over case studies) | `Cursor.jsx` |
| Magnetic buttons, pointer-origin button fill, arrow swap | `usePremiumEffects.js`, `premium.css` |
| 3D tilt + spotlight on cards, sheen on case images | `usePremiumEffects.js`, `premium.css` |
| Scroll parallax (`data-speed`) and mouse parallax (`data-depth`) | any element |
| Count-up stats | `CountUp.jsx` |
| Glass header that hides on scroll down, scroll progress bar | `Header.css`, `premium.css` |
| Ribbons speed up with scroll velocity | `usePremiumEffects.js` |
| Cinematic hero on scroll (`--hp` progress), mouse-driven 3D rotation (`data-rotate3d`) | `usePremiumEffects.js`, `premium.css` |
| Image wipe reveals, expanding showreel, curtain footer (≥768px) | `premium.css` |

Note: reveal logic must stay idempotent — React StrictMode runs effects twice in dev
(an earlier version left sections stuck at opacity 0 in dev only).

Everything is switched off for `prefers-reduced-motion`, and cursor/tilt/magnetic effects only
run on mouse/trackpad devices.

## TODO before launch

- Case Studies: images are 1× crops from a screenshot — re-export the originals from Figma
  (2×) for sharper retina display; cards have no detail pages yet (they link to #contact).
- Contact page: the 4 card icons are placeholder SVGs (Figma images not exported yet);
  email `support@blazin.com` / phone / address are taken from the Figma — confirm them;
  budget & timeline dropdown options are drafts; contact FAQ answers 2–6 are drafts.
- About page team cards: real names + photos (`team` in `content.js`, add a `photo` import).
- Quote cards show "5.0 Customer Review" — the Figma says "0.5", assumed to be a typo.

- `src/data/content.js`: WhatsApp number, review the 5 drafted FAQ answers, add 2 more
  testimonials (design shows 5 dots), case study links.
- Footer placeholders: business email, phone, address, location.
- Contact form currently opens the visitor's email app (`mailto:`) — connect a backend
  or a form service when ready.
