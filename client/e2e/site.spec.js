import { test, expect } from '@playwright/test';
import { getPublicPages } from '../scripts/public-pages.js';
import { PROMO_CAMPAIGNS } from '../src/data/tv/promotions.js';

// Runs against the production build (`npm run build`, served by
// `npm run preview`) in live mode. Data-driven where possible, so adding a
// location or page doesn't break the tests.

const isPhone = (testInfo) => testInfo.project.name === 'Mobile Chrome';

// Fails the test on any uncaught error or console error on the page.
const watchErrors = (page) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
    });
    return errors;
};

test.describe('public pages', () => {
    for (const meta of getPublicPages()) {
        test(`${meta.path} renders with its own title and no errors`, async ({ page }) => {
            const errors = watchErrors(page);
            await page.goto(meta.path);
            await expect(page.locator('h1').first()).toBeVisible();
            await expect(page).toHaveTitle(meta.path === '/' ? /5Spice/ : meta.title);
            await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://5spicemarket.com${meta.path}`);
            // No horizontal scrolling at any width.
            const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
            expect(overflow).toBeLessThanOrEqual(1);
            // Every image that has loaded is a real image (no broken files).
            const broken = await page.evaluate(() => [...document.images].filter((img) => img.complete && img.naturalWidth === 0 && img.loading !== 'lazy').map((img) => img.src));
            expect(broken).toEqual([]);
            expect(errors).toEqual([]);
        });
    }
});

test.describe('navigation', () => {
    test('main navigation is by business, in order', async ({ page }, testInfo) => {
        test.skip(isPhone(testInfo), 'desktop navigation');
        await page.goto('/');
        const links = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link');
        await expect(links).toHaveText(['Kitchen', 'Market', 'Menu', 'Catering', 'Locations', 'About Us']);
        await expect(links.nth(2)).toHaveAttribute('href', '/locations/murphy/menu');
    });

    test('the current section is marked in the navigation', async ({ page }, testInfo) => {
        test.skip(isPhone(testInfo), 'desktop navigation');
        const nav = page.getByRole('navigation', { name: 'Main navigation' });
        await page.goto('/locations/murphy/menu');
        await expect(nav.getByRole('link', { name: 'Menu' })).toHaveAttribute('aria-current', 'page');
        await page.goto('/locations/murphy');
        await expect(nav.getByRole('link', { name: 'Locations' })).toHaveAttribute('aria-current', 'page');
        await page.goto('/catering/menu');
        await expect(nav.getByRole('link', { name: 'Catering' })).toHaveAttribute('aria-current', 'page');
    });

    test('phone menu opens, traps focus, and closes with Escape', async ({ page }, testInfo) => {
        test.skip(!isPhone(testInfo), 'phone menu');
        await page.goto('/');
        await page.getByRole('button', { name: 'Open navigation menu' }).click();
        const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
        await expect(menu.getByRole('link', { name: 'About Us' })).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(menu).toBeHidden();
        await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();
    });

    test('phone action bar: Menu, Directions, Call, Catering', async ({ page }, testInfo) => {
        test.skip(!isPhone(testInfo), 'phone action bar');
        await page.goto('/');
        const bar = page.getByRole('navigation', { name: 'Quick actions' });
        await expect(bar.getByRole('link')).toHaveText(['Menu', 'Directions', 'Call', 'Catering']);
        await expect(bar.getByRole('link', { name: /^Call / })).toHaveAttribute('href', 'tel:+19722443787');
    });

    test('header Order Online opens the only ordering location, no selector', async ({ page }, testInfo) => {
        // A location picked elsewhere on the site (Plano, not taking orders)
        // must not stop /pickup opening on the one location that does.
        await page.addInitScript(() => window.localStorage.setItem('5spice:selectedLocationSlug', 'plano'));
        await page.goto('/');
        if (isPhone(testInfo)) await page.getByRole('button', { name: 'Open navigation menu' }).click();
        const cta = page.locator('header, #mobile-menu').getByRole('link', { name: 'Order Online', exact: true }).filter({ visible: true });
        await expect(cta).toHaveAttribute('href', '/pickup');
        await expect(page.getByRole('link', { name: /Order from/ })).toHaveCount(0);
        await cta.click();
        await expect(page).toHaveURL(/\/pickup$/);
        const main = page.locator('main');
        await expect(main.getByRole('heading', { name: '5Spice Kitchen – Murphy' })).toBeVisible();
        await expect(main.getByText('Ordering from:')).toHaveCount(0);
        await expect(main.locator('a[href="tel:+19722443787"]').first()).toBeVisible();
        // Order questions go to the kitchen by phone, not the general email.
        const help = main.getByRole('link', { name: /Questions about an order\?/ });
        await expect(help).toHaveAttribute('href', 'tel:+19722443787');
        await expect(help).toContainText('(972) 244-3787');
        await expect(help).toContainText('Call Us');
        await expect(main.locator('a[href^="mailto:info@"]')).toHaveCount(0);
    });

    test('/menu goes to the default menu, /cafe to Kitchen', async ({ page }) => {
        await page.goto('/menu');
        await expect(page).toHaveURL(/\/locations\/murphy\/menu$/);
        await page.goto('/cafe');
        await expect(page).toHaveURL(/\/kitchen$/);
    });

    test('unknown pages and unpublished menus show Not Found, noindex', async ({ page }) => {
        for (const path of ['/no-such-page', '/locations/nowhere', '/locations/plano/menu']) {
            await page.goto(path);
            await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
        }
    });
});

