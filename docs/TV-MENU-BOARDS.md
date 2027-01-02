# TV screens (Murphy)

Seven in-store TVs at 5Spice Kitchen – Murphy. Each TV opens its own page on the
website:

| TV | Address | Type | Shows |
|---|---|---|---|
| TV 1 | https://5spicemarket.com/tv/murphy/1 | Menu | Rice, Biriyani & Curries |
| TV 2 | https://5spicemarket.com/tv/murphy/2 | Menu | Breakfast, Bhartas & Desserts |
| TV 3 | https://5spicemarket.com/tv/murphy/3 | Menu | Street Food & Drinks |
| TV 4 | https://5spicemarket.com/tv/murphy/4 | Promo | Signature dishes (photos, videos), with their day |
| TV 5 | https://5spicemarket.com/tv/murphy/5 | Promo | Weekly & daily specials |
| TV 6 | https://5spicemarket.com/tv/murphy/6 | Promo | Catering, community, branding |
| TV 7 | https://5spicemarket.com/tv/murphy/7 | Promo | Grand Opening day (Sat, Jan 2), matching the owners' flyer (2027-01-01): Grand Opening prices on Tehari and Chicken Biriyani (menu price crossed out), Fuchka 4 PM – 7 PM, free Chai, Singara & Firni, photo slides of Tehari and Fuchka, and a Google review QR (bottom right; `review` field, image `public/tv-media/google-review-qr.svg`, regenerate if the review link changes). All text in `OPENING_CELEBRATION` (`promotions.js`); switch off with `enabled: false` on `opening-celebration` (TV 7 then shows the signature dishes) |

These pages aren't linked from the website, aren't in the sitemap, and tell
search engines not to list them (`noindex`, plus `Disallow: /tv/` in
`robots.txt`). Anyone who types the address can still open them, so never put
anything private on a TV.

Every screen is drawn at 1920×1080 and scaled to fit, so it looks the same on
any TV size and on Fire TV browsers that report 960×540. The logo is the
location's own (5Spice Kitchen for Murphy, `client/src/data/locations/murphy.js`).

## What to edit

| To change | Edit |
|---|---|
| What each TV shows (type, title, sections, campaigns) | `client/src/data/tv/murphy.js` |
| Which dishes are on the restaurant menu (TVs 1–3) | `client/src/data/menus/murphy.js` (catering: `catering.js`, never on TVs 1–3) |
| Dish names and prices | `client/src/data/menus/shared-items.js` (same data as the website menu, which also shows descriptions); Murphy-only names (the signature names, Plain Rice, …) in `itemOverrides` in `menus/murphy.js` |
| Weekly specials, Rainy Day Special, sold out / not available | `client/src/data/menus/murphy-specials.js` (also on the website menu) |
| Promotions: slides, on/off, schedules | `client/src/data/tv/promotions.js` |
| Photos and videos (yours, and temporary stock photos) | `client/src/data/tv/media.js` (+ the file in `client/public/tv-media/`) |

Merging to `main` deploys. TVs notice the new version within about 5 minutes
and reload by themselves (they also reload daily at 4 AM). On a promo TV the
reload waits for the next slide change, so it never cuts a video off
(at most 2 minutes).

## Menu TVs (1–3)

Text only: category headings, dish names, and prices. No descriptions (those
are on the website menu) and no photos, so the type can be large.

- Two columns. Each column is a list of sections; a section is a part of the
  Murphy menu (`{ category: 'Biriyani & Rice Dishes', group: 'Chicken' }`), so
  a dish added to the menu appears on its TV automatically. A section can
  instead list dishes (`{ title, itemIds: [...] }`).
- **A long category can run on into the next column.** Give it a `slice`
  (`{ category: 'Street Food & Snacks', slice: [0, 9] }`) and put the rest at
  the top of the other column with `continued: true` (no repeated heading).
  TV 3 does this so its columns are the same length; move the split if that
  category's dish count changes.
- **Restaurant menu only.** Menu TVs read the restaurant menu
  (`client/src/data/menus/murphy.js`), never the catering menu
  (`catering.js`), so catering-only dishes can't appear on them, even when
  listed by `itemIds`.
- **Text size adapts.** Each board starts with its text up to 2× the base
  sizes below and steps down only until everything fits, never below the
  base. Above 1.25× it also steps down until every dish name fits on one
  line. A TV with fewer dishes gets bigger text and more space, not more
  crowding. Anything that still doesn't fit at the base size is left out
  whole (never cut in half): move a section to the other column or another
  TV rather than making the text smaller.
