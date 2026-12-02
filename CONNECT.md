# Connecting the storefront to the dashboard (Supabase)
1. In `js/config.js` paste `SUPABASE_URL` and `SUPABASE_ANON_KEY` (the PUBLIC anon/publishable key; never the service_role key). Leave them empty and the site behaves exactly as before.
2. In the dashboard, create each bag with the SAME slug the site already uses (`cherry-kiss`, `midnight-kiss`, `wild-kiss`, `brunette-kiss`, `mocha-kiss`) so existing links keep working and the site keeps their spec table / features / 3D model. Set status = Published.
3. Upload to GitHub Pages (replace the files). Hard-refresh.

## What comes from the dashboard
Products (name, slug, descriptions, price, sale price, availability, images, collection), the newest active announcement (shown in the top bar), and settings (WhatsApp number, Instagram, email, currency symbol).
Regular price + sale price: with a sale price the site shows the regular price struck through and the sale price; without one it shows a single price. "Sold out" disables Add to bag everywhere.

## Safety net
If Supabase is slow or down: last good copy (cached in the visitor's browser), then the built-in catalogue in `js/products.js`. If the dashboard has no published products, the built-in catalogue is shown (set `EMPTY_MEANS_EMPTY: true` for an empty shop instead).

## Known limits
- Swatch/tint colours in the hero are guessed from the product name (cherry, midnight, wild, brunette, mocha, cream, pink, green, blue); other names get a neutral colour. A dedicated colour field can be added later.
- Specs, feature list and 3D models are not editable in the dashboard; they are kept from the built-in product with the same slug.
- Filter on the Shop page lists collection names.
