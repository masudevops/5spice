# 5Spice website: next steps

Tracking list for upcoming website work. Tick items off as they ship, and add
new ones at the bottom of the right section. Most recent update: 2026-12-30
(Phase 1 complete, see `docs/PHASE-1.md`).

**Who:** *Owners* = business decision or information needed. *Marketing* =
Branding & Marketing team. *Dev* = code change (can be done with Claude Code).

---

## 1. Information needed from the owners

These block accurate content. Nothing on the site is invented in the meantime.

- [x] **Official phone line** (Owners). Murphy's number, (972) 244-3787, added
  2026-12-29 in `client/src/data/locations/murphy.js` (`phone`); call buttons
  and Google's listing data use it automatically. Catering's "Call to Order"
  (`CATERING_PHONE` in `config/site.js`) uses the same number (owners, 2026-12-29).
- [ ] **Murphy map coordinates** (Owners/Dev). Exact `lat` / `lng` so Google
  Maps and Search place the address correctly. Same file (`lat`, `lng`).
- [ ] **Murphy regular hours** (Owners). Murphy is open; regular hours from
  January 3 are still to come. Same file (`hours`). Until then the site says
  "Regular hours will be posted here soon. Call us for today's hours, orders,
  and catering." (the opening-days wording ends by itself at 9 PM CT on
  Jan 2, see `openingSchedule`).
- [ ] **Ordering links** (Owners). Toast, Uber Eats, and DoorDash storefront URLs
  for Murphy when they go live. Same file (`orderingLinks`). The "Order from
  Murphy" buttons come back automatically once dine-in or take-out is set to
  `'open'` in `services`.
- [ ] **Catering totals** (Owners). Send verified totals every few weeks.
  File: `client/src/config/site.js` (`CATERING_STATS`). Add
  `eventsCompleted` when there's a verified count.


## 2. Content review

- [ ] **Copy review** (Marketing). Review the copy written during launch prep:
  homepage, Kitchen, Catering, Order Online, Contact, About hero, and the
  coming-soon landing page.
- [ ] **About story wording** (Marketing). "Aroma" appears more than once in
  the পাঁচফোড়ন story. Optional tweak.
- [ ] **Menu details** (Owners/Marketing). The Murphy menu is public since
  2026-11-02 and says "Prices coming soon". More dishes are coming. Every
  dish has a short description (2026-11-03): two written by the owners, the
  rest general descriptions of each dish that Marketing may want to refine.
  Still needed: prices, and any tags to show (5Spice Specials, vegetarian,
  spicy). See `docs/MAINTAINER-GUIDE.md` §3.
- [ ] **Catering menu** (Owners, later). Decide whether catering offers the
  full menu or a set list of trays. If it's a set list, mark those dishes
  in the same menu data rather than keeping a second menu.

## 3. Website improvements

- [ ] **Make coming-soon mode fully private** (Dev, small; only matters if the
  site ever goes back to coming-soon mode). In `coming_soon`
  mode every page is still reachable by typing its address, and the sitemap
  still lists them, so Google can index pages that aren't ready. Plan: redirect
  every route to the landing page in that mode, and generate a sitemap with the
  homepage only.
- [x] **Remove Vercel** (2026-12-05). Project deleted and `client/vercel.json`
  removed; Azure is the only host.
- [ ] **One main address** (Dev, optional). Both `5spicemarket.com` and
  `www.5spicemarket.com` serve the site. Consider redirecting `www` to the root
  domain, which the sitemap already uses.
