import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, HandHeart, Menu, Navigation, Phone, X } from 'lucide-react';
import clsx from 'clsx';
import { isComingSoonMode, LOGOS } from '../config/site';
import { anyVisibleLocationHasFlag, getCateringOpenLocations, getDefaultMenuLocation, getOpenLocations, getOrderingLocations } from '../data/locations';
import { useSelectedLocation } from '../hooks/useSelectedLocation';
import { toTelHref } from '../utils/phone';

// Navigation is by business, not by place: Kitchen, Market, Menu, Catering,
// Locations, About Us. Market shows while any location has one; Menu goes
// straight to the first public menu (Murphy's), so there's no location picker
// until a second menu is published. `match` marks the link as current on
// related pages too.
const buildNavLinks = () => {
  const menuLocation = getDefaultMenuLocation();
  return [
    { name: 'Kitchen', path: '/kitchen' },
    ...(anyVisibleLocationHasFlag('hasMarket') ? [{ name: 'Market', path: '/market', match: (pathname) => pathname === '/market' || pathname === '/sales' }] : []),
    ...(menuLocation ? [{ name: 'Menu', path: `/locations/${menuLocation.slug}/menu`, match: (pathname) => /^\/locations\/[^/]+\/menu$/.test(pathname) }] : []),
    { name: 'Catering', path: '/catering', match: (pathname) => pathname.startsWith('/catering') },
    { name: 'Locations', path: '/locations', match: (pathname) => pathname.startsWith('/locations') && !/\/menu$/.test(pathname) },
    { name: 'About Us', path: '/about', match: (pathname) => pathname === '/about' || pathname === '/contact' },
  ];
};

const isCurrent = (link, pathname) => (link.match ? link.match(pathname) : pathname === link.path);