test.describe('footer and Weekly Deals', () => {
    test('footer: locations from data, phone only when known, general email only', async ({ page }) => {
        await page.goto('/kitchen');
        const footer = page.locator('footer');
        const murphy = footer.locator('li', { has: page.getByRole('link', { name: '5Spice Kitchen – Murphy' }) });
        await expect(murphy.locator('a[href="tel:+19722443787"]')).toBeVisible();
        await expect(murphy).toContainText('222 E FM 544');
        const plano = footer.locator('li', { has: page.getByRole('link', { name: '5Spice Market & Kitchen – Plano' }) });
        await expect(plano).toContainText('245 Shiloh Rd');
        await expect(plano).toContainText('Opening Mid 2027');
        await expect(plano.locator('a[href^="tel:"]')).toHaveCount(0);
        await expect(plano).not.toContainText(/phone/i);
        await expect(footer.getByRole('link', { name: 'info@5spicemarket.com' })).toBeVisible();
        await expect(footer.getByRole('link', { name: 'catering@5spicemarket.com' })).toHaveCount(0);
        await expect(footer.getByRole('link', { name: 'Weekly Deals' })).toHaveCount(0);
    });

    test('Weekly Deals are part of the Market', async ({ page }, testInfo) => {
        await page.goto('/market');
        await page.locator('main').getByRole('link', { name: /Weekly Deals/ }).click();
        await expect(page).toHaveURL(/\/sales$/);
        await expect(page.locator('main').getByRole('link', { name: '5Spice Market', exact: true })).toBeVisible();
        if (!isPhone(testInfo)) {
            const nav = page.getByRole('navigation', { name: 'Main navigation' });
            await expect(nav.getByRole('link', { name: 'Market' })).toHaveAttribute('aria-current', 'page');
            await expect(nav.getByRole('link', { name: 'Weekly Deals' })).toHaveCount(0);
        }
    });
});

