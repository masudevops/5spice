# Phase 1: website modernization (complete)

Shipped to production on **2026-12-30** and signed off by the owners the same
day. This is the record of what Phase 1 covered, how it was checked, and what
is left for day-to-day operation. Phase 2 has not started: its architecture
and scope will be reviewed and approved separately.

## Pull requests

| PR | Merged | What |
|---|---|---|
| [#49](https://github.com/masudevops/5spice/pull/49) | 2026-12-30 | **Phase 1**: Dhaka Nights redesign, Ask 5Spice, tests and security headers |
| [#48](https://github.com/masudevops/5spice/pull/48) | 2026-12-30 | TV 7 and menus matched to the opening flyer (Chicken Biriyani, Kacchi with Borhani only, Chicken/Vegetable Samusa, Gulab Jamun, Fuchka 6 pcs) |
| Wrap-up (this branch, `chore/phase1-wrapup`) | | TV 2 and TV 3 layout (Desserts to TV 2; Jhal Muri no longer cut off on TV 3), unused `CateringStats.jsx` removed, this document |

Opening work just before Phase 1: #39 (Grand Opening countdown), #40
(final prices, TV 7 board), #43–#45 (TV 7 review QR and flyer match), #46
and #47 (Murphy and catering phone).

## Scope delivered

**Design and brand**
- "Dhaka Nights" design: dark, photo-led, gold and green accents, serif
  headings; Bengali heritage band (nakshi kantha lattice) and পাঁচফোড়ন in a
  Bengali display font on the story, catering and About sections.
- Real 5Spice food photos only, as responsive WebP (`client/public/images/`).
- 5Spice Market & Kitchen as the parent brand, with Murphy (open) and Plano
  (opening mid 2027) shown from location data.

**Navigation and pages**
- Main navigation by business: Kitchen · Market · Menu · Catering ·
  Locations · About Us. Phone "Quick actions" bar: Menu, Directions, Call,
  Catering.
- Homepage: brand-first hero → Kitchen & Market → signature dishes → story →
  catering (with the 2,000+ guests figure) → locations.
- Weekly Deals belong to the Market (`/sales` kept; linked from Market).
- Header "Order Online" → `/pickup`, which opens on the only ordering
  location and shows a selector once several take orders. Ordering is by
  phone until Toast is set up; order questions go to the kitchen by phone.
- Footer, About intro and shared copy are built from location data (a phone
  shows only once a location has one).
- Murphy's opening wording switches to everyday wording by itself at 9 PM CT
  on Jan 2 (`openingSchedule` in `client/src/data/locations/murphy.js`).
- **Ask 5Spice** help widget: nine predefined questions answered from the
  site's own data (menu, hours, locations, halal, ordering, catering,
  specials, Plano, contact). Runs in the browser, no AI or paid service, says
  "Not a live chat", not shown on the TVs. Built so a later phase can add an
  AI responder without changing the window (see `docs/NEXT-STEPS.md`).

**Engineering**
- Security headers in `client/public/staticwebapp.config.json`: CSP, HSTS,
  X-Frame-Options, Permissions-Policy, Cross-Origin-Opener-Policy.
- Location structured data (JSON-LD) written into each location page's HTML
  at build time.
- framer-motion removed (main bundle 444 kB → 341 kB); in-range dependency
  updates; `npm audit` clean.
- Playwright end-to-end suite (`client/e2e/site.spec.js`, 77 tests at launch, 78 after the wrap-up) runs in
  CI with lint, build and a production `npm audit` before every deploy.

**Unchanged:** every existing URL, menu prices (apart from the owners' menu
updates above), QR codes, and the TV 1–7 links.

## Production validation (2026-12-30, after #49 deployed)

- CI on #49: lint, build, audit and all end-to-end tests passed.
- PR preview: all security headers served; no console errors or CSP
  violations on 13 public pages and TVs 1–7; web fonts load as on the
  previous site.
- Live site (5spicemarket.com): no console errors or CSP violations on 14
  pages including TVs 1–7; Cloudflare Web Analytics beacon loads (200) and
  reports (204) under the new CSP; Ask 5Spice answers; new hero live.
- TV 3 and TV 7 checked at 1920×1080 on the preview before #48 merged.

## Lighthouse baseline (production, 2026-12-30)

Lighthouse 12.8, default throttling. Phone = Lighthouse's mobile preset;
two phone runs per page, both shown.

| Page | Phone performance | Desktop performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|
| Home `/` | 85, 87 | 93 | 100 | 100 | 100 |
| Menu `/locations/murphy/menu` | 84, 88 | 94 | 100 | 100 | 100 |
| Catering `/catering` | 85, 84 | 95 | 100 | 100 | 100 |
| Kitchen `/kitchen` | 86 (second run failed to record) | 95 | 100 | 100 | 100 |

Phone timings: LCP 3.4–4.1 s, total blocking time 60–200 ms, CLS 0, FCP
2.1–2.3 s. Desktop: LCP 1.3–1.5 s, TBT 0 ms, CLS 0. Before Phase 1 the
homepage scored about 60 for phone performance. The main remaining phone
cost is the hero photo and fonts loading before the first paint; full-page
pre-rendering (deferred, see `docs/NEXT-STEPS.md`) is the next lever.

## Remaining operational items

These are content and operations, not Phase 1 code:

- **Murphy regular hours** (owners). Add to `hours` in
  `client/src/data/locations/murphy.js`; the hours table replaces the
  "call us for today's hours" note everywhere, including Ask 5Spice.
- **More authentic food photography** (owners). Including Chicken Biriyani
  for a TV 7 photo slide, and replacements for the stock photos on TV 4
  (Kala Bhuna, Fuchka, Chai) and TV 6 (catering/community).
- **Plano photography** (owners), when real photos exist.
- **TV 7 is switched off by hand**, as designed. After the opening offers
  end (Jan 2), set `enabled: false` on `opening-celebration` in
  `client/src/data/tv/promotions.js`; TV 7 then shows the signature dishes.
- Other open items (map coordinates, ordering links, catering totals) are
  tracked in `docs/NEXT-STEPS.md` §1.
