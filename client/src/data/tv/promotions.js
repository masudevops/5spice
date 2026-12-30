// Promotional content for the marketing TVs (4–6), kept apart from the menu
// and prices. Only add what the owners approve: never made-up offers,
// discounts, or prices. Prices on slides always come from the menu.
//
// A campaign is a set of slides that can be switched on or off and scheduled:
//   enabled   false switches the whole campaign off (a feature flag)
//   sample    true = example content for reviewing the design: shows only on
//             previews, marked "Sample" on screen, never on the live TVs
//   schedule  optional, in Chicago time (see schedule.js), e.g.
//             { startDate: '2026-12-01', endDate: '2026-12-31',
//               days: ['sat', 'sun'], startTime: '07:00', endTime: '11:00' }
//   slides    shown in order, then repeated
// A slide has an id, a template, a duration in seconds, optionally its own
// enabled/schedule, and the template's fields. Its photo or video comes from
// media.js by `mediaKey` (or `dishId`). A TV picks campaigns in tv/murphy.js.
//
// Templates (components/tv/templates/), all full screen with the photo or
// video behind a dark overlay, the logo, and the halal note:
//   'dish-showcase'  one dish or story. Fields: dishId (name from the menu)
//                    or title, eyebrow (short label above), tagline.
//   'special'        breakfast / lunch / dinner / limited-time offer.
//                    Fields: badge, headline (else the dish's name), dishId,
//                    tagline, dishIds (up to 3 dishes listed with their menu
//                    prices), details, showEndDate (adds "Through <the
//                    campaign's endDate>").
//                    With `servingHours` on its campaign, adds "Now serving"
//                    or the hours; it plays for `duration` while served and
//                    `offHoursDuration` (default 8 s) otherwise.
//   'meals-summary'  "Today's Specials": the meal campaigns in `meals` side by
//                    side with their hours and dishes, the served one marked.
//   'catering'       catering call to action with the catering email and web
//                    address from config/site.js. Fields: eyebrow, headline,
//                    subhead, points, showGuestCount (the confirmed catering
//                    guest total, config/site.js).
//   'brand'          the 5Spice brand slide (logo, cuisine, halal).
//   'opening-offer'  a celebration board (TV 7): eyebrow, headline, offer
//                    ('15%'), offerWord, offerNote, offerWhen, dates
//                    ([{ label, text }]),
//                    hours, listTitle + dishIds (featured dishes; the slide's
//                    dishId is marked and shown as the photo), moreTitle +
//                    moreDishIds (a second list), banner ({ lead, items, note }),
//                    finePrint (lines above the banner). Prices from the menu.
//                    dishNotes ({ dishId: 'line' }): small line under a
//                    featured dish.
//                    Names show without a "(6 pcs)"-style quantity.
//                    review ({ url, qr, heading, text, cta }): optional Google
//                    review QR panel, bottom right.
//   'weekly-overview', 'weekly-special'   TV 5's weekly specials, built by a
//                    campaign with `weeklySpecials: true` (see below).
// TV 7: Soft & Grand Opening celebration (owners, 2026-12-27). Every word on
// the board is here, so a future occasion is a copy of this with new text.
const OPENING_CELEBRATION = {
    template: 'opening-offer',
    duration: 8,
    eyebrow: 'Soft & Grand Opening',
    headline: 'Celebration',
    // Offers match the owners' social media flyer (2026-12-29): 15% off and
    // free chai every day through Jan 2; Grand Opening extras on Jan 2.
    offer: '15%',
    offerWord: 'OFF',
    offerNote: 'All menu items',
    offerWhen: 'Now through Jan 2',
    dates: [
        { label: 'Soft Opening', text: 'Dec 28–31' },
        { label: 'Grand Opening', text: 'Sat, Jan 2' },
    ],
    hours: 'Open 12 PM – 9 PM · Closed Jan 1',
    listTitle: 'Opening Specials',
    // In the order of the owners' flyer (2026-12-30). Chicken Biriyani is
    // listed without a photo slide until there's a real photo of it.
    dishIds: ['chicken-biryani', 'mutton-kachchi', 'beef-tehari'],
    photoDishIds: ['beef-tehari', 'mutton-kachchi'],
    // A short line under a featured dish (as on the owners' flyer).
    dishNotes: {
        'chicken-biryani': 'New! Added by popular request',
        'mutton-kachchi': 'Comes with Borhani · While supplies last',
    },
    moreTitle: 'Street Food & Chai',
    moreDishIds: ['chotpoti', 'fuchka', 'chola', 'piaju', 'chicken-samusa', 'vegetable-samusa', 'special-chai'],
    banner: { lead: 'Free', items: ['Chai'], note: 'Every day thru Jan 2' },
    finePrint: ['Grand Opening Sat, Jan 2: Free Tea, Appetizers & Desserts, while supplies last'],
    // Google review QR, bottom right (owners, 2026-12-28). The QR image is a
    // static SVG encoding `url` (5Spice Kitchen – Murphy's Google listing);
    // regenerate it if the link changes.
    review: {
        url: 'https://g.page/r/CbsvjLDKpLSLEBM/review',
        qr: '/tv-media/google-review-qr.svg',
        heading: 'Enjoyed your experience?',
        text: 'Share your feedback on Google!',
        cta: 'Scan to leave a review.',
    },
};

