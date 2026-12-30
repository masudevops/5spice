import { createElement } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Navigation, Phone } from 'lucide-react';
import { getLocationLabel, getOfferingLabels, hasPublicMenu } from '../data/locations';
import { toTelHref } from '../utils/phone';

// headingLevel: 'h2' on the Locations page, 'h3' under a section heading.
const LocationCard = ({ location, headingLevel = 'h2' }) => {
    return (
        <article className="flex flex-col border border-brand-gold-deep/25 bg-ink-800 p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
                {/* What the location offers: Kitchen, Market, or both. */}
                {getOfferingLabels(location).map((label) => (
                    <span key={label} className="border border-brand-gold-deep/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-cream/85">
                        {label}
                    </span>
                ))}
                {location.statusLabel && (
                    <span className={`px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] ${location.status === 'open' ? 'bg-brand-green/15 text-brand-green' : 'bg-brand-gold/15 text-brand-gold'}`}>
                        {location.statusLabel}
                    </span>
                )}
            </div>

            {createElement(headingLevel, { className: 'mt-5 font-serif text-2xl font-semibold leading-tight text-white sm:text-3xl' }, getLocationLabel(location))}
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-brand-gold/80">{location.cuisineTagline}</p>

            {/* Skipped when it would just repeat the badge (e.g. "Opening Soon"). */}
            {location.status === 'coming-soon' && location.openingText && location.openingText !== location.statusLabel && (
                <p className="mt-3 text-sm font-semibold text-brand-gold">{location.openingText}</p>
            )}

            <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/62">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                {location.address.full}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
                {hasPublicMenu(location) && (
                    <Link
                        to={`/locations/${location.slug}/menu`}
                        className="inline-flex items-center gap-2 bg-brand-green px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-brand-green-light"
                    >
                        View Menu <ArrowRight size={15} />
                    </Link>
                )}
                {location.status === 'open' && location.phone && (
                    <a
                        href={toTelHref(location.phone)}
                        className="inline-flex items-center gap-2 border border-brand-gold-deep/35 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-cream transition-colors hover:border-brand-gold hover:text-white"
                    >
                        <Phone size={15} aria-hidden="true" /> Call
                    </a>
                )}
                <a
                    href={location.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-brand-gold-deep/35 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-gold transition-colors hover:border-brand-gold hover:text-white"
                >
                    <Navigation size={15} /> Directions
                </a>
            </div>
            <Link
                to={`/locations/${location.slug}`}
                className="mt-4 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
            >
                View Details <ArrowRight size={15} aria-hidden="true" />
            </Link>
        </article>
    );
};

export default LocationCard;
