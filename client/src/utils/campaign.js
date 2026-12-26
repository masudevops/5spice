// Phase and countdown math for opening campaigns (src/data/campaigns.js).
// Plain timestamps, so it gives the same answer in any time zone.

// The phase showing at `now` (ms), with its index, or null once the
// campaign is over.
export const getCampaignPhase = (campaign, now = Date.now()) => {
    const index = campaign.phases.findIndex((phase) => now < Date.parse(phase.until));
    return index === -1 ? null : { ...campaign.phases[index], index };
};

// Time left until `target`, floored at zero: { days, hours, minutes, seconds }.
export const getCountdown = (target, now = Date.now()) => {
    const total = Math.max(0, Math.floor((Date.parse(target) - now) / 1000));
    return {
        days: Math.floor(total / 86400),
        hours: Math.floor((total % 86400) / 3600),
        minutes: Math.floor((total % 3600) / 60),
        seconds: total % 60,
    };
};
