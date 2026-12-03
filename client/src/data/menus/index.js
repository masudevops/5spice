import { SHARED_ITEMS } from './shared-items.js';
import { planoMenu } from './plano.js';
import { murphyMenu } from './murphy.js';
import { cateringMenu } from './catering.js';
import { murphySpecials } from './murphy-specials.js';

const MENUS_BY_SLUG = {
    plano: planoMenu,
    murphy: murphyMenu,
};

const SPECIALS_BY_SLUG = {
    murphy: murphySpecials,
};

// A shared dish with a location's own overrides (name, …) applied.
const sharedItem = (id, overrides = {}) => (SHARED_ITEMS[id] ? { ...SHARED_ITEMS[id], ...overrides[id] } : null);

const resolveItems = ({ itemIds = [], items = [] }, overrides) => [
    ...itemIds.map((id) => sharedItem(id, overrides)).filter(Boolean),
    ...items,
];

// Resolves a menu into fully-populated categories (itemIds -> item objects),
// merging in any menu-only `items` defined inline. Every category comes back
// with `groups` (one unnamed group when the category isn't split into
// Chicken / Beef / … groups) and `items`, all of its dishes in order.
const resolveMenu = (menu) => ({
    halalStatement: menu.halalStatement,
    categories: menu.categories.map((category) => {
        const groups = category.groups
            ? category.groups.map((group) => ({ name: group.name, items: resolveItems(group, menu.itemOverrides) }))
            : [{ name: null, items: resolveItems(category, menu.itemOverrides) }];
        return {
            name: category.name,
            groups,
            items: groups.flatMap((group) => group.items),
        };
    }),
});

// A location's day-to-day restaurant menu.
export const getMenuByLocationSlug = (slug) => {
    const menu = MENUS_BY_SLUG[slug];
    if (!menu) return null;
    return { locationSlug: menu.locationSlug, ...resolveMenu(menu) };
};

// The catering menu is public when it's published (see catering.js).
export const hasPublicCateringMenu = () => Boolean(cateringMenu.published);

// One dish (name, description, price, tags) by id, or null, with the
// location's own names when a location is given. The TV screens read dishes
// only through this, so it's the one place to switch them to Toast POS data
// later.
export const getMenuItem = (id, locationSlug) => sharedItem(id, MENUS_BY_SLUG[locationSlug]?.itemOverrides);

export const WEEK_DAYS = [
    { key: 'mon', name: 'Monday' },
    { key: 'tue', name: 'Tuesday' },
    { key: 'wed', name: 'Wednesday' },
    { key: 'thu', name: 'Thursday' },
    { key: 'fri', name: 'Friday' },
    { key: 'sat', name: 'Saturday' },
    { key: 'sun', name: 'Sunday' },
];

// A location's weekly specials with dishes resolved, or null (see
// murphy-specials.js): { week: { mon: { title, dishes, mediaKey }, … },
// rainyDay: { …, dishes }, changes: [{ …, replaceDishes }] }.
export const getWeeklySpecials = (slug) => {
    const specials = SPECIALS_BY_SLUG[slug];
    if (!specials) return null;
    const dishes = (ids = []) => ids.map((id) => getMenuItem(id, slug)).filter(Boolean);
    return {
        week: Object.fromEntries(Object.entries(specials.week).map(([day, entry]) => [day, { ...entry, dishes: dishes(entry.dishIds) }])),
        rainyDay: specials.rainyDay ? { ...specials.rainyDay, dishes: dishes(specials.rainyDay.dishIds) } : null,
        changes: (specials.changes ?? []).map((change) => ({ ...change, replaceDishes: change.replaceDishIds ? dishes(change.replaceDishIds) : null })),
    };
};

// The weekly specials as a menu category for the website menu: one group per
// day (Monday, Tuesday, …), each dish at its own price.
export const getWeeklySpecialsCategory = (slug) => {
    const specials = getWeeklySpecials(slug);
    if (!specials) return null;
    const groups = WEEK_DAYS
        .filter((day) => specials.week[day.key]?.dishes.length)
        .map((day) => ({ name: day.name, items: specials.week[day.key].dishes }));
    return { name: 'Weekly Specials', groups, items: groups.flatMap((group) => group.items) };
};

// The catering menu: its own dishes and prices (catering.js), never the
// restaurant's. `showPrices` false hides every price.
export const getCateringMenu = () => {
    if (!hasPublicCateringMenu()) return null;
    const showPrices = cateringMenu.showPrices !== false;
    const { halalStatement, categories } = resolveMenu(cateringMenu);
    return {
        halalStatement,
        showPrices,
        priceNote: showPrices ? cateringMenu.priceNote : null,
        categories: categories.map((category) => ({
            ...category,
            items: showPrices ? category.items : category.items.map((item) => ({ ...item, price: null })),
        })),
    };
};
