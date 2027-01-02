// What Ask 5Spice can answer: the predefined questions, each answered from
// the site's own data (locations, menus, catering, campaigns), so an answer
// changes when the data does and never says anything the site doesn't.
// Answers are built when asked, so time-based content (today's special, the
// opening offer) is current.
//
// A reply is { text: string[], actions: Action[] }, where an Action is one of
//   { label, to }                   a page on this site
//   { label, href, external: true } another site (opens in a new tab)
//   { label, tel }                  a phone number (rendered as a call link)
//   { label, href }                 a mailto: link

import { CATERING_EMAIL, CATERING_PHONE, CATERING_QUOTE_MAILTO, SOCIAL_LINKS } from '../../config/site';
import { MURPHY_GRAND_OPENING } from '../../data/campaigns';
import {
    getCateringOpenLocations,
    getDefaultMenuLocation,
    getLocationLabel,
    getMarketLocations,
    getMenuLocations,
    getOpenLocations,
    getOrderingLocations,
    getUpcomingLocations,
    getVisibleLocations,
} from '../../data/locations';
import { getMenuByLocationSlug, getMenuItem, getWeeklySpecials, getWeeklySpecialsCategory, hasPublicCateringMenu, WEEK_DAYS } from '../../data/menus';
import { PROMO_CAMPAIGNS } from '../../data/tv/promotions';
import { campaignNow, getCampaignPhase } from '../../utils/campaign';
import { getCateringMetrics } from '../../utils/cateringStats';
import { getSignatureDishes } from '../../utils/dishes';
import { summarizeHours } from '../../utils/hours';

const money = (price) => `$${price.toFixed(2)}`;
const callAction = (location) => location?.phone && { label: `Call ${location.shortName}`, tel: location.phone };
const directionsAction = (location) => location.googleMapsUrl && { label: `Directions to ${location.shortName}`, href: location.googleMapsUrl, external: true };
const clean = (reply) => ({ text: reply.text.filter(Boolean), actions: reply.actions.filter(Boolean) });

// The open location people call first (Murphy today).
const mainLocation = () => getOrderingLocations()[0] ?? getOpenLocations()[0] ?? null;

// Day key ('mon', …) in Central time, the restaurants' time zone.
const todayKey = () => new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Chicago' })
    .format(campaignNow()).toLowerCase().slice(0, 3);

// Lowest and highest price on a location's menu, weekly specials included.
const menuPriceRange = (slug) => {
    const prices = [...(getMenuByLocationSlug(slug)?.categories ?? []), getWeeklySpecialsCategory(slug)]
        .filter(Boolean)
        .flatMap((category) => [...(category.items ?? []), ...(category.groups ?? []).flatMap((group) => group.items)])
        .map((item) => item.price)
        .filter((price) => typeof price === 'number');
    return prices.length ? [Math.min(...prices), Math.max(...prices)] : null;
};

// The Grand Opening offer, only while the opening campaign is running.
const openingOffer = () => {
    if (!getCampaignPhase(MURPHY_GRAND_OPENING, campaignNow())) return [];
    // The offer as the TV 7 board shows it (same data, so the two always agree).
    const campaign = PROMO_CAMPAIGNS['opening-celebration'];
    const celebration = campaign?.enabled ? campaign.slides?.[0] : null;
    const slug = mainLocation()?.slug;
    const sales = Object.entries(celebration?.salePrices ?? {})
        .map(([id, price]) => {
            const item = slug && getMenuItem(id, slug);
            return item && `${item.name} ${money(price)}${item.price != null ? ` (regular ${money(item.price)})` : ''}`;
        })
        .filter(Boolean);
    // Listed dishes with a note but no offer price, e.g. "Fuchka $6.99, 4 PM – 7 PM".
    const timed = (celebration?.dishIds ?? [])
        .filter((id) => celebration.dishNotes?.[id] && celebration.salePrices?.[id] == null)
        .map((id) => {
            const item = slug && getMenuItem(id, slug);
            if (!item) return null;
            const name = item.name.replace(/\s*\(\d+\s*pcs?\)$/i, '');
            const price = item.price != null && !celebration.hidePrices?.includes(id) ? ` ${money(item.price)}` : '';
            return `${name}${price}, ${celebration.dishNotes[id]}`;
        })
        .filter(Boolean);
    return [
        celebration?.offer && `Opening celebration at ${MURPHY_GRAND_OPENING.locationName}: ${celebration.offer} off ${celebration.offerNote.toLowerCase()} (${celebration.offerWhen}).`,
        sales.length > 0 && `${celebration.listTitle ?? 'Specials'}: ${sales.join(', ')}${timed.length ? `; ${timed.join(', ')}` : ''}.`,
        MURPHY_GRAND_OPENING.perk,
    ];
};

