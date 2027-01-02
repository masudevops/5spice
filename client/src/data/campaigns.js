// Opening campaigns: the countdown band at the top of the homepage
// (src/components/OpeningCountdown.jsx). Everything a campaign says and when
// it says it lives here, so the next opening (e.g. Plano) is a copy of this
// entry with new dates and wording.
//
// Times are full timestamps with the Central offset (-06:00 in winter,
// -05:00 in summer), so every visitor sees the same phase whatever their own
// time zone. Phases run in order: each one shows until its `until` time, and
// after the last one the band disappears by itself (no redeploy needed).
//
// Each phase can set (all optional except `until`):
//   kicker     short line above the headline
//   headline   the main line
//   countdown  true shows Days | Hours | Minutes | Seconds to `countdownTo`
//   note       line below the countdown
//
// To check a phase before it happens, open the homepage anywhere except
// 5spicemarket.com (local dev or a pull request preview) with ?at= and a
// time, e.g. /?at=2026-12-31T20:59:50-06:00. The clock keeps running from
// there, so you can watch the next change happen.

export const MURPHY_GRAND_OPENING = {
    id: 'murphy-grand-opening',
    locationName: '5Spice Kitchen – Murphy',
    highlights: ['Authentic Bangladeshi Cuisine', '100% Zabiha Halal'],
    countdownTo: '2027-01-02T12:00:00-06:00',
    // Owners' Grand Opening flyer (2027-01-01).
    perk: 'Grand Opening Sat, Jan 2, 12 PM – 9 PM: FREE Chai, Singara & Firni, while supplies last!',
    address: '222 E FM 544, Suite 200, Murphy, TX 75094',
    directionsUrl: 'https://maps.app.goo.gl/XP23SAEyKX7frkTPA',
    // Homepage search description while the band shows (config/pageMeta.js
    // switches back to the everyday one afterwards).
    seoDescription: 'Authentic halal Bangladeshi cuisine and catering from 5Spice Kitchen, celebrating its Grand Opening in Murphy, TX on January 2, 2027. 5Spice Market & Kitchen, a premium halal grocery and restaurant, is coming to Plano in mid 2027.',
    phases: [
        {
            until: '2026-12-28T12:00:00-06:00',
            headline: 'Grand Opening: Saturday, January 2',
            countdown: true,
            note: 'Soft Opening starts Monday, December 28',
        },
        {
            until: '2026-12-31T21:00:00-06:00',
            kicker: 'Soft Opening: December 28–31 | 12 PM – 9 PM',
            headline: 'Grand Opening: Saturday, January 2',
            countdown: true,
        },
        {
            until: '2027-01-02T12:00:00-06:00',
            kicker: 'Closed January 1',
            headline: 'Grand Opening Saturday at 12 PM',
            countdown: true,
        },
        {
            until: '2027-01-02T21:00:00-06:00',
            headline: 'Grand Opening Today! Open Until 9 PM',
        },
    ],
};
