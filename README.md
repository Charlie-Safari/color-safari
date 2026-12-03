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

- Home and nine collections: Stories, Animals, Puzzles, Places, Holidays, Spiritual, Heritage, Adventures, and Party.
- Stories is character-led: each recurring character opens their titles. Characters and titles remain TBD; `storyCharacters` in `assets/collections.js` is intentionally empty.
- Animals and Places use an interactive atlas. Animals defaults to continents, with a dropdown alternative for choosing an animal. Pins show example habitats or landmark locations, not complete wildlife ranges.
- Holidays opens to the visitor’s current local month and year, with monthly holiday/observance themes and calendar navigation.
- Spiritual includes Taoism, Christianity, Islam, Buddhism, Jainism, Shinto, Judaism, Zoroastrianism, Hinduism, Sacred Geometry, and Yantras.
- Adventures is the advanced find-Charlie jungle collection. Party follows it, with Afterglow (working EDM collection name), Black Light, and Groovy. UV-reactive print and felt-style finishes remain exploratory concepts.
- Heritage explores a region’s people, places, traditions, and natural history, with room for samplers and books focused on one region.
- The chosen full-spectrum Color Safari wordmark appears in the header, footer, browser icon, and social preview. Its source image lives in `assets/color-safari-logo.png` and is included in the build.
- The website is an illustrated coloring-book world: a full-width jungle, handwritten notes, a winding nine-trail map, a taped-in Charlie illustration, and an open-book spread for the paper + digital concept. A light papyrus texture forms the background, with the logo and ink artwork blended into the paper.
- The jungle color reveal works with the range slider, keyboard, or draggable pencil marker. One fixed black-ink layer stays visible at every position; only the color beneath it is clipped. The papyrus is applied directly behind both layers, so the uncolored view uses paper texture rather than a white image background. Both illustration layers share the same dimensions and remain uncropped on mobile.
- Every collection is coming soon. No books, prices, release dates, or availability are invented.
- The “One book. More ways to color.” section introduces the planned Amazon purchase → included unlock code → matching digital copy concept. Readers will be able to print pages at home or color, erase, and redraw in a future Color Safari app. The section is promotional only; books, digital access, and the app are marked coming soon.
- Category navigation uses URL hashes, supports direct links and browser back/forward.
- Charlie follows the user-supplied character concept: wide safari hat, curls, vest, Colorado patch, and bracelets. Find him beside the waterfall or use the hint; his guide supports Escape and restores focus.
- Accessible navigation, keyboard-operable guide, mobile layout, and reduced-motion support.
- No checkout, mailing list, tracking, cookies, database, or environment secrets.
- Fonts are loaded from Google Fonts with local fallbacks.
- All website illustrations are concept artwork, not previews of a finished book.

## Illustration assets

- `assets/intro-pencil-word-art.png`: the intro copy rendered as transparent colored-pencil lettering with its original wording preserved in alt text. Generated with built-in imagegen; prompt in `output/design/intro-pencil-word-art-prompt.txt`.
- `assets/papyrus-texture.png`: a light, repeating papyrus background generated with built-in imagegen. Its full prompt is in `output/design/papyrus-texture-prompt.txt`.
- `assets/jungle-world-colored-v2.png`: the full-scene colorization of the canonical line drawing, including the upper-left canopy, stable black cub spots, and black waterfall/river contours. Generated with built-in imagegen; prompt in `output/design/jungle-world-colored-v2-prompt.txt`. This is the color layer currently used by the slider.
- `assets/jungle-world.png`: 1536 × 1024 colored-pencil jungle, generated with built-in imagegen using the supplied Charlie character reference.
- `assets/jungle-world-lineart.png`: matching 1536 × 1024 coloring-page edit for the reveal interaction, generated with built-in imagegen.
- `assets/charlie-concept.png`: the user-supplied Charlie illustration, copied intact into the project.
- `output/design/jungle-world-prompt.txt` and `output/design/jungle-world-lineart-prompt.txt`: the full generation prompts. These are source documentation, outside the deployed assets.
- `assets/color-safari-logo.png`: the previously chosen rainbow wordmark, preserved intact.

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

`assets/collections.js` and `assets/collections.css`: topic shelves and the future Stories character catalog.

`assets/atlas.js`, `assets/atlas.css`, and `assets/atlas-world.json`: the Animals and Places atlas. Map and location sources are documented in `output/design/atlas-sources.txt`.

`assets/holidays.js` and `assets/holidays.css`: the local-month calendar. Observance sources are documented in `output/design/holidays-sources.txt`.

Future book artwork and final character design can replace the concept illustrations without changing the deployment setup.
