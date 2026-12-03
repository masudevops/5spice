// Weekly specials on the TVs (TV 5's loop, TV 4's "Every Wednesday" lines),
// worked out from menus/murphy-specials.js and the day in Chicago
// (schedule.js `chicagoNow`). Pure functions, so every day can be checked
// without waiting for it.
import { WEEK_DAYS } from '../menus/index.js';

const WEEK_FROM_SUNDAY = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const DAY_NAMES = Object.fromEntries(WEEK_DAYS.map((day) => [day.key, day.name]));

export const DEFAULT_DURATIONS = { overview: 20, today: 15, upcoming: 10 };

// '2026-12-02' + 3 days → '2026-12-05'.
const addDays = (date, days) => {
    const next = new Date(`${date}T12:00:00Z`);
    next.setUTCDate(next.getUTCDate() + days);
    return next.toISOString().slice(0, 10);
};

const appliesOn = (change, date) => {
    if (change.date) return change.date === date;
    if (!change.startDate && !change.endDate) return false;
    return (!change.startDate || date >= change.startDate) && (!change.endDate || date <= change.endDate);
};

// The special on one date: { day, dayName, date, title, dishes (each with
// `status`), status, mediaKey }. `status` is 'sold-out' or 'unavailable'
// when the whole day's special is off, else null.
export const specialOn = (specials, date, day) => {
    const regular = specials.week[day];
    let title = regular?.title ?? null;
    let dishes = regular?.dishes ?? [];
    let mediaKey = regular?.mediaKey ?? null;
    let status = null;
    const dishStatus = {};
    for (const change of specials.changes.filter((entry) => appliesOn(entry, date))) {
        if (change.replaceDishes) {
            dishes = change.replaceDishes;
            title = change.title ?? dishes.map((dish) => dish.name).join(' & ');
            mediaKey = change.mediaKey ?? mediaKey;
        }
        if (change.status && change.dishIds) change.dishIds.forEach((id) => { dishStatus[id] = change.status; });
        else if (change.status) status = change.status;
    }
    const withStatus = dishes.map((dish) => ({ ...dish, status: status ?? dishStatus[dish.id] ?? null }));
    if (!status && withStatus.length && withStatus.every((dish) => dish.status)) {
        status = withStatus.every((dish) => dish.status === 'sold-out') ? 'sold-out' : 'unavailable';
    }
    return { day, dayName: DAY_NAMES[day], date, title, dishes: withStatus, status, mediaKey };
};

// Whether the Rainy Day Special is on today (its `dates`, or ?rainy=1 on a
// preview), and adds something the day's special doesn't already have.
export const rainyDayOn = (specials, today, { forceRainy = false } = {}) => {
    const rainy = specials.rainyDay;
    if (!rainy?.dishes.length) return false;
    if (!forceRainy && !rainy.dates?.includes(today.date)) return false;
    const todays = new Set(today.dishes.map((dish) => dish.id));
    return rainy.dishes.some((dish) => !todays.has(dish.id));
};

// The next seven days from `now` (today first), each with its special.
export const comingWeek = (specials, now) => {
    const start = WEEK_FROM_SUNDAY.indexOf(now.day);
    return Array.from({ length: 7 }, (_, offset) => specialOn(specials, addDays(now.date, offset), WEEK_FROM_SUNDAY[(start + offset) % 7]));
};

// "Every Wednesday" for a dish that's only a weekly special (not on the
// regular menu): { days: ['wed'], today: true when it's today's special and
// not sold out or unavailable }, or null.
export const dishAvailability = (specials, dishId, now, regularIds) => {
    if (!specials || regularIds.has(dishId)) return null;
    const days = WEEK_DAYS.map((day) => day.key).filter((day) => specials.week[day]?.dishes.some((dish) => dish.id === dishId));
    if (!days.length) return null;
    const today = specialOn(specials, now.date, now.day);
    const dish = today.dishes.find((entry) => entry.id === dishId);
    return { days, today: Boolean(dish && !dish.status) };
};

// TV 5's loop, from a campaign with `weeklySpecials` (tv/index.js resolves its
// `specials` and `media`): the weekly overview, then today's special (and the
// Rainy Day Special when it's on), then the next day's special; back to the
// overview, today's special, and the day after; and so on through the week.
// Today's special shows once per round, so most often. A day with no special
// (or one that's sold out or not available) is left out of the rotation but
// stays on the overview with its status.
export const weeklySlides = (campaign, now, { forceRainy = false } = {}) => {
    const { specials, media = {} } = campaign;
    if (!specials) return [];
    const durations = { ...DEFAULT_DURATIONS, ...campaign.durations };
    const week = comingWeek(specials, now);
    const [today, ...upcoming] = week;
    const rainy = rainyDayOn(specials, today, { forceRainy });

    const overview = {
        id: 'weekly-overview',
        template: 'weekly-overview',
        duration: durations.overview,
        title: campaign.title,
        subtitle: campaign.subtitle,
        today: today.day,
        days: WEEK_DAYS.map((day) => week.find((entry) => entry.day === day.key)),
        rainy: rainy ? specials.rainyDay : null,
    };
    const daySlide = (special, when) => ({
        id: `special-${special.day}`,
        template: 'weekly-special',
        duration: when === 'today' ? durations.today : durations.upcoming,
        when,
        special,
        media: media[special.mediaKey] ?? null,
    });
    const shows = (special) => special.dishes.length > 0 && !special.status;

    const todays = [
        ...(shows(today) ? [daySlide(today, 'today')] : []),
        ...(rainy ? [{
            id: 'rainy-day',
            template: 'weekly-special',
            duration: durations.today,
            when: 'today',
            rainy: true,
            special: { ...today, title: specials.rainyDay.dishes.map((dish) => dish.name).join(' & '), dishes: specials.rainyDay.dishes.map((dish) => ({ ...dish, status: null })) },
            badge: specials.rainyDay.title,
            tagline: specials.rainyDay.tagline,
            media: media[specials.rainyDay.mediaKey] ?? null,
        }] : []),
    ];
    const rounds = upcoming.filter(shows).map((special) => [overview, ...todays, daySlide(special, 'upcoming')]);
    return rounds.length ? rounds.flat() : [overview, ...todays];
};
