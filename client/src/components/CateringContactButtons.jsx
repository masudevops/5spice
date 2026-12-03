import { FileText, Mail, Phone } from 'lucide-react';
import { CATERING_EMAIL, CATERING_PHONE, CATERING_QUOTE_MAILTO } from '../config/site';
import { toTelHref } from '../utils/phone';

const PRIMARY = 'inline-flex min-h-11 items-center gap-3 bg-brand-green px-6 py-4 font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-brand-green-light';
const SECONDARY = 'inline-flex min-h-11 items-center gap-3 border border-brand-gold-deep/45 px-6 py-4 font-bold uppercase tracking-[0.16em] text-brand-gold transition-colors hover:border-brand-gold hover:text-white';

// How to order catering: by phone or email (the website takes no orders or
// inquiry forms). "Call to Order" shows once CATERING_PHONE is set
// (config/site.js); until then email leads. "Request a Custom Quote" opens
// an email with the event details to fill in.
const CateringContactButtons = ({ className = '' }) => (
    <div className={`flex flex-wrap gap-3 ${className}`}>
        {CATERING_PHONE && (
            <a href={toTelHref(CATERING_PHONE)} className={PRIMARY}>
                <Phone size={19} aria-hidden="true" /> Call to Order
            </a>
        )}
        <a href={`mailto:${CATERING_EMAIL}`} className={CATERING_PHONE ? SECONDARY : PRIMARY}>
            <Mail size={19} aria-hidden="true" /> Email Us
        </a>
        <a href={CATERING_QUOTE_MAILTO} className={SECONDARY}>
            <FileText size={19} aria-hidden="true" /> Request a Custom Quote
        </a>
    </div>
);

export default CateringContactButtons;
