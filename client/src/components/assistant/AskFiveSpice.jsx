import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';

// Ask 5Spice: a floating help button and chat window with answers to common
// questions. The answers are predefined (faqResponder.js) and the window says
// so; it never presents itself as a person or as AI. Rendered by Layout, so
// it appears on website pages only, never on the in-store TVs.
//
// Only this button ships with every page; the window and its answers (menus,
// locations, campaigns) load the first time it's opened, then stay mounted so
// the conversation survives closing and reopening.
// On phones the button sits above the Quick actions bar (4rem + safe area).
// z-[35]: above the menu's sticky category bar (z-30), below the header
// (z-40), the phone menu (z-[36]) and the Quick actions bar (z-50).

const AskPanel = lazy(() => import('./AskPanel'));

const LAUNCHER_POSITION = 'bottom-[calc(4rem+env(safe-area-inset-bottom)+0.75rem)] right-4 md:bottom-6 md:right-6';

const AskFiveSpice = () => {
    const [open, setOpen] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const launcherRef = useRef(null);

    const close = useCallback(() => {
        setOpen(false);
        // Back to the button that opened it.
        requestAnimationFrame(() => launcherRef.current?.focus());
    }, []);

    return (
        <>
            {!open && (
                <button
                    ref={launcherRef}
                    type="button"
                    onClick={() => {
                        setLoaded(true);
                        setOpen(true);
                    }}
                    aria-haspopup="dialog"
                    aria-label="Ask 5Spice: answers to common questions"
                    className={`fixed z-[35] ${LAUNCHER_POSITION} inline-flex h-14 items-center gap-2.5 border border-brand-gold-deep/60 bg-ink-950 px-4 text-brand-cream shadow-[0_14px_40px_rgba(0,0,0,0.5)] transition-colors hover:border-brand-gold hover:text-white`}
                >
                    <MessageCircle size={22} className="text-brand-gold" aria-hidden="true" />
                    <span className="hidden text-sm font-bold uppercase tracking-[0.14em] sm:inline">Ask 5Spice</span>
                </button>
            )}
            {loaded && (
                <Suspense fallback={null}>
                    <AskPanel open={open} onClose={close} />
                </Suspense>
            )}
        </>
    );
};

export default AskFiveSpice;
