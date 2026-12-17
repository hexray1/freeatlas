# FreeAtlas Import Plan — Free-for.dev + FreeStuff.dev

Status: DONE 17 Dec 2026 — import live. Free-for.dev 1,449 parsed, 196 duplicate hate, 1,253 naye (57 categories). FreeStuff.dev 965 files, 9 paid excluded, 955 parsed, 296 duplicate hate, 659 naye (269 primary tags). Kul naye unique 1,912; total 3,285 -> 5,197. Licence: free-for.dev par koi licence nahi mila (sirf naam/link/category, desc apne shabdon me); FreeStuff README me MIT, LICENSE file nahi (attribution + apni desc). Refresh: node scripts/import-sources.mjs + deploy.
Sir ka order (17 Dec 2026): dono sites ke saare sources maximum deep level par
FreeAtlas par, design bilkul waisa hi, dono ke sources alag-alag category me.
Counts / categories / licence ki browser inspection alag chal rahi hai — ye plan
uske result par final hoga (khaas karke licence: bina permission ke unka likha
text copy nahi hoga; naam/link/category factual data + apne shabdon me
description + attribution, StartupPerks wale pattern par).

## 1. Current structure (verified from code, 17 Dec 2026)

- Stack: static site, koi framework nahi. `index.html` (7.3KB) + `styles.css`
  (34.5KB) + `app.js` (165.8KB) + `deals.json` (1.33MB) + `sw.js` (PWA,
  cache `freeatlas-v12`) + `resources/` (41 SEO stub pages) + `sitemap.xml`
  (59 URLs). Backend Cloudflare Worker alag hai, import se nahi chhedega.
- Catalogue 2 hisso me hai:
  1. Curated 260 deals `app.js` ke andar: 26 haath ke likhe `DEALS` objects
     (Muse pinned codes wala pehla) + `EXTRA` array ki compact rows
     `[id,name,topic,category,color,letter,title,desc,claim,offer,domain,cats]`
     jo runtime par full objects banti hain. Ye turant render hote hain.
  2. Dataset 3,089 deals `deals.json` me (StartupPerks, CC BY 4.0).
     `loadCatalogue()` page load ke baad lazy fetch karta hai, curated se
     dedupe karke merge karta hai. Kul live total 3,285 (64 dataset duplicates
     curated ke haq me hate). Fetch fail ho to curated catalogue chalta rehta hai.
- Deal schema (dataset / deals.json, avg 432 bytes/deal):
  `id, name, title, offer, claim, domain, topic, category, cats[], cat,
  benefit, eligibility, valueUsd, endsOn, verified, more, source`.
  Curated objects me extra: `desc, site, deals[] (label/title/body/steps/
  pinnedCodes), views, clicks, updated, color, letter, trend`.
  `_hydrate()` dataset deal ko runtime par curated-jaisa banata hai
  (color/letter/desc/dateLabel/deals[Deal 1]/applyTags).
- 8 Topics: Generative AI, Cloud & Hosting, Productivity, Design & Creative,
  Entertainment, Marketing, Education, Miscellaneous.
  6 Categories: Freebies, Discounts, Trials, Credits, Promo Codes,
  No Credit Card. `cats[]` multi-tag hai, `category` primary hai,
  `cat` display label hai (Developer Tools / AI Tools / Free Credits /
  Startup Deals / Referral Codes).
- Subtopics: sirf Generative AI (8) aur Cloud & Hosting (5) ke liye,
  regex se `subtopicsOf()` runtime par nikaalta hai, topic page par chips.
- Honest re-tagging `applyTags()`: Promo Codes / No Credit Card sirf deal ke
  apne shabdon me explicit wording par; student/startup flags keyword se.
- Sidebar counts: `sideHTML()` har render par `DEALS.filter(match).length`
  se live ginata hai — koi hard-coded count nahi. Hero pill, search count,
  Ctrl+K placeholder, Browse Brands headline sab `DEALS.length` se bante hain.
  Matlab naye deals merge hote hi saare counts khud update honge.
- Search: `matches()` name+title+desc+cat+offer+topic par; Ctrl+K
  `ckRender()` name+title+cat+topic par, top 8. Dono poore DEALS par chalte
  hain, naye deals khud shamil honge.
- Browse Brands: naam normalize karke group (alias map: aws =
  amazonwebservices), curated representative jeet-ta hai, sort Most Deals /
  A-Z / Trending, topic+category filter, 240/page Show More.
- Logo.dev: `logoUrl(domain,size)` img.logo.dev, sizes 64/128/256, lazy.
  Fallback chain: Logo.dev -> Google favicon -> coloured initial tile.
  Generic hosts (github.com, tally.so, stripe.com aadi 28 hosts) ka domain
  `_fixDomains()` brand ke asli domain se badalta hai ya khaali kar deta hai,
  taaki galat logo (GitHub octocat) na lage.
