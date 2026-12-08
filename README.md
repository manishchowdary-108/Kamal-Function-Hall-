# Kamal Function Hall

A responsive single-page venue website for Kamal Function Hall in Pipliya Kala, Pali district, Rajasthan. Built with plain HTML, CSS, and JavaScript so it can be previewed without installing dependencies.

The Rajasthani-inspired color and portrait-gallery styling is in `rajasthani-theme.css`. Gallery and hero photos are still illustrative stock images; replace them with approved photographs of the actual hall for an authentic venue gallery.

The deployed inquiry form gets its endpoint from the `FORMSPREE_ENDPOINT` build environment variable. Netlify injects it when the site is built. The generated endpoint is visible in the browser, as Formspree form endpoints are public identifiers and are not secret API keys.

## Preview

Open `index.html` in a browser for a visual preview. To test form submission locally, create a `.env` file using `.env.example` as a guide and set `FORMSPREE_ENDPOINT` to the Formspree form URL. Then run `npm run build` and preview the generated `dist/` folder. Node.js is required for the build.

## Deploy to Netlify

1. Push this project to a Git provider and import the repository in Netlify.
2. In Netlify, open **Site configuration → Environment variables** and add `FORMSPREE_ENDPOINT` with the value `https://formspree.io/f/xnpvnbqw`.
3. Keep the build command as `npm run build` and publish directory as `dist` (these are also set in `netlify.toml`).
4. Trigger a new deploy. The build script generates `dist/site-config.js` from the environment variable; do not commit a real `.env` file.
5. Submit a test inquiry on the deployed site and confirm it arrives in the verified Formspree inbox.

## Before publishing

- Replace the inspiration gallery and hero photography with approved photos of the actual venue. Current images are externally hosted stock imagery and are illustrative only.
- Confirm the Formspree account is verified and configured to deliver submissions to the right inbox. Test it with a real submission before launch.
- Confirm venue address details, facilities, and event availability before adding them to the website.

The site uses Google Fonts and image URLs from Unsplash, so those visuals require an internet connection.
