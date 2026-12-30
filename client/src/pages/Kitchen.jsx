import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, HandHeart, MapPin, Utensils } from 'lucide-react';
import { MENU_HIGHLIGHTS } from '../config/site';
import SignatureDishes from '../components/SignatureDishes';
import WeeklySpecialsStrip from '../components/WeeklySpecialsStrip';
import { DishImage, Eyebrow, PageHeader } from '../components/ui';
import { BTN_GHOST, BTN_PRIMARY, CARD, CONTAINER, H2 } from '../components/ui/styles';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { PAGE_META } from '../config/pageMeta';
import { getDefaultMenuLocation, getKitchenLocations, getLocationLabel, hasPublicMenu } from '../data/locations';
import { getDishPhoto } from '../data/photos';
import { getMenuItem } from '../data/menus';

// The 5Spice Kitchen business: what it cooks, its signatures, the week's
// specials, and every location with a kitchen. The menu shown is the first
// public one (Murphy's); a second public menu adds its own link in the list.
const Kitchen = () => {
    const menuLocation = getDefaultMenuLocation();
    const kitchens = getKitchenLocations();
    // Not one of the signature dishes below, so the page doesn't show the same photo twice.
    const featureDish = menuLocation && getMenuItem('bhuna-khichuri', menuLocation.slug);
    const featurePhoto = getDishPhoto('bhuna-khichuri');

    useDocumentHead(PAGE_META.kitchen);

    return (
        <div className="min-h-screen bg-ink-900 text-brand-cream">
            <PageHeader
                eyebrow="5Spice Kitchen · Authentic Halal Bangladeshi Cuisine"
                title="Authentic meals for family dinners and quick lunches."
                intro="Traditional Bangladeshi favorites and South Asian classics, from kacchi and tehari to rich curries and street snacks, all halal and made with care for every guest at your table."
            >
                {menuLocation && (
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link to={`/locations/${menuLocation.slug}/menu`} className={BTN_PRIMARY}>
                            <BookOpen size={17} aria-hidden="true" /> View the Menu
                        </Link>
                        <Link to="/catering" className={BTN_GHOST}>Catering</Link>
                    </div>
                )}
            </PageHeader>

            {/* What we cook: the three menu highlights beside a dish photo. */}
            <section className="py-16 sm:py-20" aria-labelledby="cook-heading">
                <div className={`${CONTAINER} grid items-start gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14`}>
                    {featurePhoto && featureDish && (
                        <figure>
                            <div className="aspect-[4/3] overflow-hidden bg-ink-800">
                                <DishImage photo={featurePhoto} alt={featureDish.name} sizes="(min-width: 768px) 45vw, 100vw" />
                            </div>
                            <figcaption className="mt-3 text-sm text-white/55">{featureDish.name}</figcaption>
                        </figure>
                    )}
                    <div>
                        <Eyebrow>What We Cook</Eyebrow>
                        <h2 id="cook-heading" className={`mt-3 ${H2}`}>From the rice pot to the teatime table.</h2>
                        <ul className="mt-7 divide-y divide-brand-gold-deep/20 border-y border-brand-gold-deep/20">
                            {MENU_HIGHLIGHTS.map((item) => (
                                <li key={item.title} className="py-5">
                                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-brand-gold/85">{item.category}</p>
                                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-white">{item.title}</h3>
                                    <p className="mt-2 leading-7 text-white/65">{item.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {menuLocation && (
                <section className="pb-16 sm:pb-20" aria-labelledby="signatures-heading">
                    <div className={CONTAINER}>
                        <Eyebrow>Our Signatures</Eyebrow>
                        <h2 id="signatures-heading" className={`mb-9 mt-3 ${H2}`}>Dishes worth the drive.</h2>
                        <SignatureDishes locationSlug={menuLocation.slug} />
                    </div>
                </section>
            )}

            {menuLocation && (
                <section className="pb-16 sm:pb-20" aria-labelledby="weekly-heading">
                    <div className={CONTAINER}>
                        <Eyebrow>Weekly Specials · {menuLocation.shortName}</Eyebrow>
                        <h2 id="weekly-heading" className={`mb-8 mt-3 ${H2}`}>A different taste of home, every day.</h2>
                        <WeeklySpecialsStrip locationSlug={menuLocation.slug} />
                    </div>
                </section>
            )}

            <section className="pb-20" aria-labelledby="kitchen-locations-heading">
                <div className={CONTAINER}>
                    <Eyebrow>Where to Find 5Spice Kitchen</Eyebrow>
                    <h2 id="kitchen-locations-heading" className={`mt-3 ${H2}`}>Kitchen locations</h2>
                    <ul className="mt-7 divide-y divide-brand-gold-deep/20 border-y border-brand-gold-deep/20">
                        {kitchens.map((location) => (
                            <li key={location.slug} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="font-serif text-xl font-semibold text-white">{getLocationLabel(location)}</p>
                                    <p className="mt-1 flex items-start gap-2 text-sm text-white/60">
                                        <MapPin size={15} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                                        <span>{location.address.full} · <span className={location.status === 'open' ? 'text-brand-green' : 'text-brand-gold'}>{location.statusLabel}</span></span>
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {hasPublicMenu(location) && <Link to={`/locations/${location.slug}/menu`} className={BTN_GHOST}>Menu</Link>}
                                    <Link to={`/locations/${location.slug}`} className={BTN_GHOST}>Details</Link>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 grid gap-5 md:grid-cols-2">
                        <Link to="/catering" className={`group ${CARD} p-7 transition-colors hover:border-brand-gold/50`}>
                            <HandHeart className="mb-4 text-brand-gold" size={28} strokeWidth={1.4} aria-hidden="true" />
                            <h2 className="font-serif text-2xl font-semibold text-white">Planning an event?</h2>
                            <p className="mt-3 text-sm leading-7 text-white/60">Weddings, family celebrations, and corporate catering.</p>
                            <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                                Explore Catering <ArrowRight size={15} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                            </span>
                        </Link>
                        <Link to="/pickup" className={`group ${CARD} p-7 transition-colors hover:border-brand-gold/50`}>
                            <Utensils className="mb-4 text-brand-gold" size={28} strokeWidth={1.4} aria-hidden="true" />
                            <h2 className="font-serif text-2xl font-semibold text-white">Ordering</h2>
                            <p className="mt-3 text-sm leading-7 text-white/60">See current ordering options by location.</p>
                            <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                                Order Online <ArrowRight size={15} className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Kitchen;