- `scripts/build-catalogue.mjs`: StartupPerks API fetch -> licence check
  (CC BY 4.0 na ho to ruk jata hai) -> closed/paused hatao -> topic/category
  map -> domain fix -> slim fields -> `deals.json` likho. Manual chalana
  padta hai, auto-refresh nahi hai.
- Dedupe abhi sirf runtime par curated-vs-dataset hai: same id, same claim
  URL, ya title token Jaccard >= 0.35 (stop-words hata kar), candidate sirf
  same domain ya same normalized naam wale curated deals. Dataset ke andar
  ke duplicates build par bharosa hai.
- Attribution: footer, About, Editorial Policy aur har dataset deal page par
  StartupPerks CC BY 4.0 line. Dhyaan: deal page wali line abhi `d.source`
  hone par hamesha StartupPerks dikhati hai — naye source par ye galat hoga,
  source-aware karna padega (neeche step 4).

## 2. Naye sources ki alag pehchan — bina design badle

Design/CSS/layout bilkul same. Sirf data + ek sidebar section + ek route:

1. Har naye deal me `source: "free-for-dev"` ya `source: "freestuff-dev"`,
   aur `sourceCategory: "<unke site ki original category>"` rakho. Id prefix
   `ff-` / `fs-` taaki takraav kabhi na ho.
2. Sidebar me CATEGORIES ke neeche naya section `SOURCES`, wahi `side-item`
   style/icon/count jo TOPICS/CATEGORIES use karte hain:
   - Free-for.dev (count) -> `#/source/free-for-dev`
   - FreeStuff.dev (count) -> `#/source/freestuff-dev`
   Mobile drawer bhi wahi `sideHTML()` use karta hai, khud aa jayega.
3. Source page: maujooda `listPage()` hi reuse karo, naya filter type
   `{type:"source", name}` `matches()` me jodo. Page ke upar unki original
   categories ke chips — wahi `rv-pill` subtopic-chip style jo topic page
   par hai — har chip par count, click par usi source+category ki list
   (`#/source/free-for-dev/<category>`). Isse "alag-alag category" bhi
   milega aur design bhi nahi badlega.
4. Saath me har deal ko maujooda 8 topics + 6 categories me bhi map karo
   (free tier = Freebies + No Credit Card sirf explicit wording par, aadi),
   taaki topic/category pages, search, Ctrl+K, Browse Brands, sidebar
   counts sab me naye deals natural tareeke se ghul jayein.
5. Deal page par source line: "Listed via Free-for.dev" jaisi chhoti
   fineprint line, wahi style jo StartupPerks attribution ki hai.

## 3. Data files aur performance

- Alag JSON file per source rakho: `freefor.json`, `freestuff.json`
  (deals.json ko mat chhedo — uska refresh alag chalta hai).
  `loadCatalogue()` ko generalize karo: teeno files parallel fetch,
  ek-ek karke merge; koi ek fail ho to baaki chalein, curated hamesha chale.
- Size hisaab: deals.json 1.33MB / 3,089 deals = ~432 bytes/deal raw,
  gzip ~171KB. Naye sources me maan lo kul 1,000-2,500 naye deals aaye to
  +0.43-1.08MB raw, gzip me lagbhag +55-140KB. Vercel CDN cache headers
  `vercel.json` me deals.json jaise hi dono nayi files par lagao
  (max-age=3600, stale-while-revalidate=86400). Lazy load hai, homepage
  first paint par asar nahi; counts merge ke baad update hote hain jaise
  abhi hote hain.