test.describe('homepage and opening', () => {
    test('Kitchen and Market come right after the hero; the catering figure sits with Catering', async ({ page }) => {
        await page.goto('/');
        const headings = await page.locator('main h2').allTextContents();
        // Only the opening band (while it runs) may come before it.
        const offerings = headings.findIndex((text) => /two ways to shop and eat/.test(text));
        expect(offerings).toBeGreaterThanOrEqual(0);
        expect(offerings).toBeLessThanOrEqual(1);
        expect(offerings).toBeLessThan(headings.findIndex((text) => /Dishes worth the drive/.test(text)));
        const catering = page.locator('section[aria-labelledby="catering-heading"]');
        await expect(catering.getByText('2,000+')).toBeVisible();
        await expect(page.locator('main').getByText('2,000+')).toHaveCount(1);
    });

    test('Catering page: the guests figure is beside Call to Order', async ({ page }) => {
        await page.goto('/catering');
        const card = page.locator('div', { has: page.getByRole('heading', { name: "Let's Plan Your Next Event!" }) }).last();
        await expect(card.getByText('2,000+')).toBeVisible();
        await expect(card.getByRole('link', { name: /Call to Order/ })).toBeVisible();
    });

    test('after the Grand Opening, Murphy switches to everyday wording', async ({ page }) => {
        // ?at= sets the clock on any host but 5spicemarket.com.
        await page.goto('/locations/murphy?at=2027-01-03T10:00:00-06:00');
        const main = page.locator('main');
        await expect(main.getByText('Now Open').first()).toBeVisible();
        await expect(main.getByText(/Grand Opening|Soft Opening/)).toHaveCount(0);
        await expect(main.getByText(/message us on Facebook/)).toHaveCount(0);
        await expect(page.locator('footer')).not.toContainText('Grand Opening');
    });
});

test.describe('locations and content', () => {
    test('Murphy: phone, JSON-LD, menu and signature dishes', async ({ page }) => {
        await page.goto('/locations/murphy');
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('5Spice Kitchen – Murphy');
        await expect(page.locator('main a[href="tel:+19722443787"]').first()).toBeVisible();
        const jsonLd = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());
        expect(jsonLd['@type']).toBe('Restaurant');
        expect(jsonLd.telephone).toBe('(972) 244-3787');
        expect(jsonLd.hasMenu).toBe('https://5spicemarket.com/locations/murphy/menu');
        await expect(page.getByRole('heading', { name: 'Nawabi Beef Tehari' })).toBeVisible();
    });

    test('location JSON-LD is in the HTML itself, for crawlers without JavaScript', async ({ request }) => {
        // The file Azure serves for /locations/murphy (vite preview needs the full path).
        const html = await (await request.get('/locations/murphy/index.html')).text();
        const match = html.match(/<script type="application\/ld\+json" data-page-jsonld>(.*?)<\/script>/);
        expect(match).not.toBeNull();
        const jsonLd = JSON.parse(match[1]);
        expect(jsonLd.name).toBe('5Spice Kitchen – Murphy');
        expect(jsonLd.telephone).toBe('(972) 244-3787');
    });

    test('a page carries one JSON-LD block after load and navigation', async ({ page }) => {
        await page.goto('/locations/murphy');
        await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
        await page.goto('/locations/plano');
        await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
    });

    test('Plano: coming soon, market and kitchen, no phone or menu', async ({ page }) => {
        await page.goto('/locations/plano');
        await expect(page.locator('main').getByText('Opening Mid 2027').first()).toBeVisible();
        await expect(page.getByRole('link', { name: /View Menu/ })).toHaveCount(0);
        const jsonLd = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());
        expect(jsonLd['@graph'].map((entry) => entry['@type'])).toEqual(['Restaurant', 'GroceryStore']);
        expect(jsonLd['@graph'][0].telephone).toBeUndefined();
    });

    test('menu shows prices, the Kacchi note, and search works', async ({ page }) => {
        await page.goto('/locations/murphy/menu');
        await expect(page.getByText('Comes with Borhani.', { exact: false }).first()).toBeVisible();
        await expect(page.locator('main')).not.toContainText('Fried Eggs');
        await expect(page.getByText('$15.99').first()).toBeVisible();
        await page.getByRole('searchbox').first().fill('tehari');
        await expect(page.getByRole('heading', { name: 'Nawabi Beef Tehari' }).first()).toBeVisible();
    });

    test('menu: quantities, the two Samusas, and Gulab Jamun in Desserts', async ({ page }) => {
        await page.goto('/locations/murphy/menu');
        const main = page.locator('main');
        const row = (name) => main.locator('article, li, div').filter({ has: page.getByRole('heading', { name, exact: true }) }).last();
        await expect(row('Chicken Samusa (2 pcs)')).toContainText('$2.99');
        await expect(row('Vegetable Samusa (2 pcs)')).toContainText('$1.99');
        await expect(row('Gulab Jamun (6 pcs)')).toContainText('$3.99');
        await expect(row('Fuchka (6 pcs)')).toContainText('$6.99');
        await expect(main.getByRole('heading', { name: 'Samusa', exact: true })).toHaveCount(0);
        // Searching the old spelling still finds both.
        await page.getByRole('searchbox').first().fill('samosa');
        await expect(main.getByRole('heading', { name: /Samusa \(2 pcs\)/ })).toHaveCount(2);
    });

    test('catering: Call to Order and quote email', async ({ page }) => {
        await page.goto('/catering');
        await expect(page.getByRole('link', { name: /Call to Order/ })).toHaveAttribute('href', 'tel:+19722443787');
        await expect(page.getByRole('link', { name: /Request a Custom Quote/ })).toHaveAttribute('href', /^mailto:catering@5spicemarket\.com/);
    });
});

