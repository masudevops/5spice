// Each page's title, description, and link-preview image, kept in one place.
// The pages use it for the browser tab (useDocumentHead), and the build writes
// it into each page's own HTML (vite.config.js), because link previews
// (iMessage, WhatsApp, Facebook, Slack) don't run JavaScript and would
// otherwise show the homepage for every link.
//
//   image   a 1200×630 photo in client/public/og/ (5Spice's own photos only);
//           pages without one use the logo preview (og-preview.png)
import { getLocationLabel } from '../data/locations/index.js';
import { MURPHY_GRAND_OPENING } from '../data/campaigns.js';
import { getCampaignPhase } from '../utils/campaign.js';

export const SITE_URL = 'https://5spicemarket.com';
export const DEFAULT_SHARE_IMAGE = '/og-preview.png';

// Homepage: the opening campaign's description while its countdown band
// shows (data/campaigns.js), the everyday one after. The homepage switches by
// itself; the built HTML picks whichever applies at build time.
export const getHomeMeta = ({ campaignActive }) => ({
    path: '/',
    title: '5Spice Market & Kitchen | Halal Grocery & Authentic Bangladeshi Cuisine in DFW',
    description: campaignActive
        ? MURPHY_GRAND_OPENING.seoDescription
        : 'Authentic halal Bangladeshi cuisine and catering from 5Spice Kitchen in Murphy, TX. 5Spice Market & Kitchen, a premium halal grocery and restaurant, is coming to Plano in mid 2027.',
});

export const PAGE_META = {
    home: getHomeMeta({ campaignActive: getCampaignPhase(MURPHY_GRAND_OPENING) !== null }),
    locations: {
        path: '/locations',
        title: '5Spice Locations | Halal Bangladeshi Restaurants & Market in Texas',
        description: '5Spice Kitchen serves halal Bangladeshi cuisine in Murphy, TX. 5Spice Market & Kitchen, a halal grocery and restaurant, opens in Plano in mid 2027.',
    },
    kitchen: {
        path: '/kitchen',
        title: 'Halal Bangladeshi Kitchen & Catering in Murphy, TX | 5Spice Kitchen',
        description: 'Authentic halal Bangladeshi cuisine alongside Indian and Pakistani favorites from 5Spice Kitchen in Murphy, TX. Dine-in, take-out, and catering available for your events.',
        image: '/og/kitchen.jpg', // Bengali Wedding Chicken Roast
    },
    catering: {
        path: '/catering',
        title: 'Halal Bangladeshi Catering in Murphy & Plano, TX | 5Spice Kitchen',
        description: 'Authentic halal Bangladeshi and South Asian catering for weddings, family celebrations, corporate events, and community gatherings in Murphy, Plano, and across DFW.',
        image: '/og/catering.jpg', // Nawabi Beef Tehari trays
    },
    market: {
        path: '/market',
        title: 'Halal Grocery Market in Plano, TX | 5Spice Market & Kitchen',
        description: 'Zabiha halal meat, fresh seafood, farm-fresh produce, and specialty South Asian groceries. 5Spice Market & Kitchen opens at 245 Shiloh Rd, Plano in mid 2027.',
    },
    sales: {
        path: '/sales',
        title: 'Weekly Deals | 5Spice Market & Kitchen – Plano',
        description: 'Weekly halal grocery deals from 5Spice Market & Kitchen in Plano, TX begin when the market opens in mid 2027.',
    },
    pickup: {
        path: '/pickup',
        title: 'Order Online | 5Spice Kitchen – Murphy & 5Spice Market – Plano',
        description: 'Ordering options for 5Spice. Dine-in and take-out at 5Spice Kitchen in Murphy, TX, and Plano ordering begins when it opens in mid 2027. Catering is available for your events.',
    },
    about: {
        path: '/about',
        title: 'Our Story | 5Spice Market & Kitchen',
        description: 'The story behind 5Spice, named after পাঁচফোড়ন (panch phoron), the Bengali five-spice blend. Halal Bangladeshi catering in Murphy, with a halal market coming to Plano.',
    },
    contact: {
        path: '/contact',
        title: 'Contact 5Spice | Murphy & Plano, TX',
        description: 'Contact 5Spice Kitchen in Murphy, TX, ask about catering, or get updates on 5Spice Market & Kitchen, opening in Plano in mid 2027.',
    },
};

// menu: getCateringMenu()
export const cateringMenuMeta = (menu) => ({
    path: '/catering/menu',
    title: `Catering Menu${menu.showPrices ? ' & Prices' : ''} | Halal Bangladeshi Catering in DFW | 5Spice`,
    description: `${menu.halalStatement} Browse the 5Spice catering menu${menu.showPrices ? ' and tray prices' : ''}: Bangladeshi favorites for weddings, family celebrations, and corporate events.`,
    image: PAGE_META.catering.image,
});

export const locationMeta = (location) => ({
    path: `/locations/${location.slug}`,
    title: location.flags.hasMarket
        ? `${getLocationLabel(location)} | Halal Grocery & Bangladeshi Restaurant in ${location.address.city}, TX`
        : `${getLocationLabel(location)} | Halal Bangladeshi Restaurant & Catering in ${location.address.city}, TX`,
    description: location.status === 'open' ? location.description : `${location.description} ${location.openingText}.`,
});

// menu: the location's restaurant menu (getMenuByLocationSlug)
export const locationMenuMeta = (location, menu) => ({
    path: `/locations/${location.slug}/menu`,
    title: `${location.displayName} Menu | Halal Bangladeshi Cuisine in ${location.address.city}, TX`,
    description: `${menu.halalStatement} Browse the full ${location.displayName} menu of Bangladeshi cuisine and South Asian favorites.`,
    image: PAGE_META.kitchen.image,
});