- [ ] **Food photos** (Owners provide photos, then Dev). Real photos only, never
  stock or AI. Phase 1 (2026-12-30) uses 5Spice's own photos already in the
  repo: Kacchi in the homepage hero, five signature dishes on the homepage,
  Kitchen and Murphy pages, menu thumbnails, and the Tehari trays on the
  Catering page (`client/src/data/photos.js`). Still wanted:
  - Larger originals of Shahi Morog Pulao, Shorshe Ilish, Chicken Makbus and
    Bhuna Khichuri (the current ones are small, so they show at 600 px only).
  - Photos for Chicken Biriyani (for a TV 7 photo slide), Kala Bhuna, Fuchka,
    Royal Bengal Chai, the market departments, and the Murphy dining room or
    storefront. Plano photos once they exist.
  - Format: `.webp`, 4:3, 600 px and about 1200 px wide, under 200 KB, in
    `client/public/images/dishes/`, then one line in `data/photos.js`.
  - Get consent before using photos that show guests.
- [x] **Working automated tests** (2026-12-30). `@playwright/test` added and
  `client/e2e/site.spec.js` rewritten for the live site; CI runs it before
  every deploy (see `TESTING.md`). Coming-soon mode isn't covered.
- [ ] **Full-page pre-rendering** (Dev, future; evaluated 2026-12-30). Today
  every public page's HTML already carries its own title, description,
  canonical link and share image, and location pages carry their JSON-LD
  (written at build time by `vite.config.js`). The page body itself is still
  rendered by JavaScript; Google handles that, some other crawlers don't.
  Rendering the body at build time is possible with the current stack
  (a `vite build --ssr` entry plus `react-dom/static`, no new packages), but
  it was deferred because it isn't lightweight here:
  - To avoid a flash of empty page, the client must hydrate (`hydrateRoot`)
    instead of rendering fresh, and preload the page's lazy chunk first.
  - Time-based content (the opening countdown, campaign phases, "today's"
    specials) and the saved location choice differ between build time and
    visit time, causing hydration mismatches unless each is deferred to the
    client.
  - The router and the few `window`/`localStorage` reads need a server-safe
    path.
  Revisit if Search Console shows pages indexed without their content, or
  when moving to a framework with built-in static generation.
- [ ] **Social share preview** (Dev). Each page now has its own title,
  description, and preview image in shared links (2026-12-03,
  `config/pageMeta.js`). Check them on Facebook (Sharing Debugger) and
  WhatsApp after launch, and add photos for more pages as 5Spice's own
  photos come in.

## 3a. In-store TV screens (Murphy)

Six TVs. TVs 1–3 are text-only menu boards; TVs 4–6 are promo slideshows.
How it works, editing, media rules, Fire TV setup, and the test checklist:
`docs/TV-MENU-BOARDS.md`.

Status (2026-11-19): **live** (PR #30): all six screens. TVs 1–3 text menus
(restaurant menu only, text grows to fit up to 1.5×, owner-confirmed prices), TV 4 signature dishes, TV 5 meal specials (breakfast 7–11 AM, lunch
11 AM–3 PM, dinner 5–9 PM, Today's Specials, Limited Time Mutton Kachchi
until 2026-12-31; owner-approved 2026-11-19), TV 6 catering and community. Photos: 5Spice's own Chicken Roast and
Tehari, the rest temporary stock photos, shown live by the owner's decision.

- [ ] **Test the redesign on the real TVs** (Dev/Owners) via the PR preview
  link: full screen (Silk toolbar was showing in the 2026-11-17 photos), TV
  picture mode (blacks looked gray-blue), readability at 10–15 ft.
- [ ] **Full screen that survives reloads** (Dev/Owners). Check whether Silk's
  own full-screen setting survives a page reload; if not, use a kiosk browser
  (e.g. Fully Kiosk, launch on boot).
- [ ] **Replace the stock photos** (Owners): 11 temporary stock photos on
  TVs 4–6, live (list, sources, and licenses in `docs/TV-MENU-BOARDS.md`).
  Send 5Spice's own photos/videos, TV 4 dishes first (Kacchi, Kala Bhuna,
  Fuchka, Chai). Chicken Roast and Tehari already use 5Spice's own.
