# CLAUDE.md — 5spicemarket.com

This file gives Claude Code standing context for this repository. Read it at the start of every session and follow it unless the user says otherwise in the current task.

---

## 1. Project overview

This is the public website for **5Spice**, live at https://5spicemarket.com.

5Spice is a multi-location brand:

| Location | Type | Address | Status |
|---|---|---|---|
| 5Spice Market & Kitchen – Plano | Halal grocery + restaurant | 245 Shiloh Rd, Plano, TX 75074 | Pre-launch, "Opening Mid 2027" (moved from Early 2027 on 2026-12-25) |
| 5Spice Kitchen Murphy | Restaurant only | 222 E FM 544, Suite 200, Murphy, TX 75094 | Open: Soft Opening Dec 28–31, Grand Opening Jan 2, 2027 (12 PM – 9 PM, closed Jan 1); dine-in, take-out & catering on; regular hours from Jan 3 to be shared. Phone: (972) 244-3787 (`phone` in `data/locations/murphy.js`). Facebook: facebook.com/5SpiceKitchenMurphy |

More locations will be added over time, so the site must stay **data-driven**: adding a location means adding data, not writing new pages.

The site is in a **pre-launch, minimal phase**. Its job right now is to:
- build awareness and trust before opening
- highlight the menu, products, and grocery departments
- send visitors to third-party ordering platforms and social channels

**Murphy rule (resolved 2026-10-13):** the owners confirmed written landlord approval for the "5Spice Kitchen" name, so Murphy is publicly visible. For any future location, keep it `hidden` until the owners say it can be announced, and never flip it live on your own.

**Menus:** the Murphy menu is public since 2026-11-02 (`flags.menuPublished: true`); its restaurant prices were confirmed by the owner on 2026-11-19 (they never show on the catering menu, which has its own dishes and tray prices, published 2026-12-03). Plano's stays hidden (`menuPublished: false` hides the menu page and "View Menu" links). Only turn a menu on when the owners say so.

**Catering email:** catering requests go to catering@5spicemarket.com.

**Catering menu & ordering:** `/catering/menu` lists catering's own dishes; its tray prices are hidden on the website since 2026-12-27 (owners), `showPrices: false` (`client/src/data/menus/catering.js`, fully separate from the restaurant menu, weekly specials, and TVs; `showPrices: false` hides prices). The website takes no orders or inquiry forms: customers call or email (Call to Order: `CATERING_PHONE` in `config/site.js`, (972) 244-3787; Email Us; Request a Custom Quote opens a prefilled email). Don't add carts, quantity pickers, calculators, forms, or checkout.

---

## 2. Brand rules (non-negotiable)

- Always write **"5Spice"**: one word, no space. Never "5 Spice" or "Five Spice" in site copy. (A legal entity name may appear only in a legal footer if explicitly requested.)
- **Positioning:** "Authentic Halal Bangladeshi Cuisine," complemented by closely related South Asian dishes (Indian and Pakistani).
  - Bangladeshi is always the lead identity. Never drop it to sound broader.
  - Present Indian and Pakistani items as part of the same regional family. Do not describe 5Spice as a generic "Indian restaurant."
  - Pair the specific identity with welcoming language for all guests.
- **Halal:** everything served and sold is halal. State it at the brand or location level, not as a per-item tag.
- **Name origin:** "5Spice" comes from পাঁচফোড়ন (panch phoron), the Bengali five-spice blend. Use this for About/story content.
- **Logo:** a shopping cart holding an orange "5", with "SPICE" in green (red dot over the i) and "MARKET & KITCHEN" in white, on charcoal. The colors echo the Bangladeshi, Pakistani, and Indian flags. Files: `client/public/brand-logo-wide.png` and `brand-logo-square.png`. Use the provided logo assets only. Never redraw, recolor, or approximate the logo.
- **Tone:** warm, proud of heritage, welcoming, modern. Don't put "In Sha Allah" (or similar phrases) in site copy: the owners decided on 2026-11-17 that it doesn't need to be on the website (e.g. write "Opening Mid 2027").

---

## 3. Design system