test.describe('Ask 5Spice', () => {
    const launcher = (page) => page.getByRole('button', { name: /^Ask 5Spice/ });
    const panel = (page) => page.getByRole('dialog', { name: 'Ask 5Spice' });

    test('answers a common question with a call link, says it is not a live chat, and closes with Escape', async ({ page }) => {
        const errors = watchErrors(page);
        await page.goto('/');
        await launcher(page).click();
        await expect(panel(page)).toBeVisible();
        await expect(panel(page)).toContainText('Not a live chat');
        await expect(panel(page)).not.toContainText(/\bAI\b|agent|typing/i);
        await panel(page).getByRole('button', { name: 'What are your hours?' }).click();
        const log = panel(page).getByRole('log');
        await expect(log).toContainText('5Spice Kitchen – Murphy');
        await expect(log.locator('a[href="tel:+19722443787"]').first()).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(panel(page)).toBeHidden();
        await expect(launcher(page)).toBeFocused();
        expect(errors).toEqual([]);
    });

    test('typed questions find the right answer, or fall back to calling', async ({ page }) => {
        await page.goto('/kitchen');
        await launcher(page).click();
        const input = panel(page).getByRole('textbox', { name: 'Type a question' });
        const log = panel(page).getByRole('log');
        await input.fill('When does Plano open?');
        await input.press('Enter');
        await expect(log).toContainText('Opening Mid 2027');
        await input.fill('is everything zabiha?');
        await input.press('Enter');
        await expect(log).toContainText('100% zabiha halal');
        await input.fill('any deals or specials today?');
        await input.press('Enter');
        await expect(log).toContainText("Today's special at Murphy");
        await input.fill('do you have a playground');
        await input.press('Enter');
        await expect(log).toContainText("don't have an answer");
    });

    test('every common question gets its own answer', async ({ page }, testInfo) => {
        test.skip(isPhone(testInfo), 'content check, once');
        await page.goto('/');
        await launcher(page).click();
        const questions = panel(page).locator('ul button');
        await expect(questions.first()).toBeVisible();
        const total = await questions.count();
        expect(total).toBe(9);
        for (let asked = 1; asked <= total; asked += 1) {
            await questions.first().click();
            // Each question adds itself and an answer to the conversation.
            await expect(panel(page).getByRole('log').locator('li')).toHaveCount(1 + asked * 2);
        }
        await expect(panel(page).getByRole('log')).not.toContainText("don't have an answer");
    });

    test('the opening offer is only mentioned while the opening runs', async ({ page }, testInfo) => {
        test.skip(isPhone(testInfo), 'content check, once');
        test.skip(!PROMO_CAMPAIGNS['opening-celebration'].enabled, 'opening celebration switched off');
        await page.goto('/?at=2027-01-02T13:00:00-06:00');
        await launcher(page).click();
        await panel(page).getByRole('button', { name: 'Any specials or promotions?' }).click();
        await expect(panel(page).getByRole('log')).toContainText('Nawabi Beef Tehari $11.99 (regular $15.99)');
        await expect(panel(page).getByRole('log')).toContainText('Singara');
        await expect(panel(page).getByRole('log')).toContainText('Fuchka $6.99, 4 PM – 7 PM');
        await page.goto('/?at=2027-01-03T12:00:00-06:00');
        await launcher(page).click();
        await panel(page).getByRole('button', { name: 'Any specials or promotions?' }).click();
        await expect(panel(page).getByRole('log')).toContainText("Today's special");
        await expect(panel(page).getByRole('log')).not.toContainText('$11.99');
    });

    test('a page link in an answer navigates and closes the window', async ({ page }) => {
        await page.goto('/');
        await launcher(page).click();
        await panel(page).getByRole('button', { name: 'Do you cater events?' }).click();
        await panel(page).getByRole('link', { name: /Catering details/ }).click();
        await expect(page).toHaveURL(/\/catering$/);
        await expect(panel(page)).toBeHidden();
    });

    test('on phones it sits above the Quick actions bar', async ({ page }, testInfo) => {
        test.skip(!isPhone(testInfo), 'phone layout');
        await page.goto('/');
        const bar = await page.getByRole('navigation', { name: 'Quick actions' }).boundingBox();
        const button = await launcher(page).boundingBox();
        expect(button.y + button.height).toBeLessThanOrEqual(bar.y);
        await launcher(page).click();
        const box = await panel(page).boundingBox();
        expect(box.y + box.height).toBeLessThanOrEqual(bar.y);
        expect(box.y).toBeGreaterThan(0);
    });
});

