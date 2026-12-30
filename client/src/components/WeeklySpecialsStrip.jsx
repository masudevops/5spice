import { getWeekAtAGlance } from '../utils/dishes';

// The week's specials at a glance (menus/murphy-specials.js), Monday first.
const WeeklySpecialsStrip = ({ locationSlug }) => {
    const week = getWeekAtAGlance(locationSlug);
    if (week.length === 0) return null;
    return (
        <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {week.map((day) => (
                <li key={day.key} className="border border-brand-gold-deep/25 bg-ink-800 p-4">
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-gold">{day.name}</p>
                    <p className="mt-1.5 font-serif text-[0.95rem] leading-snug text-white">{day.title}</p>
                </li>
            ))}
        </ol>
    );
};

export default WeeklySpecialsStrip;
