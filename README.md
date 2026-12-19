# Gaming Article Static Website

This is a production-ready, static HTML/CSS/JS website for the article "How Gaming Affects Us: The Good and the Bad". No frameworks or build steps required.

## File Structure

- `index.html` — Main article page. Semantic HTML5, all ad slots, meta tags, and accessibility features included.
- `styles.css` — Custom properties, mobile-first, responsive, zero layout shift for ads, and accessibility support.
- `ads.js` — Handles ad slot lazy-loading and requests the VAST video ad when the Read More link is clicked.
- `assets/` — Folder for images (add your images here; reference with TODOs in HTML/meta tags).

## Ad Integration

- Five ad slots: header banner (728x90), two in-article rectangles (300x250), sticky bottom anchor (728x90), sidebar skyscraper (160x600).
- Each slot is a div with a class and data attribute, with a placeholder box and a comment for pasting vendor tags.
- Ad slots lazy-load using IntersectionObserver, with a fallback for unsupported browsers.
- Hilltop and Adsterra vendor tags are loaded from `index.html`; their popup behavior is controlled by the vendors.
- The Read More link opens its destination in a new tab and requests the VAST ad through the IMA SDK.

## TODOs

- Fill in canonical, Open Graph, Twitter, and preconnect URLs in `index.html`.
- Paste vendor ad tags and verification tags in marked locations in `index.html`.
- Add image assets to the `assets/` folder and update image paths in HTML/meta tags.
- Review vendor tags and placement behavior before deployment.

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
