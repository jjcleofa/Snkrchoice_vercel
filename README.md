# Snkrchoice

Webshop for Snkrchoice, sneakers in stock on Curaçao. Built with Next.js (App Router), with checkout through [Mollie](https://www.mollie.com).

## Pages

| Route | What it does |
|---|---|
| `/` | Homepage: three campaign films alternating with On sale now, ASICS, a size and brand index, Landing next (placeholders) and How buying works |
| `/shop` | All sneakers, with brand and US size filters (`/shop?brand=asics&size=9.5`) |
| `/product/[slug]` | Product page with a size picker and Add to bag |
| `/bag` | Bag and checkout form; sends the customer to Mollie |
| `/order/complete` | Return page after payment; shows paid, pending or failed |
| `/info` | Delivery, payment, returns, sizing, terms, privacy (**draft text, check before launch**) |
| `/api/checkout` | Creates the Mollie payment. Prices and stock are checked on the server |
| `/api/mollie-webhook` | Mollie status updates (logged in Vercel → Logs) |

## Run locally

```bash
npm install
cp .env.example .env.local   # add your Mollie test key
npm run dev                  # http://localhost:3000
```

## Deploy on Vercel

1. In Vercel, click **Add New → Project** and import `jjcleofa/Snkrchoice_vercel`. The framework is detected as Next.js; keep the defaults.
2. Under **Settings → Environment Variables**, add the variables from `.env.example`:
   - `MOLLIE_API_KEY`: start with your `test_` key, then switch to `live_` to go live
   - `SITE_URL`: the final domain, e.g. `https://snkrchoice.vercel.app` or your own domain
   - `MOLLIE_CURRENCY` (default `USD`) and `XCG_PER_UNIT` (default `1.79`)
   - `DELIVERY_FEE_XCG` (default `0`)
3. Deploy. Every push to `main` deploys again.

### Currency

Mollie cannot process XCG. The site shows prices in XCG, and checkout charges the
`MOLLIE_CURRENCY` amount converted at `XCG_PER_UNIT` (shown to the customer before paying).
Check that the chosen currency and payment methods are enabled in your Mollie dashboard.

### Orders

There is no database yet. Every order is stored in Mollie: open the payment in the Mollie dashboard and
look under **Metadata** for the order ref, items with sizes, name, email, phone and delivery address.
Stock is not reduced automatically: update `src/lib/products.ts` after a sale.

## Editing products

All products live in `src/lib/products.ts`:

- `price` / `was` are in XCG. `sizes` lists US sizes; `inStock: false` shows a size as sold out.
- Photos go in `public/products/<slug>.webp` (3:2, 1200 × 800 works well).
- After adding photos, run these two (macOS 14 or later). They make the 5:7 studio shot and the close-up that the site shows:
  `node scripts/make-cutouts.mjs && node scripts/make-studio.mjs`
- The four `coming-soon-*` entries are placeholders: give them a photo, price and sizes and remove `placeholder: true`.

`scripts/crop-flyers.mjs` cuts the product photos out of the Back 2 School flyers:
`node scripts/crop-flyers.mjs "<flyer folder>"`.

## Campaign films

The films on the homepage are in `public/films`: a wide `<name>.mp4`, a portrait `<name>-tall.mp4` for phones, and a `.jpg` still for each.
They are cut from the photos in `public/campaign` with `scripts/make-films.swift` (the command is at the top of that file).
To use real footage, replace the files and keep the names. No sound is needed, and the page adds the grain.
