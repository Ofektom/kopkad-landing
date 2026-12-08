# Kopkad Landing Page

Public marketing site for Kopkad. Deployed at the base domain `kopkad.ng`; the main web app runs at `app.kopkad.ng`.

> **Full list of Kopkad features** (main app, Kopkad Pay merchant POS, CoopX cooperative
> platform), including what's live and what isn't: see [`FEATURES.md`](./FEATURES.md).

## Tech Stack

- React 19 + Vite 6
- React Router DOM v7
- Tailwind CSS v3
- react-icons

## The Kopkad Suite

kopkad.ng is the suite's home. It opens with the suite (`src/landing/Suite.jsx`, `#suite`). On wide screens
(≥1280px) the whole section is split by slanted lines (60° to the bottom edge; geometry in `src/index.css`) into the
products, each in its own colours, logo (`src/landing/SuiteLogos.jsx`) and illustrations (`public/suite/`, Microsoft
Fluent Emoji, MIT). The corner left at the top-left holds the title; the one at the bottom-right holds the three words.
Narrower screens stack the same pieces. A panel opens the product's home page. Each product then has one short section
(`#kopkad`, `#coopx`, `#runns`, `#dosebooks`), a suite FAQ and a contact band.

Product detail lives on each product's own site. Kopkad's detailed sections (features, Wealth Builder, merchants,
field agents, how it works) are on app.kopkad.ng; old links such as `kopkad.ng/#wealth-builder` are sent there
(`MOVED_SECTIONS` in `src/landing/LandingPage.jsx`).

All product content is in `src/content/suite.js`. The pharmacy product's name is one constant (`NAME_NEW_PRODUCT`).
A product stays `'soon'` until the public can use it. Do not add dates, prices or claims it does not meet yet.

`mist` and `ink` are the suite's neutral colours (`tailwind.config.js`); type is the site's own face throughout.

## Routes

| Path | Description |
|------|-------------|
| `/` | Main landing page |
| `/c/:token` | QR savings card scan page |
| `/terms` | Terms of Use |
| `/coop-member-terms` | Cooperative Member Terms |
| `/coop-platform-terms` | Cooperative Platform Operator Agreement |
| `/bylaws` | Cooperative Bye-Laws |

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Dev server runs on `http://localhost:5173`.

## Environment Variables

```env
VITE_APP_URL=https://app.kopkad.ng        # CTA links target (Log In / Get Started)
VITE_COOP_URL=https://cooperative.kopkad.ng   # Cooperative CTA links
VITE_RUNNS_URL=https://runns.kopkad.ng        # Runns links in the suite
VITE_API_BASE_URL=https://kopkad.onrender.com   # Backend API for /c/:token card scan
```

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

## Deployment (Vercel)

Deployed on Vercel at the base domain **`kopkad.ng`**.

`vercel.json` rewrites all paths to `index.html` for client-side routing:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

**Required Vercel environment variables:**

| Variable | Value |
|----------|-------|
| `VITE_APP_URL` | `https://app.kopkad.ng` |
| `VITE_API_BASE_URL` | `https://kopkad.onrender.com` |

The main web app (`kopkad-frontend`) is deployed separately at `app.kopkad.ng`.
