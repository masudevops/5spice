# 5Spice content data

> Day-to-day how-to (menu, photos, deals, locations, and Claude prompts):
> see [`docs/MAINTAINER-GUIDE.md`](../../../docs/MAINTAINER-GUIDE.md).

Everything here is plain JavaScript objects — no database, no CMS. Edit a
file, save, and the site picks it up on the next build/dev reload.

## Add a new location

1. Copy `locations/plano.js` or `locations/murphy.js` to a new file, e.g.
   `locations/your-city.js`.
2. Fill in every field. Use the comments in the existing files as a guide —
   anything marked `PLACEHOLDER` must be confirmed with the owners before
   the location goes live.
3. Set `status` to `"hidden"` until the location is ready to announce
   publicly. Hidden locations never appear in navigation, `/locations`, the
   sitemap, or structured data.
4. Open `locations/index.js`, import your new file, and add it to the
   `LOCATIONS` array.
5. Create a matching menu file (see "Edit a menu" below), even if it's a
   placeholder — `/locations/<slug>/menu` needs one to avoid a broken link.

## Edit a menu

- Dishes that appear at more than one location live in `menus/shared-items.js`.
  Edit a dish there and every location using it updates automatically.
- Each location has its own file (`menus/plano.js`, `menus/murphy.js`) that
  lists categories and which shared items belong in each one. To add a
  location-only dish, add an `items: [...]` array next to `itemIds` in that
  category with a full item object (same shape as an entry in
  `shared-items.js`).
- **Never invent prices.** Leave `price: null` until Branding & Marketing /
  the kitchen team confirms real pricing — the menu page shows "Price TBD"
  automatically for any item without a price.
- `halal` is stated once per menu (the `halalStatement` field), not per item.

## Edit the catering menu

The catering menu (`/catering/menu`) is completely separate from the
restaurant menus, weekly specials, and TVs: its dishes, names, and prices
live only in `menus/catering.js` (not `shared-items.js`). Each dish has a
`name`, a `price`, and an optional `note` (e.g. "Full tray: 15 lbs"):

```js
{ id: 'chicken-tehari', name: 'Chicken Tehari', price: { fullTray: 175, halfTray: 110 } },
{ id: 'samosa', name: 'Samosa', price: { each: 2, unit: 'piece' } },
```

- `showPrices: false` hides every price and tells guests to contact the
  catering team for pricing. `priceNote` is the disclaimer under the menu.