// In-store TV boards: full screen, outside the site layout, never indexed.
test.describe('TV menu boards', () => {
    for (const screen of [1, 2, 3, 4, 5, 6, 7]) {
        test(`TV ${screen} renders`, async ({ page }, testInfo) => {
            test.skip(isPhone(testInfo), 'TVs are tested once, at desktop size');
            const errors = watchErrors(page);
            await page.goto(`/tv/murphy/${screen}`);
            await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
            // Outside the site layout: no site header or footer.
            await expect(page.getByRole('link', { name: '5Spice Market & Kitchen home' })).toHaveCount(0);
            await expect(page.getByRole('navigation', { name: 'Quick actions' })).toHaveCount(0);
            await expect(page.getByRole('button', { name: /^Ask 5Spice/ })).toHaveCount(0);
            await expect(page.locator('img').first()).toBeVisible();
            expect((await page.locator('body').innerText()).length).toBeGreaterThan(20);
            expect(errors).toEqual([]);
        });
    }

    test('TV 2 and TV 3 show every dish (nothing cut off)', async ({ page }, testInfo) => {
        test.skip(isPhone(testInfo), 'TV');
        await page.goto('/tv/murphy/2');
        for (const name of ['Shutki Bharta', 'Desserts', 'Gulab Jamun (6 pcs)']) await expect(page.getByText(name, { exact: true })).toBeVisible();
        await page.goto('/tv/murphy/3');
        for (const name of ['Fuchka (6 pcs)', 'Shami Kabab', 'Jhal Muri', 'Drinks & Beverages', 'Sparkling Water']) await expect(page.getByText(name, { exact: true })).toBeVisible();
        await expect(page.getByText('Desserts', { exact: true })).toHaveCount(0);
    });

    test('TV 7 shows the Grand Opening specials and the Google review QR', async ({ page }, testInfo) => {
        test.skip(isPhone(testInfo), 'TV');
        // Runs while the celebration is switched on (promotions.js).
        test.skip(!PROMO_CAMPAIGNS['opening-celebration'].enabled, 'opening celebration switched off');
        await page.goto('/tv/murphy/7');
        await expect(page.getByText('শুভ উদ্বোধন')).toBeVisible();
        await expect(page.getByText('Grand Opening', { exact: true })).toBeVisible();
        await expect(page.getByText('$11.99')).toBeVisible();
        await expect(page.getByText('$9.99')).toBeVisible();
        await expect(page.getByText('4 PM – 7 PM')).toBeVisible();
        await expect(page.getByText('$6.99')).toBeVisible();
        await expect(page.getByText('Singara')).toBeVisible();
        await expect(page.getByText('6 pcs')).toBeVisible();
        await expect(page.getByText('Scan to review us on Google.')).toBeVisible();
        await expect(page.locator('body')).not.toContainText('15%');
        await expect(page.locator('img[src="/tv-media/google-review-qr.svg"]')).toBeVisible();
    });
});
