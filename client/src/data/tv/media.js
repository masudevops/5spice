// Photos and videos for the promo TVs (4–6), kept apart from the menu (names,
// descriptions, prices) and from the slide layouts, so dishes can later come
// from Toast POS while your team keeps managing media here.
//
// Every slide has a media key: its `mediaKey`, else its `dishId` (a dish id
// from menus/shared-items.js). A slide's own `media` (promotions.js) wins
// over both lists below.
//   type      'video' (MP4), 'image' (JPG, WebP), or 'gif'
//   src       a file in client/public/tv-media/, e.g. '/tv-media/kacchi.mp4'
//   fallback  optional photo, shown if the video can't play
// A key with no entry (or whose files fail to load) shows a plain dark
// background behind the text. When you replace a file, give it a new name
// (kacchi-2.mp4) so the TVs pick it up right away.
// Video size and format: see docs/TV-MENU-BOARDS.md.

// 5Spice's OWN photos and videos. These show everywhere, live TVs included.
// Examples:
//   'beef-kachchi': { type: 'video', src: '/tv-media/kacchi.mp4', fallback: '/tv-media/kacchi.jpg' },
//   'catering-trays': { type: 'image', src: '/tv-media/catering-trays.webp' },
export const TV_MEDIA = {
    'chicken-roast': { type: 'image', src: '/tv-media/chicken-roast.jpg' },
    'beef-tehari': { type: 'image', src: '/tv-media/beef-tehari.jpg' },
    // Weekly specials (TV 4, TV 5), photos provided by the IT & Systems lead
    // 2026-12-02. Small originals, so each is prepared as a 1920×1080 frame
    // with the photo on the right fading into the dark background.
    'shorshe-ilish': { type: 'image', src: '/tv-media/shorshe-ilish.jpg' },
    'chicken-makbus': { type: 'image', src: '/tv-media/chicken-makbus.jpg' },
    'bhuna-khichuri': { type: 'image', src: '/tv-media/bhuna-khichuri.jpg' },
    'mutton-haji-biryani': { type: 'image', src: '/tv-media/haji-biriyani.jpg' },
    'morog-polao': { type: 'image', src: '/tv-media/morog-pulao.jpg' },
};

// STOCK PHOTOS: temporary, NOT photos of 5Spice's dishes. They show on the
// live TVs too (owner's decision, 2026-11-19) until 5Spice's own photos
// replace them; previews tag them "Stock photo". A key in TV_MEDIA above
// always wins. Files in client/public/tv-media/stock/ (1920×1080, the
// food placed right of center, dark fill on the left under the text), one
// line each with its source and license. Pexels License, Unsplash License,
// and CC0 (WordPress Photo Directory) all allow free use with no credit
// required. To replace
// one with your own photo or video, see docs/TV-MENU-BOARDS.md, then delete
// its line here and its file.
// A new stock photo the owners haven't approved yet gets
// stock('file.jpg', { previewOnly: true }): it shows on previews only, and the
// live TVs show the plain dark background until it's approved (then remove
// the option).
export const stock = (file, { previewOnly = false } = {}) => ({ type: 'image', src: `/tv-media/stock/${file}`, stock: true, previewOnly });

export const STOCK_MEDIA = {
    // TV 4 (signature dishes) and TV 5 (Thursday and Friday specials)
    'mutton-kachchi': stock('mutton-kacchi.jpg'), // wordpress.org/photos/photo/816692d387, Shariful Islam, CC0
    'beef-kala-bhuna': stock('beef-kala-bhuna.jpg'), // unsplash.com/photos/7-TOCB28rms, Daily Slowdown, Unsplash License
    fuchka: stock('fuchka.jpg'), // pexels.com/photo/34356404, Fahim Shizan, Pexels License
    'special-chai': stock('royal-bengal-chai.jpg'), // wordpress.org/photos/photo/2566aeb20b, ritika000, CC0
    // TV 6 (catering and community)
    'catering-trays': stock('catering-chafing-dishes.jpg'), // pexels.com/photo/18749077, micklatter, Pexels License
    'catering-buffet': stock('catering-buffet.jpg'), // pexels.com/photo/12253094, stewphotography, Pexels License
    community: stock('community-event-buffet.jpg'), // pexels.com/photo/39388375, sejio402, Pexels License
    // Not shown since the 2026-12-02 menu update (beef kacchi and TV 5's
    // breakfast / lunch / dinner slides were removed); kept for reuse.
    'beef-kachchi': stock('kacchi-biriyani.jpg'), // pexels.com/photo/29260500, Ratul CR, Pexels License
    breakfast: stock('breakfast-paratha-chai.jpg'), // pexels.com/photo/39901231, jahratreza, Pexels License
    lunch: stock('lunch-biriyani.jpg'), // pexels.com/photo/9609863, Prabal, Pexels License
    dinner: stock('dinner-curry.jpg'), // unsplash.com/photos/eEWlcfydzQ4, Sanket Shah, Unsplash License
};