- Prices line up on the right of each column and stay hidden until a dish
  has one.
- Prices come from the menu (`client/src/data/menus/shared-items.js`, owner-
  confirmed 2026-11-19), the same as the website's Murphy menu. A dish with
  no price shows none. The catering menu never shows these prices.

**Header bar** (TVs 1–3): logo 108px tall and screen title 72px, so they
read from across the room. The halal note sits in the footer, not the
header, to keep the top for the menu (owner, 2026-12-03).

Every TV says "100% Zabiha Halal" (owner, 2026-12-03), the same wording as
the website.

**Readability:** base (smallest) sizes are dish names 46px (about 0.8 in tall
on a 55" TV), prices 42px gold, category headings 44px; a
shorter menu gets up to 2× that (names about 1.6 in) for 10–15 ft. Since
the 2026-12-02 menu, TVs 1–3 run well above the base sizes. Text is
white, gold, or cream at 86%, all at least 8:1 contrast on the dark
background.

## Promo TVs (4–6)

A slideshow of **slides**, grouped into **campaigns**.

- **Campaigns** can be switched off (`enabled: false`) and scheduled by date,
  day of the week, and time of day, always in Chicago time:
  `{ startDate: '2026-12-01', endDate: '2026-12-31', days: ['sat', 'sun'], startTime: '07:00', endTime: '11:00' }`.
  Slides can have their own `enabled` and `schedule` too.
- Each TV lists the campaigns it plays (`campaigns: [...]` in `murphy.js`),
  so every TV has its own content. Live slides play in order, each for its
  `duration` in seconds, then repeat. Schedules are re-checked every 30
  seconds.
- **Weekly specials (TV 5).** Built from `menus/murphy-specials.js` and
  the day in Chicago, so it changes by itself at midnight:
  1. **Weekly overview** (20 s): all seven days, Monday to Sunday, today
     highlighted in green. Sold-out or not-available days say so, and the
     Rainy Day Special shows under today when it's on.
  2. **Today's special** (15 s): "Today's Special", with each dish and its
     price (dishes are sold separately). The Rainy Day Special follows when
     it's on.
  3. **The next day's special** (10 s): "Saturday Special · Coming
     Saturday", never worded as if it's available today.

  Then back to the overview, today's special, and the day after, through
  the week, so today's special plays most often. Durations are in the
  `weekly-specials` campaign (`promotions.js`). A day whose special is sold
  out or not available leaves the rotation but stays on the overview.
  - **Rainy Day Special:** add the date to `rainyDay.dates`, e.g.
    `['2026-12-05']`. It switches itself off after that day; on Thursdays
    (already Bhuna Khichuri) nothing extra shows.
  - **Sold out / not available / a different special:** add an entry to
    `changes` for the date (or a `startDate`–`endDate` range). The regular
    week stays as it is. Examples are in the file.
  - Changes go live when merged to `main` (TVs reload within about
    5 minutes of the deploy).
- **Signature dishes (TV 4)** that are only a weekly special say when:
  "Every Wednesday", or "Today's Special" on their day.
- With none of its campaigns live, a TV plays its `fallback` campaigns, and
  with nothing live at all a 5Spice brand slide, never a blank screen.
- Slides crossfade (1.2 s). No other animation.
- **Templates** (`client/src/components/tv/templates/`) all share one frame
  (`PromoLayout`): the photo or video fills the screen, a dark overlay on the
  left keeps text readable on any image, the Kitchen logo top left and
  "100% Zabiha Halal" bottom left.
  - `dish-showcase` (TV 4, TV 6 community): a label and a dish's name (or a
    title), optional tagline. No price.
  - `weekly-overview`, `weekly-special` (TV 5): the weekly specials above.
  - `special` (not on a TV today): a gold badge (Lunch Special, Limited Time…), the
    serving status for a meal, headline, up to three dishes with their menu
    prices, and optionally (`showEndDate: true`, off today) "Through <end
    date>" from the campaign's schedule.
  - `meals-summary` (not on a TV today): "Today's Specials", every meal side by side
    with its hours and dishes, the one being served highlighted.
  - `catering` (TV 6): headline, check-marked points, the catering email and
    web address, and the confirmed guest count from `config/site.js`.
  - `brand`: the brand slide.
- Only owner-approved content: never made-up promotions, discounts, or prices.
  Prices on slides come from the menu.
