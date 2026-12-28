// Catering menu (5Spice Catering, /catering/menu), owner-final 2026-12-03.
//
// Completely separate from the restaurant menus (murphy.js / plano.js), the
// weekly specials, and the TVs: catering dishes, names, and prices live only
// here, so a restaurant change never reaches catering, or the other way round.
//
//   published    false hides the catering menu page and its links
//   showPrices   false hides every price and asks guests to contact the
//                catering team for pricing instead
//   priceNote    shown below the menu while prices show
//
// Each dish: id (unique, lowercase-with-dashes), name, price, and optional
// note (portion size, shown under the name). price is either
//   { fullTray: 220, halfTray: 135 }    tray prices (either may be left out)
//   { each: 2, unit: 'piece' }          one price per piece, cup, …
export const cateringMenu = {
    published: true,
    // Off since 2026-12-27 (owners): the website shows dishes only and asks
    // guests to contact the catering team for pricing. Prices stay here.
    showPrices: false,
    halalStatement: 'Every dish on this menu is 100% zabiha halal.',
    priceNote: 'All prices are per tray unless otherwise specified. Prices are subject to change. Customized catering packages are available for large orders and special occasions. Please contact our catering team to confirm pricing and availability.',
    categories: [
        {
            name: 'Breakfast Favorites',
            items: [
                { id: 'porota-luchi', name: 'Porota / Luchi', price: { each: 2, unit: 'piece' } },
                { id: 'aloo-bhaji', name: 'Aloo Bhaji', price: { fullTray: 110, halfTray: 80 } },
                { id: 'suji-halwa', name: 'Suji Halwa', price: { fullTray: 95, halfTray: 70 } },
                { id: 'dal-gosht', name: 'Dal Gosht', price: { fullTray: 175, halfTray: 130 } },
                { id: 'beef-keema-aloo', name: 'Beef Keema with Aloo', price: { fullTray: 165, halfTray: 120 } },
                { id: 'chana-dal', name: 'Chana Dal', price: { fullTray: 110, halfTray: 70 } },
                { id: 'scrambled-eggs', name: 'Scrambled Eggs', price: { fullTray: 120, halfTray: 85 } },
            ],
        },
        {
            name: 'Rice Dishes',
            items: [
                { id: 'nawabi-beef-tehari', name: 'Nawabi Beef Tehari', price: { fullTray: 220, halfTray: 135 } },
                { id: 'chicken-tehari', name: 'Chicken Tehari', price: { fullTray: 175, halfTray: 110 } },
                { id: 'plain-pulao', name: 'Plain Pulao', price: { fullTray: 65, halfTray: 50 } },
                { id: 'plain-basmati-rice', name: 'Plain Basmati Rice', price: { fullTray: 50, halfTray: 35 } },
            ],
        },
        {
            name: 'Chicken',
            items: [
                { id: 'bengali-wedding-chicken-roast', name: 'Bengali Wedding Chicken Roast', price: { each: 6, unit: 'piece' } },
                { id: 'chicken-tenders', name: 'Chicken Tenders', price: { each: 2, unit: 'piece' } },
                { id: 'chicken-curry', name: 'Chicken Curry', note: 'Full tray: 15 lbs', price: { fullTray: 175, halfTray: 135 } },
            ],
        },
        {
            name: 'Beef Specialties',
            items: [
                { id: 'beef-rezala', name: 'Beef Rezala', price: { fullTray: 230, halfTray: 140 } },
                { id: 'beef-curry', name: 'Beef Curry', note: 'Full tray: 15 lbs', price: { fullTray: 220, halfTray: 175 } },
            ],
        },
        {
            name: 'Fish & Eggs',
            items: [
                { id: 'rui-fish-curry', name: 'Rui Fish Curry', note: 'Full tray: 15 pieces', price: { fullTray: 150, halfTray: 100 } },
                { id: 'egg-curry', name: 'Egg Curry', price: { fullTray: 120, halfTray: 100 } },
            ],
        },
        {
            name: 'Sides & Desserts',
            items: [
                { id: 'mixed-vegetables', name: 'Mixed Vegetables', price: { fullTray: 120, halfTray: 95 } },
                { id: 'fresh-salad', name: 'Fresh Salad', price: { fullTray: 45, halfTray: 30 } },
                { id: 'mosur-dal', name: 'Mosur Dal (Red Lentils)', price: { fullTray: 65, halfTray: 45 } },
                { id: 'shahi-firni', name: 'Shahi Firni', price: { fullTray: 150, halfTray: 100 } },
                { id: 'shahi-firni-cup', name: 'Shahi Firni (Individual Cup)', price: { each: 3.5, unit: 'cup' } },
                { id: 'zarda', name: 'Zarda', price: { fullTray: 220, halfTray: 185 } },
                { id: 'samosa', name: 'Samosa', price: { each: 2, unit: 'piece' } },
            ],
        },
    ],
};
