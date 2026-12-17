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

## Gap-fix release (16 Dec 2026)
- Honest re-tagging at runtime (`applyTags` in `app.js`, mirrored in
  `scripts/build-catalogue.mjs` + `worker/deals-worker.js`): Promo Codes =
  referral/coupon/promo-code/discount-code/invite-code/"with code"/% off
  wording or pinned codes (225 deals); No Credit Card = explicit no-card /
  free-tier / free-forever / always-free wording only, never a bare
  "free plan" benefit (364 deals). No codes are ever invented.
- Subtopic filter chips with counts on Generative AI (AI Video, Model APIs,
  Chatbots, Coding Agents, App Builders, Image, Voice, Music) and
  Cloud & Hosting (Computing, Hosting, Storage, Domains, VPN) topic pages.
- Brands page: sort by Most Deals / Name A–Z / Trending + topic and
  category filters with live counts (4,394 brands, 5,009 deals after the
  17 Dec 2026 duplicate/expired cleanup: 5 expired + 183 duplicate removed).
- Blog: 12 original guides with dates and read times.
- SEO: static stub pages for 40 top deals at `/resources/<slug>/`
  (title/meta/OG/canonical, visible summary, Muse codes, link to the app
  deal page) + `/resources/` index; `sitemap.xml` lists clean URLs and main
  routes; branded `og.png` (1200×630) and PWA icons 192/512.
  Regenerate stubs/sitemap: `node scripts/build-stubs.mjs`;
  images: `python3 scripts/build-images.py`.
- Fixes: footer X link + About link, Saved Deals bell label, Explore
  chevron removed, Latest sorted by updated desc, Startup list = genuine
  startup/credits deals only (812), Student via education keywords (23),
  submit category sent to the API (and embedded in details), invalid
  blog/category/topic/browse/subtopic → not-found view, view tracking only
  for valid deal ids, single Ctrl+K handler (overlay), keyboard-accessible
  dark-mode button, honest "catalogue views" labelling, Expiring compared
  in IST, service worker `freeatlas-v12`.
