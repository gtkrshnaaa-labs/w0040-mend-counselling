# Mend Counselling

Built and maintained by [gtkrshnaaa](https://github.com/gtkrshnaaa).

Design stock counselling clinic site with therapist matching, service and fee guide, a booking form with saved confirmation, and client resources.

The product requirements live in [docs/prd.md](docs/prd.md). The site renders directly from `file://` with no build step and ships with an unprivileged nginx container and Playwright coverage.

## Design Direction

Soft organic calm with oatmeal paper, moss green, sage and clay shapes, Cormorant Garamond serif headlines, and rounded pill controls. A quiet, spacious clinic site: Cormorant Garamond headlines with italic emphasis, rounded organic cards, soft radial sage and clay blobs, pill buttons, generous whitespace, and a moss quote band. All visual styling lives in a single bespoke `src/styles/site.css`.

## Features

- Therapist matching quiz with focus area and format options, live best-match recommendation, highlighted profile, and book link.
- Four therapist profiles with focus areas, formats, availability, and approach notes.
- Booking form with therapist, session type, format, date, time, live summary, fee display, validation, and localStorage persistence.
- URL therapist preset support from match results and profiles into the booking form.
- Services page with four session cards, fee notes, and a three-question FAQ accordion.
- Three client resources with pull quotes and related links, plus six Three.js calm still-life renders.

- Bespoke Three.js scene renders captured through headless Chromium and optimized to 720px PNGs.
- Accessibility: skip link, keyboard focus states, live status regions, and automated axe checks.

## Pages

| Route | Purpose |
| --- | --- |
| `index.html` | Home with organic hero, reassurance strip, what we help with, first steps, therapist preview, quote band, resources teaser, and CTA |
| `pages/therapists.html` | Match quiz, live recommendation, and four therapist profiles |
| `pages/services.html` | Four session types, fees, sliding-scale note, and FAQ accordion |
| `pages/book.html` | Booking form with live summary and saved confirmation |
| `pages/resources.html` | Resources index with three articles |
| `pages/resources/<slug>.html` | Three resource articles with prose, pull quote, and related card |

## Local Preview

Open `index.html` directly in a browser, or serve over HTTP:

```bash
python3 -m http.server 4349 --bind 127.0.0.1
```

## Container Deployment

```bash
./scripts/sh/deploy.sh
```

Published on `http://127.0.0.1:4349` by default. Override with `HOST_PORT=4449 ./scripts/sh/deploy.sh`. Other commands: `./scripts/sh/redeploy.sh` and `./scripts/sh/teardown.sh`.

## Automated Tests

```bash
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium
npx playwright test --config tests/playwright.config.js
```

## Three.js Visual Renders

```bash
npm run render:visuals
```

The renderer is at `scripts/tools/render-visuals.js` with scene builders in `scripts/tools/renderer.js`. Visual metadata lives in `src/data/visuals.data.js`.

## Architecture

```text
w0040-mend-counselling/
├── index.html
├── pages/
├── assets/images/visuals/
├── src/
│   ├── styles/site.css
│   ├── data/visuals.data.js
│   └── main.js
├── scripts/sh/, scripts/tools/
├── docker/
├── tests/
├── docs/prd.md
├── tasks/
├── package.json, package-lock.json
├── LICENSE
└── README.md
```
