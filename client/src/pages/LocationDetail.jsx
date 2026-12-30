import { Link, useParams } from 'react-router-dom';
import {
    ArrowRight,
    BadgePercent,
    Clock,
    ExternalLink,
    Facebook,
    HandHeart,
    Mail,
    MapPin,
    Navigation,
    Phone,
    ShoppingBasket,
} from 'lucide-react';
import NotFound from './NotFound';
import SignatureDishes from '../components/SignatureDishes';
import WeeklySpecialsStrip from '../components/WeeklySpecialsStrip';
import { Eyebrow } from '../components/ui';
import { H2 } from '../components/ui/styles';
import { getSignatureDishes, getWeekAtAGlance } from '../utils/dishes';
import { buildLocationJsonLd } from '../utils/locationJsonLd';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { locationMeta } from '../config/pageMeta';
import { getLocationLabel, getOfferingLabels, getVisibleLocationBySlug, hasPublicMenu } from '../data/locations';
import { summarizeHours } from '../utils/hours';
import { toTelHref } from '../utils/phone';
import { CATERING_EMAIL, ORDER_PLATFORMS, PHONE_TO_BE_UPDATED } from '../config/site';

const ORDERING_KEY_TO_PLATFORM_NAME = {
    toast: 'Toast',
    uberEats: 'Uber Eats',
    doorDash: 'DoorDash',
    instacart: 'Instacart',
};

const KITCHEN_ORDERING_KEYS = ['toast', 'uberEats', 'doorDash'];
const MARKET_ORDERING_KEYS = ['instacart'];

