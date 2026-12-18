# Gaming Article Static Website

This is a production-ready, static HTML/CSS/JS website for the article "How Gaming Affects Us: The Good and the Bad". No frameworks or build steps required.

## File Structure

- `index.html` — Main article page. Semantic HTML5, all ad slots, meta tags, and accessibility features included.
- `styles.css` — Custom properties, mobile-first, responsive, zero layout shift for ads, and accessibility support.
- `ads.js` — Handles ad slot lazy-loading, popunder rotation, and CTA redirect logic. All vendor calls are wrapped in try/catch for robustness.
- `assets/` — Folder for images (add your images here; reference with TODOs in HTML/meta tags).

## Ad Integration

- Five ad slots: header banner (728x90), two in-article rectangles (300x250), sticky bottom anchor (728x90), sidebar skyscraper (160x600).
- Each slot is a div with a class and data attribute, with a placeholder box and a comment for pasting vendor tags.
- Ad slots lazy-load using IntersectionObserver, with a fallback for unsupported browsers.
- Popunder rotation engine in `ads.js` fires on first non-article, non-CTA click per session, with session cap and stagger delay.
- All vendor calls are wrapped in try/catch and null-checked.

## TODOs

- Fill in canonical, Open Graph, Twitter, and preconnect URLs in `index.html`.
- Paste vendor ad tags and verification tags in marked locations in `index.html`.
- Add image assets to the `assets/` folder and update image paths in HTML/meta tags.
- Insert popunder and redirect vendor code in `ads.js` where marked.

## Accessibility & Performance

- Valid HTML5, correct landmark roles, alt text on images.
- CSS aspect-ratio and reserved space for all ad slots (no layout shift).
- Mobile-first, one breakpoint at 768px.
- Respects prefers-reduced-motion.
- No render-blocking scripts or styles; all scripts async or deferred.
- Only Google Fonts (font-display: swap).

---

**Deploy as-is to any static host.**

# gamingapp
