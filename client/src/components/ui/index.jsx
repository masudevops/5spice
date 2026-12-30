import clsx from 'clsx';
import { CONTAINER, EYEBROW } from './styles';

// Five dots, one for each spice in পাঁচফোড়ন.
export const SpiceDots = ({ className }) => (
    <div className={clsx('flex items-center gap-2.5', className)} aria-hidden="true">
        {['bg-brand-gold', 'bg-brand-green', 'bg-brand-gold', 'bg-brand-green', 'bg-brand-gold'].map((color, index) => (
            <span key={index} className={`h-1.5 w-1.5 rounded-full ${color}`} />
        ))}
    </div>
);

// Bengali heritage band (nakshi kantha stitch, src/index.css).
export const HeritageBand = ({ className }) => (
    <div className={clsx('heritage-band opacity-80', className)} aria-hidden="true" />
);

export const Eyebrow = ({ children, className }) => (
    <p className={clsx(EYEBROW, className)}>{children}</p>
);

// Page header for inner pages: eyebrow, h1, intro, optional actions.
export const PageHeader = ({ eyebrow, title, intro, children, heritage = false }) => (
    <section className="relative overflow-hidden border-b border-brand-gold-deep/25 bg-[radial-gradient(circle_at_20%_0%,rgb(var(--color-gold-deep)/0.14),transparent_40%)]">
        <div className={clsx(CONTAINER, 'py-14 sm:py-16 md:py-20')}>
            {eyebrow && <div className={EYEBROW}>{eyebrow}</div>}
            <h1 className="mt-4 max-w-4xl text-balance font-serif text-4xl font-bold leading-[1.06] text-white sm:text-5xl md:text-6xl">{title}</h1>
            {intro && <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-white/70 sm:text-lg sm:leading-8">{intro}</p>}
            {children}
        </div>
        {heritage && <HeritageBand />}
    </section>
);

// A 4:3 dish photo with responsive sources (data/photos.js).
export const DishImage = ({ photo, alt, sizes = '(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw', className, eager = false }) => (
    <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={clsx('h-full w-full object-cover', className)}
    />
);
