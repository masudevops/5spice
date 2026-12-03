const STATUS_LABELS = { 'sold-out': 'Sold out', unavailable: 'Not available' };

// Promo template 'weekly-overview' (TV 5): all seven days and their specials
// on one screen, Monday to Sunday, today highlighted in green. A day whose
// special is sold out or not available says so; the Rainy Day Special shows
// under today when it's on.
const WeeklyOverview = ({ slide, logo, location }) => (
    <div className="flex h-full flex-col bg-ink-900 px-16 pb-12 pt-12">
        <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="mix-blend-lighten h-[88px] w-auto self-start" />
        <div className="my-auto">
            <h1 className="font-serif text-[88px] font-bold leading-[1.04] text-white">{slide.title ?? 'Weekly Specials'}</h1>
            {slide.subtitle && <p className="mt-2 font-serif text-[44px] italic text-brand-gold">{slide.subtitle}</p>}
            <ul className="mt-7 border-t border-brand-gold-deep/40">
                {slide.days.map((day) => {
                    const isToday = day.day === slide.today;
                    const soldOut = day.dishes.filter((dish) => dish.status).map((dish) => dish.name);
                    return (
                        <li
                            key={day.day}
                            className={`flex items-center gap-10 border-b border-l-[8px] border-b-brand-gold-deep/40 py-[12px] pl-8 pr-8 ${isToday ? 'border-l-brand-green bg-ink-800' : 'border-l-transparent'}`}
                        >
                            <p className={`w-[260px] shrink-0 font-serif text-[46px] font-bold leading-tight ${isToday ? 'text-brand-gold' : 'text-white'}`}>{day.dayName}</p>
                            <div className="min-w-0 flex-1">
                                <p className={`text-[40px] leading-tight ${day.status ? 'text-brand-cream/50 line-through' : 'text-white/92'}`}>{day.title ?? '—'}</p>
                                {isToday && slide.rainy && (
                                    <p className="mt-1 text-[32px] leading-tight text-brand-cream/90">
                                        <span className="font-semibold text-brand-gold">+ {slide.rainy.title}:</span> {slide.rainy.dishes.map((dish) => dish.name).join(' & ')}
                                    </p>
                                )}
                                {!day.status && soldOut.length > 0 && (
                                    <p className="mt-1 text-[28px] leading-tight text-brand-cream/70">Sold out: {soldOut.join(', ')}</p>
                                )}
                            </div>
                            {day.status ? (
                                <p className="shrink-0 text-[28px] font-semibold uppercase tracking-[0.14em] text-brand-cream/80">{STATUS_LABELS[day.status]}</p>
                            ) : isToday && (
                                <p className="flex shrink-0 items-center gap-3 text-[28px] font-semibold uppercase tracking-[0.14em] text-brand-green">
                                    <span className="h-3.5 w-3.5 rounded-full bg-brand-green" aria-hidden="true" />
                                    Today
                                </p>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
        {location.halal && (
            <p className="flex items-center gap-3 text-[28px] font-semibold text-brand-cream/92">
                <span className="h-3 w-3 rounded-full bg-brand-green" aria-hidden="true" />
                100% Zabiha Halal
            </p>
        )}
    </div>
);

export default WeeklyOverview;
