import { plano } from './plano.js';
import { murphy } from './murphy.js';
import { campaignNow } from '../../utils/campaign.js';

// A location's `openingSchedule` (wording for its opening days) replaces its
// everyday statusLabel, openingText, and hoursNote until `until`. Read when
// the site loads, so a visitor sees the everyday wording on their next visit.
const withOpeningSchedule = (location) => {
    const { openingSchedule, ...rest } = location;
    if (!openingSchedule || campaignNow() >= Date.parse(openingSchedule.until)) return rest;
    const { until: _until, ...wording } = openingSchedule;
    return { ...rest, ...wording };
};

// Add a new location by creating a file next to this one (copy plano.js or
// murphy.js as a starting point) and adding it to this array.
// Order matters: the first visible location is the site-wide default (location
// switcher, Order Online, Kitchen), so the operating location goes first.
export const LOCATIONS = [murphy, plano].map(withOpeningSchedule);

export const getAllLocations = () => LOCATIONS;

export const getVisibleLocations = () => LOCATIONS.filter((location) => location.status !== 'hidden');

export const getLocationBySlug = (slug) => LOCATIONS.find((location) => location.slug === slug);

export const getVisibleLocationBySlug = (slug) => getVisibleLocations().find((location) => location.slug === slug);

export const getDefaultLocation = () => getVisibleLocations()[0] ?? null;

export const anyVisibleLocationHasFlag = (flagKey) =>
    getVisibleLocations().some((location) => Boolean(location.flags[flagKey]));

// A location's full menu page is public only when it has a kitchen AND the
// owners have turned on `flags.menuPublished`. While it's false, every
// "View Menu" link, the /locations/<slug>/menu page, the sitemap entry, and
// the JSON-LD `hasMenu` field are hidden.
export const hasPublicMenu = (location) => Boolean(location?.flags.hasKitchen && location.flags.menuPublished);

// Locations currently open to customers (status 'open').
export const getOpenLocations = () => getVisibleLocations().filter((location) => location.status === 'open');

// True when a location takes everyday restaurant orders (dine-in or
// take-out), not just catering. Drives "Order from …" buttons and the
// call-to-order prompts.
export const takesRestaurantOrders = (location) =>
    location?.status === 'open'
    && (!location.services || location.services.dineIn === 'open' || location.services.takeOut === 'open');

export const getOrderingLocations = () => getVisibleLocations().filter(takesRestaurantOrders);

// Locations announced but not yet open (status 'coming-soon').
export const getUpcomingLocations = () => getVisibleLocations().filter((location) => location.status === 'coming-soon');

// Locations currently taking catering orders (services.catering === 'open').
export const getCateringOpenLocations = () =>
    getVisibleLocations().filter((location) => location.services?.catering === 'open');

// Customer-facing name, e.g. "5Spice Kitchen – Murphy".
export const getLocationLabel = (location) => `${location.displayName} – ${location.shortName}`;

// What each location offers drives the navigation and the "where to find"
// lists, so a new location (kitchen, market, or both) needs only its data.
export const getKitchenLocations = () => getVisibleLocations().filter((location) => location.flags.hasKitchen);

export const getMarketLocations = () => getVisibleLocations().filter((location) => location.flags.hasMarket);

// Locations whose restaurant menu is public, in LOCATIONS order. The first
// is where the Menu link and /menu go; with two or more, the menu page shows
// a location switcher.
export const getMenuLocations = () => getVisibleLocations().filter(hasPublicMenu);

export const getDefaultMenuLocation = () => getMenuLocations()[0] ?? null;

// "Kitchen", "Market", or both, for badges on location cards.
export const getOfferingLabels = (location) => [
    location.flags.hasKitchen && 'Kitchen',
    location.flags.hasMarket && 'Market',
].filter(Boolean);
