import Price from '../Price';
import PromoLayout from './PromoLayout';

const STATUS_LABELS = { 'sold-out': 'Sold out', unavailable: 'Not available' };

// Promo template 'weekly-special' (TV 5): one day's special over its photo or
// video. Today's says "Today's Special"; another day's says "Friday Special"
// and "Coming Friday", so it's never mistaken for today's. One dish shows its
// name and price large; several are listed each with its own price (they're
// sold separately). A sold-out (or not available) dish says so instead of its price.
const WeeklySpecial = ({ slide, logo, location }) => {
    const { special, when, media, rainy, tagline } = slide;
    const today = when === 'today';
    const badge = slide.badge ?? (today ? "Today's Special" : `${special.dayName} Special`);
    const single = special.dishes.length === 1 ? special.dishes[0] : null;
    const headline = single?.name ?? special.title;
    return (
        <PromoLayout media={media} logo={logo} location={location}>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <p className="bg-brand-gold px-7 py-2 font-serif text-[44px] font-semibold italic text-ink-900">{badge}</p>
                {today ? (
                    <p className="flex items-center gap-3 text-[30px] font-semibold uppercase tracking-[0.14em] text-brand-green">
                        <span className="h-4 w-4 rounded-full bg-brand-green" aria-hidden="true" />
                        {rainy ? 'Today' : `Today · ${special.dayName}`}
                    </p>
                ) : (
                    <p className="text-[30px] font-semibold uppercase tracking-[0.14em] text-brand-cream/90">Coming {special.dayName}</p>
                )}
            </div>
            {single ? (
                <>
                    <h1 className="mt-8 font-serif text-[100px] font-bold leading-[1.04] text-white">{headline}</h1>
                    {tagline && <p className="mt-6 max-w-[880px] text-[40px] leading-snug text-brand-cream/90">{tagline}</p>}
                    <p className="mt-8">
                        {single.status
                            ? <span className="text-[40px] font-semibold uppercase tracking-[0.14em] text-brand-cream/80">{STATUS_LABELS[single.status]}</span>
                            : <Price price={single.price} className="text-[60px]" />}
                    </p>
                </>
            ) : (
                <>
                    {tagline && <p className="mt-8 max-w-[880px] text-[40px] leading-snug text-brand-cream/90">{tagline}</p>}
                    <ul className="mt-10 max-w-[900px] border-t border-brand-gold-deep/40">
                        {special.dishes.map((dish) => (
                            <li key={dish.id} className="flex items-baseline justify-between gap-8 border-b border-brand-gold-deep/40 py-5">
                                <span className={`font-serif text-[64px] font-bold leading-[1.08] ${dish.status ? 'text-brand-cream/50 line-through' : 'text-white'}`}>{dish.name}</span>
                                {dish.status
                                    ? <span className="shrink-0 text-[30px] font-semibold uppercase tracking-[0.14em] text-brand-cream/80">{STATUS_LABELS[dish.status]}</span>
                                    : <Price price={dish.price} className="text-[50px]" />}
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </PromoLayout>
    );
};

export default WeeklySpecial;
