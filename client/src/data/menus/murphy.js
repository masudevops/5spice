// Restaurant menu for 5Spice Kitchen — Murphy (updated 2026-12-02; final
// opening prices and items from the owners' menu sheet, 2026-12-27).
// Items referenced by id come from shared-items.js; add a `items: [...]`
// array alongside `itemIds` on any category to include location-only dishes.
// A category can be split into smaller headed groups (e.g. Chicken, Beef) with
// `groups: [{ name, itemIds }]` instead of `itemIds`.
// Weekly specials (one per day, rainy day, sold out): murphy-specials.js.
export const murphyMenu = {
    locationSlug: 'murphy',
    halalStatement: 'Every dish on this menu is 100% zabiha halal.',
    // Murphy's names for shared dishes, on its restaurant menu, weekly
    // specials, and TVs only: the catering menu and Plano keep the names in
    // shared-items.js. Any dish field can be changed here (name, price, …).
    // The signature names are owner-approved (2026-12-02): keep their exact
    // spelling. (Shahi Morog Pulao is named in shared-items.js: every menu
    // uses that name.)
    itemOverrides: {
        'chicken-roast': { name: 'Bengali Wedding Chicken Roast', aliases: ['royal bengal chicken roast', 'roast'] },
        'beef-kala-bhuna': { name: 'Chatgaiya Beef Kala Bhuna', aliases: ['chittagong', 'chatgaiyya', 'kala bhuna'] },
        // Borhani & fried eggs: owners' opening flyer, 2026-12-29.
        'mutton-kachchi': { name: 'Dhakai Kacchi Biriyani', description: 'Mutton and rice layered and slow-cooked. Comes with Borhani.', aliases: ['kachchi', 'kacchi', 'mutton', 'goat', 'borhani'] },
        'mutton-haji-biryani': { name: 'Old Dhaka Haji Biriyani', aliases: ['haji', 'mutton', 'goat'] },
        'basmati-rice': { name: 'Plain Basmati Rice' },
        'plain-polao': { name: 'Plain Pulao', aliases: ['polao', 'pilaf'] },
        dal: { name: 'Plain Dal' },
        'paratha-roti': { name: 'Porota / Roti' },
        'dim-bhaji': { name: 'Egg Omelette', aliases: ['dim bhaji', 'egg', 'omelet'] },
        firni: { name: 'Firni' },
    },
    categories: [
        { name: 'Rice & Biriyani', itemIds: ['chicken-biryani', 'beef-tehari', 'basmati-rice', 'plain-polao'] },
        { name: 'Curries', itemIds: ['chicken-curry', 'beef-curry', 'fish-curry', 'mixed-vegetables', 'dal', 'fish-fry'] },
        { name: 'Breakfast', itemIds: ['paratha-roti', 'dim-bhaji', 'aloo-bhaji', 'mixed-vegetables', 'dal-gosht', 'beef-paya', 'halwa'] },
        { name: 'Traditional Bharta', itemIds: ['aloo-bharta', 'dal-bharta', 'begun-bharta', 'shutki-bharta'] },
        { name: 'Street Food & Snacks', itemIds: ['fuchka', 'chicken-samusa', 'vegetable-samusa', 'chotpoti', 'mughlai-porota', 'haleem', 'piaju', 'chola', 'chicken-lollipop', 'shami-kabab', 'jhal-muri'] },
        { name: 'Desserts', itemIds: ['firni', 'rosh-malai', 'balushahi', 'gulab-jamun'] },
        { name: 'Drinks & Beverages', itemIds: ['special-chai', 'mango-lassi', 'borhani', 'soda', 'bottled-soda-large', 'bottled-soda-small', 'water', 'sparkling-water'] },
    ],
};
