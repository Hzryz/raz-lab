# Project Report — Abdullah-Zawawi Lab Website

Transformation of the original lab-website template into a complete, professional, responsive, multi-page static site ready for GitHub Pages deployment.

## 1. Structure & deploy readiness

- All 5 pages flattened to the **repository root** (Pages-friendly); assets in `assets/css`, `assets/js`, `assets/img`; card content in `data/` (JSON "databases").
- All references are **relative paths** — the site also works when published from a repo subdirectory.
- Added: `.nojekyll`, `404.html`, `robots.txt`, `sitemap.xml`, `.github/workflows/deploy.yml` (Actions deploy, push-to-`main`), favicon set, `README.md`, `TODO.md`.
- No backend, no Node.js, no external JS libraries. HTML5 + CSS3 + vanilla JS only.

## 2. Pages & navigation

- `index.html`, `members.html`, `research.html`, `publications.html`, `contact.html`, plus a new standalone `404.html`.
- All original text and SVG artwork preserved verbatim; no content silently removed.
- Nav rebuilt: `.site-nav` container, `aria-current="page"` on the active link, `aria-label="Main navigation"`.
- Hamburger navigation ≤ 900px via a `.nav-toggle` button (animates to an X via CSS), now placed next to the brand in the header row. The old 0fr→1fr grid animation (which left the menu permanently visible) was replaced with a plain dropdown panel under the header: `.nav-wrap` is `display:none` and becomes `display:block` on `.site-header.is-open`; closes on toggle tap, **Escape**, outside click, and nav-link click.
- **Sticky header on every screen size** (`.site-header{position:sticky;top:0}`) so the header and nav bar always stay visible while scrolling.
- 8 placeholder links (`href="#"`) kept in place but marked `data-pending-link`; JS intercepts them and shows a toast instead of navigating to a fake page.

## 3. Responsive design

- `assets/css/style.css` rewritten as a design system with breakpoints at **1280 / 1024 / 900 / 768 / 480 px**.
- Grids collapse progressively: home grid 2→1 col, publications layout 2→1, contact layout 3→1, metrics 4→2, team grid 4→2, nav bar → hamburger.
- **Sticky footer:** `body` is a flex column with `min-height:100vh` and `main{flex:1 1 auto}`, so on short pages the footer always sits at the bottom of the viewport (it no longer floats mid-page).
- `clamp()` typography, fluid containers (max-width 1200px), `overflow-wrap`/grid `minmax(0,1fr)` guards against horizontal overflow.
- Touch targets ≥ 46px (nav links, buttons, form fields); `env(safe-area-inset-bottom)` padding for footer/toast on notched devices.

## 4. Interactivity & forms

- `assets/js/script.js` (deferred on every page, no dependencies):
  - Nav toggle: click, **Escape key** closes (returns focus to the button), closes on outside click and on nav-link click, auto-closes when resized back to >900px.
  - Toast component (`role="status"`) for placeholder links and form feedback; auto-hides after 4.2 s.
  - **Hero carousel (home page):** slides are built from `data/carousel.json`; stacked crossfading slides; auto-advances every **5 s**; dot buttons only (prev/next arrows removed); pauses on hover/focus; never auto-advances under `prefers-reduced-motion`; controls hidden when fewer than 2 slides.
  - **JSON "databases" for cards:** PI/team cards (`members.html`) and publication cards (`publications.html`) are rendered by JS from `data/members.json` and `data/publications.json` — adding an entry to a file adds a card automatically. PI and team entries accept an optional `image`; the photo fills the avatar block, and a missing or broken image falls back to the initials block. Empty `link` values keep the honest `data-pending-link` placeholder behaviour (covered by a delegated document-level click handler). Each dynamic container has a `<noscript>` fallback, and a fetch failure shows a short `.data-note` (e.g. when previewing via `file://`, where `fetch()` is blocked by the browser).
  - **Contact form:** native browser validation kept (required fields, email type); on a valid submit the JS builds `mailto:mraz@ukm.edu.my?subject=…&body=…` in standard letter style — message first, then the sender's name and email on their own lines — and hands it to the visitor's default email app; invalid submits show a status message instead.
