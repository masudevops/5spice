import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Navigation } from 'lucide-react';
import { OFFERINGS } from '../config/site';
import CateringMetrics from './CateringMetrics';
import LocationCard from './LocationCard';
import OpeningCountdown from './OpeningCountdown';
import SignatureDishes from './SignatureDishes';
import { Eyebrow, HeritageBand, SpiceDots } from './ui';
import { BTN_GHOST, BTN_PRIMARY, CARD, CONTAINER, H2 } from './ui/styles';
import {
    getCateringOpenLocations,
    getDefaultMenuLocation,
    getKitchenLocations,
    getMarketLocations,
    getOpenLocations,
    getLocationLabel,
    getVisibleLocations,
} from '../data/locations';
import { hasPublicCateringMenu } from '../data/menus';
import { CATERING_PHOTO, HERO_PHOTO } from '../data/photos';
import { getCateringMetrics } from '../utils/cateringStats';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { getHomeMeta } from '../config/pageMeta';
import { MURPHY_GRAND_OPENING } from '../data/campaigns';
import { useCampaignPhase } from '../hooks/useCampaign';

// "Murphy (open)", "Plano (Opening Mid 2027)": where an offering is found.
const whereList = (locations) => locations.map((location) => (
    <span key={location.slug} className="whitespace-nowrap">
        <Link to={`/locations/${location.slug}`} className="font-semibold text-brand-cream underline decoration-brand-gold-deep/40 underline-offset-4 hover:text-white">
            {location.shortName}
        </Link>{' '}
        <span className="text-white/55">({location.status === 'open' ? 'open now' : location.openingText})</span>
    </span>
)).reduce((out, item, index) => (index ? [...out, ' · ', item] : [item]), []);

