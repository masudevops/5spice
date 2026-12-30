import { getMenuByLocationSlug, getMenuItem, getWeeklySpecials, WEEK_DAYS } from '../data/menus/index.js';
import { getDishPhoto, SIGNATURE_DISH_IDS } from '../data/photos.js';

// The signature dishes a location serves, with photo, menu name and price.
// A dish that's only a weekly special says on which days ("Every Friday").
// Dishes with no photo, or not served at the location, are left out.
export const getSignatureDishes = (slug) => {
    const menu = getMenuByLocationSlug(slug);
    if (!menu) return [];
    const onMenu = new Set(menu.categories.flatMap((category) => category.items.map((item) => item.id)));
    const specials = getWeeklySpecials(slug);
    return SIGNATURE_DISH_IDS.flatMap((id) => {
        const item = getMenuItem(id, slug);
        const photo = getDishPhoto(id);
        if (!item || !photo) return [];
        const days = onMenu.has(id) || !specials
            ? []
            : WEEK_DAYS.filter((day) => specials.week[day.key]?.dishes.some((dish) => dish.id === id)).map((day) => day.name);
        if (!onMenu.has(id) && days.length === 0) return [];
        return [{ ...item, photo, days }];
    });
};

// One line per day for the weekly specials strip: { key, name, title }.
export const getWeekAtAGlance = (slug) => {
    const specials = getWeeklySpecials(slug);
    if (!specials) return [];
    return WEEK_DAYS.filter((day) => specials.week[day.key]).map((day) => ({ ...day, title: specials.week[day.key].title }));
};
