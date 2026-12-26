import { getDefaultLocation } from '../data/locations';

// Two modes: 'coming_soon' shows only the landing page; 'live' (or anything
// else, including unset) shows the full site.
export const SITE_MODE = import.meta.env.VITE_APP_SITE_MODE === 'coming_soon' ? 'coming_soon' : 'live';

export const isComingSoonMode = SITE_MODE === 'coming_soon';

export const LOGOS = {
    square: '/brand-logo-square.png',
    // Display copy of brand-logo-wide.png: same artwork, resized to 800px wide
    // and saved as WebP (about 8x smaller) for the header, footer, and
    // landing page. Regenerate it from the PNG if the logo ever changes.
    wide: '/brand-logo-wide.webp',
    wideWidth: 800,
    wideHeight: 288,
};

export const SOCIAL_LINKS = {
    facebook: 'https://facebook.com/5SpiceMarket',
    facebookHandle: '@5SpiceMarket',
    instagramUrl: 'https://instagram.com/5SpiceMarket',
    instagramHandle: '@5SpiceMarket',
    email: 'info@5spicemarket.com',
};

// Dedicated inbox for catering requests (Catering page, location pages).
export const CATERING_EMAIL = 'catering@5spicemarket.com';

// Catering phone for "Call to Order" (Catering page and catering menu), e.g.
// '(972) 555-0123'. Leave '' until the official number is confirmed: the
// call button stays hidden and guests are offered email instead.
export const CATERING_PHONE = '';

// Prefilled email so customers send everything needed for a quote in one message.
const quoteEmailBody = `Hello 5Spice Catering team,

I'd like a catering quote. Here are my event details:

Name:
Phone number:
Event date and time:
Event location (city):
Number of guests:
Type of event:
Preferred dishes:
Pickup or delivery:
Anything else we should know:

Thank you!`;

export const CATERING_QUOTE_MAILTO = `mailto:${CATERING_EMAIL}?subject=${encodeURIComponent('5Spice Catering Quote Request')}&body=${encodeURIComponent(quoteEmailBody)}`;

// Brand-wide catering milestones for the homepage "Every Gathering Matters"
// section. One total for all 5Spice kitchens combined.
// Enter verified running totals only (never estimates). The site rounds down
// to a milestone (e.g. 1640 → "1,600+") and hides any metric that is null or
// below its minimum. `asOf` is for your records only; it isn't shown.
export const CATERING_STATS = {
    // Owners confirmed 2,000+ guests on 2026-12-26 (1,600+ on 2026-11-17).
    guestsServed: 2000,
    eventsCompleted: null,
    asOf: '2026-12-26',
};

// Shown wherever a location's phone number would appear while it has none.
export const PHONE_TO_BE_UPDATED = 'Phone: to be updated';

// CONTACT describes the primary/default visible location (the first entry in
// /src/data/locations), so this file stays a single source of truth.
const primaryLocation = getDefaultLocation();

export const CONTACT = primaryLocation
    ? {
        city: `${primaryLocation.address.city}, ${primaryLocation.address.stateName}`,
        shortCity: `${primaryLocation.address.city}, ${primaryLocation.address.state}`,
        streetAddress: primaryLocation.address.street,
        postalAddress: primaryLocation.address.full,
        website: '5spicemarket.com',
        email: primaryLocation.email || SOCIAL_LINKS.email,
        phoneLabel: primaryLocation.phone || PHONE_TO_BE_UPDATED,
        mapsUrl: primaryLocation.googleMapsUrl,
    }
    : {
        city: '',
        shortCity: '',
        streetAddress: '',
        postalAddress: '',
        website: '5spicemarket.com',
        email: SOCIAL_LINKS.email,
        phoneLabel: PHONE_TO_BE_UPDATED,
        mapsUrl: '',
    };

export const ORDER_PLATFORMS = [
    {
        name: 'Toast',
        label: 'Order on Toast',
        url: '',
        description: 'Order restaurant favorites for pickup through our Toast storefront.',
    },
    {
        name: 'Uber Eats',
        label: 'Order on Uber Eats',
        url: '',
        description: 'Get 5Spice Kitchen meals delivered through Uber Eats.',
    },
    {
        name: 'DoorDash',
        label: 'Order on DoorDash',
        url: '',
        description: 'Get 5Spice Kitchen meals delivered through DoorDash.',
    },
    {
        name: 'Instacart',
        label: 'Shop on Instacart',
        url: '',
        description: 'Shop 5Spice Market groceries for delivery through Instacart.',
    },
];

export const MARKET_DEPARTMENTS = [
    {
        title: 'Premium Zabiha Halal Meat',
        text: 'Fresh cuts selected for everyday cooking, family meals, and special gatherings.',
        items: ['Chicken, beef, goat, and lamb', 'Family-pack cuts', 'Grill-ready selections'],
    },
    {
        title: 'Fresh Fish & Seafood',
        text: 'Whole fish and seafood essentials for South Asian, Middle Eastern, and family-style cooking.',
        items: ['Whole fish', 'Seafood staples', 'Curry-ready favorites'],
    },
    {
        title: 'Farm-Fresh Produce',
        text: 'Vegetables, herbs, fruits, and seasonal produce for the recipes your family makes at home.',
        items: ['Fresh vegetables', 'Herbs and chilies', 'Seasonal fruit'],
    },
    {
        title: 'Rice, Spices & Pantry',
        text: 'Basmati rice, spice blends, lentils, oils, snacks, frozen items, and specialty groceries.',
        items: ['Rice and lentils', 'Spices and oils', 'Snacks and pantry staples'],
    },
    {
        title: 'Frozen Favorites',
        text: 'Frozen snacks, breads, vegetables, ready-to-cook items, and family freezer staples.',
        items: ['Frozen snacks', 'Breads and paratha', 'Ready-to-cook staples'],
    },
    {
        title: 'Sweets & Snacks',
        text: 'Sweet treats, savory snacks, tea-time favorites, and small bites for family visits.',
        items: ['Traditional sweets', 'Savory snacks', 'Tea-time favorites'],
    },
];

export const MENU_HIGHLIGHTS = [
    {
        category: 'Rice & Biriyani',
        title: 'Biriyani, Tehari & Pulao',
        text: 'Chicken Biriyani and Nawabi Beef Tehari every day, plus weekly specials like Dhakai Kacchi Biriyani and Old Dhaka Haji Biriyani.',
    },
    {
        category: 'Curries & Bharta',
        title: 'Curries & Traditional Bharta',
        text: 'Home-style chicken, beef, and fish curries, traditional bharta, and weekly specials like Bengali Wedding Chicken Roast.',
    },
    {
        category: 'Street Food, Breakfast & Drinks',
        title: 'Street Food & Teatime Favorites',
        text: 'Fuchka, chotpoti, jhal muri, and haleem, porota breakfasts, and Royal Bengal Chai, borhani, or lassi.',
    },
];

export const OFFERINGS = [
    {
        title: 'Premium Halal Market',
        shortTitle: 'Halal Market',
        text: 'Coming to Plano in mid 2027: Zabiha halal meat, fresh seafood, farm-fresh produce, and specialty groceries under one roof.',
    },
    {
        title: 'Authentic Bangladeshi Kitchen',
        shortTitle: 'Restaurant',
        text: 'Biriyani, kacchi, curries, and the family favorites you grew up with. Catering is available for your events.',
    },
    {
        title: 'Serving the DFW Community',
        shortTitle: 'DFW Community',
        text: 'Rooted in Bangladeshi tradition and proud to welcome Pakistani, Indian, Middle Eastern, and all DFW families.',
    },
];