const LaunchLanding = () => {
    // The parent brand leads; the open location (Murphy) gets the hero's
    // directions and status line, from its data, so the next open location
    // takes its place unchanged.
    const featured = getOpenLocations()[0];
    const menuLocation = getDefaultMenuLocation();
    const kitchens = getKitchenLocations();
    const markets = getMarketLocations();
    const cateringOpen = getCateringOpenLocations().length > 0;
    const cateringMetrics = getCateringMetrics();

    // Grand Opening band above the hero; null (no band) once the campaign ends.
    const openingPhase = useCampaignPhase(MURPHY_GRAND_OPENING);

    useDocumentHead(getHomeMeta({ campaignActive: openingPhase !== null }));

    return (
        <div className="relative overflow-hidden bg-ink-900 text-brand-cream">
            {openingPhase && <OpeningCountdown campaign={MURPHY_GRAND_OPENING} phase={openingPhase} />}

            {/* Hero: 5Spice's own Kacchi photo behind dark gradients, text left. */}
            <section className="relative isolate flex min-h-[34rem] items-end overflow-hidden sm:min-h-[38rem] lg:min-h-[40rem]" aria-labelledby="hero-heading">
                <img
                    src={HERO_PHOTO.src}
                    srcSet={HERO_PHOTO.srcSet}
                    sizes="100vw"
                    width={HERO_PHOTO.width}
                    height={HERO_PHOTO.height}
                    alt={HERO_PHOTO.alt}
                    fetchPriority="high"
                    className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
                />
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(var(--color-ink-900)/0.95)_0%,rgb(var(--color-ink-900)/0.8)_42%,rgb(var(--color-ink-900)/0.2)_75%),linear-gradient(0deg,rgb(var(--color-ink-900))_0%,rgb(var(--color-ink-900)/0)_50%)] max-md:bg-[linear-gradient(0deg,rgb(var(--color-ink-900))_8%,rgb(var(--color-ink-900)/0.82)_55%,rgb(var(--color-ink-900)/0.45)_100%)]" aria-hidden="true" />
                <div className={`${CONTAINER} w-full pb-14 pt-24 sm:pb-16 md:pb-20`}>
                    <div className="max-w-2xl animate-fade-in-up">
                        <Eyebrow>5Spice Market &amp; Kitchen</Eyebrow>
                        <h1 id="hero-heading" className="mt-4 text-balance font-serif text-[2.6rem] font-bold leading-[1.03] text-white sm:text-6xl lg:text-7xl">
                            Authentic Bangladeshi Cuisine.
                        </h1>
                        <p className="mt-3 font-serif text-2xl font-semibold italic text-brand-gold sm:text-3xl">
                            The taste of home.
                        </p>
                        <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                            Experience the rich flavors of Bangladesh, alongside select Indian, Pakistani, and Middle Eastern favorites. Proudly serving 100%&nbsp;Zabiha&nbsp;Halal food in North Texas.
                        </p>
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            {menuLocation && (
                                <Link to={`/locations/${menuLocation.slug}/menu`} className={BTN_PRIMARY}>View the Menu</Link>
                            )}
                            {featured?.googleMapsUrl && (
                                <a href={featured.googleMapsUrl} target="_blank" rel="noreferrer" className={BTN_GHOST}>
                                    <Navigation size={16} aria-hidden="true" /> Get Directions
                                </a>
                            )}
                            {cateringOpen && <Link to="/catering" className={BTN_GHOST}>Catering</Link>}
                        </div>
                        {/* The open location's status and address; the opening band
                            shows them while it's up, so they aren't repeated. */}
                        {featured && !openingPhase && (
                            <p className="mt-8 flex items-start gap-2 text-sm leading-6 text-white/78">
                                <MapPin size={16} className="mt-1 shrink-0 text-brand-gold" aria-hidden="true" />
                                <span>
                                    <span className="font-semibold text-brand-green">{featured.statusLabel}</span>
                                    {' · '}
                                    <Link to={`/locations/${featured.slug}`} className="font-semibold text-white underline decoration-brand-gold-deep/40 underline-offset-4 hover:text-brand-gold">{getLocationLabel(featured)}</Link>
                                    {' · '}{featured.address.full}
                                </span>
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* Right after the hero: the two businesses under the parent brand,
                each with where to find it. */}
            <section className="pb-16 pt-4 sm:pb-20 md:pb-24" aria-labelledby="offerings-heading">
                <div className={CONTAINER}>
                    <Eyebrow>{markets.length ? 'Kitchen & Market' : 'Kitchen'}</Eyebrow>
                    <h2 id="offerings-heading" className={`mt-3 ${H2}`}>
                        {markets.length ? 'One family name, two ways to shop and eat.' : 'Five spices. One home.'}
                    </h2>
                    <div className={`mt-8 grid gap-5 ${markets.length ? 'md:grid-cols-2' : ''}`}>
                        <article className={`${CARD} flex flex-col p-7 sm:p-8`}>
                            <Eyebrow>Kitchen</Eyebrow>
                            <h3 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">{OFFERINGS[1].title}</h3>
                            <p className="mt-3 flex-1 leading-7 text-white/65">{OFFERINGS[1].text}</p>
                            <p className="mt-5 text-sm leading-7"><span className="text-white/55">Where: </span>{whereList(kitchens)}</p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link to="/kitchen" className={BTN_PRIMARY}>Explore the Kitchen</Link>
                                {menuLocation && <Link to={`/locations/${menuLocation.slug}/menu`} className={BTN_GHOST}>Menu</Link>}
                            </div>
                        </article>
                        {markets.length > 0 && (
                            <article className={`${CARD} flex flex-col p-7 sm:p-8`}>
                                <Eyebrow>Market</Eyebrow>
                                <h3 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">{OFFERINGS[0].title}</h3>
                                <p className="mt-3 flex-1 leading-7 text-white/65">{OFFERINGS[0].text}</p>
                                <p className="mt-5 text-sm leading-7"><span className="text-white/55">Where: </span>{whereList(markets)}</p>
                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Link to="/market" className={BTN_GHOST}>Explore the Market</Link>
                                </div>
                            </article>
                        )}
                    </div>
                </div>
            </section>

            {menuLocation && (
                <section className="pb-16 sm:pb-20 md:pb-24" aria-labelledby="signatures-heading">
                    <div className={CONTAINER}>
                        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
                            <div>
                                <Eyebrow>Our Signatures</Eyebrow>
                                <h2 id="signatures-heading" className={`mt-3 ${H2}`}>Dishes worth the drive.</h2>
                            </div>
                            <Link to={`/locations/${menuLocation.slug}/menu`} className={BTN_GHOST}>
                                Full Menu <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        </div>
                        <SignatureDishes locationSlug={menuLocation.slug} />
                    </div>
                </section>
            )}

            {/* Our story, with the Bengali heritage band and type. */}
            <section className="border-y border-brand-gold-deep/25 bg-ink-850" aria-labelledby="story-heading">
                <HeritageBand />
                <div className={`${CONTAINER} py-16 text-center sm:py-20`}>
                    <div className="mx-auto max-w-2xl">
                        <Eyebrow>Our Story</Eyebrow>
                        <h2 id="story-heading" className="mt-4">
                            <span lang="bn" className="block font-bengali-display text-5xl font-semibold leading-[1.35] text-brand-gold sm:text-7xl">
                                পাঁচফোড়ন
                            </span>
                            <span className="mt-2 block font-serif text-2xl font-semibold text-white sm:text-3xl">The Aroma of Home</span>
                        </h2>
                        <SpiceDots className="mt-6 justify-center" />
                        <p className="mt-6 text-pretty text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                            Inspired by <span lang="bn" className="font-bengali text-brand-gold">পাঁচফোড়ন</span>, the traditional five-spice blend of Bengali cooking,
                            5Spice was born from a simple idea: to bring the flavors, warmth, and traditions of home closer to our community.
                        </p>
                        <Link to="/about" className={`mt-8 ${BTN_GHOST}`}>
                            Read Our Story <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
                <HeritageBand />
            </section>

            {cateringOpen && (
                <section className="py-16 sm:py-20 md:py-24" aria-labelledby="catering-heading">
                    <div className={`${CONTAINER} grid items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-14`}>
                        <div className="aspect-[4/3] overflow-hidden bg-ink-800">
                            <img
                                src={CATERING_PHOTO.src}
                                srcSet={CATERING_PHOTO.srcSet}
                                sizes="(min-width: 768px) 50vw, 100vw"
                                width={CATERING_PHOTO.width}
                                height={CATERING_PHOTO.height}
                                alt={CATERING_PHOTO.alt}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div>
                            <Eyebrow>Catering</Eyebrow>
                            <h2 id="catering-heading" className={`mt-3 ${H2}`}>Feeding weddings, offices and family gatherings.</h2>
                            <p className="mt-5 leading-7 text-white/70">
                                Family trays and party platters for weddings, family celebrations, corporate events, and community gatherings. Tell us the date, headcount and dishes, and our catering team will come back with a quote.
                            </p>
                            {cateringMetrics.length > 0 && <CateringMetrics metrics={cateringMetrics} className="mt-7" />}
                            <div className="mt-7 flex flex-wrap gap-3">
                                <Link to="/catering" className={BTN_PRIMARY}>Plan Your Event</Link>
                                {hasPublicCateringMenu() && <Link to="/catering/menu" className={BTN_GHOST}>Catering Menu</Link>}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            <section className="pb-16 sm:pb-20 md:pb-24" aria-labelledby="locations-heading">
                <div className={CONTAINER}>
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <Eyebrow>Locations</Eyebrow>
                            <h2 id="locations-heading" className={`mt-3 ${H2}`}>Visit 5Spice.</h2>
                        </div>
                        <Link to="/locations" className={BTN_GHOST}>All Locations <ArrowRight size={16} aria-hidden="true" /></Link>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2">
                        {getVisibleLocations().map((location) => (
                            <LocationCard key={location.slug} location={location} headingLevel="h3" />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LaunchLanding;