- Fields slim rakho: desc/site/color/letter/views/clicks JSON me mat rakho,
  `_hydrate()` runtime par banata hai. Lekin dhyaan: abhi `_hydrate()` ka
  default desc aur steps startup-flavoured hain ("eligible startups",
  "your startup stage") — free-tier tools par ye galat lagega. Import ke
  samay `_hydrate()` ko source-aware karo: free-for/freestuff ke liye
  neutral template ("free tier / free plan, limits official page par check
  karo") ya JSON me chhota apna desc. Design nahi badlega, sirf text sahi hoga.
- `verified` me import ki date rakho, jhoothi verification date nahi.
  `valueUsd: 0`, `endsOn: null` jab tak source me pakki jaankari na ho —
  koi invented price/credit/expiry nahi, yahi FreeAtlas ka niyam hai.
- `applyTags()` ka startup flag Credits category par lagta hai; naye
  sources ke Credits deals Startup page par aa sakte hain — import par
  check karke zaroorat pade to source ke hisaab se roko.

## 4. Dedupe rule (brand + domain + offer)

Build-time dedupe `scripts/import-sources.mjs` me, runtime safety ke saath.
Priority order: curated (260) > StartupPerks (3,089) > Free-for.dev >
FreeStuff.dev. Jo pehle hai wahi jeetega, baad wala duplicate hateyga.

Ek deal duplicate hai agar inme se koi ek mile:
1. Same normalized claim URL (trailing slash / utm params hata kar).
2. Same domain + same normalized brand naam + offer/title token Jaccard
   >= 0.35 (maujooda runtime wala hi rule, stop-words hata kar).
3. Same normalized brand naam + same sourceCategory-jaisi category +
   title lagbhag same (Jaccard >= 0.6) — domain alag hone par bhi
   (jaise notion.com vs notion.so).
Sirf brand same hona duplicate nahi hai: ek brand ke alag-alag asli offers
(jaise free tier aur student plan) dono rahenge, `more` count badhega aur
Browse Brands me ek brand ke neeche ginayenge.
Import report me har source ke: kul mile, duplicate hate, naye jude,
brand naye jude — ye numbers Sir ko diye jayenge, andaza nahi.

## 5. Attribution

- Footer copyright line me dono sources ki line jodo, StartupPerks wali
  line ke saath, licence inspection ke exact shabdon me.
- About + Editorial Policy ke "Data sources" hisse me dono ka naam/link/
  licence jodo.
- Deal page ki fineprint source-aware karo: `d.source` ke hisaab se sahi
  source ka naam/link dikhe, StartupPerks wala sab par nahi.
- Agar kisi source ki licence copy rok-ti hai to uska likha description
  bilkul nahi lenge: sirf naam, official link, category (factual data) +
  apne shabdon me ek-line description + "Listed via ..." credit.

## 6. Import steps (data milte hi, kul 8 steps)

1. Inspection result pakka karo: counts, categories, data raasta
   (API/repo/list), licence. Licence saaf na ho to ruk kar Sir ko batao.
2. `scripts/import-sources.mjs` me fetch/parse bharo (khaaka taiyaar hai),
   chala kar `freefor.json` + `freestuff.json` banao, dedupe report padho.
3. `app.js` me chhote badlav: SOURCES sidebar section, `#/source/...`
   route + matches filter, sourceCategory chips, source-aware `_hydrate`
   desc/steps, source-aware attribution line, search/Ctrl+K me
   sourceCategory jodo. CSS/design zero badlav.
4. `vercel.json` me dono JSON par cache headers; `sw.js` cache version
   v12 -> v13.
5. Verification (neeche section 7) local par poori.
6. GitHub push (hexray1/freeatlas, main) — `.admin-secret` kabhi commit nahi.
7. Vercel CLI deploy (connector kabhi nahi), live URL check.
8. Sir ke phone browser par scroll test + report numbers ke saath.

## 7. Verification steps

1. `node --check app.js` aur import script ka dry-run report (counts,
   duplicates, bina domain wale, generic-domain wale).
2. Local serve karke DOM harness: homepage sections, hero pill naya total,
   sidebar TOPICS/CATEGORIES/SOURCES counts, dono source pages + category
   chips, ek-ek naye deal ka page, search (naya brand + purana 1Password),
   Ctrl+K, Browse Brands naya total, Muse page 5 pinned codes sahi order.
3. Logo sample check: naye domains me se random 40 ke Logo.dev status,
   generic host par galat logo zero.
4. Live check deploy ke baad: home 200, teeno JSON 200 + cache headers,
   app.js live == local, codes maujood, SW naya version.
5. Phone scroll test Sir ke device browser par: homepage upar se neeche,
   source page, category chip, deal page, search — file check hi kaafi
   nahi hai (16 Dec ka sabak).

## 8. GitHub + Vercel deploy exact steps

1. `cd ~/workspace/freeatlas && git status` — sirf import wali files badli
   hon, `.admin-secret`/`.vercel` gitignored rahein.
2. Commit + push `origin main` (github.com/hexray1/freeatlas). Push se
   Vercel auto-deploy bhi hota hai, phir bhi CLI se pakka karo.
3. Vercel hamesha CLI se: `npx vercel --prod` (account hexray), connector
   kabhi nahi. Deploy Ready + alias freeatlas.vercel.app confirm karo.
4. Upar section 7 ke live checks, phir Sir ko report: pehle kul deals,
   dono source se kitne naye jude, kitne duplicate hate, naya kul total,
   live link.

## 9. Sabse bade risk

1. Licence: bina permission text copy hua to site par takedown ka risk.
   Isiliye inspection pehle, description apne shabdon me, attribution har jagah.
2. Duplicate bheed: free-for.dev ke bahut se tools pehle se curated/
   StartupPerks me honge. Build-time dedupe na hua to ek hi tool 3-4 baar
   dikhega aur counts jhoothe lagenge.
3. Galat text/tag: `_hydrate()` ka startup-flavoured desc aur Credits par
   startup flag naye free-tier deals ko galat dikha sakta hai; source-aware
   template bina import adhoora rahega. Saath me JSON size badhne se
   dheeme phone par merge slow ho sakta hai — isiliye alag lazy files +
   slim fields.
