// Generates public/sitemap.xml from the location data before each build, so
// the sitemap can never drift out of sync with what's actually visible.
// Pages come from public-pages.js, which leaves out hidden locations.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { SITE_URL } from '../src/config/pageMeta.js';
import { getPublicPages } from './public-pages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.join(__dirname, '..', 'public', 'sitemap.xml');

const allRoutes = getPublicPages().map((page) => page.path);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`).join('\n')}
</urlset>
`;

writeFileSync(outputPath, xml);
console.log(`Generated sitemap.xml with ${allRoutes.length} routes.`);
