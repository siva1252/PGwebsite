# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React + TypeScript. Chosen because the implementation brief specifies a React component architecture (`Header.jsx` / `Hero.jsx` style modules) and TypeScript quality gates; the structured interview tool was unavailable, so this is inferred from the brief and labeled here.

## Users

Students and working professionals seeking PG (paying guest) accommodation in Kharadi, Pune — people evaluating a place to live near work or campus who want comfort and a welcoming community feel rather than a bare rental listing.

## Product Purpose

Shree Lakshmi PG’s marketing website introduces the brand, showcases four residences, facilities and lifestyle, collects enquiries, and eventually supports individual property detail pages. Success means a visitor understands the boutique positioning and can enquire or explore residences with confidence.

## Positioning

Boutique-modern PG accommodation — thoughtfully designed living for students and professionals, not a commodity hostel listing. Warm, elegant, premium hospitality tone.

## Operating Context

Homepage marketing site with section navigation (Home, About, Residences, Facilities, Contact). Four properties; location: Kharadi, Pune – 411014, near Ganga Constella Society. Future: reusable components for four PG detail pages.

## Capabilities and Constraints

- This build phase implements **Header and Hero only**.
- Navigation anchors target section IDs; destination sections beyond hero may be empty placeholders until later work.
- Client property photography not yet supplied; temporary replaceable image only — must not be presented as an actual Shree Lakshmi PG photograph.
- Do not invent unsupported business claims, testimonials, or pricing.

## Brand Commitments

- Brand name: **Shree Lakshmi PG** / **Shree Lakshmi PG Accommodation**
- Location copy: Kharadi, Pune – 411014
- Visual direction pinned by brief: warm beige/white palette (`#F2EDE4`, `#E7DED0`, `#292820`, `#82796D`, `#A58B6B`, borders `#E5DED3` / `#CFC4B5`); typography Instrument Serif (display) + DM Sans (UI/body); minimal premium hospitality aesthetic; rectangular CTAs; no glassmorphism, pill nav, or excessive decoration.

## Evidence on Hand

- Temporary interior photograph: `public/hob-1.webp` (illustrative only until client photography arrives).

## Product Principles

1. Lead with brand, typography, photography, and spacing — not decorative UI chrome.
2. Keep claims honest and replaceable assets clearly temporary.
3. Navigation and CTAs always resolve to real section destinations.
4. Motion stays restrained, accessible, and non-blocking.
5. Build for four residences and future detail pages without overbuilding this phase.

## Accessibility & Inclusion

WCAG-minded interactions: keyboard-accessible mobile menu, appropriate ARIA, visible focus, and `prefers-reduced-motion` support.
