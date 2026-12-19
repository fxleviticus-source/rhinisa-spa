# Rhinisa Beauty Spa — Website Demo
Designed & built by **William Web Agency (WWA)** · Static HTML/CSS/JS · GitHub Pages ready

## Deploy to GitHub Pages
1. Create a repo and upload **everything in this folder** (keep `.nojekyll`).
2. Repo → Settings → Pages → Deploy from branch → `main` / root.
3. Open the URL GitHub gives you. All links are relative, so it works at `username.github.io/repo/` or on a custom domain.

To preview locally: `python3 -m http.server 8000` in this folder, then open http://localhost:8000
(opening `index.html` by double-click also works).

## Pages
`index.html` Home · `about.html` · `services.html` · `gallery.html` · `book.html` · `contact.html` · `404.html`

## Where to change things — `assets/js/config.js`
| What | Where in config.js |
|---|---|
| Phone / WhatsApp number | `contact.phoneDisplay`, `phoneTel`, `whatsappNumber` |
| **Address (provisional: Plot 17A Paselli Road)** | `contact.addressLine`, `addressCity`, `mapsQuery` — also drives the Google Map |
| Opening hours (+ live "Open now" badge) | `hours` |
| Social + booking links | `links` |
| **Service prices & descriptions** | `categories[].items[]` (`price: null` = "Price on enquiry") |
| Featured home cards | `featured` |
| Treatment combinations (totals auto-calculated) | `packages` |
| Gallery photos | `gallery` (drop file in `assets/img/spaces/`, add one line) |

The phone number / address also appear as defaults inside the HTML (footer etc.); `config.js` overrides them on load.
For SEO, also update the JSON-LD block in `index.html` and the `og:image` URLs once the live domain is known (use the full `https://…/assets/img/og-image.jpg`).

## Confirm with the client before publishing
- **Address** is provisional.
- **Prices** are researched demo prices. Nail enhancements show "Price on enquiry" (research range K500–K650 shown as a note).
- **Service descriptions** are neutral placeholders written for the demo.
- **Treatment combinations** are sums of listed prices — no discounts are claimed.
- Hours are from their Setmore page.

## Photography
Photos are real stills taken from Rhinisa's own tour reel (nail studio, treatment rooms, pedicure lounge, reception). The reel is also the hero video (`assets/video/hero.mp4`, trimmed/optimised to ~2.4 MB).
To add nail-art, facial or waxing photography, drop images into `assets/img/spaces/` and reference them in `config.js` (`photo:` for service categories, or new `gallery` lines). Ideal size: 1200 px wide or more.

## Structure
```
assets/css/style.css   design system + all page styles
assets/js/config.js    ← edit content here
assets/js/main.js      intro, transitions, services, gallery, lightbox, forms
assets/fonts/          self-hosted Cormorant Garamond + Jost (no external requests)
assets/img/            logo marks, line-art, spaces/ (photos), og-image
assets/video/          hero.mp4 + poster.jpg
```

## Behaviour notes
- Welcome animation: plays once per browser session on the home page only; has a Skip button and Esc key; disabled for "reduced motion".
- Hero video: muted, looped, inline on mobile; paused when off-screen, in data-saver mode, or with reduced motion. Poster + ivory fallback if it can't load.
- Contact form has no backend: it opens WhatsApp with the message pre-filled.
- Booking uses their real Setmore page (no fake booking system).
