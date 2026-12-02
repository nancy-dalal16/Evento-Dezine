# Evento Dezine — Website

Next.js 16 (App Router, JavaScript) + Tailwind CSS v4 + Motion + Lenis smooth scrolling.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Structure

- `src/app/*` — pages (Home, About, Exhibition & Stall Fabrication, Events & Experiences, Branding & Printing, 3D Design & Visualisation, International Projects, Our Work, Industries, Contact)
- `src/components/*` — shared UI, motion primitives, sections (heroes, galleries, compare slider, globe, RFP form…)
- `src/data/*` — all copy & content (services, industries, projects, client logos, contact details)
- `public/images/work` — real project photos & renders, `public/images/clients` — client logos, `public/images/scenes` — design imagery from the Figma file

## Design system

- Type: **Syne** (display), **Plus Jakarta Sans** (body), **Instrument Serif** italic (accents) — self-hosted via Fontsource
- Neutrals from Figma (ivory / sand / stone / ink) with **one brand accent — signal red `#d32030`** — locked site-wide in `src/app/globals.css` (`--accent`)

## Before launch

- Update email / phone / WhatsApp in `src/data/site.js`
- Connect the RFP forms (`src/components/RfpForm.jsx` on Contact, `src/components/RfpSection.jsx` on Home & service pages) to a form backend or CRM — they currently open the visitor's mail app