- **Sample content:** a campaign with `sample: true` is an example for
  reviewing a design. It shows only on previews, tagged "Sample content" on
  screen, never on the live TVs. Today only the switched-off seasonal example
  is a sample. (TV 5's breakfast / lunch / dinner specials and the Mutton
  Kachchi offer were replaced by the weekly specials on 2026-12-02.)
- **Checking a preview** (PR preview links and this computer; the live TVs
  ignore these):
  - `?at=2026-12-11T12:00` shows what a promo TV shows at that time (e.g.
    Friday's specials).
  - `?slide=<id>` holds one slide: `weekly-overview`, `special-mon` …
    `special-sun`, `rainy-day`, or a TV 4 slide (`kacchi`, `haji`, …).
  - `?rainy=1` turns the Rainy Day Special on.
  - `?preview=0` shows exactly what the live TVs show (no sample content or
    unapproved stock photos).

## Media

Media lives in `client/src/data/tv/media.js`, apart from the slide layouts.
Each slide finds its photo or video by key (its `mediaKey`, else its dish id):

- `TV_MEDIA`: 5Spice's own photos and videos. Shown everywhere, live TVs
  included.
- `STOCK_MEDIA`: temporary stock photos (Pexels, Unsplash, CC0) until
  5Spice's own replace them. Shown on the live TVs too (owner's decision,
  2026-11-19); previews tag them "Stock photo". Files in
  `client/public/tv-media/stock/`. A new, not-yet-approved stock photo gets
  `stock('file.jpg', { previewOnly: true })`: previews only until approved.
- No entry: a plain dark background behind the text.

**Replacing a stock photo with your own photo or video:**

1. Put the file in `client/public/tv-media/` with a new name, e.g.
   `kacchi.mp4` and a still `kacchi.jpg` (see sizes below).
2. In `media.js`, add a line to `TV_MEDIA` under the same key:
   `'beef-kachchi': { type: 'video', src: '/tv-media/kacchi.mp4', fallback: '/tv-media/kacchi.jpg' },`
3. Delete that key's line from `STOCK_MEDIA` and its file from
   `tv-media/stock/`. Once every stock photo is replaced, delete the folder.

**Stock photos in use (temporary, on the live TVs until replaced):** files in `client/public/tv-media/stock/`, each 1920×1080 with
the food right of center and a dark fill on the left under the text.

| Key (slide) | File | Source | License |
|---|---|---|---|
| `beef-kala-bhuna` (TV 4) | `beef-kala-bhuna.jpg` | unsplash.com/photos/7-TOCB28rms (Daily Slowdown) | Unsplash |
| `special-chai` (TV 4 Royal Bengal Chai) | `royal-bengal-chai.jpg` | wordpress.org/photos/photo/2566aeb20b (ritika000) | CC0 |
| `mutton-kachchi` (TV 4 and TV 5 Friday: Dhakai Kacchi) | `mutton-kacchi.jpg` | wordpress.org/photos/photo/816692d387 (Shariful Islam) | CC0 |
| `catering-trays` (TV 6) | `catering-chafing-dishes.jpg` | pexels.com/photo/18749077 (micklatter) | Pexels |
| `catering-buffet` (TV 6) | `catering-buffet.jpg` | pexels.com/photo/12253094 (stewphotography) | Pexels |
| `community` (TV 6) | `community-event-buffet.jpg` | pexels.com/photo/39388375 (sejio402) | Pexels |

The Pexels and Unsplash licenses and CC0 allow free commercial use with no
credit required. They aren't 5Spice's dishes, so replace them with your own
photos as soon as you can (most important for the dish slides on TV 4).
Photos with people in them (the chafing-dish line on
TV 6) carry no model release.

**5Spice's own photos in use** (`TV_MEDIA`, shown everywhere including live
TVs): `chicken-roast` → `tv-media/chicken-roast.jpg` (TV 4, TV 5
Wednesday) (restaurant photo, 2026-11-19); `beef-tehari` →
`tv-media/beef-tehari-2.jpg` (TV 4, TV 7), `fuchka` → `tv-media/fuchka.jpg`
(TV 4, TV 7), `piaju` → `tv-media/piaju.jpg` (TV 4) (new photos, 2027-01-01).
All prepared at 1920×1080 with the photo on the right fading into the dark
background. Fuchka and Piaju show on TV 4 as Street Food Specials.

