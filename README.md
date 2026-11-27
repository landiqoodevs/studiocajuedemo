# studiocajue: Website Redesign Demo ("The Crescent")

A static, front-end-only demo. No backend, no build step, no frameworks, no payments.
Built to be shown to the client. It is NOT the production site and never connects to the live site's systems (it only reads the public product photo URLs).

## Run locally
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000` (or `npx serve`) and visit http://localhost:8000

## Deploy
Upload the folder as-is to any static host (Netlify, Vercel static, Cloudflare Pages, GitHub Pages, cPanel, S3 + CDN). All links are relative, so it also works in a sub-folder. Hosting, CDN, caching and capacity are the client's choice and responsibility; Landiqoo does not provide or guarantee them. Static files cache well; set long cache headers on `assets/`, `css/`, `js/` if the host allows.

## Structure
`index.html` home · `pages/shop.html` · `pages/product.html?p=<slug>` · `css/` (style, responsive, animations) · `js/config.js` (all settings) · `js/products.js` (catalogue) · `js/cart.js` · `js/whatsapp.js` · `js/ui.js` (shared UI) · `js/app.js` (page logic) · `assets/` · `scripts/fetch-images.mjs` · `tests/run-tests.mjs`

## DEMO MODE vs LIVE WhatsApp (js/config.js)
| Setting | Behaviour |
|---|---|
| `DEMO_MODE: true` (default) | "Proceed to WhatsApp" / "Ask on WhatsApp" open a **preview** of the full prefilled message. The real number is never contacted. |
| `DEMO_MODE: true` + `WHATSAPP_TEST: "91XXXXXXXXXX"` | Preview also shows **Open test chat**, which opens WhatsApp to your test number. |
| `DEMO_MODE: false` | **Live**: the button opens `wa.me/<WHATSAPP_LIVE>` with the message. |
Nothing is ever sent automatically: the customer must click, then press Send in WhatsApp.

## Images (IMPORTANT)
The original photos were not supplied. They are currently loaded from the live site's public URLs (`IMAGE_BASE` in config.js), only the images needed on screen. To make the project self-contained:
1. `node scripts/fetch-images.mjs` (Node 18+, needs internet) downloads all 28 into `assets/images/products/`.
2. Set `IMAGE_BASE: "assets/images/products/"` in `js/config.js`.
3. Recommended: convert to WebP at ~800 px wide and update filenames in `js/products.js`.
Present locally: logo (`assets/images/logo/logo.webp`, from the client upload). Not present locally: all 28 product photos. `assets/images/hero|editorial` are empty on purpose (the hero and editorial band reuse product gallery photos; the client should confirm which gallery photos suit the editorial band).
Note: the sandbox that built this had no internet, so the 28 URLs were taken from the live site's HTML and are untested from here.

## Adding a bag
Copy an object in `js/products.js` (new `id` and `slug`, images, text). Home, shop, search and product pages update automatically.

## Demo-only features
Newsletter form (validated, **nothing stored**) · cart (localStorage in this browser only) · WhatsApp preview mode · "Preview mode" tag in the top bar.
Not implemented on purpose: payments, accounts, orders, stock, success pages.

## Content decisions
Only source facts are used. Omitted: "Limited pieces only", bestseller/stock/review/award claims, delivery guarantees, returns policy (none stated). The ₹4,499 struck-through price and "ready in 5-7 days" come from the live site: confirm with the client. Facebook link omitted (not provided).
Fonts: system serif/sans stack (zero font requests). Add self-hosted WOFF2 later if a brand typeface is chosen.

## Tests
`node tests/run-tests.mjs` (cart + WhatsApp logic).
