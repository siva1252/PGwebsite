# Shree Lakshmi PG

Boutique-modern marketing site for Shree Lakshmi PG accommodation in Kharadi, Pune.

## Stack

- Vite + React + TypeScript
- Self-hosted Instrument Serif + DM Sans
- Global CSS only: tokens in `src/styles/variables.css`, shared classes in `src/styles/global.css` (`cs-*`)
- Components stay markup-only — no per-section CSS files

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

## Replace hero photography

Update `src/content/site.ts` → `heroMedia.src` (file lives in `public/`). Current `public/hob-1.webp` is temporary illustrative imagery only.
