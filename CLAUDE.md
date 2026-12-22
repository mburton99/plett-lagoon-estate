# Plett Lagoon Estate website

Informational website for Plett Lagoon Estate, Plettenberg Bay. Static site: no backend, no database.

## Stack
- Astro (static output), Tailwind CSS v4, TypeScript (strict).
- Deployed to Cloudflare (Workers static assets) from the `main` branch. Config: `wrangler.jsonc`.

## Commands
- `npm install` once, then `npm run dev` for a local preview (http://localhost:4321).
- `npm run build` builds into `dist/`. `npm run check` type-checks. Run both before pushing.

## Layout
- `src/pages/` one file per page (index, estate, gallery, documents). The estate page is titled "Estate Information"; `/toplis-estate` redirects to it. The developers and contact details live on the estate page (`#contact`); `/developers` redirects there.
- `src/layouts/Layout.astro` shared header, navigation and footer.
- `src/assets/gallery/` gallery photos (processed by Astro into web sizes at build time).
- `src/data/gallery.json` order, alt text and captions for the gallery. `src/lib/gallery.ts` validates it at build time (every photo listed, alt text required). `src/components/Gallery.astro` is the grid and lightbox.
- `scripts/optimise-images.mjs` (`npm run optimise -- <folder>`) turns originals into the 2,400 px web copies and adds gallery.json entries.
- `src/assets/hero/` cover images for each page, `src/assets/brand/` transparent logo masks (the logo takes the text colour), `src/assets/` renders.
- `public/documents/` downloadable PDFs, served as-is at `/documents/<file>`.
- `src/data/documents.json` list shown on the Documents page. `src/lib/documents.ts` validates it at build time.

## Rules
- Keep the site static. Do not add a server, database or tracking without discussing it first.
- Documents: shown as a list of linked names (no dates). The PDF name in `documents.json` must match a file in `public/documents/`. Keep file names stable (for example `estate-rules.pdf`) so links never break.
- Photos in the repo are resized copies (about 2,400 px on the long edge, JPEG, under about 1.5 MB). Full-resolution originals live in Google Drive, never in this repo.
- Concept renders must be captioned as an architect's impression. Do not state facts (plot counts, sizes, dates, contact details) that are not confirmed; use clearly marked placeholders such as [DATE].
- Use semantic HTML, alt text on every image, and keep layouts working at phone width.
- Work on a branch and open a pull request for anything beyond a small content change.

## Search engines
- The site is live at https://plettlagoonestate.com and indexable (the `noindex` header was removed at launch on Michael's go-ahead, 22 Dec). `@astrojs/sitemap` writes `sitemap-index.xml`; `public/robots.txt` points to it. Canonical and Open Graph tags are set in `Layout.astro`. `www` redirects to the plain domain via a Cloudflare redirect rule.

## Design
- Chosen direction: **Tide** (cool light background, deep teal ink, Montserrat headings, Epilogue body). Tokens live at the top of `src/styles/global.css`.
- Kept from the Lovable reference: full-screen home cover with slow zoom, header that turns solid on scroll, one page per section.
- The header logo is always visible at top left, including over the home cover.
- "Contact the developers" buttons go to `/estate#contact` (the developers section on The Estate page); "View the gallery" goes to `/gallery`.
- Pages are being designed one at a time with Michael: Home first, then The Estate (includes the developers and contact section), Gallery, Documents.
- Photos are the real set from Google Drive (landscape, development underway, housing designs in the gallery; estate lifestyle images live in `src/assets/estate/lifestyle/`, are not in the gallery and are not used as page covers), resized to 2,400 px. Copy is still draft (dashed `[brackets]` for unconfirmed facts). Home cover is Lagoon Estate19; page covers and home tiles in `src/assets/hero/` and `src/assets/estate/` are copies of gallery photos.

## Status
Tide design applied to all four pages (Home, The Estate, Gallery, Documents) as a first version, awaiting wider feedback. Copy, photos and the timeline dates are still placeholders or drafts. Open items: image rights for the estate lifestyle (mood) images, which are low resolution (about 736 px); development photos 1-5 are only 1280 px; Building Image 8 (third-party shop branding) and the 'the stables' sign image are deliberately left out of the gallery; several housing renders show people, cars and car badges; EXAMPLE3 (3) was too large to fetch (needs a compressed copy); documents are listed alphabetically; the Constitution PDF is a compressed copy (images downsampled, about 7 MB). 50 plots in total; the Toplis page was merged into the Estate Information page and, on Paul's feedback of 22 Dec, the 41/9 marketing split was removed from the site (Toplis is no longer mentioned). Land is 20 hectares (10 for the plots plus a 10 hectare conservation zone); plots range from 850 to 2,800 sqm. Development milestones follow Michael's list of 21 Dec (first four done). Paul will send final documents, and the high-res aerials from PGP are awaited before launch; gatehouse renders stay until the building and signage are finished.