export const TOPICS = [
    {
        id: 'menu',
        // Strong words count three times, so "When does Plano open?" finds Plano, not hours.
        strong: ['menu', 'price', 'prices'],
        question: "What's on the menu, and what does it cost?",
        keywords: ['menu', 'price', 'prices', 'cost', 'dish', 'dishes', 'food', 'biriyani', 'biryani', 'kacchi', 'tehari', 'eat', 'expensive', 'cheap'],
        answer: () => {
            const location = getDefaultMenuLocation();
            if (!location) return { text: ['Our menu will be posted here soon.'], actions: [{ label: 'Our Kitchen', to: '/kitchen' }] };
            const range = menuPriceRange(location.slug);
            const signatures = getSignatureDishes(location.slug).filter((dish) => dish.price != null).slice(0, 3);
            return {
                text: [
                    `${getLocationLabel(location)} serves Bangladeshi favorites like biriyani, kacchi, tehari, curries, street food and chai.`,
                    range && `Menu prices run from ${money(range[0])} to ${money(range[1])}.`,
                    signatures.length > 0 && `Popular: ${signatures.map((dish) => `${dish.name} ${money(dish.price)}`).join(', ')}.`,
                ],
                actions: [{ label: 'View the full menu', to: `/locations/${location.slug}/menu` }],
            };
        },
    },
    {
        id: 'hours',
        strong: ['hours'],
        question: 'What are your hours?',
        keywords: ['hours', 'open', 'opening', 'close', 'closed', 'closing', 'time', 'today', 'when'],
        answer: () => {
            const open = getOpenLocations();
            if (open.length === 0) return { text: ['Opening hours will be posted here once we open.'], actions: [{ label: 'Our locations', to: '/locations' }] };
            return {
                text: open.map((location) => (location.hours.length
                    ? `${getLocationLabel(location)}: ${summarizeHours(location.hours).map((entry) => `${entry.days} ${entry.time}`).join('; ')}.`
                    : `${getLocationLabel(location)}: ${location.hoursNote}`)),
                actions: [...open.map(callAction), ...open.map((location) => ({ label: `${location.shortName} details`, to: `/locations/${location.slug}` }))],
            };
        },
    },
    {
        id: 'locations',
        strong: ['address', 'directions', 'located'],
        question: 'Where are you located?',
        keywords: ['where', 'location', 'locations', 'address', 'directions', 'map', 'murphy', 'parking', 'find', 'near'],
        answer: () => {
            const locations = getVisibleLocations();
            return {
                text: locations.map((location) => `${getLocationLabel(location)} (${location.statusLabel}): ${location.address.full}.`),
                actions: [...locations.map(directionsAction), { label: 'All locations', to: '/locations' }],
            };
        },
    },
    {
        id: 'halal',
        strong: ['halal', 'zabiha'],
        question: 'Is your food halal?',
        keywords: ['halal', 'zabiha', 'haram', 'pork', 'alcohol', 'meat'],
        answer: () => {
            const statements = getMenuLocations()
                .map((location) => getMenuByLocationSlug(location.slug)?.halalStatement && `${getLocationLabel(location)}: ${getMenuByLocationSlug(location.slug).halalStatement}`);
            const location = mainLocation();
            return {
                text: [
                    ...(statements.some(Boolean) ? statements : ['Yes. We serve 100% zabiha halal food.']),
                    location?.phone && `Questions about a dish or its ingredients? Call ${location.shortName} at ${location.phone}.`,
                ],
                actions: [callAction(location), { label: 'About 5Spice', to: '/about' }],
            };
        },
    },
    {
        id: 'ordering',
        strong: ['order', 'ordering', 'pickup', 'delivery'],
        question: 'How do I order for pickup?',
        keywords: ['order', 'ordering', 'pickup', 'pick', 'takeout', 'take-out', 'carryout', 'delivery', 'deliver', 'uber', 'doordash', 'toast', 'online'],
        answer: () => {
            const ordering = getOrderingLocations();
            if (ordering.length === 0) return { text: ['Ordering opens when our first location opens.'], actions: [{ label: 'Order Online', to: '/pickup' }] };
            const online = ordering.some((location) => ['toast', 'uberEats', 'doorDash'].some((key) => location.orderingLinks?.[key]));
            return {
                text: [
                    ...ordering.map((location) => (location.phone
                        ? `Call ${getLocationLabel(location)} at ${location.phone} to place a pickup order, or visit us for dine-in and take-out.`
                        : `Visit ${getLocationLabel(location)} for dine-in and take-out.`)),
                    online ? 'You can also order online from our partner apps.' : 'Online ordering through partner apps is coming soon.',
                ],
                actions: [...ordering.map(callAction), { label: 'Order Online', to: '/pickup' }],
            };
        },
    },
    {
        id: 'catering',
        strong: ['catering', 'cater'],
        question: 'Do you cater events?',
        keywords: ['cater', 'catering', 'event', 'events', 'party', 'wedding', 'office', 'corporate', 'tray', 'trays', 'platter', 'quote', 'gathering'],
        answer: () => {
            const locations = getCateringOpenLocations();
            if (locations.length === 0) return { text: ['Catering will be available soon.'], actions: [{ label: 'Catering', to: '/catering' }] };
            const metric = getCateringMetrics()[0];
            return {
                text: [
                    'Yes. Family trays and party platters for weddings, family celebrations, corporate events and community gatherings.',
                    metric && `${metric.value} ${metric.label.toLowerCase()} so far.`,
                    CATERING_PHONE
                        ? `Call ${CATERING_PHONE} or email ${CATERING_EMAIL} with your date, headcount and dishes for a quote.`
                        : `Email ${CATERING_EMAIL} with your date, headcount and dishes for a quote.`,
                ],
                actions: [
                    CATERING_PHONE && { label: 'Call for catering', tel: CATERING_PHONE },
                    { label: 'Request a quote', href: CATERING_QUOTE_MAILTO },
                    { label: 'Catering details', to: '/catering' },
                    hasPublicCateringMenu() && { label: 'Catering menu', to: '/catering/menu' },
                ],
            };
        },
    },
    {
        id: 'specials',
        strong: ['special', 'specials', 'deal', 'deals', 'promotion', 'promotions', 'discount'],
        question: 'Any specials or promotions?',
        keywords: ['special', 'specials', 'deal', 'deals', 'promo', 'promotion', 'promotions', 'discount', 'offer', 'free', 'sale', 'weekly', 'today'],
        answer: () => {
            const location = getDefaultMenuLocation();
            const specials = location && getWeeklySpecials(location.slug);
            const today = WEEK_DAYS.find((day) => day.key === todayKey());
            const todays = specials && today && specials.week[today.key];
            const deals = getMarketLocations().filter((market) => market.flags.hasWeeklyDeals);
            return {
                text: [
                    todays && `Today's special at ${location.shortName} (${today.name}): ${todays.title}.`,
                    specials && 'There is a different special every day of the week; see Weekly Specials on the menu.',
                    ...openingOffer(),
                    ...deals.map((market) => (market.status === 'open'
                        ? `${getLocationLabel(market)} has weekly grocery deals.`
                        : `Weekly grocery deals start at ${getLocationLabel(market)} when it opens (${market.openingText}).`)),
                ],
                actions: [
                    location && { label: 'Weekly specials', to: `/locations/${location.slug}/menu` },
                    deals.length > 0 && { label: 'Weekly Deals', to: '/sales' },
                ],
            };
        },
    },
    {
        id: 'upcoming',
        strong: ['plano', 'market', 'grocery', 'groceries'],
        question: 'When does Plano open?',
        keywords: ['plano', 'market', 'grocery', 'groceries', 'shiloh', 'new', 'coming', 'soon', 'store'],
        answer: () => {
            const upcoming = getUpcomingLocations();
            if (upcoming.length === 0) return { text: ['All our locations are open. See them all on the Locations page.'], actions: [{ label: 'All locations', to: '/locations' }] };
            return {
                text: [
                    ...upcoming.map((location) => `${getLocationLabel(location)}: ${location.openingText}, at ${location.address.full}. ${location.description}`),
                    `Follow ${SOCIAL_LINKS.instagramHandle} on Instagram for opening news.`,
                ],
                actions: [
                    ...upcoming.map((location) => ({ label: `${location.shortName} details`, to: `/locations/${location.slug}` })),
                    getMarketLocations().length > 0 && { label: 'The Market', to: '/market' },
                    { label: 'Instagram', href: SOCIAL_LINKS.instagramUrl, external: true },
                ],
            };
        },
    },
    {
        id: 'contact',
        strong: ['contact', 'email', 'phone'],
        question: 'How can I contact you?',
        keywords: ['contact', 'phone', 'call', 'number', 'email', 'reach', 'talk', 'question', 'help', 'business', 'job', 'jobs', 'hiring'],
        answer: () => {
            const withPhone = getOpenLocations().filter((location) => location.phone);
            return {
                text: [
                    ...withPhone.map((location) => `${getLocationLabel(location)}: ${location.phone} for orders, hours and catering.`),
                    `Business inquiries: ${SOCIAL_LINKS.email}.`,
                    `Catering: ${CATERING_EMAIL}.`,
                ],
                actions: [
                    ...withPhone.map(callAction),
                    { label: 'Email us', href: `mailto:${SOCIAL_LINKS.email}` },
                    { label: 'Contact page', to: '/contact' },
                ],
            };
        },
    },
];

export const getTopic = (id) => TOPICS.find((topic) => topic.id === id);

export const answerTopic = (id) => {
    const topic = getTopic(id);
    return topic ? clean(topic.answer()) : null;
};

// For a question with no match: say so plainly and point to the phone.
export const fallbackReply = () => {
    const location = mainLocation();
    return clean({
        text: [
            "Sorry, I don't have an answer for that one. Try one of the questions below.",
            location?.phone && `Or call ${location.shortName} at ${location.phone} and we'll help.`,
        ],
        actions: [callAction(location)],
    });
};
