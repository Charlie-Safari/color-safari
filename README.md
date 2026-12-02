# Color Safari

The coming-soon website for Color Safari, founded by Charlie Safari.

## Open in VS Code

Open `/Users/charliesafari/coloring-book` as a folder. Node.js 20 or later is required. There are no npm package dependencies.

```sh
npm run dev
```

Open http://localhost:3000. Stop the server with Control-C.

```sh
npm run build
```

The build writes the static website into `dist/`.

## Website

- Home and seven collections: Stories, Puzzles, Animals, Places, Spiritual, Adventures, and Heritage.
- Heritage explores a region’s people, places, traditions, and natural history, with room for samplers and books focused on one region.
- The chosen full-spectrum Color Safari wordmark appears in the header, footer, browser icon, and social preview. Its source image lives in `assets/color-safari-logo.png` and is included in the build.
- The website uses a bright white base, rainbow collection colors, and violet accents inspired by the logo.
- Every collection is coming soon. No books, prices, release dates, or availability are invented.
- Category navigation uses URL hashes, supports direct links and browser back/forward.
- Charlie Safari appears as an original SVG cartoon guide and a hidden explorer in the hero illustration.
- Accessible navigation, keyboard-operable guide, mobile layout, and reduced-motion support.
- No checkout, mailing list, tracking, cookies, database, or environment secrets.
- Fonts are loaded from Google Fonts with local fallbacks.
- All website illustrations are concept artwork, not previews of a finished book.

## Deploy to Vercel

1. Commit and push source changes to `https://github.com/Charlie-Safari/color-safari.git`.
2. In Vercel import the `color-safari` repository.
3. Root directory: `./`. Framework/application preset: Other.
4. Build command: `npm run build`. Output directory: `dist`. Leave the install command at default.
5. No environment variables are required. `vercel.json` also declares the build and output settings.
6. Deploy and verify the returned Vercel URL.
7. Under project Settings → Domains, add `colorsafari.shop` and optionally `www.colorsafari.shop`.
8. At your domain registrar, apply the exact DNS records Vercel displays. Preserve unrelated email/MX/TXT records. No registrar transfer is necessary.
9. Wait for Vercel to verify DNS and issue HTTPS, then check both domain variants.

Vercel's Hobby terms restrict it to personal or non-commercial use. Use a suitable commercial plan for the business website or obtain confirmation from Vercel about eligibility. See https://vercel.com/legal/terms.

## Update content

`index.html`: page content and original SVG artwork.

`styles.css`: brand palette, typography, responsive layouts.

`app.js`: collection copy, routing, and Charlie guide interactions.

Future book artwork and final character design can replace the concept illustrations without changing the deployment setup.