- [ ] **Approved restaurant menu** (Owners): smaller than the catering menu.
  Then finalize TVs 1–3 categories (the text grows automatically with fewer
  dishes). Today TV 3 leaves out Shahi Jarda at the smallest size; don't
  shrink text, wait for the final menu.
- [x] **TV 5 specials** (Owners, 2026-11-19): the preview version is live.
  Update `servingHours`, dishes, and wording in `promotions.js` whenever the
  real hours or specials change (the Mutton Kachchi offer ends 2026-12-31).
- [ ] **TV 6** (Owners): confirm wording; send event/community photos.
- [ ] **Real dish media** (Owners) for TV 4 (and 5–6): MP4 preferred
  (1920×1080, 5–10 s, about 3–5 MB) or 1920×1080 photos. Files in `client/public/tv-media/`,
  one line each in `TV_MEDIA` in `media.js` (replacing its stock photo), new
  file name for every replacement. Move to Azure Blob Storage only if the
  library grows a lot.
- [x] **Prices** (Owners, 2026-11-19): Murphy restaurant prices set in
  `client/src/data/menus/shared-items.js` (TVs and website menu; not on the
  catering menu). New dishes need a price there.
- [ ] **Confirm TV assignments** (Owners): which categories on TVs 1–3, and
  which dishes keep a description (`murphyDescribedDishes`).
- [ ] **5Spice Special badge** (Owners). Removed from the Tehari and Chai names
  (2026-11-17). Add `special: true` to both if they should still be marked.
- [ ] **Biriyani and search** (Owners/Marketing, optional). Optionally keep
  "biryani" in hidden page descriptions for Google.
- [ ] **Later:** QR code to the Catering page; Toast POS sync for names and
  prices (`getMenuItem()` / `getMenuByLocationSlug()`, server-side job), with
  promotions and media staying team-managed.

## 4. Housekeeping

- [ ] **Old feature specs** (Dev). `docs/specs/02` (runtime JSON content) and
  `04` (catering inquiry form) are still open ideas. Close or refresh them
  when they come up.

## 5. Later

- [ ] **Orange accent trial** (Marketing/Dev). Preview the logo's orange as a
  small accent, such as the labels above headings on one page. Marketing
  decides before anything changes site-wide. Colors are now one-line edits in
  `client/src/index.css`.
- [ ] **Plano launch** (Dev, near opening). Switch Plano to `status: 'open'`
  and add hours, ordering links, and the Instacart link, then start weekly deals
  in `client/public/weekly-deals.json`.
- [ ] **Phase 2: in-house ordering** (Owners/Dev). Not started: its
  architecture and scope will be reviewed and approved before any work.
  Pickup and nearby delivery with a minimum order. Ordering links are kept in one place, so they can be
  swapped later.
- [ ] **Ask 5Spice with AI** (Owners/Dev, optional). Today the help widget
  (`client/src/components/assistant/`) answers nine set questions from the
  site's own data, entirely in the browser, at no cost. To add free-form AI
  answers later: write a second responder with the same `respond()` shape as
  `faqResponder.js` that calls a small server endpoint (e.g. an Azure
  Function holding the API key, never the browser), keep the set answers as
  the first try and the fallback, and pass the site data as context. The
  chat window doesn't change. Needs: a model choice and monthly cost cap,
  the CSP `connect-src` updated for the endpoint, rate limiting, and the
  window's "Not a live chat" note reworded to say answers are AI-generated.

---

## Done

