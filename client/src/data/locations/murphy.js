// 5Spice Kitchen — Murphy
//
// Landlord written approval for the "5Spice Kitchen" name was confirmed by
// the owners on 2026-10-13, so this location is publicly visible.
// Murphy is open (owners, 2026-12-26): Soft Opening December 28–31, Grand
// Opening January 2, with dine-in and take-out on from the start.

export const murphy = {
    slug: 'murphy',
    displayName: '5Spice Kitchen',
    shortName: 'Murphy',
    type: 'kitchen-only',
    // Location logo (official 5Spice Kitchen artwork), used on the in-store TV
    // menu boards. brand-logo-kitchen-square.png is the original file; the
    // .webp is the same artwork with the empty black border trimmed.
    logo: { src: '/brand-logo-kitchen.webp', width: 1083, height: 406, alt: '5Spice Kitchen' },
    status: 'open',
    // Short badge text, and the longer line used across the site. These are
    // the everyday values; `openingSchedule` below replaces them until the
    // Grand Opening ends.
    statusLabel: 'Now Open',
    openingText: 'Now Open',
    cuisineTagline: 'Authentic Halal Bangladeshi Cuisine & South Asian Favorites',
    cuisines: ['Bangladeshi', 'Indian', 'Pakistani'],
    halal: true,
    address: {
        street: '222 E FM 544, Suite 200',
        city: 'Murphy',
        state: 'TX',
        stateName: 'Texas',
        zip: '75094',
        full: '222 E FM 544, Suite 200, Murphy, TX 75094',
    },
    // Official number from the owners (2026-12-29). It feeds every call
    // button, the footer, Contact, and the location's JSON-LD `telephone`.
    // While empty, the site shows "Phone: to be updated" instead.
    phone: '(972) 244-3787',
    email: 'info@5spicemarket.com',
    // PLACEHOLDER: add real hours, e.g. { day: 'Monday', hours: '11:00 AM – 9:00 PM' }.
    // While empty, the site shows `hoursNote` instead of an hours table.
    hours: [],
    hoursNote: 'Regular hours will be posted here soon. Call us for today\'s hours, orders, and catering.',
    // Opening wording from the owners (2026-12-25). Shown until `until`
    // (9 PM on Grand Opening day), then the everyday values above take over
    // by themselves, no redeploy needed. Preview the switch with
    // ?at=2027-01-02T21:00:00-06:00 anywhere but 5spicemarket.com.
    openingSchedule: {
        until: '2027-01-02T21:00:00-06:00',
        statusLabel: 'Grand Opening Jan 2',
        openingText: 'Soft Opening Dec 28 · Grand Opening Jan 2',
        hoursNote: 'Soft Opening December 28–31 and Grand Opening Saturday, January 2: 12 PM – 9 PM (closed January 1). Regular hours from January 3 will be announced soon. Call us for orders and catering.',
    },
    // Google Business Profile.
    googleMapsUrl: 'https://maps.app.goo.gl/XP23SAEyKX7frkTPA',
    // PLACEHOLDER: confirm exact coordinates for JSON-LD geo data.
    lat: null,
    lng: null,
    flags: {
        hasMarket: false,
        hasKitchen: true,
        hasWeeklyDeals: false,
        hasCatering: true,
        hasPickup: true,
        // Published 2026-11-02 (prices still to come; see docs/NEXT-STEPS.md).
        menuPublished: true,
    },
    // Per-service status: 'open' or 'coming-soon'. Catering 'open' lists this
    // location on the Catering page and turns on its catering contact links;
    // dine-in or take-out 'open' (with status 'open') turns on ordering.
    services: {
        catering: 'open',
        dineIn: 'open',
        takeOut: 'open',
    },
    // PLACEHOLDER: add live storefront URLs as each partner integration goes live.
    orderingLinks: {
        toast: '',
        uberEats: '',
        doorDash: '',
        instacart: '',
    },
    description: 'Our Murphy kitchen brings authentic halal Bangladeshi cuisine and South Asian favorites to Murphy, Texas.',
    // Location-specific social pages (the brand pages live in config/site.js).
    socialLinks: {
        facebook: 'https://www.facebook.com/5SpiceKitchenMurphy/',
    },
    // PLACEHOLDER: replace with real Murphy photography once available.
    heroImage: '/brand-logo-wide.png',
};