**Weekly-special photos** (`TV_MEDIA`, provided 2026-12-02): Shorshe
Ilish (`shorshe-ilish.jpg`, Monday), Chicken Makbus (`chicken-makbus.jpg`,
Tuesday), Bhuna Khichuri (`bhuna-khichuri.jpg`, Thursday and Rainy Day),
Old Dhaka Haji Biriyani (`haji-biriyani.jpg`, Saturday), Shahi Morog Pulao
(`morog-pulao.jpg`, Sunday). The originals were small (335–701 px wide), so
each is a 1920×1080 frame with the photo at full height on the right,
fading into the background on the left (not stretched to fill the screen,
which would blur it). Replace with larger photos when you have them. Phone photos work: shoot in landscape, close up, in soft
daylight, without flash or glare.

Shoot or pick media as one campaign: same warm, natural light, similar color
temperature, the dish on the right two thirds of the frame (the left third
sits under the text).

- **Video (recommended):** MP4, H.264, 1920×1080, 5–10 seconds, no sound,
  about 3–5 MB. Plays muted and looping, full screen.
- **Photo:** JPG or WebP, 1920×1080 (landscape), about 300–500 KB. Also used
  as a video's fallback.
- **GIF:** works, but an MP4 of the same clip is usually 3–5× smaller and
  smoother. Prefer MP4.

If a video fails to load (or doesn't start within 15 seconds, or freezes for
15 seconds while playing), the TV shows the fallback photo; if that fails
too, the plain dark background.

**When you replace a file, give it a new name** (`kacchi-2.mp4`) and update
`media.js`. TVs cache media for up to a day, so reusing a name can keep the old
clip showing.

Converting a raw clip (needs [ffmpeg](https://ffmpeg.org)):

```sh
# 8-second, 1080p, silent MP4 that starts playing quickly
ffmpeg -i raw.mov -t 8 -an -vf "scale=1920:-2,fps=30" -c:v libx264 -profile:v high \
  -pix_fmt yuv420p -crf 24 -maxrate 4M -bufsize 8M -movflags +faststart kacchi.mp4

# Fallback photo from the clip's first second
ffmpeg -ss 1 -i kacchi.mp4 -frames:v 1 -q:v 3 kacchi.jpg
```

## Fire TV setup

Seen on the Murphy TVs (2026-11-17 photos): Silk's address bar was showing,
which shrinks the board, and the blacks looked gray-blue (TV picture mode).

1. **Full screen (Silk):** use Silk's own hide-toolbar / full-screen button,
   or press any remote button on the page (the page then asks for full
   screen). A page reload (after an update, or the 4 AM refresh) can bring
   the address bar back in Silk. If it does, use a kiosk browser (step 4).
2. **TV picture:** picture mode Standard or Calibrated (not Vivid), color
   temperature Normal or Warm, dynamic contrast and eco/power-saving off.
   **Overscan off** (often "Size: Normal", "Just Scan", or "Full Pixel").
   Sleep timers and auto power-off off.
3. **Fire TV settings:** screensaver "Never", sleep "Never" if offered.
4. **Kiosk browser (recommended for unattended TVs):** e.g. Fully Kiosk
   Browser: start URL = that TV's address, kiosk / full-screen mode on, launch
   on boot on (the TV comes back by itself after a power cut), keep screen on,
   offline caching on (the update check always goes to the network, so
   caching doesn't stop updates).
5. Label each Fire TV stick with its TV number.

## Test checklist (on each TV)

- [ ] The right screen shows for that TV, filling the screen with no address
      bar or mouse pointer.
- [ ] From where guests order (10–15 ft), dish names, prices, and category headings
      are readable.
- [ ] Blacks look black, not gray or blue.
- [ ] Promo TV: slides change, videos play smoothly and silently.
- [ ] Unplug the TV and Fire TV stick, plug back in: the screen returns on its
      own (needs a kiosk browser with launch on boot).
- [ ] Turn off the Wi-Fi: the screen keeps showing. Turn it back on: still fine.
- [ ] Deploy a small change: the TV shows it within about 5 minutes, still
      full screen.
- [ ] Leave it running overnight: still running in the morning.

## Later: Toast POS

Menu TVs read dishes through `getMenuItem()` and the menu structure through
`getMenuByLocationSlug()` in `client/src/data/menus/index.js`. To take names
and prices from Toast, those are the places to change (Toast API keys must stay
on a server, so it would read from a small server job or a file that job
writes, never call Toast from the browser). The restaurant
menu (`murphy.js`) and the catering menu (`catering.js`) are kept apart, so each
can map to its own Toast menu and prices. Promotions and media stay
team-managed in `promotions.js` and `media.js`.
