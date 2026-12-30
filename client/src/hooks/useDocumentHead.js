import { useEffect } from 'react';
import { DEFAULT_SHARE_IMAGE, SITE_URL } from '../config/pageMeta';

const setMetaTag = (attr, key, content) => {
    if (!content) return;
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
};

const setRobotsTag = (noindex) => {
    let el = document.head.querySelector('meta[name="robots"]');
    if (!noindex) {
        if (el) el.remove();
        return;
    }
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', 'robots');
        document.head.appendChild(el);
    }
    el.setAttribute('content', 'noindex, nofollow');
};

const setCanonical = (href) => {
    let el = document.head.querySelector('link[rel="canonical"]');
    if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', 'canonical');
        document.head.appendChild(el);
    }
    el.setAttribute('href', href);
};

// Sets per-page title/description/JSON-LD at runtime, restoring the
// previous values on unmount. Link-preview bots don't run JavaScript, so the
// build also writes each public page's title, description, and preview image
// into that page's own HTML (config/pageMeta.js, vite.config.js).
// path and image (from config/pageMeta.js) keep og:url, og:image, and the
// canonical link right as visitors move between pages.
export const useDocumentHead = ({ title, description, path, image, jsonLd, noindex = false } = {}) => {
    const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : null;

    useEffect(() => {
        const previousTitle = document.title;
        if (title) {
            document.title = title;
            setMetaTag('property', 'og:title', title);
            setMetaTag('property', 'twitter:title', title);
        }
        if (description) {
            setMetaTag('name', 'description', description);
            setMetaTag('property', 'og:description', description);
            setMetaTag('property', 'twitter:description', description);
        }
        if (path) {
            const url = `${SITE_URL}${path}`;
            setCanonical(url);
            setMetaTag('property', 'og:url', url);
            setMetaTag('property', 'twitter:url', url);
        }
        const imageUrl = `${SITE_URL}${image ?? DEFAULT_SHARE_IMAGE}`;
        setMetaTag('property', 'og:image', imageUrl);
        setMetaTag('property', 'twitter:image', imageUrl);
        setRobotsTag(noindex);

        // The build writes a location's JSON-LD into its HTML (vite.config.js);
        // drop that copy so a page never carries two, or a stale one after
        // navigating away.
        document.head.querySelectorAll('script[data-page-jsonld]').forEach((el) => el.remove());
        let script;
        if (jsonLdString) {
            script = document.createElement('script');
            script.type = 'application/ld+json';
            script.dataset.pageJsonld = '';
            script.text = jsonLdString;
            document.head.appendChild(script);
        }

        return () => {
            document.title = previousTitle;
            setRobotsTag(false);
            if (script) script.remove();
        };
    }, [title, description, path, image, jsonLdString, noindex]);
};