// Phone action bar (B's sticky bar): the things a visitor on a phone wants
// first, for the first open location. Each item hides when it has no target.
const buildActionLinks = () => {
  const menuLocation = getDefaultMenuLocation();
  const openLocation = getOpenLocations()[0];
  return [
    menuLocation && { name: 'Menu', to: `/locations/${menuLocation.slug}/menu`, icon: BookOpen },
    openLocation?.googleMapsUrl && { name: 'Directions', href: openLocation.googleMapsUrl, icon: Navigation, label: `Directions to ${openLocation.displayName} ${openLocation.shortName}` },
    openLocation?.phone && { name: 'Call', href: toTelHref(openLocation.phone), icon: Phone, label: `Call ${openLocation.displayName} ${openLocation.shortName}, ${openLocation.phone}` },
    getCateringOpenLocations().length > 0 && { name: 'Catering', to: '/catering', icon: HandHeart },
  ].filter(Boolean);
};

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { visibleLocations } = useSelectedLocation();
  const menuButtonRef = useRef(null);
  const menuRef = useRef(null);
  const headerRef = useRef(null);
  const bottomBarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard focus never ends up hidden behind the sticky header or the
  // phone bottom bar: if it lands under either, scroll it into the clear.
  useEffect(() => {
    const keepClear = (target) => {
      const header = headerRef.current;
      const bar = bottomBarRef.current;
      const rect = target.getBoundingClientRect();
      // Large regions (e.g. <main> after "Skip to content") position themselves.
      if (rect.height > window.innerHeight / 2) return;
      const gap = 12;
      if (bar && getComputedStyle(bar).display !== 'none') {
        const overlap = rect.bottom + gap - bar.getBoundingClientRect().top;
        if (overlap > 0) {
          window.scrollBy({ top: overlap });
          return;
        }
      }
      if (header) {
        const overlap = header.getBoundingClientRect().bottom + gap - rect.top;
        if (overlap > 0) window.scrollBy({ top: -overlap });
      }
    };
    const handleFocusIn = (event) => {
      const target = event.target;
      if (!(target instanceof Element) || target.closest('header, [data-fixed-bar], #mobile-menu, [data-skip-link]')) return;
      // The browser scrolls a newly focused element into view itself (smoothly,
      // with scroll-behavior: smooth), so check after the next frame and again
      // once that scroll has settled.
      const check = () => {
        if (document.activeElement === target) keepClear(target);
      };
      requestAnimationFrame(check);
      setTimeout(check, 400);
    };
    document.addEventListener('focusin', handleFocusIn);
    return () => document.removeEventListener('focusin', handleFocusIn);
  }, []);

  // Keyboard support for the full-screen mobile menu: focus moves into it,
  // Tab stays inside it (plus the close button), and Escape closes it.
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const menu = menuRef.current;
    const focusable = () => [menuButtonRef.current, ...menu.querySelectorAll('a[href], button')].filter(Boolean);
    menu.querySelector('a[href], button')?.focus();

    const handleKeyDown = (event) => {
      // An open location dropdown inside the menu handles Escape itself.
      if (event.defaultPrevented) return;
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (!items.includes(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  if (isComingSoonMode) {
    return null;
  }

  const navLinks = buildNavLinks();
  const actionLinks = buildActionLinks();
  // "Order Online" goes to /pickup, which opens straight on the location
  // when only one takes restaurant orders and offers a selector once several
  // do (both from location data). Until any location takes orders, it offers
  // catering (if any location is booking) rather than a page with nothing to
  // order.
  const takingOrders = getOrderingLocations().length > 0;
  const cateringOpen = getCateringOpenLocations().length > 0;
  const primaryAction = !takingOrders && cateringOpen
    ? { to: '/catering', label: 'Request Catering' }
    : { to: '/pickup', label: 'Order Online' };

  return (
    <>
      {/* Status line for every location, linking to its page. Hidden on the
          homepage (which leads with the opening band) and on phones. */}
      {location.pathname !== '/' && (
        <nav aria-label="Location status" className="hidden border-b border-brand-gold-deep/15 bg-ink-950 text-xs text-brand-cream/70 md:block">
          <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-x-6 gap-y-1 px-5 py-2 lg:px-8">
            {visibleLocations.map((loc) => (
              <li key={loc.slug}>
                <Link to={`/locations/${loc.slug}`} className="inline-flex items-center gap-2 py-1 transition-colors hover:text-white">
                  <span className={clsx('h-1.5 w-1.5 rounded-full', loc.status === 'open' ? 'bg-brand-green' : 'bg-brand-gold')} aria-hidden="true" />
                  <span className="font-semibold text-brand-cream/90">{loc.shortName}</span>
                  <span>{loc.openingText}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <header
        ref={headerRef}
        className={clsx(
          'sticky top-0 z-40 border-b backdrop-blur-xl transition-all duration-300',
          isScrolled
            ? 'border-brand-gold-deep/25 bg-ink-900/92 shadow-[0_18px_60px_rgba(0,0,0,0.28)]'
            : 'border-brand-gold-deep/12 bg-ink-900/82'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center" aria-label="5Spice Market & Kitchen home">
            <img
              src={LOGOS.wide}
              width={LOGOS.wideWidth}
              height={LOGOS.wideHeight}
              alt="5Spice Market & Kitchen"
              className="h-12 w-auto object-contain transition-opacity hover:opacity-90 sm:h-14 xl:h-[4.25rem]"
            />
          </Link>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = isCurrent(link, location.pathname);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={clsx(
                    'relative whitespace-nowrap py-2 text-sm font-medium tracking-[0.08em] transition-colors xl:tracking-[0.14em]',
                    isActive ? 'text-brand-gold' : 'text-brand-cream/78 hover:text-white'
                  )}
                >
                  {link.name}
                  <span
                    className={clsx(
                      'absolute inset-x-0 -bottom-1 h-px bg-brand-gold transition-transform',
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:ml-auto md:flex lg:ml-0">
            <Link
              to={primaryAction.to}
              className="whitespace-nowrap bg-brand-green px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] text-ink-900 transition-colors hover:bg-brand-green-light xl:px-5 xl:tracking-[0.16em]"
            >
              {primaryAction.label}
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-brand-gold-deep/30 text-brand-cream transition-colors hover:border-brand-gold hover:text-brand-gold lg:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div id="mobile-menu" ref={menuRef} className="fixed inset-0 z-[36] overflow-y-auto bg-ink-900 px-6 pb-28 pt-24 lg:hidden">
          <nav className="mx-auto flex max-w-sm flex-col" aria-label="Mobile navigation">
            {navLinks.map((link) => {
              const isActive = isCurrent(link, location.pathname);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={clsx(
                    'border-b border-white/[0.07] py-4 font-serif text-2xl font-semibold transition-colors hover:text-brand-gold',
                    isActive ? 'text-brand-gold' : 'text-brand-cream'
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="border-b border-white/[0.07] py-4 font-serif text-2xl font-semibold text-brand-cream transition-colors hover:text-brand-gold">
              Contact
            </Link>
            <Link to={primaryAction.to} onClick={() => setMobileMenuOpen(false)} className="mt-6 bg-brand-green px-5 py-4 text-center font-bold uppercase tracking-[0.18em] text-ink-900">
              {primaryAction.label}
            </Link>
          </nav>
        </div>
      )}

      {actionLinks.length > 0 && (
        <nav ref={bottomBarRef} data-fixed-bar className="fixed bottom-0 left-0 right-0 z-50 border-t border-brand-gold-deep/25 bg-ink-950/95 pb-safe shadow-[0_-18px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl md:hidden" aria-label="Quick actions">
          <ul className="mx-auto grid h-16 max-w-md" style={{ gridTemplateColumns: `repeat(${actionLinks.length}, minmax(0, 1fr))` }}>
            {actionLinks.map((link) => {
              const Icon = link.icon;
              const isActive = link.to && location.pathname === link.to;
              const className = clsx(
                'flex h-full flex-col items-center justify-center gap-1 border-r border-white/[0.06] text-xs font-semibold tracking-[0.04em] last:border-r-0',
                isActive ? 'text-brand-gold' : 'text-brand-cream/80 hover:text-white'
              );
              return (
                <li key={link.name} className="h-full">
                  {link.to ? (
                    <Link to={link.to} aria-current={isActive ? 'page' : undefined} className={className}>
                      <Icon size={19} className="text-brand-gold" aria-hidden="true" />
                      {link.name}
                    </Link>
                  ) : (
                    <a href={link.href} aria-label={link.label} {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className={className}>
                      <Icon size={19} className="text-brand-gold" aria-hidden="true" />
                      {link.name}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </>
  );
};

export default Navbar;
