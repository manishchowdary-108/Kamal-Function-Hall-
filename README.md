# Kamal Function Hall

A responsive single-page website for Kamal Function Hall in Pipliya Kala, Pali district, Rajasthan.

Built with React 19, Vite and Framer Motion. The Rajasthani-inspired palette, ornamental line work and photography stay true to the venue's existing identity, while scroll reveals, parallax, a particle field, a rotating seal, a marquee and a tilt-and-lightbox gallery add motion. Interface icons come from Lucide; the lotus ornaments are custom SVG.

## Stack

- React 19 + Vite 7
- Framer Motion for scroll and hover motion
- Lucide React for icons
- Self-hosted Yeseva One and DM Sans fonts (no external font requests)
- Static build in `dist/`

## Develop

```bash
npm install
npm run dev
```

Then open the local URL Vite prints.

## Build

```bash
npm run build
npm run preview
```

`npm run build` writes the production site to `dist/`. Netlify runs the same command.

## Formspree inquiry form

The inquiry form posts to Formspree with `fetch` and `FormData`, exactly as the original site did.

Set the form endpoint with the `FORMSPREE_ENDPOINT` environment variable:

```bash
FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id npm run build
```

- In Netlify, add `FORMSPREE_ENDPOINT` under **Site configuration → Environment variables**.
- If the variable is missing or invalid, the build falls back to the documented public endpoint and logs a warning.
- Formspree form endpoints are public identifiers, not secret API keys. Never commit a real `.env` file.
- The form includes a `_subject` field and a `_gotcha` honeypot. Field names remain `name`, `event`, `phone`, `email`, `guests`, `date` and `message`.

## Metadata, icons and social sharing

- `index.html` contains the page title, description, keywords, canonical/Open Graph/Twitter tags and EventVenue/WebSite JSON-LD.
- `public/` contains `favicon.ico`, PNG favicons, an Apple touch icon, Android icons, `site.webmanifest` and a 1200×630 `og-image.jpg`.
- At build time, Vite injects the public site URL for canonical links, Open Graph URLs and `sitemap.xml`. Netlify provides `URL` automatically; set `SITE_URL` on other hosts. Without it, the build still succeeds and omits absolute URLs.
- `robots.txt` is generated on every build.

## Brand assets and photography

Source artwork lives in `brand-source/`. Regenerate the web-ready brand files, favicons, social card and photography with:

```bash
python3 -m pip install pillow
python3 scripts/generate-assets.py
```

This writes:

- `public/brand/emblem.webp` and `public/brand/mark.webp`
- `public/favicon*`, `public/apple-touch-icon.png`, `public/android-chrome-*.png`
- `public/og-image.jpg`
- responsive `public/images/*.webp`
- tiny blur-up placeholders in `src/data/photo-blurs.json`

Gallery photography is illustrative stock imagery. Replace it with approved photographs of the actual venue before launch.

## Deploy to Netlify

1. Import the repository in Netlify.
2. Set `FORMSPREE_ENDPOINT` to the verified Formspree form URL.
3. Keep the build command `npm run build` and publish directory `dist` (also set in `netlify.toml`).
4. Deploy and submit a test inquiry to confirm delivery to the Formspree inbox.

## Before publishing

- Confirm venue address, facilities and event availability.
- Replace illustrative gallery photography with venue-approved images.
- Verify the Formspree account and delivery inbox.
