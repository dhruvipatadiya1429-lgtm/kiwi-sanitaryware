# Kiwi Sanitaryware — Website

Marketing site for Kiwi Sanitaryware™ (Made in Bharat).
Built with Vite + React + TypeScript, Tailwind CSS, Framer Motion, Lenis, Embla Carousel and lucide-react.
It builds to plain static files with no server, so it can be hosted free on Netlify.

**The golden rule of this site:** nothing fake is ever shown. If a value or a photo has not been supplied, the
matching row, tile or section simply does not render. Add the file or the value, rebuild, and it appears.

---

## 1. Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## 2. Settings — `src/config.ts`

Every value you will ever need to swap lives in this one file.

| Constant | What it does | If left empty |
|---|---|---|
| `SITE_URL` | The live domain, e.g. `https://kiwisanitaryware.in`. Used for the share image, canonical URL and structured data. | Must always be set. |
| `PHONE` | Phone number, e.g. `+91 98765 43210`. | No phone row anywhere. |
| `WHATSAPP` | WhatsApp number, digits with country code, e.g. `919876543210`. | WhatsApp links open WhatsApp without a recipient. |
| `EMAIL` | Contact email. | — |
| `FORMSPREE_ENDPOINT` | Form endpoint, e.g. `https://formspree.io/f/abcdwxyz`. | The form opens the visitor's email app with everything filled in. |
| `CATALOGUE_URL` / `CATALOGUE_SIZE_LABEL` | The catalogue PDF in `public/catalogue/` and its size label. | — |
| `WARRANTY_TEXT` | Warranty statement shown in the Support section. **Needs client input.** | The warranty line is not shown. |
| `DEALER_REGIONS` | List of states/cities served, e.g. `['Gujarat', 'Maharashtra']`. | Coverage panel shows India + International only. |

### Connect the enquiry form (free)

1. Create a free account at formspree.io and make a new form.
2. Copy its endpoint (`https://formspree.io/f/xxxxxxx`) into `FORMSPREE_ENDPOINT`.
3. Rebuild and redeploy. Submissions arrive by email.

## 3. Images — drop files into `src/assets/`

Images are optimised automatically at build time: WebP in several sizes, a JPG fallback, and a tiny blurred
preview that sharpens on load. Just drop in a large, good-quality JPG/PNG.

| Folder / file | Purpose | If empty |
|---|---|---|
| `src/assets/products/<slug>.jpg` | One photo per product, portrait 4:5, closet centred, at least 800×1000px. File name = product slug in `src/data/products.ts`. | — |
| `src/assets/about/` | One factory / craftsmanship photo (any name). | About section switches to a full-width text layout. |
| `src/assets/social/` | Instagram tiles, named `1.jpg` … `6.jpg`, square. | Instagram section is hidden. |
| `src/assets/certifications/` | Certification logos (PNG with transparent background), e.g. `bis.png`, `iso-9001.png`. **Only certificates Kiwi actually holds.** | Logo row is not shown. |
| `src/assets/site/` | Catalogue cover, engineering diagram, home tile. | — |

The share image for WhatsApp/Facebook/LinkedIn previews is `public/og-image.jpg` (1200×630).

## 4. Change text and products

- **Products:** `src/data/products.ts`. Each product is one line of data. Badges ("Rimless", "P-Trap option",
  "Multi-trap") and the collection filters are worked out from the `trap` and `flush` text automatically.
- **Categories** (Wash Basins etc.): `src/data/categories.ts`. Set a category live when products exist.
- **Section text:** each section is a file in `src/sections/` — the words are plain text in the file.

## Home-screen icon ("app" install)

Visitors can add the site to their phone's home screen (iPhone: Share → Add to Home Screen; Android: menu → Add to Home screen / Install app). It opens full-screen with the Kiwi "K" icon, but it is still the website: not an App Store or Play Store app, and it needs internet.
Files: `public/site.webmanifest`, `public/icons/*`, `public/favicon.svg`. To change the icon, replace those PNGs (180×180 apple-touch-icon, 192×192, 512×512, and a 512×512 "maskable" version with extra padding).

## 5. Build

```bash
npm run build
```

This creates the `dist/` folder. The home page is pre-rendered to real HTML (fast first load, better SEO).
Other pages (`/collection`, `/collection/wash-basins`, `/privacy`…) are served by `dist/app.html` through the
`dist/_redirects` file — Netlify reads it automatically. Don't delete either file.

To preview the production build: `npm run preview` → http://localhost:4173.

## 6. Deploy to Netlify (free)

**Drag and drop:** go to app.netlify.com/drop and drag the `dist` folder onto the page.

**Or connect a Git repo:** build command `npm run build`, publish directory `dist`.

After you connect a domain, make sure `SITE_URL` in `src/config.ts` matches it, then rebuild.

### Motion & accessibility notes

Smooth scroll, parallax, Ken Burns zoom and hover movement all switch off for visitors with "reduce motion"
enabled in their operating system; they see simple fades instead. Parallax is desktop-only.

### Homepage opening and phones

- The homepage opens with text only ("Art In Every Curve." + two buttons), no image slider. It appears instantly,
  before any script runs, which is what makes the site feel fast on phones. Edit it in `src/sections/Intro.tsx`.
- Below 768px wide, body text is at least 16px and every button/link is at least 44 × 44px (rules at the end of
  `src/index.css`). Product cards become a swipeable row on the homepage and one card per row on `/collection`.
  Tablet and desktop layouts are unaffected.

### "How it works" animation (Engineering section)

The cross-section diagram is animated in code on top of Kiwi's own drawing (`src/components/FlushAnimation.tsx`,
styles at the end of `src/index.css`): tank empties, 4D flush, siphon + trapway, refill, with synced captions,
a pause button, and a static version for visitors who turn animation off.
To use a real video instead, put it at `src/assets/engineering/how-it-works.mp4` and rebuild: it replaces the
animation automatically.

## Loading intro (logo animation)

When the homepage first opens, the Kiwi logo builds itself while the site loads
(water drop → letters rise → blue squares drop in → SANITARYWARE fades up), then the
screen lifts away with a wave edge. It is in `src/intro/introHtml.ts`.

- Shows once per browser tab, on the homepage only. Reloading in the same tab skips it.
- Lasts at least 2.8 s (`MIN_MS`) and never more than 6 s (`MAX_MS`).
- Visitors with "reduce motion" turned on get a short fade instead.
- To switch it off: in `vite.config.ts`, remove `intro()` from the `plugins` list and rebuild.

## The Index (homepage contents page)

Right under the hero, `src/sections/TheIndex.tsx` lists the Signature Collection as a
printed contents page: model number, code, name, trap and size, with a sticky photo panel
on desktop and tap-to-open rows on phones. It reads the same `src/data/products.ts`, so
adding or editing a product there updates the index too. The title, intro line and margin
note are constants at the top of that file. Clicking a row (or Enter) opens the enquiry
form pre-filled with that model.
