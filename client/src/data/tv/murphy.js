// TV screens at 5Spice Kitchen — Murphy, one entry per TV.
// TV 1 is at /tv/murphy/1, TV 2 at /tv/murphy/2, and so on. To add a TV, add
// the next number here.
//
// Each screen has a `type`:
//
//   'menu'      Text-only menu board (large type, two columns).
//               columns: two lists of sections. A section is either
//                 { category: 'Biriyani & Rice Dishes', group: 'Chicken' }
//               which lists that part of the Murphy menu (menus/murphy.js),
//               so new dishes appear automatically, or
//                 { title: 'Our Favorites', itemIds: ['beef-kachchi', ...] }
//               Optional `title` renames a section. Dishes that don't fit
//               are left out whole (never cut in half).
//
//   'promo'     Marketing slides (photos, videos, specials).
//               campaigns: campaign ids from promotions.js, played in order.
//               fallback: optional campaign ids played when none of
//               `campaigns` is live (e.g. outside every meal window).
//               With nothing live at all, a 5Spice brand slide shows.
//
// Dish names and prices come from menus/shared-items.js. Menu boards show
// names and prices only; descriptions are on the website menu.
// Prices stay hidden until a dish has one. Menu TVs list only dishes on the
// restaurant menu (menus/murphy.js), never catering-only ones (catering.js).
export const murphyTvScreens = {
    1: {
        type: 'menu',
        title: 'Rice, Biriyani & Curries',
        columns: [
            [{ category: 'Rice & Biriyani' }],
            [{ category: 'Curries' }],
        ],
    },
    2: {
        type: 'menu',
        title: 'Breakfast, Bhartas & Desserts',
        columns: [
            [{ category: 'Breakfast' }],
            // Desserts moved here from TV 3 so neither screen is crowded
            // (owners, 2026-12-30). Listed by name: Rosh Malai is on the
            // website menu but not the TVs (owners, 2026-12-27).
            [
                { category: 'Traditional Bharta' },
                { title: 'Desserts', itemIds: ['firni', 'balushahi', 'gulab-jamun'] },
            ],
        ],
    },
    3: {
        type: 'menu',
        title: 'Street Food & Drinks',
        // Street Food runs on into the right column above Drinks, so both
        // columns are about the same length: every dish fits (Jhal Muri was
        // cut off before) and the text is larger. Move the split (9) if the
        // street food list changes.
        columns: [
            [{ category: 'Street Food & Snacks', slice: [0, 9] }],
            // Listed by name: Mango Lassi is on the website menu but not on
            // this TV (owners, 2026-12-27). A new drink needs adding here.
            [
                { category: 'Street Food & Snacks', slice: [9], continued: true },
                { title: 'Drinks & Beverages', itemIds: ['special-chai', 'borhani', 'soda', 'bottled-soda-large', 'bottled-soda-small', 'water', 'sparkling-water'] },
            ],
        ],
    },
    4: {
        type: 'promo',
        title: 'Signature Dishes',
        campaigns: ['signature-dishes'],
    },
    5: {
        type: 'promo',
        title: 'Weekly & Daily Specials',
        // The day's specials from menus/murphy-specials.js (see promotions.js).
        campaigns: ['weekly-specials'],
    },
    6: {
        type: 'promo',
        title: 'Catering, Community & Promotions',
        campaigns: ['catering', 'community', 'brand'],
    },
    7: {
        type: 'promo',
        title: 'Soft & Grand Opening Celebration',
        campaigns: ['opening-celebration'],
        fallback: ['signature-dishes'],
    },
};
