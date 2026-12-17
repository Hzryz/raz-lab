# TODO — Open Items

Nothing on this list was invented during the project; every item below is a placeholder or limitation carried over from the original template or the current environment.

## Recently fixed (verified by static audit, 0 errors)

- **Global layout** — body is a flex column (`min-height:100vh`): the footer now always sits at the bottom of the viewport on short pages; `main` fills the space in between.
- **Fixed/sticky header + nav bar** — `.site-header` is `position:sticky; top:0` on every screen size, so the header and nav stay visible while scrolling.
- **Mobile nav** — the broken 0fr→1fr grid animation (menu always visible) replaced with a simple dropdown: the hamburger moved next to the brand on all 6 pages; menu opens/closes on tap, Escape, outside click, and link click.
- **Home hero → highlight carousel** — stacked, crossfading slides (460/320/240px by breakpoint) built from `data/carousel.json`; dot buttons only (prev/next arrows removed); auto-advances every 5 s, pauses on hover/focus, and never auto-advances under `prefers-reduced-motion`.
- **JSON "databases" for cards** — carousel slides, PI/team cards, and publication cards are now rendered by `assets/js/script.js` from `data/carousel.json`, `data/members.json`, and `data/publications.json`; adding an entry to a file adds a card automatically. Each container keeps a `<noscript>` fallback, and a fetch failure shows a short `.data-note` instead of a blank area.
- **Science-banner SVG clipping** — removed `overflow:hidden` from `.science-banner` and set `overflow:visible` on its SVG so the bottom curves (which dip past the 220px viewBox) are no longer cut off. SVG content untouched.
- **Contact email** — set to `mraz@ukm.edu.my` in the info block, the `mailto:` link, and the form recipient; the form builds a pre-filled `mailto:` (subject + message, then sender name and email) on valid submit; a `<noscript>` fallback points to the email address directly.
- **Team photos** — `principal` and each `team` entry in `data/members.json` accept an optional `image`; the photo fills the avatar block, and a missing or broken image falls back to the initials block.

## Critical — must fix before the site is used as a real lab site

| # | File(s) | Item | Reason | Action |
|---|---------|------|--------|--------|
| C1 | `data/members.json` | PI name is the placeholder "Your Name, PhD" | Real lab identity is unknown | Replace with the actual PI's name and title; update avatar initials if needed |
| C2 | `data/members.json` | Research team cards (Dr. Aina Rahman, Dr. Amirul Hakim, Nur Syafiqah, Daniel Lee) are template sample people | They may not exist | Replace with real members, or remove the cards |
| C3 | `data/publications.json` | All three publications are template samples with "Your Name" in the author lists | Not verifiable real citations | Replace with real publications + real author lists, or clear the list |
| C4 | `contact.html` | ~~Email `your.email@university.edu`~~ → **resolved**: `mraz@ukm.edu.my` (display + `mailto:` + form recipient). Phone `+60 XX-XXXX XXXX` is still a placeholder | Real contact info was unknown | Email done — replace the phone number when known |
| C5 | `contact.html` | Address lines "Department / Faculty / University" and "City, Country" | Real location is unknown | Replace with real address |
| C6 | footer on all 5 pages + `404.html` | "Department / Faculty / University" line | Real affiliation is unknown | Replace everywhere (6 occurrences) |
| C7 | `research.html` | 4 "Learn More" links (`href="#"` + `data-pending-link`) | No detail pages exist | Create the pages and point the links at them, or remove the links |
| C8 | `data/publications.json` | All 3 `link` fields are empty, so the "View Paper" buttons are placeholders (`href="#"` + `data-pending-link`) | No paper URLs are known | Fill in real DOI/publisher/repository URLs in the `link` fields |
| C9 | `contact.html` | "Download Our Brochure" link (`href="#"` + `data-pending-link`) | No brochure file exists | Add a real PDF and link it, or remove the link |

## High

| # | File(s) | Item | Reason | Action |
|---|---------|------|--------|--------|
| H1 | `robots.txt`, `sitemap.xml` | Base URL is the placeholder `https://YOUR-USERNAME.github.io/YOUR-REPO/` | Real GitHub username/repo unknown | Replace with the real deployed site URL once the repository is created |
| H2 | `contact.html`, `assets/js/script.js` | ~~Contact form was a demo~~ → **partially resolved**: valid submits now open the visitor's email app pre-addressed to `mraz@ukm.edu.my` (static site, no server). Messages are sent from the visitor's own mail client | True server-side delivery is impossible on a static site without a service | If messages must arrive without the visitor's email app, connect the form to a form service (e.g., Formspree) — see PROJECT_REPORT.md |
| H3 | `assets/img/hero-lab-original.png` | 1.48 MB source PNG is not referenced by any page | Bloats the repo | Keep it as the editing master, or delete it after launch (site uses the optimized `hero-lab.jpg`) |

## Medium

| # | File(s) | Item | Reason | Action |
|---|---------|------|--------|--------|
| M1 | `assets/css/style.css` | Font stack lists "Inter" but no font file is loaded | Renders with system fallback fonts | Either self-host Inter (woff2 + `@font-face`) or drop "Inter" from the stack |
| M2 | all HTML pages | `og:url` Open Graph tag intentionally omitted | A real site URL did not exist at build time | Add `og:url` per page once the site URL is known |
| M3 | `assets/img/hero-lab.jpg` | Alt text describes colors/decoration only (image could not be visually verified) | No image-input verification was available | Review the hero image in a browser and refine the alt text if it contains readable text/logos |
| M4 | `research.html`, `contact.html` | Inline SVG artwork received `role="img"` + `aria-label` | Original SVGs had no accessible name | Review the labels in a browser for accuracy |

## Low

| # | File(s) | Item | Reason | Action |
|---|---------|------|--------|--------|
| L1 | `README-original.txt` | Kept for reference from the original template ZIP | Historical notes only | Delete once the team no longer needs it |
| L2 | `.github/workflows/deploy.yml` | Trigger branch is `main` | Matches GitHub's default, but not guaranteed | If the default branch has another name, update the `on.push.branches` value |
| L3 | `assets/img/apple-touch-icon.png`, favicon set | Auto-generated (navy gradient + teal "AZ", DNA motif) | Brand may differ | Regenerate from brand guidelines if needed |
| L4 | all pages | Footer year "© 2026" | Hardcoded from the template | Update annually or make it dynamic |