- `published: false` hides the catering menu page and its links.
- The catering phone for "Call to Order" is `CATERING_PHONE` in
  `src/config/site.js`, currently (972) 244-3787 (Murphy's line).

It's linked from the Catering page only, and never from the restaurant menus
(and vice versa).

## Publish or hide a menu

Menus are hidden until they're final. To publish a location's menu, open its
file in `locations/` and set `flags.menuPublished` to `true`. That turns on
the "View Menu" buttons, the `/locations/<slug>/menu` page, the sitemap entry,
and the menu link in search-engine data. Set it back to `false` to hide it.

## Catering, dine-in, and take-out status

A location can list each service separately in its `services` block, e.g.

```js
services: { catering: 'open', dineIn: 'coming-soon', takeOut: 'coming-soon' },
```

Use `'open'` or `'coming-soon'`. These aren't shown as badges; the location
card and page show `statusLabel` / `openingText` instead. Any location with
`catering: 'open'` is listed on the Catering page. Catering requests go to
`catering@5spicemarket.com` (set in `src/config/site.js` as `CATERING_EMAIL`).

## Edit the in-store TV screens

The TVs at Murphy show pages like `/tv/murphy/1` (one per TV). TVs 1–3 are
text-only menus; TVs 4–6 are promo slideshows.

- What each TV shows (menu sections or promo campaigns): `tv/murphy.js`
- Promotions (slides, on/off, schedules in Chicago time): `tv/promotions.js`
- Photos and videos: `tv/media.js` (`TV_MEDIA` for 5Spice's own, `STOCK_MEDIA` for temporary stock photos; ones marked `previewOnly` show on previews only), with the file in `client/public/tv-media/`
- TVs 1–3 list only the restaurant menu (`menus/murphy.js`), never catering-only dishes (`menus/catering.js`).
- Names and prices come from the menu (`menus/shared-items.js`, with Murphy's own names in `itemOverrides` in `menus/murphy.js`), so the website and TVs always match. Descriptions show on the website menu only.
- Weekly specials (one per day), the Rainy Day Special, and sold-out / not-available days: `menus/murphy-specials.js`. They show on the website's Murphy menu and on TVs 4 and 5.

Details, media rules, Fire TV setup, and a test checklist: `docs/TV-MENU-BOARDS.md`.

## Update weekly deals

Edit `client/public/weekly-deals.json` directly — it's fetched by the
Weekly Deals page at runtime, so no rebuild is required in production. Weekly Deals
belong to the Market: only locations with `flags.hasWeeklyDeals: true` show
the page (`/sales`), linked from the Market page and that location's page
(not the main navigation or footer). Restaurant specials stay on the
Kitchen side (weekly specials, TV 5).

Leave `"deals": []` empty while no promotions are running. The page then
says deals start when the market opens, rather than showing made-up deals.
When deals are live, add entries like:

```json
{ "id": "basmati-rice", "title": "Basmati Rice", "category": "Pantry",
  "description": "10 lb bags this week.", "badge": "This Week" }
```

## Location status, hours, and order

- `status`: `"open"` (operating now, even if only for catering),
  `"coming-soon"` (announced), or `"hidden"`.
- `services`: `catering`, `dineIn`, `takeOut`, each `'open'` or
  `'coming-soon'`. Call-to-order prompts and the menu's "Order from …"
  button only appear once `dineIn` or `takeOut` is `'open'`; until then the
  header button offers catering. The header's "Order Online" goes to
  `/pickup`, which opens straight on the location when exactly one takes
  orders and shows a location selector once two or more do.
- `socialLinks`: optional location-specific pages, e.g. `facebook`.
- `statusLabel`: short badge text (e.g. "Now Open", "Opening Mid 2027").
- `openingSchedule` (optional): `{ until, statusLabel, openingText, hoursNote }`
  for a location's opening days. Until `until` (a timestamp with the Central
  offset) these replace the everyday values; afterwards the everyday values
  show by themselves, no redeploy needed. Check either side with `?at=` on
  any host but 5spicemarket.com, e.g.
  `/locations/murphy?at=2027-01-03T10:00:00-06:00`.
- `openingText`: longer line, e.g. "Opening Mid 2027".
- `hours`: leave `[]` until hours are confirmed; the site shows `hoursNote`
  instead. Never put estimated hours here — they're published to Google.
- The **first** location in `locations/index.js` is the site-wide default
  (location switcher, Kitchen, Order Online). Keep the operating location
  first.

## Switch a location from hidden to live

Open that location's file in `locations/` and change `status` from
`"hidden"` to `"coming-soon"` or `"open"`. That's it — nav, footer,
`/locations`, the sitemap, and JSON-LD all pick it up automatically.

**Before flipping Murphy specifically**, see the checklist below.

## Before deploying to production

Run through this before any deploy that could make these locations public:

1. ~~Confirm landlord written approval for the 5Spice Kitchen Murphy name.~~
   Confirmed by the owners on 2026-10-13; Murphy is now visible.
2. Fill in real hours, phone numbers, and lat/lng coordinates for every
   visible location.
3. Confirm live ordering platform URLs (Toast, Uber Eats, DoorDash,
   Instacart) for every visible location — empty links are hidden
   automatically, but double check the ones that should be live actually
   are.
4. Replace placeholder hero images with real photography.
5. Build the site (`npm run build` from `client/`) and check the generated
   `client/dist/sitemap.xml` — confirm it lists only the locations you
   intend to publish.
