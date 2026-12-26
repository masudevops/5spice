import React from 'react';
import { ArrowUpRight, Gift, MapPin, Sparkles } from 'lucide-react';
import { useSecondTicker } from '../hooks/useCampaign';
import { getCountdown } from '../utils/campaign';

const UNITS = [
    { key: 'days', label: 'Days', one: 'day' },
    { key: 'hours', label: 'Hours', one: 'hour' },
    { key: 'minutes', label: 'Minutes', one: 'minute' },
    { key: 'seconds', label: 'Seconds', one: 'second' },
];

const spoken = (value, unit) => `${value} ${unit.one}${value === 1 ? '' : 's'}`;

// Days | Hours | Minutes | Seconds. Screen readers get a minute-level summary
// as the timer's name instead of hearing every second (role="timer" is never
// announced on its own).
const Countdown = ({ target }) => {
    const left = getCountdown(target, useSecondTicker());
    const label = `${UNITS.slice(0, 3).map((unit) => spoken(left[unit.key], unit)).join(', ')} until the Grand Opening`;
    return (
        <div role="timer" aria-label={label} className="grid w-full max-w-[24rem] grid-cols-4 gap-2 sm:gap-3">
            {UNITS.map((unit) => (
                <div key={unit.key} aria-hidden="true" className="flex flex-col items-center border border-brand-gold-deep/35 bg-ink-900/80 px-0.5 py-2.5 sm:py-3">
                    <span className="font-sans text-[1.75rem] font-semibold leading-none tabular-nums text-brand-gold sm:text-4xl">
                        {String(left[unit.key]).padStart(2, '0')}
                    </span>
                    <span className="mt-1.5 whitespace-nowrap text-[0.5625rem] font-semibold uppercase tracking-[0.04em] text-white/62 [overflow-wrap:normal] min-[360px]:text-[0.625rem] min-[360px]:tracking-[0.06em] sm:text-[0.6875rem] sm:tracking-[0.16em]">
                        {unit.label}
                    </span>
                </div>
            ))}
        </div>
    );
};

// Grand Opening band at the top of the homepage, above the hero. What it says
// and when comes from data/campaigns.js; LaunchLanding only shows it while a
// phase is running.
const OpeningCountdown = ({ campaign, phase }) => {
    const hasSide = phase.countdown || phase.note;
    return (
        <section aria-labelledby="opening-heading" className="relative z-10 px-4 pt-4 sm:px-8 sm:pt-6 lg:px-12">
            <div className="animate-fade-in-up relative mx-auto max-w-7xl overflow-hidden border border-brand-gold-deep/40 bg-ink-800/90 shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(var(--color-gold)/0.14),transparent_62%)]" aria-hidden="true" />
                <div className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,transparent,rgb(var(--color-gold))_20%,rgb(var(--color-green))_50%,rgb(var(--color-gold))_80%,transparent)]" aria-hidden="true" />

                <div className={`relative grid gap-5 px-5 py-6 text-center sm:px-8 sm:py-7 lg:px-10 ${hasSide ? 'lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10 lg:text-left' : ''}`}>
                    <div>
                        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold sm:tracking-[0.24em]">
                            <Sparkles size={14} className="shrink-0" aria-hidden="true" />
                            {campaign.locationName}
                        </p>
                        <p className="mt-2 text-sm text-white/70">
                            {campaign.highlights.map((item, index) => (
                                <React.Fragment key={item}>
                                    {index > 0 && <span className="mx-2 hidden text-brand-gold-deep sm:inline" aria-hidden="true">|</span>}
                                    <span className="block whitespace-nowrap sm:inline">{item}</span>
                                </React.Fragment>
                            ))}
                        </p>
                        {phase.kicker && (
                            <p className="mt-4 inline-block text-balance border border-brand-gold-deep/45 bg-ink-900/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-cream">
                                {phase.kicker}
                            </p>
                        )}
                        <h2 id="opening-heading" className="mt-3 text-balance font-serif text-[1.75rem] font-bold leading-tight text-white sm:text-4xl">
                            {phase.headline}
                        </h2>
                    </div>
                    {hasSide && (
                        <div className="flex flex-col items-center gap-3">
                            {phase.countdown && <Countdown target={campaign.countdownTo} />}
                            {phase.note && <p className="text-sm font-semibold text-brand-gold sm:text-base">{phase.note}</p>}
                        </div>
                    )}
                </div>

                <div className="relative flex flex-col gap-4 border-t border-brand-gold-deep/20 bg-ink-900/40 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-10">
                    <p className="flex items-start gap-2 text-sm font-semibold text-brand-cream">
                        <Gift size={18} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                        <span>{campaign.perk}</span>
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:shrink-0 lg:justify-start">
                        <address className="flex items-start gap-2 text-sm not-italic text-white/70">
                            <MapPin size={17} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                            {campaign.address}
                        </address>
                        <a
                            href={campaign.directionsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-11 w-full items-center justify-center gap-2 bg-brand-green px-5 py-2.5 text-sm font-bold uppercase tracking-[0.14em] text-ink-900 transition-colors hover:bg-brand-green-light sm:w-auto"
                        >
                            Get Directions <ArrowUpRight size={16} aria-hidden="true" />
                            <span className="sr-only">(opens in a new tab)</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OpeningCountdown;
