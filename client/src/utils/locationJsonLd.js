import { getLocationLabel, hasPublicMenu } from '../data/locations/index.js';
import { getSignatureDishes } from './dishes.js';

// Structured data (schema.org) for a location page: Restaurant, plus
// GroceryStore for market locations. Used at runtime (LocationDetail) and at
// build time, when vite.config.js writes it into the page's own HTML so
// crawlers that don't run JavaScript still see it.
export const buildLocationJsonLd = (location) => {
    const address = {
        '@type': 'PostalAddress',
        streetAddress: location.address.street,
        addressLocality: location.address.city,
        addressRegion: location.address.state,
        postalCode: location.address.zip,
        addressCountry: 'US',
    };
    const geo = location.lat != null && location.lng != null
        ? { geo: { '@type': 'GeoCoordinates', latitude: location.lat, longitude: location.lng } }
        : {};
    // Only real, confirmed hours (entries containing a time) go into JSON-LD.
    const openingHoursSpecification = location.hours
        .filter((entry) => entry.hours && /\d/.test(entry.hours))
        .map((entry) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: `https://schema.org/${entry.day}`,
            description: entry.hours,
        }));

    const contact = {
        ...(location.phone ? { telephone: location.phone } : {}),
        ...(location.email ? { email: location.email } : {}),
    };

    // A photo of the location's own food, when it has one (data/photos.js).
    const photo = getSignatureDishes(location.slug)[0]?.photo;

    const restaurant = {
        '@type': 'Restaurant',
        name: getLocationLabel(location),
        description: location.status === 'open' ? location.description : `${location.description} ${location.openingText}.`,
        servesCuisine: ['Bangladeshi', 'Indian', 'Pakistani', 'Halal'],
        ...(photo ? { image: `https://5spicemarket.com${photo.src.replace(/-\d+\.webp$/, `-${photo.width}.webp`)}` } : {}),
        address,
        ...geo,
        ...contact,
        ...(location.socialLinks ? { sameAs: Object.values(location.socialLinks) } : {}),
        url: `https://5spicemarket.com/locations/${location.slug}`,
        ...(hasPublicMenu(location) ? { hasMenu: `https://5spicemarket.com/locations/${location.slug}/menu` } : {}),
        ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    };

    if (!location.flags.hasMarket) {
        return { '@context': 'https://schema.org', ...restaurant };
    }

    return {
        '@context': 'https://schema.org',
        '@graph': [
            restaurant,
            {
                '@type': 'GroceryStore',
                name: getLocationLabel(location),
                address,
                ...geo,
                ...contact,
                url: `https://5spicemarket.com/locations/${location.slug}`,
            },
        ],
    };
};
