import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { DEFAULT_SHARE_IMAGE, SITE_URL } from './src/config/pageMeta.js'
import { getPublicPages } from './scripts/public-pages.js'

const srcDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'src')

// Every distinct Bengali character used anywhere in src/ (e.g. পাঁচফোড়ন).
const collectBengaliText = () => {
  const chars = new Set()
  for (const file of readdirSync(srcDir, { recursive: true })) {
    if (!/\.(jsx?|json)$/.test(file)) continue
    const text = readFileSync(path.join(srcDir, file), 'utf8')
    for (const char of text.match(/[\u0980-\u09FF\u200C\u200D]/g) ?? []) chars.add(char)
  }
  return [...chars].sort().join('')
}

// Google Fonts serves only the letters listed in `text=`, so the Bengali font
// is a few KB instead of ~100 KB, and new Bengali words are picked up
// automatically on the next build.
const bengaliFontSubset = () => ({
  name: 'bengali-font-subset',
  transformIndexHtml(html) {
    const text = collectBengaliText()
    return text
      ? html.replaceAll('__BENGALI_FONT_TEXT__', encodeURIComponent(text))
      : html.replace(/\s*<!-- Bengali font[\s\S]*?-->\s*<link[^>]*__BENGALI_FONT_TEXT__[^>]*>/, '')
  },
})

const escapeHtml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const setMeta = (out, key, value) => {
  const pattern = new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`)
  if (!pattern.test(out)) throw new Error(`index.html has no <meta> for ${key}`)
  return out.replace(pattern, (_, start, end) => `${start}${escapeHtml(value)}${end}`)
}

// Puts one page's title, description, URL, and preview image into a copy of
// the built index.html.
const withPageHead = (html, page) => {
  const url = `${SITE_URL}${page.path}`
  const image = `${SITE_URL}${page.image ?? DEFAULT_SHARE_IMAGE}`
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
  out = setMeta(out, 'description', page.description)
  for (const prefix of ['og', 'twitter']) {
    out = setMeta(out, `${prefix}:url`, url)
    out = setMeta(out, `${prefix}:title`, page.title)
    out = setMeta(out, `${prefix}:description`, page.description)
    out = setMeta(out, `${prefix}:image`, image)
  }
  // Structured data in the HTML itself, for crawlers that don't run
  // JavaScript. `<` is escaped so the JSON can't close the script tag.
  // useDocumentHead replaces it (same data-page-jsonld marker) after load.
  const jsonLd = page.jsonLd
    ? `  <script type="application/ld+json" data-page-jsonld>${JSON.stringify(page.jsonLd).replaceAll('<', '\\u003c')}</script>\n`
    : ''
  return out.replace('</head>', `  <link rel="canonical" href="${url}" />\n${jsonLd}</head>`)
}

// Link previews (iMessage, WhatsApp, Facebook, Slack) don't run JavaScript,
// so on a plain SPA every shared link shows the homepage. After the build,
// this writes dist/<page>/index.html for each public page (scripts/
// public-pages.js) with that page's own head; the app itself is the same.
// Azure Static Web Apps serves that file for /catering etc.; everything else
// still falls back to index.html. Skipped in coming-soon mode, where only the
// landing page is public.
const linkPreviewPages = (siteMode) => ({
  name: 'link-preview-pages',
  apply: 'build',
  writeBundle(options) {
    if (siteMode === 'coming_soon') return
    const html = readFileSync(path.join(options.dir, 'index.html'), 'utf8')
    // The homepage keeps its own head, but its description follows the
    // opening campaign (PAGE_META.home), so a build after the campaign ends
    // drops the promotion from link previews and search results.
    const home = getPublicPages().find((page) => page.path === '/')
    if (home) {
      const homeHtml = ['description', 'og:description', 'twitter:description']
        .reduce((out, key) => setMeta(out, key, home.description), html)
      writeFileSync(path.join(options.dir, 'index.html'), homeHtml)
    }
    for (const page of getPublicPages()) {
      if (page.path === '/') continue
      const dir = path.join(options.dir, page.path)
      mkdirSync(dir, { recursive: true })
      writeFileSync(path.join(dir, 'index.html'), withPageHead(html, page))
    }
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), bengaliFontSubset(), linkPreviewPages(env.VITE_APP_SITE_MODE)],
  }
})
