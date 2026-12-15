#!/usr/bin/env node
/* Generate static SEO stub pages at /resources/<slug>/ for top curated deals
   plus sitemap.xml (clean URLs + main routes).
   Data is read from app.js itself (DEALS + EXTRA + META) so stubs can never
   drift from the live catalogue. Usage: node scripts/build-stubs.mjs */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(ROOT, "app.js"), "utf8");
const grab = (start, end) => {
  const a = src.indexOf(start); if (a < 0) throw new Error("not found: " + start);
  const b = src.indexOf(end, a); if (b < 0) throw new Error("end not found: " + end);
  return src.slice(a + start.length, b);
};
const DEALS = new Function("return [" + grab("const DEALS = [", "\n];") + "]")();
const EXTRA = new Function("return [" + grab("const EXTRA=[", "\n];\nconst TOPIC_OF") + "]")().filter(Boolean);
const META = new Function("return {" + grab("const META={", "\n};") + "}")();

const byId = new Map();
for (const d of DEALS) byId.set(d.id, { ...d, offer: (META[d.id] || {}).offer || d.title });
for (const [id, name, topic, cat, color, letter, title, desc, site, offer] of EXTRA) {
  if (!byId.has(id)) byId.set(id, { id, name, topic, cat, title, desc, site, claim: site, offer,
    deals: [{ title: offer, body: desc, steps: ["Open the official site from the Claim button",
      "Create your free account", "Activate the free plan, trial or programme offer"] }] });
}
/* 26 detailed curated deals (incl. Muse) + 14 popular extras = 40 stubs */
const SLUGS = [...DEALS.map(d => d.id),
  "perplexity", "claude", "cursor", "groq", "netlify", "neon", "linear",
  "hubspot", "mailchimp", "coursera", "jetbrains", "nordvpn", "wise", "spotify"];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const BASE = "https://freeatlas.vercel.app";
const TODAY = "2026-12-16";

const page = d => {
  const url = `${BASE}/resources/${d.id}/`;
  const codes = (d.deals || []).flatMap(x => x.pinnedCodes || []);
  const deal = (d.deals || [])[0] || {};
  const related = SLUGS.filter(s => s !== d.id).slice(0, 6)
    .map(s => byId.get(s)).filter(Boolean);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(d.title)} | FreeAtlas</title>
