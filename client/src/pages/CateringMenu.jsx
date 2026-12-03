import { ShieldCheck } from 'lucide-react';
import NotFound from './NotFound';
import CateringContactButtons from '../components/CateringContactButtons';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { getCateringMenu } from '../data/menus';

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// $220, $3.50
const money = (amount) => `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;

// One dish's prices. Tray dishes: a Full Tray and a Half Tray column on
// larger screens, "Full tray $220 · Half tray $135" on phones. Dishes sold by
// the piece or cup: one price with its unit across both columns, never empty
// tray columns.
const DishPrices = ({ price }) => {
    if (price.each != null) {
        return (
            <p className="font-semibold text-brand-gold sm:col-span-2 sm:text-right">
                {money(price.each)} <span className="font-normal text-brand-cream/70">per {price.unit}</span>
            </p>
        );
    }
    const tray = (label, amount) => (
        <p className="flex items-baseline gap-2 sm:block sm:text-right">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-cream/60 sm:sr-only">{label}</span>
            <span className="font-semibold text-brand-gold">{amount != null ? money(amount) : '—'}</span>
        </p>
    );
    return (
        <>
            {tray('Full tray', price.fullTray)}
            {tray('Half tray', price.halfTray)}
        </>
    );
};

// The catering menu (catering.js), separate from every restaurant menu, the
// weekly specials, and the TVs. Standard prices show while `showPrices` is on;
// orders and custom quotes are by phone or email only (no online ordering).
const CateringMenu = () => {
    const menu = getCateringMenu();

    useDocumentHead(
        menu
            ? {
                title: 'Catering Menu & Prices | Halal Bangladeshi Catering in DFW | 5Spice',
                description: `${menu.halalStatement} Browse the 5Spice catering menu${menu.showPrices ? ' and tray prices' : ''}: Bangladeshi favorites for weddings, family celebrations, and corporate events.`,
            }
            : { title: 'Menu Not Found | 5Spice', noindex: true }
    );

    if (!menu) {
        return <NotFound />;
    }

    return (
        <div className="min-h-screen bg-ink-900 text-brand-cream">
            <section className="px-5 pt-14 pb-6 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-4xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-brand-gold">5Spice Catering</p>
                    <h1 className="mt-4 font-serif text-4xl font-bold text-white md:text-5xl">Catering Menu</h1>
                    <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-green">
                        <ShieldCheck size={18} aria-hidden="true" /> {menu.halalStatement}
                    </p>
                    <p className="mt-4 max-w-2xl leading-7 text-white/70">
                        {menu.showPrices
                            ? 'Our standard catering prices. Call or email our catering team to place an order, confirm availability, or request a custom quote.'
                            : 'Contact our catering team for pricing. Call or email us to place an order, confirm availability, or request a custom quote.'}
                    </p>
                    <CateringContactButtons className="mt-6" />
                </div>
            </section>

            <nav aria-label="Catering menu categories" className="px-5 sm:px-8 lg:px-12">
                <ul className="mx-auto flex max-w-4xl flex-wrap gap-2 border-y border-brand-gold-deep/20 py-3">
                    {menu.categories.map((category) => (
                        <li key={category.name}>
                            <a
                                href={`#${slugify(category.name)}`}
                                className="flex min-h-11 items-center border border-brand-gold-deep/25 px-4 text-xs font-bold uppercase tracking-[0.14em] text-brand-cream/78 transition-colors hover:border-brand-gold hover:text-brand-gold"
                            >
                                {category.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <section className="px-5 py-10 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-4xl space-y-14">
                    {menu.categories.map((category) => {
                        const id = slugify(category.name);
                        const hasTrays = menu.showPrices && category.items.some((item) => item.price?.each == null);
                        return (
                            <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-32">
                                <div className="flex items-end justify-between gap-6">
                                    <div>
                                        <h2 id={`${id}-heading`} className="font-serif text-3xl font-semibold text-white md:text-4xl">{category.name}</h2>
                                        <div aria-hidden="true" className="mt-3 flex items-center gap-2">
                                            <span className="h-px w-10 bg-brand-gold/70" />
                                            <span className="h-1.5 w-1.5 rotate-45 bg-brand-gold" />
                                            <span className="h-px w-10 bg-brand-gold/70" />
                                        </div>
                                    </div>
                                    {hasTrays && (
                                        <div aria-hidden="true" className="hidden grid-cols-[7rem_7rem] text-right text-xs font-bold uppercase tracking-[0.16em] text-brand-cream/60 sm:grid">
                                            <span>Full Tray</span>
                                            <span>Half Tray</span>
                                        </div>
                                    )}
                                </div>
                                <ul className="mt-4">
                                    {category.items.map((item) => (
                                        <li
                                            key={item.id}
                                            className={`grid gap-x-6 gap-y-1 border-b border-brand-gold-deep/15 py-4 ${menu.showPrices ? 'sm:grid-cols-[1fr_7rem_7rem] sm:items-baseline' : ''}`}
                                        >
                                            <div>
                                                <h3 className="font-serif text-lg font-semibold text-white sm:text-xl">{item.name}</h3>
                                                {item.note && <p className="mt-0.5 text-sm text-white/60">{item.note}</p>}
                                            </div>
                                            {item.price && (
                                                <div className="flex flex-wrap gap-x-6 gap-y-1 sm:contents">
                                                    <DishPrices price={item.price} />
                                                </div>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        );
                    })}

                    <div className="border border-brand-gold-deep/25 bg-ink-850 p-7">
                        {menu.priceNote && <p className="text-sm leading-6 text-white/70">{menu.priceNote}</p>}
                        <h2 className={`font-serif text-2xl font-semibold text-brand-gold ${menu.priceNote ? 'mt-6' : ''}`}>Ready to order?</h2>
                        <p className="mt-2 leading-7 text-white/62">
                            {menu.showPrices
                                ? 'Call or email our catering team. Customized packages are available for large orders and special occasions.'
                                : 'Contact our catering team for pricing. Customized packages are available for large orders and special occasions.'}
                        </p>
                        <CateringContactButtons className="mt-5" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CateringMenu;
