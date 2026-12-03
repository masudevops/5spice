import { SOCIAL_LINKS } from '../../config/site';

// Header and footer around a menu board: logo and screen title on top, and a
// short footer (halal note, ordering, Instagram) readable from across the room. (On every TV logo,
// mix-blend-lighten lets the background show through the logo file's black
// surround, so no box edge shows; the artwork itself is untouched.)
const MenuFrame = ({ screen, logo, children }) => (
    <>
        <header className="flex h-[136px] shrink-0 items-center gap-8 border-b border-brand-gold-deep/30 px-16">
            <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="mix-blend-lighten h-[108px] w-auto" />
            <span className="h-[84px] w-px bg-brand-gold-deep/60" aria-hidden="true" />
            {screen && <h1 className="flex-1 whitespace-nowrap font-serif text-[72px] font-bold leading-tight text-white">{screen.title}</h1>}
        </header>
        {children}
        <footer className="mt-auto flex h-[56px] shrink-0 items-center justify-between border-t border-brand-gold-deep/30 px-16 text-[27px] text-brand-cream/86">
            <p className="flex items-center">
                {screen?.location.halal && (
                    <>
                        <span className="mr-3 h-3.5 w-3.5 rounded-full bg-brand-green" aria-hidden="true" />
                        <span className="font-semibold text-brand-cream">100% Zabiha Halal</span>
                        <span className="mx-4 text-brand-gold-deep/70" aria-hidden="true">|</span>
                    </>
                )}
                Order at the counter <span className="mx-4 text-brand-gold-deep/70" aria-hidden="true">|</span> <span className="font-semibold text-brand-gold">Catering available</span>, ask our team
            </p>
            <p className="font-semibold text-brand-gold">{SOCIAL_LINKS.instagramHandle}</p>
        </footer>
    </>
);

export default MenuFrame;