- Contact form upgraded: visible `<label>`s with `for`/`id`, `name` attributes, `autocomplete`, `novalidate` intentionally **not** used; a `<noscript>` fallback points visitors to the email address directly.

## 5. SEO & metadata

- Unique `<title>` and `meta description` on all 6 pages (index keeps the original description).
- Open Graph: `og:title`, `og:description`, `og:type=website` on every page. `og:url` deliberately omitted until a real URL exists (TODO M2).
- `sitemap.xml` with all 6 pages and `robots.txt` — both use the documented placeholder base `https://YOUR-USERNAME.github.io/YOUR-REPO/` (TODO H1).
- `404.html` carries `meta name="robots" content="noindex"`.
- Images: `width`/`height` attributes on the hero `<img>` (prevents layout shift).

## 6. Accessibility

- Skip-to-content link on every page; `main` has `id="main"`.
- Semantic landmarks: `header`, `nav` (labeled), `main`, `section`/`aside`, `footer`; one `h1` per page; heading levels never skip.
- Active nav state exposed via `aria-current="page"` (visual + AT).
- Toggle button: `aria-expanded`, `aria-controls`, `aria-label`; Escape-key support.
- Form labels, `role="status"`/`aria-live="polite"` status region, visible focus styles (teal outline).
- Decorative SVGs `aria-hidden`; content SVGs given `role="img"` + descriptive `aria-label`; hero image has an honest alt (colors/decoration only).

## 7. Images & assets

- Root hero PNG (1536×1024, 1.48 MB) analyzed with Pillow: light background, ~79% near-white, teal/blue accents.
- Kept as `assets/img/hero-lab-original.png`; created optimized `hero-lab.jpg` (1200×800, ~155 KB) used as the home hero banner.
- Generated favicon set: `assets/favicon.svg` (DNA motif), `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png` (navy gradient + teal "AZ").
- All inline SVG artwork from the original pages retained unchanged.

## 8. Testing & verification

- **Static verification (Python audit, `audit_site.py`): 0 errors** — tag balance, duplicate ids, `aria-controls`/`aria-current` wiring, in-page anchors, inline SVG well-formedness, CSS brace balance (204 pairs), workflow YAML, robots/sitemap, every `href`/`src` resolves, all static HTML classes have CSS rules, `defer` scripts, viewport meta, unique titles, favicon links, skip links, one `h1` per page. `node --check` passes on `script.js`.
- **Automated browser verification (Playwright + Lighthouse):** **not run** — the Node-based test toolchain (`package.json`, `node_modules/`, `tools/`) was set up for this and then removed at the site owner's request, since the site must stay purely static. Verification so far is the static audit above only; do a manual browser pass (desktop + mobile widths, hamburger menu, carousel, contact form) before publishing.

## 9. What was preserved vs. changed

**Preserved verbatim:** all page copy (about text, metrics, highlights, research cards, publications, contact info), all inline SVG art, brand header/footer structure, original index meta description.

**Changed (documented):** CSS fully rewritten (old single file kept no reference — original `assets/style.css` was replaced in place during the restructure), JS rewritten, nav markup upgraded for a11y/responsive, form made accessible, placeholder links marked instead of silently kept as dead `#`, meta/OG/favicons/sitemap/robots/404/Actions added, original folder notes saved as `README-original.txt`, now-empty `website_no_search/` removed.

**Not invented (by design):** PI/team names, publications, phone, address, affiliation, paper/brochure/learn-more URLs, sitemap base URL — all remain explicit placeholders tracked in `TODO.md`. (The contact email is the one exception: `mraz@ukm.edu.my` was supplied by the site owner and is used in the info block, the `mailto:` link, and the form recipient.)

## 10. Outstanding items

See **`TODO.md`** for the full tracked list. Key items:

- **Critical (9):** replace template placeholders — PI & team names, sample publications, email/phone/address/affiliation, and the 8 `data-pending-link` targets.
- **High (3):** set real base URL in `robots.txt`/`sitemap.xml`; connect the contact form to a real service; decide the fate of the 1.48 MB source PNG.
- **Medium (4):** self-host or drop the "Inter" font; add `og:url`; verify hero alt text and SVG labels visually; review generated artwork labels.
- **Low (4):** optional cleanup (template notes, default-branch name, favicon regeneration, footer year).
