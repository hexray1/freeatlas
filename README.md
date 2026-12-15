# FreeAtlas

The map to free for builders — verified free deals, startup credits and referral codes for AI and developer tools, updated daily.

## Features
- Homepage with live search, category filters, trending/latest/A–Z sort
- Deal pages with Deal 1 / Deal 2 sections, community codes, copy buttons, claim steps, views + last-updated
- Featured Muse referral codes pinned at the top of the Muse deal page
- Submit Deal form with validation, local storage and pending-review confirmation (+ email fallback)
- Feedback / share-a-coupon form on every deal page
- Categories, About, Editorial Policy, Terms, Contact pages
- Fully responsive, no build step — plain HTML/CSS/JS

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy
Static site. Push to GitHub and deploy on Vercel (framework preset: Other, no build command, output = root).

## Editorial rules
Original descriptions only, official links only. Never invent prices, credit amounts or expiry dates. Referral offers state the real reward for both sides, including caps and time windows.

## Catalogue (3,000+ deals)

Curated deals live in `app.js` and render instantly. The full startup
programme catalogue lazy-loads from `deals.json` (Vercel CDN, ~171KB gzip)
and merges in the browser, curated deals winning deduplication.

Data from StartupPerks (https://startupperks.co), licensed CC BY 4.0.
Regenerate after dataset updates:

    node scripts/build-catalogue.mjs

`worker/deals-worker.js` is the same transform as a Cloudflare Worker
(`/deals/meta`, `/deals?page&q&topic&category`, `/deals/:id`, KV-cached
daily) for when the workers.dev subdomain route is available again;
the static file is the live route because Cloudflare returned HTTP 500
on subdomain enable / existing-worker update on 15 Dec 2026.
