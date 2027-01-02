// 5Spice's own food photos for the website. Real photos only: never stock or
// AI images (owners). The TVs keep their own files in public/tv-media/.
//
// Files live in client/public/images/ as WebP, cropped 4:3 from the
// originals in public/tv-media/ and public/og/, in one or two widths
// (600 px, plus 840 or 1200 px when the original is big enough).
// To add a dish photo: save <dish-id>-600.webp (and a larger width if you
// have one) in public/images/dishes/, then add a line below with the widths.
// Any dish without a line here simply shows no photo.

const photo = (base, widths) => ({
    src: `${base}-${widths[0]}.webp`,
    srcSet: widths.map((width) => `${base}-${width}.webp ${width}w`).join(', '),
    width: widths[widths.length - 1],
    height: Math.round((widths[widths.length - 1] * 3) / 4),
});

// Keyed by dish id (menus/shared-items.js), so names and prices always come
// from the menu.
export const DISH_PHOTOS = {
    // Tehari, Fuchka, and Piaju: 5Spice's own photos, 2027-01-01.
    'beef-tehari': photo('/images/dishes/beef-tehari-2', [600, 840]),
    'mutton-kachchi': photo('/images/dishes/mutton-kachchi', [600, 1200]),
    'chicken-roast': photo('/images/dishes/chicken-roast', [600, 840]),
    'mutton-haji-biryani': photo('/images/dishes/mutton-haji-biryani', [600, 1200]),
    'morog-polao': photo('/images/dishes/morog-polao', [600]),
    'shorshe-ilish': photo('/images/dishes/shorshe-ilish', [600]),
    'chicken-makbus': photo('/images/dishes/chicken-makbus', [600]),
    'bhuna-khichuri': photo('/images/dishes/bhuna-khichuri', [600]),
    fuchka: photo('/images/dishes/fuchka', [600, 1200]),
    piaju: photo('/images/dishes/piaju', [600, 1200]),
};

export const getDishPhoto = (dishId) => DISH_PHOTOS[dishId] ?? null;

// Signature dishes shown with photos on the homepage and Kitchen page, in
// order (owner-approved names come from the menu). Only dishes with a photo
// and on the location's menu are shown.
export const SIGNATURE_DISH_IDS = ['beef-tehari', 'mutton-kachchi', 'chicken-roast', 'mutton-haji-biryani', 'morog-polao'];

// Homepage hero: 5Spice's own Dhakai Kacchi Biriyani (16:9).
export const HERO_PHOTO = {
    src: '/images/hero/kacchi-1920.webp',
    srcSet: '/images/hero/kacchi-960.webp 960w, /images/hero/kacchi-1920.webp 1920w',
    width: 1920,
    height: 1080,
    alt: 'Dhakai Kacchi Biriyani with fried onions, from 5Spice Kitchen',
};

// Catering: trays of Nawabi Beef Tehari packed for an event.
export const CATERING_PHOTO = {
    ...photo('/images/dishes/catering-trays', [600, 840]),
    alt: 'Trays of Nawabi Beef Tehari packed for a 5Spice catering order',
};