<meta name="description" content="${esc(d.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(d.title)} | FreeAtlas">
<meta property="og:description" content="${esc(d.desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="FreeAtlas">
<meta property="og:image" content="${BASE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(d.title)} | FreeAtlas">
<meta name="twitter:description" content="${esc(d.desc)}">
<meta name="twitter:image" content="${BASE}/og.png">
<link rel="icon" href="/icon-192.png">
<style>
body{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;margin:0;color:#0b1220;background:#f8fafc;line-height:1.65}
.wrap{max-width:760px;margin:0 auto;padding:28px 20px 56px}
nav{font-size:14px;color:#5b6b82;margin-bottom:22px}nav a{color:#2563eb;text-decoration:none;font-weight:600}
.card{background:#fff;border:1px solid #e8edf3;border-radius:18px;padding:30px}
h1{font-size:30px;line-height:1.2;letter-spacing:-.02em;margin:0 0 12px}
.offer{display:inline-block;background:#eef2f7;color:#1e293b;font-weight:700;border-radius:999px;padding:6px 14px;font-size:14px}
p{color:#1e293b}.lead{font-size:17px}
.codes{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}
.code{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:800;font-size:18px;background:#0a1128;color:#fff;border-radius:10px;padding:10px 16px;letter-spacing:.06em}
.btn{display:inline-block;background:#2563eb;color:#fff;font-weight:700;border-radius:999px;padding:13px 24px;text-decoration:none;margin:8px 10px 0 0}
.btn.ghost{background:#fff;color:#0b1220;border:1px solid #d5dfea}
ol{padding-left:22px}li{margin:6px 0;color:#1e293b}
.fine{font-size:13.5px;color:#5b6b82}
.rel a{display:inline-block;margin:0 8px 8px 0;background:#eef2f7;border-radius:999px;padding:7px 14px;color:#1e293b;text-decoration:none;font-weight:600;font-size:14px}
</style>
<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org", "@type": "WebPage", name: d.title,
    description: d.desc, url, isPartOf: { "@type": "WebSite", name: "FreeAtlas", url: BASE + "/" } })}</script>
</head>
<body>
<div class="wrap">
<nav><a href="/">FreeAtlas</a> › <a href="/resources/">Resources</a> › ${esc(d.name)}</nav>
<div class="card">
<span class="offer">${esc(d.offer)}</span>
<h1>${esc(d.title)}</h1>
<p class="lead">${esc(d.desc)}</p>
${codes.length ? `<h2>Referral codes</h2>
<p>Each code gives 1 billion Muse tokens to the new user and 1 billion tokens to the referrer when redeemed within 48 hours of joining, up to a 31 billion total cap. No credit card required to join.</p>
<div class="codes">${codes.map(c => `<span class="code">${esc(c)}</span>`).join("")}</div>` : ""}
${deal.body && !codes.length ? `<p>${esc(deal.body)}</p>` : ""}
${(deal.steps || []).length ? `<h2>How to claim</h2><ol>${deal.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}
<p>
<a class="btn" href="${esc(d.claim)}" target="_blank" rel="noopener">Claim on the official site</a>
<a class="btn ghost" href="/#/deal/${d.id}">Full deal page on FreeAtlas</a>
</p>
<p class="fine">Verified by FreeAtlas and updated daily. Always confirm eligibility, limits and regional availability on the official site before claiming. All product names and trademarks belong to their respective owners.</p>
</div>
<h2>More top deals</h2>
<p class="rel">${related.map(r => `<a href="/resources/${r.id}/">${esc(r.name)}</a>`).join("")}</p>
<p class="fine"><a href="/">Browse all 3,285 deals on FreeAtlas</a> · <a href="/#/blog">Blog</a> · <a href="/#/brands">Browse Brands</a></p>
</div>
</body>
</html>
`;
};

let written = 0;
for (const slug of SLUGS) {
  const d = byId.get(slug);
  if (!d) { console.warn("skip unknown slug", slug); continue; }
  const dir = join(ROOT, "resources", slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), page(d));
  written++;
}
/* /resources/ index */
const items = SLUGS.map(s => byId.get(s)).filter(Boolean);
mkdirSync(join(ROOT, "resources"), { recursive: true });
writeFileSync(join(ROOT, "resources", "index.html"), `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Top Free Deals &amp; Referral Codes | FreeAtlas Resources</title>
<meta name="description" content="The top verified free deals, startup credits and referral codes on FreeAtlas, each with claim steps and official links.">
<link rel="canonical" href="${BASE}/resources/">
<meta property="og:title" content="Top Free Deals | FreeAtlas Resources">
<meta property="og:description" content="Verified free deals, startup credits and referral codes for builders.">
<meta property="og:type" content="website"><meta property="og:url" content="${BASE}/resources/">
<meta property="og:image" content="${BASE}/og.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${BASE}/og.png">
<link rel="icon" href="/icon-192.png">
<style>body{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;margin:0;color:#0b1220;background:#f8fafc;line-height:1.65}.wrap{max-width:760px;margin:0 auto;padding:28px 20px 56px}h1{letter-spacing:-.02em}a{color:#2563eb}.row{display:block;background:#fff;border:1px solid #e8edf3;border-radius:14px;padding:16px 20px;margin:10px 0;text-decoration:none;color:#0b1220}.row b{display:block}.row span{color:#5b6b82;font-size:14.5px}</style>
</head><body><div class="wrap">
<p><a href="/">FreeAtlas</a> › Resources</p>
<h1>Top free deals &amp; referral codes</h1>
<p>Hand-verified offers with claim steps. The full catalogue of 3,285 deals lives on the <a href="/">FreeAtlas home page</a>.</p>
${items.map(d => `<a class="row" href="/resources/${d.id}/"><b>${esc(d.title)}</b><span>${esc(d.offer)}</span></a>`).join("\n")}
</div></body></html>
`);

/* sitemap: home + resources index + clean stub URLs + main app routes */
const mainRoutes = ["", "#/latest", "#/radar", "#/student", "#/startup", "#/brands",
  "#/expiring", "#/blog", "#/categories", "#/submit", "#/about", "#/mission",
  "#/business", "#/contact", "#/terms", "#/privacy", "#/editorial", "#/affiliate"];
const urls = [
  ...mainRoutes.map(r => ({ loc: BASE + "/" + r, freq: "daily" })),
  { loc: BASE + "/resources/", freq: "weekly" },
  ...items.map(d => ({ loc: `${BASE}/resources/${d.id}/`, freq: "weekly" })),
];
writeFileSync(join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `<url><loc>${u.loc}</loc><lastmod>${TODAY}</lastmod><changefreq>${u.freq}</changefreq></url>`).join("\n") +
  `\n</urlset>\n`);
console.log("stubs written:", written, "+ resources index; sitemap urls:", urls.length);
