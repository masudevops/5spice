import { useEffect, useState } from 'react';
import { campaignNow, getCampaignPhase } from '../utils/campaign';

export { campaignNow };

// Checked at least this often, so a sleeping laptop or a long wait (browsers
// cap timers at ~24 days) still moves on to the next phase on time.
const RECHECK_MS = 60 * 1000;

// The campaign phase showing now (see data/campaigns.js), or null once it's
// over. Re-renders only when the phase changes.
export const useCampaignPhase = (campaign) => {
    const [index, setIndex] = useState(() => getCampaignPhase(campaign, campaignNow())?.index ?? -1);

    useEffect(() => {
        let timer;
        const schedule = () => {
            const phase = getCampaignPhase(campaign, campaignNow());
            if (!phase) return;
            timer = setTimeout(check, Math.max(0, Math.min(Date.parse(phase.until) - campaignNow(), RECHECK_MS)));
        };
        const check = () => {
            setIndex(getCampaignPhase(campaign, campaignNow())?.index ?? -1);
            schedule();
        };
        const onVisible = () => {
            if (document.visibilityState !== 'visible') return;
            clearTimeout(timer);
            check();
        };
        schedule();
        document.addEventListener('visibilitychange', onVisible);
        return () => {
            clearTimeout(timer);
            document.removeEventListener('visibilitychange', onVisible);
        };
    }, [campaign]);

    return index === -1 ? null : { ...campaign.phases[index], index };
};

// The current time (ms), updated on each whole second.
export const useSecondTicker = () => {
    const [now, setNow] = useState(campaignNow);

    useEffect(() => {
        let timer;
        const tick = () => {
            const time = campaignNow();
            setNow(time);
            timer = setTimeout(tick, 1000 - (time % 1000));
        };
        timer = setTimeout(tick, 1000 - (campaignNow() % 1000));
        return () => clearTimeout(timer);
    }, []);

    return now;
};
