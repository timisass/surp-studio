# SURP Studio — Next.js starter

This is the first Next.js conversion of the supplied SURP Studio homepage reference.

## Requirements
- Node.js 18.17 or later
- npm

## Run locally
```bash
cd next-app
npm install
npm run dev
```
Open http://localhost:3000.

## Build for production
```bash
npm run build
npm start
```

## Structure
- `app/page.js` — homepage markup and client-side interactions
- `app/layout.js` — root layout and SEO metadata
- `app/globals.css` — global styles, responsive rules and animations
- `public/images/figma-reference.png` — supplied visual reference

## Notes
The first pass recreates the homepage from the supplied screenshot. Project artwork is illustrative CSS artwork, not original Figma-exported assets. Replace it with approved assets and verify copy, links, and contact details before launch. Additional Figma pages can be added as routes under `app/` once their designs are supplied.
