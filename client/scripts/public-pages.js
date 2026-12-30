// Every public page with its metadata (config/pageMeta.js). Used by the
// sitemap (generate-sitemap.js) and by the build, which writes each page's
// title, description, and preview image into its own HTML (vite.config.js).
// Hidden locations, unpublished menus, and grocery pages with no market are
// left out automatically, as on the site itself.
import { getVisibleLocations, anyVisibleLocationHasFlag, hasPublicMenu } from '../src/data/locations/index.js';
import { getCateringMenu, getMenuByLocationSlug } from '../src/data/menus/index.js';
import { PAGE_META, cateringMenuMeta, locationMeta, locationMenuMeta } from '../src/config/pageMeta.js';
import { buildLocationJsonLd } from '../src/utils/locationJsonLd.js';

export const getPublicPages = () => {
    const cateringMenu = getCateringMenu();
    return [
        PAGE_META.home,
        PAGE_META.locations,
        PAGE_META.kitchen,
        PAGE_META.catering,
        ...(cateringMenu ? [cateringMenuMeta(cateringMenu)] : []),
        PAGE_META.pickup,
        PAGE_META.about,
        PAGE_META.contact,
        ...(anyVisibleLocationHasFlag('hasMarket') ? [PAGE_META.market] : []),
        ...(anyVisibleLocationHasFlag('hasWeeklyDeals') ? [PAGE_META.sales] : []),
        ...getVisibleLocations().flatMap((location) => [
            // jsonLd is written into the page's HTML at build time (vite.config.js).
            { ...locationMeta(location), jsonLd: buildLocationJsonLd(location) },
            ...(hasPublicMenu(location) ? [locationMenuMeta(location, getMenuByLocationSlug(location.slug))] : []),
        ]),
    ];
};
