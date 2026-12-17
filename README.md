# Shree Lakshmi PG

Boutique-modern marketing site for Shree Lakshmi PG accommodation in Kharadi, Pune.

## Stack

- Vite + React + TypeScript
- Self-hosted Instrument Serif + DM Sans
- Global CSS only: tokens in `src/styles/variables.css`, shared classes in `src/styles/global.css` (`cs-*`)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Site structure

- `/` — "Choose your PG": one card per PG.
- `/pg/:slug` — one scrolling page per PG: photo hero with a booking bar, room prices, then About, Facilities, and Contact (map and address beside the enquiry form), which the header's "Enquire now" button opens.

All PG content (names, rooms, rent, facilities, food timings, photos) lives in `src/data/pgs.ts`.
Add, remove or edit a PG there; no component changes needed. Contact numbers and email come from `.env.local` (see `.env.example`).

Rent figures, the Ramanareddy PG and Sai Residency PG details, and all photographs are placeholders until the client confirms them.

## Deploy

Hosted on Vercel from the `main` branch.
