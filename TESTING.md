# Testing 5spicemarket.com

## Before every PR

Run these in `client/`:

```bash
npm run lint
npm run build
npm run preview   # then click through the pages you changed, on desktop and phone widths
```

## Automated end-to-end tests

[Playwright](https://playwright.dev/) tests in `client/e2e/site.spec.js` run
against the production build in live mode, on desktop Chrome and a phone
(Pixel 5). They cover:

- every public page (from `scripts/public-pages.js`): renders, own title and
  canonical link, no console errors, no broken images, no sideways scrolling
- navigation: Kitchen · Market · Menu · Catering · Locations · About Us, the
  current-page marker, the phone menu (Escape closes it), the phone action bar,
  `/menu` and `/cafe` redirects, Not Found pages
- Murphy and Plano: status, phone, JSON-LD, menu, signature dishes
- the menu (prices, Kacchi note, search) and catering contact links
- TVs 1–7 render with no errors; TV 7's offer and review QR while the
  celebration is switched on

```bash
cd client
npm install
npx playwright install chromium   # one-time browser download
npm run build                     # tests run against the production build
npm test                          # serves it on :4173 and runs the tests
```

The GitHub workflow runs the same tests (plus `npm audit --omit=dev`) before
every deploy, so a failing test stops the deploy. When you change data the
tests check on purpose (e.g. Murphy's phone), update the test too.