- [x] **Phase 1 website modernization** (2026-12-30, #49): Dhaka Nights
  redesign, business-based navigation, Ask 5Spice, security headers,
  JSON-LD in static HTML, end-to-end tests in CI. Scope, production checks,
  Lighthouse baseline and open items: `docs/PHASE-1.md`.
- [x] Opening flyer menu updates (2026-12-30, #48): Chicken Biriyani on TV 7,
  Kacchi with Borhani only, Chicken/Vegetable Samusa, Gulab Jamun, Fuchka
  6 pcs.
- [x] TV 2 / TV 3 (2026-12-30): Desserts moved to TV 2 under Traditional
  Bharta; TV 3 Street Food runs on above Drinks, so Jhal Muri (previously cut
  off) shows and the text is larger.

- [x] Hosting moved to Azure Static Web Apps (Free) on 2026-10-24:
  `swa-5spice-web` in `5Spice-Production`, deployed by GitHub Actions, DNS on
  Cloudflare, SSL for both `5spicemarket.com` and `www`.
- [x] UX and accessibility review fixes (2026-10-25):
  - keyboard: skip link, mobile menu focus and Escape, location dropdown arrow keys, focus kept clear of the header and bottom bar
  - phones: 44px bottom bar with 12px labels, larger footer and contact tap areas, no sideways scroll at 320px or with large text
  - speed: logo 354 KB → 43 KB (WebP copy), Bengali font ~105 KB → ~7 KB, pages load on demand, size-matched fallback fonts, Weekly Deals no longer jumps
  - reduced motion respected
- [x] Full site live (2026-11-02): GitHub variable `VITE_APP_SITE_MODE` set to
  `live`, Murphy menu published, Murphy phone shown as "Phone: to be updated"
  until the official number arrives.
- [x] Menu page upgrade (2026-10-25): search that handles different
  spellings, filter buttons (5Spice Specials, Vegetarian, Spicy), a category
  bar that highlights where you are, a compact list on phones, and an
  "Order from …" button once ordering is open. Headed groups within a
  category (Chicken / Beef / Mutton). No Bangladeshi/Indian/Pakistani labels.
- [x] Cloudflare Web Analytics replaces Vercel Web Analytics (2026-10-25).
- [x] Murphy published: catering available now; dine-in and take-out coming soon.
- [x] Plano shown as "Opening Early 2027" ("In Sha Allah" removed from site copy 2026-11-17).
- [x] Plano moved to "Opening Mid 2027" across the site (2026-12-25).
- [x] Menus hidden until final.
- [x] Catering page refresh with a prefilled quote email.
- [x] About page story section (পাঁচফোড়ন — The Aroma of Home).
- [x] Coming-soon landing page shows Murphy catering.
- [x] Catering milestone (1,600+ guests as of 2026-11-17) on the homepage and Catering page.
- [x] Catering milestone raised to 2,000+ guests (owners, 2026-12-26).
- [x] Brand colors centralized as tokens; green buttons meet WCAG AA contrast.
- [x] Larger header logo.
- [x] Site modes simplified to `coming_soon` and `live`.
- [x] Maintainer guide: `docs/MAINTAINER-GUIDE.md`.
- [x] In-store TV menu boards for Murphy, TVs 1–3 (2026-11-17): 5Spice
  Kitchen logo, three columns with a featured dish (video, GIF, or photo with
  fallbacks), large text for reading at a distance, prices hidden until set,
  auto-reload after deploys and daily.
- [x] "Biriyani" spelling site-wide; "Nawabi Beef Tehari" and "Royal Bengal
  Chai" renamed (2026-11-17).
- [x] "Chinese Vegetables with Shrimp" removed from every menu and TV 3;
  Basmati Rice added to TV 3's Rice & Sides (2026-11-17).
- [x] Catering menu separate from the restaurant menu (`/catering/menu`);
  location cards only on location pages; Contact page is contact channels
  only; homepage centered and tightened; mobile menu readable (2026-11-17).
- [x] Housekeeping:
  - rewrote `README.md`, `DEPLOYMENT.md`, and `TESTING.md`
  - removed unused files: `App.css`, `react.svg`, `useTheme.js`, the Vite
    template README, the empty root lockfile, and `.vade-report`
  - removed the unused `tailwind-merge` package
  - removed the unused legacy `server/` (Express API) and `manage_app.sh`.
    Both are in git history if phase 2 needs them.
