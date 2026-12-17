# Abdullah-Zawawi Lab Website

A static, responsive, multi-page lab website for a bioinformatics and genomic medicine research lab. Built with **HTML5, CSS3, and vanilla JavaScript** — no build tools, no frameworks, no backend.

## Pages

| Page | File |
|------|------|
| Home | `index.html` |
| Lab Members | `members.html` |
| Research | `research.html` |
| Selected Publications | `publications.html` |
| Contact the Lab | `contact.html` |
| 404 (GitHub Pages custom error) | `404.html` |

## Project structure

```
.
├── index.html  members.html  research.html  publications.html  contact.html  404.html
├── data/
│   ├── carousel.json          # hero carousel slides (home page)
│   ├── members.json           # PI card + research team (members page)
│   └── publications.json      # publication cards (publications page)
├── assets/
│   ├── css/style.css          # all styles (responsive design system)
│   ├── js/script.js           # nav toggle, JSON-driven carousel & cards, placeholder-link toasts, mailto contact form
│   ├── img/                   # hero image, team photos, favicon PNGs, original source PNG
│   └── favicon.svg
├── robots.txt  sitemap.xml    # placeholder base URL — update before launch
├── .nojekyll                  # disables Jekyll processing on GitHub Pages
├── .github/workflows/deploy.yml  # optional GitHub Pages deploy workflow
├── README-original.txt        # notes from the original template ZIP
├── TODO.md                    # all known issues / open items
└── PROJECT_REPORT.md          # full implementation report
```

## Editing content (the `data/` folder)

The hero carousel, team cards, and publication cards are rendered by `assets/js/script.js` from three JSON "database" files, so you can add or edit entries without touching the HTML:

- `data/carousel.json` — `slides`: an entry with `image` + `alt` (plus optional `width`/`height`) renders a photo slide; an entry with `placeholder` renders a clearly-labelled placeholder banner.
- `data/members.json` — `principal` (PI card: `initials`, `name`, `role`, `bio`, optional `contactUrl`) and `team` (one object per card: `initials`, `name`, `role`). Any entry can also have an optional `image` (e.g. `"image": "assets/img/pi.jpg"`) — the photo fills the avatar block; without it (or if the image fails to load) the initials block is shown instead.
- `data/publications.json` — `publications`: one object per card with `title`, `authors`, `venue`, `year`, and `link`. Leave `link` as `""` and the "View Paper" button stays an honest placeholder.

Add an object to any of the arrays (or edit an existing one) and the card updates automatically on the next page load. Keep the files valid JSON — no trailing commas, no comments.

## Previewing locally

Run a small static server from the site root, e.g. `python -m http.server`, then open `http://localhost:8000`. All paths are relative, so the site also works from a repository subdirectory on GitHub Pages.

**Do not open the pages by double-click (`file://`).** The cards are loaded from `data/*.json` with `fetch()`, which browsers block for local files — pages opened that way show a short "Couldn't load" note instead of the cards. Use the static server (or GitHub Pages) to preview.

## Deploying to GitHub Pages

1. Create a GitHub repository and push the **repository root** (the site lives at the root — no subfolder).
2. In the repo, go to **Settings → Pages**.
3. **Option A (recommended):** choose *Source: GitHub Actions*. The included workflow (`.github/workflows/deploy.yml`) deploys automatically on every push to `main`.
4. **Option B:** choose *Source: Deploy from a branch* → branch `main`, folder `/ (root)`.
5. Replace the placeholder base URL in `robots.txt` and `sitemap.xml` with your real site URL (see `TODO.md`).

## Before publishing — do this

The site contains template placeholders that must be replaced (none were invented during this project; see `TODO.md` for the complete list):

- PI and team member names (`data/members.json`), publication entries and author lists (`data/publications.json`), carousel slide images and alt text (`data/carousel.json`)
- Contact details: email, phone, address, department/faculty/university, city (`contact.html`, footer on all pages)
- Placeholder links marked `data-pending-link` ("Learn More", "View Paper", "Download Our Brochure")
- Connect the contact form to an email/form service
- `robots.txt` / `sitemap.xml` base URL
