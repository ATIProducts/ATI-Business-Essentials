# Notes for Claude (and other AI coding agents)

- Static HTML site on Vercel (`cleanUrls`, no trailing slash). Each page is a root-level `.html` file; shared styles in `assets/site.css`, behavior in `assets/site.js`.
- Non-technical editing happens in `/admin` (a git-based CMS ported from the ATI Products site). It edits these HTML files in place and commits through the GitHub API. Keep pages parseable by `admin/editor-core.js`: visible text in normal elements, menus inside `<nav>`, footer in `<footer>`.
- Pages were normalized with the editor's own parse/serialize so saving with no edits changes nothing. After hand-editing HTML, keep that format (one tag per line, no React comments).
- New pages and posts come from `admin/templates/*.html` ({{PLACEHOLDER}} markers, see `lib/pageTemplate.js` and `lib/blogTemplate.js`). Blog cards are inserted after `<div class="blog-grid">` in `blog.html`. New page links go in the footer list with class `footer-col-explore`.
- The header, footer and cookie notice repeat on every page: change them everywhere at once.
- Structured data lives in each page's `<script type="application/ld+json">`. If prices or key facts change, update the matching JSON-LD, `llms.txt` and `llms-full.txt` too.
- Leads are delivered by `api/contact.js` (Resend email and/or webhook). Never store leads in this repo; it is public.
- Copy rules: no em dashes. Keep WCAG AA contrast: `--green` (#00B74F) only on dark backgrounds, `--green-ink` (#00843D) on light ones.
- `assets/site.css` and `assets/site.js` are cached for a year and loaded as `?v=YYYYMMDD`. After changing either file, bump the `?v=` value in every page and in `admin/templates/*.html`, or returning visitors keep the old copy.
- Design (2026-12): matches ati-products.com, the parent company. Inter font (assets/fonts/inter-latin-var.woff2), navy #0f1a2e, ATI green #00703a (bright #3ddc84 and #7fd9a8 only on dark), Business Essentials blue #1d4ed8 for eyebrows on light, and the green/blue/orange family stripe.
- Photo backgrounds: a section with `data-bg="bg-name"` gets `/images/bg-name-800.webp` or `-1600.webp` loaded by site.js as it nears the screen. Dark photo sections use class `photo on-dark` (add `bg-green` for the green tint, `center` for an even overlay); light ones use `bg-gray photo-light`. Hero photos are a real `<img class="hero-bg">` with a matching preload in the head.
- Glass look (2026-12-08, dialed back): glass only on the menu bar, its dropdown and the "In short" box; other surfaces are solid. The menu is a floating frosted bar (the header is sticky at top:-38px so the navy top bar scrolls away, and pulls the hero up under it with a negative margin). Labels are pills, cards over photos are frosted, and there are no stripes between sections. The glass rules are the last block of site.css.
- The header has a navy top bar linking to ati-products.com; the footer has "The ATI Family" column (ATI Products, ATI Construction Products, Scaffold Exchange).
