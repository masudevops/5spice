import Price from '../Price';
import TvMedia from '../TvMedia';

const DOT_COLORS = ['bg-brand-gold', 'bg-brand-green', 'bg-brand-gold', 'bg-brand-green', 'bg-brand-gold'];

// Promo template 'opening-offer': a celebration board (TV 7). One offer in
// large type (e.g. 15% OFF), a heading, dates and hours, a list of dishes
// with their menu prices, and a full-width banner of free items. The slide's
// dish fills the screen and is marked in the list; one slide per featured
// dish makes the photo rotate. An optional Google review QR sits bottom
// right, and the fine print and banner narrow to make room for it. All
// wording comes from promotions.js.
// The menu's quantity shows small beside the name ("Fuchka (6 pcs)" shows as
// "Fuchka  6 pcs"), owner's choice (2027-01-01).
const QUANTITY = /\s*\((\d+\s*pcs?)\)$/i;
const withoutQuantity = (name) => name.replace(QUANTITY, '');
const quantityOf = (name) => name.match(QUANTITY)?.[1] ?? null;
const BENGALI = /[\u0980-\u09FF]/;

// Google's "G" in its four colors, beside the review QR.
const GoogleLogo = ({ className }) => (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
);

const OpeningOffer = ({ slide, logo, location }) => {
    const { dish, dishes, moreDishes, media, eyebrow, headline, offer, offerWord, offerNote, offerWhen, dates, hours, listTitle, moreTitle, banner, finePrint, review, dishNotes, salePrices, hidePrices } = slide;
    const bengaliEyebrow = BENGALI.test(eyebrow ?? '');
    const [offerValue, offerUnit] = offer?.match(/^(\d+)(\D*)$/)?.slice(1) ?? [offer, ''];
    return (
        <div className="relative h-full overflow-hidden">
            <div className="absolute inset-0">
                <TvMedia media={media} frameClassName="h-full" />
            </div>
            <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{ background: 'linear-gradient(90deg, rgb(var(--color-ink-900) / 0.96) 0%, rgb(var(--color-ink-900) / 0.88) 44%, rgb(var(--color-ink-900) / 0.38) 62%, rgb(var(--color-ink-900) / 0.04) 80%), linear-gradient(0deg, rgb(var(--color-ink-900) / 0.85) 0%, rgb(var(--color-ink-900) / 0) 24%)' }}
            />
            {/* Double gold frame: the "special edition" mark. */}
            <div className="pointer-events-none absolute inset-[28px] border-2 border-brand-gold/45" aria-hidden="true">
                <div className="absolute inset-[10px] border border-brand-gold/20" />
            </div>

            <div className="absolute left-20 right-20 top-16 flex items-center justify-between">
                <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="mix-blend-lighten h-[100px] w-auto" />
                {location.halal && (
                    <p className="flex items-center gap-3 bg-ink-900/75 px-5 py-2 text-[28px] font-semibold text-brand-cream/95">
                        <span className="h-3 w-3 rounded-full bg-brand-green" aria-hidden="true" />
                        100% Zabiha Halal
                    </p>
                )}
            </div>

            {/* Without an offer block, the heading sits lower and larger to fill the space. */}
            <div className={`absolute left-20 w-[900px] ${offer ? 'top-[196px]' : 'top-[262px]'}`}>
                {eyebrow && (bengaliEyebrow
                    ? <p lang="bn" className="font-bengali-display text-[84px] font-semibold leading-[1.2] text-brand-gold">{eyebrow}</p>
                    : <p className={`font-serif font-semibold italic leading-none text-brand-gold ${offer ? 'text-[64px]' : 'text-[76px]'}`}>{eyebrow}</p>)}
                {headline && <h1 className={`mt-2 font-serif font-bold leading-[1.02] text-white ${offer ? 'text-[96px]' : 'text-[136px]'}`}>{headline}</h1>}
                <div className="mt-6 flex gap-3" aria-hidden="true">
                    {DOT_COLORS.map((color, index) => <span key={index} className={`h-3 w-3 rounded-full ${color}`} />)}
                </div>
                {offer && (
                    <div className="mt-7 flex items-center gap-9">
                        <p className="flex items-start font-serif text-[250px] font-bold lining-nums leading-[0.78] tracking-[-4px] text-brand-gold">
                            {offerValue}
                            {offerUnit && <span className="ml-2 text-[134px] leading-none tracking-normal">{offerUnit}</span>}
                        </p>
                        <div className="flex flex-col gap-4">
                            {offerWord && <p className="text-[116px] font-bold leading-[0.8] tracking-[6px] text-white">{offerWord}</p>}
                            {offerNote && <p className="text-[34px] font-bold uppercase tracking-[0.16em] text-brand-cream">{offerNote}</p>}
                            {offerWhen && <p className="-mt-2 text-[34px] font-bold tracking-[0.06em] text-brand-gold">{offerWhen}</p>}
                        </div>
                    </div>
                )}
                {dates?.length > 0 && (
                    <p className={`font-semibold tracking-[0.06em] text-brand-cream/92 ${offer ? 'mt-7 text-[30px]' : 'mt-10 text-[34px]'}`}>
                        {dates.map((entry, index) => (
                            <span key={entry.label} className={offer ? '' : 'block'}>
                                {offer && index > 0 && <span className="mx-3 text-brand-gold-deep">·</span>}
                                <span className="font-bold text-brand-gold">{entry.label}</span> {entry.text}
                            </span>
                        ))}
                    </p>
                )}
                {hours && <p className={`font-semibold uppercase tracking-[0.14em] text-brand-cream/92 ${offer ? 'mt-2 text-[28px]' : 'mt-4 text-[32px]'}`}>{hours}</p>}
            </div>

            {(dishes.length > 0 || moreDishes.length > 0) && (
                <div className="absolute right-20 top-[150px] w-[860px] border-t-4 border-brand-gold bg-ink-900/85 px-9 pb-4 pt-5">
                    {listTitle && <p className="mb-2 font-serif text-[40px] italic leading-none text-brand-gold">{listTitle}</p>}
                    <ul>
                        {dishes.map((item) => (
                            <li key={item.id} className={`border-l-[6px] py-1.5 pl-5 ${item.id === dish?.id ? 'border-brand-green' : 'border-transparent'}`}>
                                <div className="flex items-baseline justify-between gap-5">
                                    <span className="font-serif text-[44px] font-bold leading-tight text-white">
                                        {withoutQuantity(item.name)}
                                        {quantityOf(item.name) && <span className="ml-4 font-sans text-[28px] font-semibold text-brand-cream/80">{quantityOf(item.name)}</span>}
                                    </span>
                                    {!hidePrices?.includes(item.id) && (salePrices?.[item.id] != null ? (
                                        <span className="flex shrink-0 items-baseline gap-4">
                                            <s className="text-[32px] font-semibold text-brand-cream/60 decoration-[3px]">
                                                <span className="sr-only">was </span>${item.price?.toFixed(2)}
                                            </s>
                                            <Price price={salePrices[item.id]} className="text-[50px]" />
                                        </span>
                                    ) : <Price price={item.price} className="text-[42px]" />)}
                                </div>
                                {dishNotes?.[item.id] && <p className="text-[26px] font-semibold leading-tight text-brand-cream/85">{dishNotes[item.id]}</p>}
                            </li>
                        ))}
                    </ul>
                    {moreDishes.length > 0 && (
                        <>
                            {moreTitle && (
                                <p className="mb-0 mt-3 border-t border-brand-gold-deep/45 pt-3 text-[24px] font-semibold uppercase tracking-[0.16em] text-brand-cream/80">{moreTitle}</p>
                            )}
                            <ul className="grid grid-cols-2 gap-x-10">
                                {moreDishes.map((item) => (
                                    <li key={item.id} className="flex items-baseline justify-between gap-4 py-1">
                                        <span className="whitespace-nowrap text-[30px] font-semibold text-brand-cream">{withoutQuantity(item.name)}</span>
                                        <Price price={item.price} className="text-[28px]" />
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            )}

            {finePrint?.length > 0 && (
                <p className={`absolute bottom-[202px] left-[58px] bg-ink-900/90 px-5 py-3 text-center font-semibold text-brand-cream ${review ? 'right-[714px] text-[28px]' : 'right-[58px] text-[30px]'}`}>
                    {finePrint.map((line, index) => (
                        <span key={line}>
                            {index > 0 && <span className="mx-4 text-brand-gold">◆</span>}
                            {line}
                        </span>
                    ))}
                </p>
            )}
            {banner && (
                <div className={`absolute bottom-[58px] left-[58px] flex flex-col items-center bg-brand-green pb-4 pt-5 text-ink-900 ${review ? 'right-[714px] px-6' : 'right-[58px] px-10'}`}>
                    <p className="flex items-center gap-8">
                        {banner.lead && <span className={`font-serif font-bold italic leading-none ${review ? 'text-[56px]' : 'text-[66px]'}`}>{banner.lead}</span>}
                        <span className={`font-bold uppercase leading-none tracking-[0.08em] ${review ? 'text-[50px]' : 'text-[60px]'}`}>
                            {banner.items.map((item, index) => (
                                <span key={item}>
                                    {index > 0 && <span className="mx-[18px] opacity-55">•</span>}
                                    {item}
                                </span>
                            ))}
                        </span>
                    </p>
                    {banner.note && <p className="mt-2 text-[34px] font-bold uppercase leading-none tracking-[0.18em]">{banner.note}</p>}
                </div>
            )}
            {review && (
                <div className="absolute bottom-[58px] right-[58px] flex h-[232px] w-[640px] items-center gap-6 border-t-4 border-brand-gold bg-ink-900/90 py-2 pl-7 pr-2">
                    <div className="flex-1">
                        <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-white">
                            <GoogleLogo className="h-[40px] w-[40px]" />
                        </span>
                        <p className="mt-4 font-serif text-[38px] font-semibold italic leading-tight text-brand-gold">{review.heading}</p>
                        <p className="mt-2 text-[28px] font-bold leading-tight text-white [text-wrap:balance]">{review.text}</p>
                        {review.cta && <p className="mt-3 text-[21px] font-bold uppercase tracking-[0.12em] text-brand-cream/90">{review.cta}</p>}
                    </div>
                    <img src={review.qr} alt={`QR code: ${review.cta ?? review.text}`} width="212" height="212" className="h-[212px] w-[212px] shrink-0" />
                </div>
            )}
        </div>
    );
};

export default OpeningOffer;
