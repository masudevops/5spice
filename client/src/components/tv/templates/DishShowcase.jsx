import { WEEK_DAYS } from '../../../data/menus';
import { dishAvailability } from '../../../data/tv/weekly';
import PromoLayout from './PromoLayout';

const DAY_NAMES = Object.fromEntries(WEEK_DAYS.map((day) => [day.key, day.name]));
// Dish names show without the menu's quantity ("Fuchka (6 pcs)" shows as
// "Fuchka"), as on TV 7 (owner, 2027-01-01).
const withoutQuantity = (name) => name.replace(/\s*\(\d+\s*pcs?\)$/i, '');

// Promo template 'dish-showcase': one dish (or story) at a time over its
// full-screen photo or video, with a short label and the name. Minimal copy:
// no description or price. A dish that's only a weekly special says when:
// "Every Friday", or "Today's Special" on its day.
const DishShowcase = ({ slide, logo, location, now }) => {
    const { dish, media, eyebrow, tagline, weekly } = slide;
    const availability = weekly && dish ? dishAvailability(weekly.specials, dish.id, now, weekly.regularIds) : null;
    const title = slide.title ?? (dish?.name && withoutQuantity(dish.name));
    if (!title) return null;
    return (
        <PromoLayout media={media} logo={logo} location={location}>
            {eyebrow && <p className="font-serif text-[52px] italic text-brand-gold">{eyebrow}</p>}
            <h1 className="mt-3 font-serif text-[108px] font-bold leading-[1.04] text-white">{title}</h1>
            <span className="mt-10 block h-[6px] w-44 rounded-full bg-brand-green" aria-hidden="true" />
            {tagline && <p className="mt-8 max-w-[880px] text-[40px] leading-snug text-brand-cream/90">{tagline}</p>}
            {availability && (availability.today ? (
                <p className="mt-10 flex items-center gap-3 text-[36px] font-semibold uppercase tracking-[0.14em] text-brand-green">
                    <span className="h-4 w-4 rounded-full bg-brand-green" aria-hidden="true" />
                    Today&apos;s Special
                </p>
            ) : (
                <p className="mt-10 text-[36px] font-semibold uppercase tracking-[0.14em] text-brand-gold">
                    Every {availability.days.map((day) => DAY_NAMES[day]).join(' & ')}
                </p>
            ))}
        </PromoLayout>
    );
};

export default DishShowcase;
