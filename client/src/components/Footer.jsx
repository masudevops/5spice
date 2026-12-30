import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { LOGOS, SOCIAL_LINKS } from '../config/site';
import { anyVisibleLocationHasFlag, getDefaultMenuLocation, getLocationLabel, getMarketLocations, getVisibleLocations } from '../data/locations';
import { toTelHref } from '../utils/phone';

// Labels match the main navigation so pages are named the same everywhere.
// Weekly Deals belongs to the Market (linked from the Market and market
// location pages), and the catering email lives on the Catering page.
const buildLinkGroups = () => {
    const menuLocation = getDefaultMenuLocation();
    return [
        {
            title: 'Explore',
            links: [
                ['Home', '/'],
                ['Kitchen', '/kitchen'],
                ...(anyVisibleLocationHasFlag('hasMarket') ? [['Market', '/market']] : []),
                ...(menuLocation ? [['Menu', `/locations/${menuLocation.slug}/menu`]] : []),
                ['Locations', '/locations'],
            ],
        },
        {
            title: 'Services',
            links: [
                ['Catering', '/catering'],
                ['Order Online', '/pickup'],
                ['About Us', '/about'],
                ['Contact', '/contact'],
            ],
        },
    ];
};

// Brand line from the location data (no place names), so it stays true as
// locations open; the Locations column beside it names each one.
const brandBlurb = () => {
    const markets = getMarketLocations();
    const market = !markets.length ? ''
        : markets.some((location) => location.status === 'open') ? ' and a premium halal market'
            : ', with a premium halal market on the way';
    return `Five spices. One home. Authentic halal Bangladeshi cooking${market}, proudly serving North Texas.`;
};

const linkClass = 'inline-flex min-h-11 items-center transition-colors hover:text-white md:min-h-0 md:py-1.5';

const Footer = () => {
    const visibleLocations = getVisibleLocations();

    return (
        <footer className="relative z-10 border-t border-brand-gold-deep/25 bg-ink-950 pb-24 pt-14 text-brand-cream md:pb-10 md:pt-16">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1.45fr]">
                    <div>
                        <img
                            src={LOGOS.wide}
                            width={LOGOS.wideWidth}
                            height={LOGOS.wideHeight}
                            loading="lazy"
                            alt="5Spice Market & Kitchen"
                            className="h-14 w-auto object-contain"
                        />
                        <p className="mt-5 max-w-xs text-sm leading-7 text-white/62">
                            {brandBlurb()}
                        </p>
                        <div className="mt-6 flex items-center gap-3">
                            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" aria-label="5Spice Market on Facebook" className="flex h-11 w-11 items-center justify-center border border-brand-gold-deep/30 text-white/75 transition-colors hover:border-brand-gold hover:text-brand-gold">
                                <Facebook size={19} />
                            </a>
                            <a href={SOCIAL_LINKS.instagramUrl} target="_blank" rel="noreferrer" aria-label="5Spice Market on Instagram" className="flex h-11 w-11 items-center justify-center border border-brand-gold-deep/30 text-white/75 transition-colors hover:border-brand-gold hover:text-brand-gold">
                                <Instagram size={19} />
                            </a>
                            <span className="text-sm text-white/55">{SOCIAL_LINKS.instagramHandle}</span>
                        </div>
                    </div>

                    {/* Explore and Services sit side by side on phones too. */}
                    <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:col-span-1 lg:col-span-2">
                        {buildLinkGroups().map((group) => (
                            <div key={group.title}>
                                <h2 className="mb-4 font-serif text-lg font-semibold text-brand-gold">{group.title}</h2>
                                <ul className="text-sm text-white/65">
                                    {group.links.map(([label, href]) => (
                                        <li key={href}>
                                            <Link to={href} className={linkClass}>{label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                        {/* General email, under the links (a full row so it never breaks mid-address). */}
                        <div className="col-span-2 -mt-6 border-t border-white/10 pt-4 text-sm text-white/65">
                            <a href={`mailto:${SOCIAL_LINKS.email}`} className={`${linkClass} gap-2.5`}>
                                <Mail size={16} className="shrink-0 text-brand-gold" aria-hidden="true" />
                                {SOCIAL_LINKS.email}
                            </a>
                        </div>
                    </div>

                    {/* Every visible location from its data: name, status, address,
                        and phone only when the location has one. */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <h2 className="mb-4 font-serif text-lg font-semibold text-brand-gold">Locations</h2>
                        <ul className="grid gap-6 text-sm text-white/65 sm:grid-cols-2 lg:grid-cols-1">
                            {visibleLocations.map((loc) => (
                                <li key={loc.slug} className="border-l-2 border-brand-gold-deep/35 pl-4">
                                    <Link to={`/locations/${loc.slug}`} className="font-semibold text-white/90 transition-colors hover:text-white">
                                        {getLocationLabel(loc)}
                                    </Link>
                                    {loc.openingText && (
                                        <p className={`mt-1 text-[0.7rem] font-bold uppercase tracking-[0.1em] ${loc.status === 'open' ? 'text-brand-green' : 'text-brand-gold'}`}>
                                            {loc.openingText}
                                        </p>
                                    )}
                                    <a href={loc.googleMapsUrl} target="_blank" rel="noreferrer" className="mt-2 flex gap-2.5 py-1 leading-6 transition-colors hover:text-white">
                                        <MapPin size={16} className="mt-1 shrink-0 text-brand-gold" aria-hidden="true" />
                                        {loc.address.full}
                                    </a>
                                    {loc.phone && (
                                        <a href={toTelHref(loc.phone)} className="flex items-center gap-2.5 py-1 transition-colors hover:text-white">
                                            <Phone size={16} className="shrink-0 text-brand-gold" aria-hidden="true" />
                                            {loc.phone}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/60">
                    <p>&copy; {new Date().getFullYear()} 5Spice Market & Kitchen. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
