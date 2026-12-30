import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail, Phone, Send, X } from 'lucide-react';
import { SpiceDots } from '../ui';
import { toTelHref } from '../../utils/phone';
import { faqResponder } from './faqResponder';
import { fallbackReply } from './knowledge';

// The Ask 5Spice chat window (loaded on first open, see AskFiveSpice.jsx).
// It only talks to its `responder` (faqResponder.js today), so a different
// responder can be swapped in without changing this interface.

const PANEL_POSITION = 'inset-x-3 bottom-[calc(4rem+env(safe-area-inset-bottom)+0.75rem)] max-h-[min(34rem,calc(100dvh-10rem))] md:inset-x-auto md:bottom-6 md:right-6 md:w-[24rem] md:max-h-[min(38rem,calc(100dvh-3rem))]';

const GREETING = {
    role: 'assistant',
    text: ['Hi! Pick a question below, or type your own.'],
    actions: [],
};

const ACTION_CLASS = 'inline-flex min-h-10 items-center gap-1.5 border px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors';

const ReplyAction = ({ action, onNavigate }) => {
    if (action.tel) {
        return (
            <a href={toTelHref(action.tel)} className={`${ACTION_CLASS} border-brand-green bg-brand-green text-ink-900 hover:bg-brand-green-light`}>
                <Phone size={14} aria-hidden="true" /> {action.label}
            </a>
        );
    }
    if (action.to) {
        return (
            <Link to={action.to} onClick={onNavigate} className={`${ACTION_CLASS} border-brand-gold-deep/45 text-brand-gold hover:border-brand-gold hover:text-white`}>
                {action.label} <ArrowRight size={14} aria-hidden="true" />
            </Link>
        );
    }
    const isMail = action.href.startsWith('mailto:');
    return (
        <a
            href={action.href}
            {...(action.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className={`${ACTION_CLASS} border-brand-gold-deep/45 text-brand-gold hover:border-brand-gold hover:text-white`}
        >
            {isMail && <Mail size={14} aria-hidden="true" />} {action.label}
            {action.external && <><ExternalLink size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></>}
        </a>
    );
};

const Message = ({ message, onNavigate }) => (
    message.role === 'user' ? (
        <li data-question className="ml-10 self-end border border-brand-gold-deep/40 bg-brand-gold/10 px-4 py-2.5 text-sm leading-6 text-brand-cream">
            <span className="sr-only">You asked: </span>{message.text[0]}
        </li>
    ) : (
        <li className="mr-6 self-start border-l-2 border-brand-green bg-ink-800 px-4 py-3 text-sm leading-6 text-white/80">
            <span className="sr-only">Ask 5Spice: </span>
            {message.text.map((line) => <p key={line} className="[&+p]:mt-2">{line}</p>)}
            {message.actions.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                    {message.actions.map((action) => <ReplyAction key={action.label} action={action} onNavigate={onNavigate} />)}
                </div>
            )}
        </li>
    )
);

const AskPanel = ({ open, onClose, responder = faqResponder }) => {
    const [messages, setMessages] = useState([GREETING]);
    const [draft, setDraft] = useState('');
    const [busy, setBusy] = useState(false);
    const panelRef = useRef(null);
    const logRef = useRef(null);
    const headingId = useId();
    const inputId = useId();

    // Focus moves into the window when it opens; Escape closes it.
    useEffect(() => {
        if (!open) return undefined;
        panelRef.current?.focus();
        const onKeyDown = (event) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [open, onClose]);

    // After each answer, scroll so the latest question sits at the top with
    // its answer below it (the common questions follow further down).
    useEffect(() => {
        const container = logRef.current;
        if (!container || messages.length < 2) return;
        const questions = container.querySelectorAll('[data-question]');
        const latest = questions[questions.length - 1];
        if (latest) container.scrollTop = latest.offsetTop - 16;
    }, [messages]);

    const ask = async ({ text, topicId }) => {
        if (busy || !text.trim()) return;
        const history = [...messages, { role: 'user', text: [text], actions: [] }];
        setMessages(history);
        setDraft('');
        setBusy(true);
        try {
            const reply = await responder.respond({ text, topicId, history });
            setMessages((current) => [...current, { role: 'assistant', text: reply.text, actions: reply.actions ?? [] }]);
        } catch {
            // Never leave a question unanswered: point to the phone instead.
            const reply = fallbackReply();
            setMessages((current) => [...current, { role: 'assistant', text: reply.text, actions: reply.actions }]);
        } finally {
            setBusy(false);
        }
    };

    const asked = new Set(messages.filter((message) => message.role === 'user').map((message) => message.text[0]));
    const suggestions = responder.suggestions.filter((suggestion) => !asked.has(suggestion.question));

    return (
        <section
            ref={panelRef}
            role="dialog"
            aria-modal="false"
            aria-labelledby={headingId}
            tabIndex={-1}
            data-ask-5spice
            className={`fixed z-[35] ${PANEL_POSITION} ${open ? 'flex' : 'hidden'} flex-col border border-brand-gold-deep/45 bg-ink-900 shadow-[0_24px_70px_rgba(0,0,0,0.6)] animate-drop-in focus:outline-none`}
        >
            <div className="flex items-start justify-between gap-4 border-b border-brand-gold-deep/25 bg-ink-950 px-5 py-4">
                <div>
                    <h2 id={headingId} className="font-serif text-2xl font-semibold text-white">Ask 5Spice</h2>
                    <SpiceDots className="mt-1.5" />
                    <p className="mt-2 text-xs leading-5 text-white/60">Quick answers to common questions, from our website. Not a live chat.</p>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close Ask 5Spice"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-brand-gold-deep/30 text-brand-cream transition-colors hover:border-brand-gold hover:text-brand-gold"
                >
                    <X size={20} aria-hidden="true" />
                </button>
            </div>

            <div ref={logRef} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
                <div role="log" aria-live="polite" aria-label="Questions and answers">
                    <ol className="flex flex-col gap-3">
                    {messages.map((message, index) => <Message key={index} message={message} onNavigate={onClose} />)}
                </ol>
                </div>

                {suggestions.length > 0 && (
                    <div className="mt-4">
                        <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brand-gold">Common questions</p>
                        <ul className="mt-2 flex flex-wrap gap-2">
                            {suggestions.map((suggestion) => (
                                <li key={suggestion.id}>
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => ask({ text: suggestion.question, topicId: suggestion.id })}
                                        className="min-h-10 border border-white/15 px-3 py-2 text-left text-sm text-white/80 transition-colors hover:border-brand-gold hover:text-white disabled:opacity-50"
                                    >
                                        {suggestion.question}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    ask({ text: draft });
                }}
                className="flex gap-2 border-t border-brand-gold-deep/25 bg-ink-950 p-3"
            >
                <label htmlFor={inputId} className="sr-only">Type a question</label>
                <input
                    id={inputId}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Type a question"
                    autoComplete="off"
                    maxLength={200}
                    className="min-h-11 min-w-0 flex-1 border border-white/15 bg-ink-850 px-3 text-base text-brand-cream placeholder:text-white/45 focus:border-brand-gold focus:outline-none sm:text-sm"
                />
                <button
                    type="submit"
                    disabled={busy || !draft.trim()}
                    aria-label="Send question"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-brand-green text-ink-900 transition-colors hover:bg-brand-green-light disabled:opacity-50"
                >
                    <Send size={18} aria-hidden="true" />
                </button>
            </form>
        </section>
    );
};

export default AskPanel;
