import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, BriefcaseBusiness, CalendarClock, CheckCircle, Clock, Facebook, Mail, MapPin, Navigation, Phone, Users } from 'lucide-react';
import { CATERING_EMAIL, PHONE_TO_BE_UPDATED } from '../config/site';
import { getCateringOpenLocations, getVisibleLocations } from '../data/locations';
import { getCateringMenu } from '../data/menus';
import CateringContactButtons from '../components/CateringContactButtons';
import { useDocumentHead } from '../hooks/useDocumentHead';
import CateringMetrics from '../components/CateringMetrics';
import { getCateringMetrics } from '../utils/cateringStats';
import { toTelHref } from '../utils/phone';

const cateringHighlights = [
    '100% Zabiha Halal Meat',
    'Authentic Bangladeshi & South Asian Cuisine',
    'Family Trays, Party Platters & Large Event Catering',
    'Customized Menus & Catering Packages',
];

// Custom catering packages: occasions only. No package prices, discounts,
// minimum orders, or delivery promises (not approved by the owners).
const customPackageOccasions = [
    'Weddings & Receptions',
    'Family Celebrations',
    'Corporate Events',
    'Community Gatherings',
    'Religious & Cultural Events',
    'Private Parties',
];

const corporateHighlights = [
    { icon: Users, text: 'Group lunches and team meetings' },
    { icon: BriefcaseBusiness, text: 'Corporate events and office celebrations' },
    { icon: CheckCircle, text: 'Flexible portions sized for your group' },
    { icon: CalendarClock, text: 'Pickup or delivery options confirmed with your quote' },
];

