import { getLocationBySlug } from '../locations/index.js';
import { getMenuByLocationSlug, getMenuItem, getWeeklySpecials } from '../menus/index.js';
import { STOCK_MEDIA, TV_MEDIA } from './media.js';
import { murphyTvScreens } from './murphy.js';
import { PROMO_CAMPAIGNS } from './promotions.js';

const TV_BY_LOCATION = {
    murphy: { screens: murphyTvScreens },
};

// A TV screen ready to render, or null if it isn't set up. Always has
// { location, type, title, preview }, plus by type (see tv/murphy.js):
//   menu      columns: [[{ title, items }]] (title null: continues the
//             list before it, so no heading)
//   promo     campaigns, fallback: [{ enabled, schedule, slides: [{ ..., dish, dishes, media }] }]
// Unknown dish ids are skipped so a typo can't break a board. `preview`
// (layout previews only) includes `sample` campaigns; the live TVs don't.
// STOCK_MEDIA photos show everywhere until 5Spice's own replace them, except
// ones marked `previewOnly` (not yet approved), which only previews show.
export const getTvScreen = (locationSlug, screenNumber, { preview = false } = {}) => {
    const location = getLocationBySlug(locationSlug);
    const tv = TV_BY_LOCATION[locationSlug];
    const screen = tv?.screens[screenNumber];
    if (!location || !screen) return null;

    const dish = (id) => getMenuItem(id, locationSlug);
    const dishes = (ids) => ids.map(dish).filter(Boolean);
    const base = { location, type: screen.type, title: screen.title, preview };

    // Restaurant menu only: catering-only dishes never reach a TV menu board.
    const menu = getMenuByLocationSlug(locationSlug);
    const onMenu = new Set(menu?.categories.flatMap((category) => category.items.map((item) => item.id)));

    if (screen.type === 'menu') {
        const sectionIds = (section) => {
            if (section.itemIds) return section.itemIds.filter((id) => onMenu.has(id));
            const category = menu?.categories.find((entry) => entry.name === section.category);
            const source = section.group ? category?.groups.find((group) => group.name === section.group) : category;
            const ids = source?.items.map((item) => item.id) ?? [];
            return section.slice ? ids.slice(...section.slice) : ids;
        };
        return {
            ...base,
            columns: screen.columns.map((sections) => sections.map((section) => ({
                // A `continued` section carries on the list above it with no heading.
                title: section.continued ? null : section.title ?? section.group ?? section.category,
                items: dishes(sectionIds(section)),
            }))),
        };
    }

    if (screen.type === 'promo') {
        const mediaFor = (key) => {
            const found = TV_MEDIA[key] ?? STOCK_MEDIA[key] ?? null;
            return found?.previewOnly && !preview ? null : found;
        };
        const media = (slide) => slide.media ?? mediaFor(slide.mediaKey ?? slide.dishId);
        // Weekly specials (TV 5's loop, TV 4's "Every Wednesday" lines).
        const specials = getWeeklySpecials(locationSlug);
        const specialsMedia = () => {
            const keys = [
                ...Object.values(specials?.week ?? {}).map((day) => day.mediaKey),
                specials?.rainyDay?.mediaKey,
                ...(specials?.changes ?? []).map((change) => change.mediaKey),
            ].filter(Boolean);
            return Object.fromEntries(keys.map((key) => [key, mediaFor(key)]));
        };
        // Meals for a 'meals-summary' slide: each meal campaign's label, hours,
        // headline, and dishes (from its first slide).
        const meals = (ids) => ids
            .map((id) => PROMO_CAMPAIGNS[id])
            .filter((campaign) => campaign?.servingHours && (preview || !campaign.sample))
            .map((campaign) => {
                const first = campaign.slides[0] ?? {};
                return {
                    label: campaign.label,
                    enabled: campaign.enabled,
                    schedule: campaign.schedule,
                    servingHours: campaign.servingHours,
                    headline: first.headline ?? (first.dishId ? dish(first.dishId)?.name : null),
                    dishes: dishes(first.dishIds ?? []).slice(0, 3),
                };
            });
        const campaigns = (ids = []) => ids
            .map((id) => PROMO_CAMPAIGNS[id])
            .filter((campaign) => campaign && (preview || !campaign.sample))
            .map((campaign) => ({
                ...campaign,
                ...(campaign.weeklySpecials ? { specials, media: specialsMedia() } : {}),
                slides: (campaign.slides ?? [])
                    .filter((slide) => preview || !slide.sample)
                    .map((slide) => ({
                        ...slide,
                        servingHours: slide.servingHours ?? campaign.servingHours ?? null,
                        meals: slide.meals ? meals(slide.meals) : [],
                        sample: Boolean(campaign.sample || slide.sample),
                        dish: slide.dishId ? dish(slide.dishId) : null,
                        dishes: slide.dishIds ? dishes(slide.dishIds) : [],
                        moreDishes: slide.moreDishIds ? dishes(slide.moreDishIds) : [],
                        endDate: slide.schedule?.endDate ?? campaign.schedule?.endDate ?? null,
                        media: media(slide),
                        weekly: slide.dishId && specials ? { specials, regularIds: onMenu } : null,
                    })),
            }));
        return { ...base, campaigns: campaigns(screen.campaigns), fallback: campaigns(screen.fallback) };
    }

    return null;
};
