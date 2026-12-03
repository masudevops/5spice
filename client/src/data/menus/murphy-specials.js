// Weekly specials at 5Spice Kitchen — Murphy (owner-approved 2026-12-02).
// Shown on the website's Murphy menu ("Weekly Specials") and on TVs 4 and 5.
// Each dish is sold separately at its own menu price (shared-items.js, with
// Murphy's names from murphy.js). Days follow Chicago time.
//
// Changes go live when merged to main (TVs pick them up about 5 minutes
// after the deploy).
export const murphySpecials = {
    // The regular week. `title` is how the day's special is named on screen;
    // `mediaKey` picks its photo or video (tv/media.js).
    week: {
        mon: { title: 'Plain Rice & Shorshe Ilish', dishIds: ['basmati-rice', 'shorshe-ilish'], mediaKey: 'shorshe-ilish' },
        tue: { title: 'Chicken Makbus', dishIds: ['chicken-makbus'], mediaKey: 'chicken-makbus' },
        wed: { title: 'Plain Pulao, Beef Rezala & Bengali Wedding Chicken Roast', dishIds: ['plain-polao', 'beef-rezala', 'chicken-roast'], mediaKey: 'chicken-roast' },
        thu: { title: 'Bhuna Khichuri & Chatgaiya Beef Kala Bhuna', dishIds: ['bhuna-khichuri', 'beef-kala-bhuna'], mediaKey: 'bhuna-khichuri' },
        fri: { title: 'Dhakai Kacchi Biriyani', dishIds: ['mutton-kachchi'], mediaKey: 'mutton-kachchi' },
        sat: { title: 'Old Dhaka Haji Biriyani', dishIds: ['mutton-haji-biryani'], mediaKey: 'mutton-haji-biryani' },
        sun: { title: 'Shahi Morog Pulao', dishIds: ['morog-polao'], mediaKey: 'morog-polao' },
    },

    // Rainy Day Special: served in addition to the day's special on the dates
    // listed (Chicago time), e.g. dates: ['2026-12-05']. Each date switches
    // itself off at midnight, so nothing needs undoing. (On Thursdays Bhuna
    // Khichuri is already the special, so nothing extra shows.)
    rainyDay: {
        title: 'Rainy Day Special',
        dishIds: ['bhuna-khichuri'],
        tagline: 'Rainy Days. Warm Khichuri. A Taste of Home.',
        mediaKey: 'bhuna-khichuri',
        dates: [],
    },

    // One-off changes to the schedule, by date (or a startDate–endDate range,
    // both days included). The regular week above stays as it is. Examples:
    //   { date: '2026-12-12', status: 'sold-out' }                    whole day's special sold out
    //   { date: '2026-12-12', dishIds: ['beef-rezala'], status: 'sold-out' }   one dish sold out
    //   { date: '2026-12-25', status: 'unavailable' }                 no special that day
    //   { startDate: '2026-12-24', endDate: '2026-12-26', title: 'Beef Tehari', replaceDishIds: ['beef-tehari'], mediaKey: 'beef-tehari' }
    // status: 'sold-out' (shown as "Sold out") or 'unavailable' ("Not
    // available"). Delete an entry once its date has passed.
    changes: [],
};
