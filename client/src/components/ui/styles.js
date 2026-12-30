// Shared class lists for the Dhaka Nights design, so buttons and labels look
// the same on every page. Colors are the brand tokens (src/index.css).

// Solid green button: dark text (white on this green fails WCAG AA).
export const BTN_PRIMARY = 'inline-flex min-h-11 items-center justify-center gap-2 bg-brand-green px-6 py-3.5 text-center text-sm font-bold uppercase tracking-[0.14em] text-ink-900 transition-colors hover:bg-brand-green-light sm:tracking-[0.16em]';

// Outlined gold button for secondary actions.
export const BTN_GHOST = 'inline-flex min-h-11 items-center justify-center gap-2 border border-brand-gold-deep/55 px-6 py-3.5 text-center text-sm font-bold uppercase tracking-[0.14em] text-brand-cream transition-colors hover:border-brand-gold hover:text-brand-gold sm:tracking-[0.16em]';

// Small gold label above a heading. Tighter letter spacing on phones keeps
// it on one line.
export const EYEBROW = 'text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold sm:tracking-[0.26em]';

// Section headings (h2) and the page width container.
export const H2 = 'text-balance font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-[2.75rem]';
export const CONTAINER = 'mx-auto max-w-7xl px-5 sm:px-8 lg:px-12';
export const CARD = 'border border-brand-gold-deep/25 bg-ink-800';