const SERVICE_GRID = { 1: '', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3' };

const LocationDetail = () => {
    const { slug } = useParams();
    const location = getVisibleLocationBySlug(slug);

    useDocumentHead(
        location
            ? { ...locationMeta(location), jsonLd: buildLocationJsonLd(location) }
            : { title: 'Location Not Found | 5Spice', noindex: true }
    );

    if (!location) {
        return <NotFound />;
    }

    const kitchenPlatforms = location.flags.hasKitchen
        ? KITCHEN_ORDERING_KEYS
            .filter((key) => location.orderingLinks[key])
            .map((key) => ({ key, ...ORDER_PLATFORMS.find((p) => p.name === ORDERING_KEY_TO_PLATFORM_NAME[key]) }))
        : [];
    const marketPlatforms = location.flags.hasMarket
        ? MARKET_ORDERING_KEYS
            .filter((key) => location.orderingLinks[key])
            .map((key) => ({ key, ...ORDER_PLATFORMS.find((p) => p.name === ORDERING_KEY_TO_PLATFORM_NAME[key]) }))
        : [];
    // While hours aren't posted, the Hours card says to call, so its call
    // button carries the number (and the contact list doesn't repeat it).
    const callFromHours = location.status === 'open' && Boolean(location.phone) && location.hours.length === 0;
    const serviceCount = ['hasMarket', 'hasWeeklyDeals', 'hasCatering'].filter((flag) => location.flags[flag]).length;
    const hasAnyOrderingLink = kitchenPlatforms.length > 0 || marketPlatforms.length > 0;

    return (
        <div className="min-h-screen bg-ink-900 text-brand-cream">
            <section className="relative overflow-hidden px-5 py-16 sm:px-8 lg:px-12">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(var(--color-gold-deep)/0.14),transparent_34%),linear-gradient(135deg,rgb(var(--color-ink-900)),rgb(var(--color-ink-750)))]" />
                <div className="relative mx-auto max-w-7xl">
                    <div className="flex flex-wrap items-center gap-2">
                        {getOfferingLabels(location).map((label) => (
                            <span key={label} className="border border-brand-gold-deep/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-cream/85">{label}</span>
                        ))}
                        {location.statusLabel && (
                            <span className={`px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] ${location.status === 'open' ? 'bg-brand-green/15 text-brand-green' : 'bg-brand-gold/15 text-brand-gold'}`}>{location.statusLabel}</span>
                        )}
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.26em] text-brand-gold">{location.cuisineTagline}</p>
                    <h1 className="mt-5 max-w-4xl font-serif text-5xl font-bold leading-tight text-white md:text-6xl">{getLocationLabel(location)}</h1>
                    {location.status === 'coming-soon' && location.openingText && (
                        <p className="mt-4 text-lg font-semibold text-brand-gold">{location.openingText}</p>
                    )}
                    <p className="mt-5 max-w-2xl text-lg leading-8 text-white/68">{location.description}</p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        {hasPublicMenu(location) && (
                            <Link to={`/locations/${location.slug}/menu`} className="inline-flex items-center gap-2 bg-brand-green px-6 py-4 font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-brand-green-light">
                                View Menu <ArrowRight size={17} />
                            </Link>
                        )}
                        <a href={location.googleMapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-brand-gold-deep/45 px-6 py-4 font-bold uppercase tracking-[0.16em] text-brand-gold transition-colors hover:border-brand-gold hover:text-white">
                            <Navigation size={17} aria-hidden="true" /> Directions
                        </a>
                        {location.status === 'open' && location.phone && (
                            <a href={toTelHref(location.phone)} className="inline-flex items-center gap-2 border border-brand-gold-deep/45 px-6 py-4 font-bold uppercase tracking-[0.16em] text-brand-cream transition-colors hover:border-brand-gold hover:text-white">
                                <Phone size={17} aria-hidden="true" /> Call
                            </a>
                        )}
                    </div>
                </div>
            </section>

            <section className="px-5 pb-20 sm:px-8 lg:px-12">
                <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1fr_1fr]">
                    <article className="border border-brand-gold-deep/25 bg-ink-800 p-7">
                        <Clock className="mb-4 text-brand-gold" size={28} strokeWidth={1.4} />
                        <h2 className="font-serif text-3xl font-semibold text-white">Hours</h2>
                        {location.hours.length > 0 ? (
                            <ul className="mt-5 space-y-3 text-white/62">
                                {summarizeHours(location.hours).map((entry) => (
                                    <li key={entry.days} className="flex justify-between gap-4 border-b border-white/8 pb-3">
                                        <span>{entry.days}</span>
                                        <span className="text-white/82">{entry.time}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="mt-5 leading-7 text-white/62">{location.hoursNote}</p>
                        )}
                        {callFromHours && (
                            <a href={toTelHref(location.phone)} className="mt-5 inline-flex items-center gap-2 bg-brand-green px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-brand-green-light">
                                <Phone size={16} aria-hidden="true" /> Call {location.phone}
                            </a>
                        )}
                    </article>

                    <article className="border border-brand-gold-deep/25 bg-ink-850 p-7">
                        <MapPin className="mb-4 text-brand-gold" size={28} strokeWidth={1.4} />
                        <h2 className="font-serif text-3xl font-semibold text-brand-gold">Visit</h2>
                        <p className="mt-4 text-white/72">{location.address.full}</p>
                        <a href={location.googleMapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-bold uppercase tracking-[0.16em] text-brand-gold underline decoration-brand-gold-deep/40 underline-offset-4 hover:text-white">
                            Open in Maps
                        </a>

                        <div className="mt-7 grid gap-3">
                            {/* The number shows once here, or on the Hours card's call button. */}
                            {callFromHours ? null : location.phone ? (
                                <a href={toTelHref(location.phone)} className="flex items-center gap-3 border border-brand-gold-deep/30 px-5 py-3 text-white/78 transition-colors hover:border-brand-gold hover:text-white">
                                    <Phone size={18} className="text-brand-gold" aria-hidden="true" />
                                    {location.phone}
                                </a>
                            ) : (
                                <p className="flex items-start gap-3 px-5 py-1 text-sm text-white/55">
                                    <Phone size={18} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                                    {PHONE_TO_BE_UPDATED}. Email us{location.socialLinks?.facebook ? ' or message us on Facebook' : ''} below.
                                </p>
                            )}
                            <a href={`mailto:${location.email}`} className="flex items-center gap-3 border border-brand-gold-deep/30 px-5 py-3 text-white/78 transition-colors hover:border-brand-gold hover:text-white">
                                <Mail size={18} className="text-brand-gold" />
                                {location.email}
                            </a>
                            {location.socialLinks?.facebook && (
                                <a href={location.socialLinks.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-3 border border-brand-gold-deep/30 px-5 py-3 text-white/78 transition-colors hover:border-brand-gold hover:text-white">
                                    <Facebook size={18} className="text-brand-gold" aria-hidden="true" />
                                    <span>Follow {location.shortName} on Facebook</span>
                                </a>
                            )}
                            {location.services?.catering === 'open' && (
                                <a href={`mailto:${CATERING_EMAIL}?subject=5Spice%20Catering%20Request`} className="flex items-center gap-3 border border-brand-gold-deep/30 px-5 py-3 text-white/78 transition-colors hover:border-brand-gold hover:text-white">
                                    <HandHeart size={18} className="text-brand-gold" />
                                    <span>Catering: {CATERING_EMAIL}</span>
                                </a>
                            )}
                        </div>
                    </article>
                </div>

                {hasAnyOrderingLink && (
                    <div className="mx-auto mt-5 max-w-7xl border border-brand-gold-deep/25 bg-ink-800 p-7 md:p-10">
                        <h2 className="font-serif text-3xl font-semibold text-white">Order Online</h2>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {[...kitchenPlatforms, ...marketPlatforms].map((platform) => (
                                <a
                                    key={platform.key}
                                    href={location.orderingLinks[platform.key]}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-between gap-2 border border-brand-gold-deep/30 px-5 py-4 text-sm font-bold uppercase tracking-[0.16em] text-brand-gold transition-colors hover:border-brand-gold hover:text-white"
                                >
                                    {platform.label} <ExternalLink size={15} />
                                </a>
                            ))}
                        </div>
                    </div>
                )}

                {/* One column per card, so a lone card doesn't leave the row two-thirds empty. */}
                <div className={`mx-auto mt-5 grid max-w-7xl gap-5 ${SERVICE_GRID[serviceCount] ?? 'md:grid-cols-3'}`}>
                    {location.flags.hasMarket && (
                        <Link to="/market" className="border border-brand-gold-deep/25 bg-ink-850 p-6 transition-colors hover:border-brand-gold/50">
                            <ShoppingBasket className="mb-4 text-brand-gold" size={26} strokeWidth={1.4} />
                            <h3 className="font-serif text-2xl font-semibold text-white">Market</h3>
                            <p className="mt-2 text-sm leading-6 text-white/58">Premium halal grocery departments.</p>
                        </Link>
                    )}
                    {location.flags.hasWeeklyDeals && (
                        <Link to="/sales" className="border border-brand-gold-deep/25 bg-ink-850 p-6 transition-colors hover:border-brand-gold/50">
                            <BadgePercent className="mb-4 text-brand-gold" size={26} strokeWidth={1.4} />
                            <h3 className="font-serif text-2xl font-semibold text-white">Weekly Deals</h3>
                            <p className="mt-2 text-sm leading-6 text-white/58">Rotating grocery highlights and features.</p>
                        </Link>
                    )}
                    {location.flags.hasCatering && (
                        <Link to="/catering" className="border border-brand-gold-deep/25 bg-ink-850 p-6 transition-colors hover:border-brand-gold/50">
                            <HandHeart className="mb-4 text-brand-gold" size={26} strokeWidth={1.4} />
                            <h3 className="font-serif text-2xl font-semibold text-white">Catering</h3>
                            <p className="mt-2 text-sm leading-6 text-white/58">Plan events, office meals, and gatherings.</p>
                        </Link>
                    )}
                </div>

                {/* The location's own signature dishes and weekly specials. */}
                {hasPublicMenu(location) && getSignatureDishes(location.slug).length > 0 && (
                    <div className="mx-auto mt-16 max-w-7xl">
                        <Eyebrow>Signatures at {location.shortName}</Eyebrow>
                        <h2 className={`mb-9 mt-3 ${H2}`}>Dishes worth the drive.</h2>
                        <SignatureDishes locationSlug={location.slug} />
                    </div>
                )}
                {hasPublicMenu(location) && getWeekAtAGlance(location.slug).length > 0 && (
                    <div className="mx-auto mt-16 max-w-7xl">
                        <WeeklySpecials location={location} />
                    </div>
                )}
            </section>
        </div>
    );
};

const WeeklySpecials = ({ location }) => (
    <>
        <Eyebrow>Weekly Specials at {location.shortName}</Eyebrow>
        <h2 className={`mb-8 mt-3 ${H2}`}>A different taste of home, every day.</h2>
        <WeeklySpecialsStrip locationSlug={location.slug} />
    </>
);

export default LocationDetail;