export const PROMO_CAMPAIGNS = {
    // TV 4: signature dishes (owner-approved names, 2026-12-02). A dish
    // that's only a weekly special also says when ("Every Friday", or
    // "Today's Special" on its day). Chicken Roast and Tehari use 5Spice's own
    // photos; the rest stock photos until real ones.
    'signature-dishes': {
        enabled: true,
        slides: [
            { id: 'tehari', template: 'dish-showcase', dishId: 'beef-tehari', eyebrow: 'Our Signature', duration: 10 },
            { id: 'chicken-roast', template: 'dish-showcase', dishId: 'chicken-roast', eyebrow: 'Our Signature', duration: 10 },
            { id: 'kala-bhuna', template: 'dish-showcase', dishId: 'beef-kala-bhuna', eyebrow: 'Our Signature', duration: 10 },
            { id: 'kacchi', template: 'dish-showcase', dishId: 'mutton-kachchi', eyebrow: 'Our Signature', duration: 10 },
            { id: 'haji', template: 'dish-showcase', dishId: 'mutton-haji-biryani', eyebrow: 'Our Signature', duration: 10 },
            { id: 'morog-pulao', template: 'dish-showcase', dishId: 'morog-polao', eyebrow: 'Our Signature', duration: 10 },
            { id: 'fuchka', template: 'dish-showcase', dishId: 'fuchka', eyebrow: 'Our Signature', duration: 10 },
            { id: 'chai', template: 'dish-showcase', dishId: 'special-chai', eyebrow: 'Our Signature', duration: 10 },
        ],
    },

    // TV 5: weekly and daily specials. The days, dishes, Rainy Day Special,
    // and sold-out / not-available changes are in menus/murphy-specials.js;
    // the loop is built from them (tv/weekly.js): the weekly overview, today's
    // special, the next day's special, back to the overview, and so on.
    // `durations` are seconds per slide.
    'weekly-specials': {
        enabled: true,
        weeklySpecials: true,
        title: 'Weekly Specials',
        subtitle: 'A Different Taste of Home, Every Day.',
        durations: { overview: 20, today: 15, upcoming: 10 },
    },
    // Switched off: shows how a seasonal campaign waits for its flag.
    seasonal: {
        enabled: false,
        sample: true,
        schedule: { startDate: '2026-12-01', endDate: '2027-01-31' },
        slides: [
            { id: 'winter-chai', template: 'special', dishId: 'special-chai', badge: 'Winter Favorite', duration: 10 },
        ],
    },

    // TV 6: catering and community. Wording from the website's Catering page.
    catering: {
        enabled: true,
        slides: [
            {
                id: 'catering-occasions', template: 'catering', mediaKey: 'catering-trays', duration: 12,
                eyebrow: 'Catering', headline: 'Made for Every Occasion',
                points: ['Weddings & family celebrations', 'Corporate events & office lunches', 'Community gatherings'],
                showGuestCount: true,
            },
            {
                id: 'catering-trays', template: 'catering', mediaKey: 'catering-buffet', duration: 12,
                eyebrow: 'Catering', headline: "Let's Plan Your Next Event",
                points: ['Family trays & party platters', 'Large event catering', 'Customized menus & packages'],
            },
        ],
    },
    community: {
        enabled: true,
        slides: [
            {
                id: 'community', template: 'dish-showcase', mediaKey: 'community', duration: 10,
                eyebrow: 'Our Community', title: 'Proudly Serving Our Community',
                tagline: 'Family gatherings, community celebrations, and events across Murphy, Plano, and North Texas.',
            },
        ],
    },
    brand: {
        enabled: true,
        slides: [{ id: 'brand', template: 'brand', duration: 8 }],
    },

    // TV 7: no dates or timers. Set `enabled: false` when the celebration is
    // over; TV 7 then plays the signature dishes (its fallback).
    'opening-celebration': {
        enabled: true,
        // One slide per photo; the rest of the list shows on every slide.
        slides: OPENING_CELEBRATION.photoDishIds.map((dishId) => ({ ...OPENING_CELEBRATION, id: `opening-${dishId}`, dishId })),
    },
};