- Dark theme with gold accents, clean and modern. The structural reference is Green Vine Market, executed in a more modern and polished style.
- Reuse existing design tokens, CSS variables, and components. Do not introduce a new visual language.
- **Color tokens:** every site color is defined once in `client/src/index.css` (`:root`, as RGB channels) and used through Tailwind `brand-*` and `ink-*` classes (e.g. `text-brand-gold`, `border-brand-gold-deep/25`, `bg-ink-800`). Never hardcode hex colors in components.
- Solid green (`bg-brand-green`) buttons use dark text (`text-ink-900`) and `hover:bg-brand-green-light`. White text on that green fails WCAG AA contrast.
- Mobile-first and responsive. Most visitors arrive from Instagram, Facebook, and Google Maps on phones.
- Accessible: semantic headings, alt text, sufficient contrast for gold-on-dark, and keyboard-usable controls.
  - Tap targets on phones: at least 44px tall for buttons and nav; small text links get padding or the `.tap-area` utility (bigger hit area, same look).
  - Keep the gold focus ring. Don't remove the "Skip to content" link, the mobile menu's keyboard handling (focus inside, Escape closes), or the scroll fix that keeps focus clear of the sticky header and bottom bar (`Navbar.jsx`).
  - Respect `prefers-reduced-motion` for new animations (CSS media query or Tailwind's `motion-reduce:`).
- Performance: pages other than the homepage load on demand (`React.lazy` in `App.jsx`). The header, footer, and landing logo use `brand-logo-wide.webp`, a resized copy of the official PNG; regenerate it if the logo changes. The Bengali font is trimmed to the letters used in `src/` automatically at build time (`vite.config.js`).
- Do not restyle existing pages unless the task asks for it.

---

## 4. How the site makes money (business logic)

- **No native checkout yet.** Ordering is routed to third parties:
  - Restaurant: Toast, Uber Eats, DoorDash
  - Grocery: Instacart
  - Hide any ordering button whose link is empty.
- Pickup and close-proximity delivery with a minimum order are being explored. In-house ordering may come in **phase 2**. Keep all ordering links and logic in one place so they can be swapped later.
- **Weekly Deals** must be easy for non-developers to update (simple data file or similar). Low effort to maintain is a hard requirement.
- Existing pages: Home, Market, Kitchen, Weekly Deals, Catering, Order Online.
- Grocery-only content (Market, Weekly Deals) must never appear for kitchen-only locations.

---

## 5. Contact & channels

- Email: info@5spicemarket.com (general), catering@5spicemarket.com (catering)
- Social: @5SpiceMarket on Facebook and Instagram
- Google Business Profile is live for Plano.
- Do not add personal phone numbers or personal emails to the site or repo. Use placeholders until official numbers are provided.

---

## 6. Hosting & deployment

- Deployed on **Azure Static Web Apps (Free plan, Standard later)** since 2026-10-24: resource `swa-5spice-web` in resource group `rg-5spice-web`, subscription `5Spice-Production`. DNS is on Cloudflare (`@` and `www` CNAMEs to the Azure address, DNS only). See `DEPLOYMENT.md` and `infra/README.md`.
- Deploys: `.github/workflows/azure-static-web-apps.yml` (merging to `main` deploys; PRs get preview URLs). Production site mode is the GitHub repo variable `VITE_APP_SITE_MODE`. Routing fallback and headers: `client/public/staticwebapp.config.json`.
- Vercel (the old host) was removed on 2026-12-05; Azure is the only host.
- Security headers (CSP, HSTS, frame-ancestors, Permissions-Policy) are in `client/public/staticwebapp.config.json` (`globalHeaders`). A new third-party script, font, or image host must be added to the CSP there.
- Keep the app **portable**: avoid Vercel-only services (Vercel KV, Edge Config, Vercel-specific middleware features) unless they are wrapped behind an abstraction and documented.
- No secrets in the repo. Document every environment variable in `.env.example`.
- Prefer static generation where possible: it's cheaper, faster, and portable.

---

## 7. Tech stack

> **Claude: on your first session, inspect the repo and fill in this section, then keep it current.**

- Framework / version: **React 19.3 + Vite 7** (client-side rendered SPA — no SSR/SSG; the build only copies `index.html` per public page with that page's meta tags for link previews). There is no backend (an unused legacy Express `server/` was removed on 2026-10-23; it's in git history if phase 2 needs a starting point).
- Language: JavaScript (JSX). No TypeScript (no `.ts`/`.tsx` files; `@types/react` is dev-only tooling).
- Styling approach: Tailwind CSS 3.4 (utility classes) + brand color tokens as CSS custom properties in `src/index.css` (`--color-gold`, `--color-green`, `--color-ink-900`, …), exposed in `tailwind.config.js` as `brand-*` / `ink-*`. Some hand-written CSS in `index.css`.
- Package manager: npm, in `client/` (its own `package.json` and lockfile).
- Dev command: `cd client && npm run dev` (Vite dev server).
- Build command: `cd client && npm run build` → outputs `client/dist` (static files, deployed as-is).
- Lint / typecheck / test commands: `cd client && npm run lint` (ESLint flat config, `eslint.config.js`). No typecheck script (plain JS). `cd client && npm run build && npm test` runs the Playwright e2e specs in `client/e2e` against the build (see `TESTING.md`); CI runs them before every deploy.
- Navigation is by business (2026-12-30): Kitchen · Market · Menu · Catering · Locations · About Us, built from location data (`Navbar.jsx`). Menu goes to the first public menu; `/menu` redirects there. Phones get a bottom action bar (Menu · Directions · Call · Catering) for the first open location.
- Design (Dhaka Nights, 2026-12-30): shared pieces in `client/src/components/ui/` (`styles.js` for button/heading classes, `index.jsx` for `PageHeader`, `Eyebrow`, `SpiceDots`, `HeritageBand`, `DishImage`). Food photos are 5Spice's own only, listed in `client/src/data/photos.js`; `framer-motion` was removed (CSS animations only).
- Key folders and what they contain:
  - `client/src/pages/` — one component per route (Landing, Market, Kitchen, Sales, Catering, Pickup, About, Contact, Locations, LocationDetail, LocationMenu, CateringMenu, TvMenu, NotFound).
  - In-store TV screens: `/tv/:slug/:screen` (e.g. `/tv/murphy/1`) render outside the site layout, are unlisted and `noindex`. Murphy: TVs 1–3 text-only menus, TVs 4–7 promo slideshows (TV 7: Soft & Grand Opening celebration, switched off by hand) (campaigns with on/off flags and America/Chicago schedules; TV 5 shows the weekly specials from `data/menus/murphy-specials.js`). Config in `client/src/data/tv/` (screens, promotions, media kept apart from menu data); see `docs/TV-MENU-BOARDS.md`. Never invent promotions, discounts, or prices for them.
  - `client/src/components/` — Navbar, Footer, Layout, and the two landing variants (`ComingSoonLanding`, `LaunchLanding`) selected by `SITE_MODE`.
  - `client/src/config/site.js` — site-wide constants (contact info, social links, catering email, order platform labels, page copy lists, `CATERING_STATS`). Per-location facts live in `client/src/data/locations/`.
  - `client/src/hooks/` — small hooks (`useDocumentHead` for per-page title/description/canonical/preview image/JSON-LD, from `config/pageMeta.js`; `useSelectedLocation`).
  - `client/public/` — static assets served as-is, including `weekly-deals.json` (fetched client-side by the Sales page).
- Routing: `react-router-dom` v7, client-side only (`BrowserRouter`), rewritten to `index.html` for all paths via `client/public/staticwebapp.config.json` (Azure).
- Site mode switch: `VITE_APP_SITE_MODE` (`coming_soon` | `live`; anything else, or unset, means `live`) in `client/.env` controls whether Nav/Footer/full site render at all (`coming_soon` shows only the stealth landing page).

---

## 8. Data & content conventions

- Location data: `/data/locations` (single source of truth for every location)
- Menus: `/data/menus/<location-slug>.json`, with shared items in a shared file
- Weekly deals: keep in a simple, non-developer-editable data file
- `/data/README.md` explains in plain language how to add a location, edit a menu, update deals, and switch a location from hidden to live.
- Menus are organized by course, not by cuisine. Murphy's restaurant menu (owner-final, 2026-12-02): Rice & Biriyani, Curries, Breakfast, Traditional Bharta, Street Food & Snacks, Desserts, Drinks & Beverages, plus Weekly Specials (one per day, `murphy-specials.js`). The catering menu keeps its own, larger list. A category can be split into headed groups (`groups`, e.g. Chicken, Beef, Mutton). Don't label individual dishes as Bangladeshi, Indian, or Pakistani (owners' decision, 2026-10-25).
- Murphy's signature dish names are owner-approved (2026-12-02), exact spelling: Nawabi Beef Tehari, Bengali Wedding Chicken Roast, Chatgaiya Beef Kala Bhuna, Dhakai Kacchi Biriyani (mutton), Old Dhaka Haji Biriyani (mutton), Shahi Morog Pulao, Royal Bengal Chai. They're set per location in `itemOverrides` (`menus/murphy.js`) so the catering menu keeps its names, except Shahi Morog Pulao, which every menu uses (owner, 2026-12-02).
- Spell it **"Biriyani"** in all site and TV menu copy (owners, 2026-11-17). Dish ids keep the old spelling (e.g. `chicken-biryani`): they're internal keys, never shown.
- Dish tags drive the menu page filters: `special: true` ("5Spice Special") and `dietary` (`vegetarian`, `spicy`). A filter only appears once some dish has its tag. Only add tags the owners confirm. `aliases` lists other spellings for search (e.g. `paratha` for Porota).

---

## 9. SEO

- Unique title and meta description per page. Location pages include "Halal Bangladeshi" plus the city name.
- JSON-LD per visible location: `Restaurant` (plus `GroceryStore` for market locations) with address, geo, hours, menu URL, and `servesCuisine` = ["Bangladeshi", "Indian", "Pakistani", "Halal"].
- Keep the sitemap in sync with visible routes. Hidden locations are excluded.
- Page titles, descriptions, and link-preview images live in `client/src/config/pageMeta.js`. Link-preview bots don't run JavaScript, so after each build `vite.config.js` writes `dist/<page>/index.html` for every public page (`client/scripts/public-pages.js`, which also feeds the sitemap) with that page's head. A new public page needs an entry in both files.

---

## 10. Working agreement

- Work on a feature branch. Never commit directly to `main`.
- For anything non-trivial, **propose a plan first** and wait for approval before editing.
- Make small, focused commits with clear messages.
- Before saying a task is done, run build, lint, and typecheck (and tests if present), and fix what breaks.
- **Ask before:** adding dependencies, changing hosting/deploy config, deleting files, or changing the URL structure of existing pages.
- When finished, summarize the files changed and any follow-ups the owners need to do (e.g. fill in real hours, phone numbers, ordering links).
- The site owner is the 5Spice IT & Systems lead. Brand and copy direction comes from the Branding & Marketing team. When unsure about wording, flag it rather than inventing claims (no made-up awards, reviews, prices, or dish details).