const Catering = () => {
    const cateringLocations = getCateringOpenLocations();
    // The catering menu (separate from the restaurant menus) to browse while planning.
    const cateringMenu = getCateringMenu();
    const showCateringMenu = Boolean(cateringMenu);
    const cateringMetrics = getCateringMetrics();
    const upcomingLocations = getVisibleLocations().filter(
        (location) => location.status === 'coming-soon' && location.services?.catering !== 'open'
    );

    useDocumentHead({
        title: 'Halal Bangladeshi Catering in Murphy & Plano, TX | 5Spice Kitchen',
        description: 'Authentic halal Bangladeshi and South Asian catering for weddings, family celebrations, corporate events, and community gatherings in Murphy, Plano, and across DFW.',
    });

    return (
        <div className="min-h-screen bg-ink-900 text-brand-cream">
            <section className="relative overflow-hidden px-5 py-16 sm:px-8 lg:px-12">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(var(--color-gold-deep)/0.14),transparent_34%),linear-gradient(135deg,rgb(var(--color-ink-900)),rgb(var(--color-ink-750)))]" />
                <div className="relative mx-auto max-w-7xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-brand-gold">Halal Bangladeshi Catering</p>
                    <h1 className="mt-5 max-w-4xl font-serif text-5xl font-bold leading-tight text-white md:text-6xl">Authentic Bangladeshi Flavors, Made for Every Occasion.</h1>
                    <p className="mt-5 max-w-2xl text-lg leading-8 text-white/68">
                        From weddings and family celebrations to corporate lunches and community gatherings, enjoy authentic Bangladeshi and South Asian halal cuisine, freshly prepared with care.
                    </p>
                    {cateringLocations.length > 0 && (
                        <div className="mt-7 flex flex-wrap gap-3">
                            {cateringLocations.map((location) => (
                                <a
                                    key={location.slug}
                                    href="#catering-location"
                                    className="inline-flex items-center gap-2 border border-brand-green/40 bg-brand-green/10 px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-brand-green hover:text-white"
                                >
                                    <MapPin size={16} className="shrink-0 text-brand-green" aria-hidden="true" />
                                    Catering by {location.displayName} – {location.shortName}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <section className="px-5 pb-20 sm:px-8 lg:px-12">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                    <div className="border border-brand-gold-deep/25 bg-ink-800 p-7">
                        <h2 className="font-serif text-3xl font-semibold text-white">Catering Details</h2>
                        <ul className="mt-7 space-y-4">
                            {cateringHighlights.map(item => (
                                <li key={item} className="flex gap-3 text-white/68">
                                    <CheckCircle className="mt-0.5 shrink-0 text-brand-gold" size={19} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="border border-brand-gold-deep/25 bg-ink-850 p-7">
                        <h2 className="font-serif text-3xl font-semibold text-brand-gold">Let's Plan Your Next Event!</h2>
                        <p className="mt-4 leading-7 text-white/62">
                            Call or email our catering team to place an order, confirm availability, or request a custom quote. Share your event date, location, guest count, and preferred dishes.
                        </p>
                        <CateringContactButtons className="mt-7" />
                        {showCateringMenu && (
                            <Link to="/catering/menu" className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold uppercase tracking-[0.16em] text-brand-gold underline decoration-brand-gold-deep/40 underline-offset-4 transition-colors hover:text-white">
                                <BookOpen size={19} aria-hidden="true" /> {cateringMenu.showPrices ? 'View Menu & Prices' : 'View Catering Menu'}
                            </Link>
                        )}
                        <p className="mt-4 text-sm text-white/55">
                            Or write to <a href={`mailto:${CATERING_EMAIL}`} className="text-brand-gold underline decoration-brand-gold-deep/40 underline-offset-4 hover:text-white">{CATERING_EMAIL}</a>
                        </p>
                    </div>
                </div>

                <div className="mx-auto mt-8 max-w-7xl border border-brand-gold-deep/25 bg-ink-800 p-7 md:p-10">
                    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold/80">Custom Catering Packages</p>
                            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white">Planning Something Special?</h2>
                            <p className="mt-4 leading-7 text-white/62">
                                From intimate family gatherings to grand celebrations, we'll help create a catering menu tailored to your occasion, preferences, and budget. Call or email us to talk through your event and receive a customized quote.
                            </p>
                            <CateringContactButtons className="mt-7" />
                        </div>
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-cream/60">Suitable for</h3>
                            <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
                                {customPackageOccasions.map((occasion) => (
                                    <li key={occasion} className="flex gap-3 border-b border-brand-gold-deep/15 py-3 text-white/75">
                                        <CheckCircle className="mt-0.5 shrink-0 text-brand-gold" size={19} aria-hidden="true" />
                                        <span>{occasion}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mx-auto mt-8 max-w-7xl border border-brand-gold-deep/25 bg-ink-850 p-7 md:p-10">
                    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                        <div>
                            <BriefcaseBusiness className="mb-5 text-brand-gold" size={32} strokeWidth={1.35} />
                            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold/80">For Teams &amp; Businesses</p>
                            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white">Corporate &amp; Office Catering</h2>
                            <p className="mt-4 leading-7 text-white/62">
                                Bring authentic halal Bangladeshi and South Asian dishes to your next team lunch, client meeting, or company event, with portions planned around your group.
                            </p>
                        </div>
                        <ul className="grid gap-3 sm:grid-cols-2">
                            {corporateHighlights.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <li key={item.text} className="border border-white/10 bg-white/[0.03] p-4">
                                        <Icon className="mb-3 text-brand-gold" size={21} strokeWidth={1.45} aria-hidden="true" />
                                        <p className="text-sm leading-6 text-white/70">{item.text}</p>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                <div id="catering-location" className="mx-auto mt-8 max-w-7xl scroll-mt-24 border border-brand-gold-deep/25 bg-ink-800 p-7 md:p-10">
                    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                        <div>
                            <h2 className="font-serif text-3xl font-semibold leading-tight text-white">Proudly Serving Our Community</h2>
                            <p className="mt-4 leading-7 text-white/62">
                                We're honored to cater family gatherings, community celebrations, and events across Murphy, Plano, and North Texas.
                            </p>
                            {cateringMetrics.length > 0 && <CateringMetrics metrics={cateringMetrics} className="mt-7" />}
                        </div>
                        <div className="grid gap-4">
                            {cateringLocations.map((location) => (
                                <article key={location.slug} className="border border-brand-gold-deep/25 bg-ink-850 p-6">
                                    <h3 className="font-serif text-2xl font-semibold text-brand-gold">
                                        <Link to={`/locations/${location.slug}`} className="hover:text-white">
                                            {location.displayName} – {location.shortName}
                                        </Link>
                                    </h3>
                                    <p className="mt-3 flex items-start gap-2 text-white/72">
                                        <MapPin size={18} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                                        {location.address.full}
                                    </p>
                                    <div className="mt-5 flex flex-wrap gap-3">
                                        {location.phone && (
                                            <a href={toTelHref(location.phone)} className="inline-flex items-center gap-2 border border-brand-gold-deep/35 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-gold transition-colors hover:border-brand-gold hover:text-white">
                                                <Phone size={15} aria-hidden="true" /> {location.phone}
                                            </a>
                                        )}
                                        <a href={location.googleMapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-brand-gold-deep/35 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-gold transition-colors hover:border-brand-gold hover:text-white">
                                            <Navigation size={15} aria-hidden="true" /> Directions
                                        </a>
                                        {location.socialLinks?.facebook && (
                                            <a href={location.socialLinks.facebook} target="_blank" rel="noreferrer" aria-label={`${location.displayName} – ${location.shortName} on Facebook`} className="inline-flex items-center gap-2 border border-brand-gold-deep/35 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-gold transition-colors hover:border-brand-gold hover:text-white">
                                                <Facebook size={15} aria-hidden="true" /> Facebook
                                            </a>
                                        )}
                                    </div>
                                    {!location.phone && (
                                        <p className="mt-4 flex items-start gap-2 text-sm text-white/55">
                                            <Phone size={15} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                                            {PHONE_TO_BE_UPDATED}. Email us{location.socialLinks?.facebook ? ' or message us on Facebook' : ''} in the meantime.
                                        </p>
                                    )}
                                </article>
                            ))}
                            {upcomingLocations.map((location) => (
                                <p key={location.slug} className="flex items-start gap-2 text-sm leading-6 text-white/58">
                                    <Clock size={16} className="mt-1 shrink-0 text-brand-gold" aria-hidden="true" />
                                    <span>
                                        Coming next:{' '}
                                        <Link to={`/locations/${location.slug}`} className="font-semibold text-white/80 underline decoration-brand-gold-deep/40 underline-offset-4 hover:text-white">
                                            {location.displayName} – {location.shortName}
                                        </Link>
                                        {location.openingText && <> · {location.openingText}</>}
                                    </span>
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Catering;
