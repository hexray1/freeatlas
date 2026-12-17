#!/usr/bin/env node
/* FreeAtlas import — Free-for.dev + FreeStuff.dev (Sir ka order 17 Dec 2026).
   Design same, dono source alag pehchan/category me, maximum deep.

   Licence sthiti (17 Dec 2026 verify):
   - free-for.dev (github.com/ripienaar/free-for-dev): KOI licence file/statement
     nahi mila. Isliye unka likha description text copy NAHI hota. Sirf factual
     data: tool naam, official link, category (section naam). Description
     FreeAtlas ke apne template se runtime par banti hai. Attribution har jagah.
   - FreeStuff.dev (github.com/hilmanski/freeStuffDev): README me "MIT License"
     likha hai, lekin repo me alag LICENSE file / copyright notice nahi hai.
     MIT sharton ke hisaab se attribution + notice site par rakha gaya hai;
     description phir bhi apne shabdon me hai, snippet copy nahi hota.

   Usage: node scripts/import-sources.mjs [--dry-run]
   Output: ../freefor.json + ../freestuff.json (deals.json achhoota rehta hai)
   Dedupe priority: curated (app.js) > StartupPerks (deals.json) >
   free-for.dev > freestuff.dev. */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DRY = process.argv.includes("--dry-run");
const TODAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

const SOURCES = [
  { key: "free-for-dev", label: "Free-for.dev", site: "https://free-for.dev/",
    repo: "https://github.com/ripienaar/free-for-dev.git", dir: "free-for-dev",
    idPrefix: "ff-", outFile: join(ROOT, "freefor.json"),
    licence: "No licence found in repo (verified 17 Dec 2026) — factual data only, no copied text",
    attribution: "Listings via Free-for.dev (https://free-for.dev/); names, links and categories are factual data, descriptions are FreeAtlas's own." },
  { key: "freestuff-dev", label: "FreeStuff.dev", site: "https://freestuff.dev/",
    repo: "https://github.com/hilmanski/freeStuffDev.git", dir: "freeStuffDev",
    idPrefix: "fs-", outFile: join(ROOT, "freestuff.json"),
    licence: "MIT License (stated in repo README; no separate LICENSE file — verified 17 Dec 2026)",
    attribution: "Listings via FreeStuff.dev (https://freestuff.dev/), MIT License; descriptions are FreeAtlas's own." },
];

/* ---- helpers ---- */
const clean = (v, n) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);
const normName = (v) => String(v || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const slug = (v) => String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
/* Category/tag case-variant merge (17 Dec scroll-test fix):
   "API"+"api", "AI"+"ai", "IDE"+"ide", "Miscellaneous"+"misc" ek hi chip.
   Display naam sabse zyada baar aane wala variant; barabari par zyada
   capital wala (API-testing > api-testing). */
const CATEGORY_ALIASES = { misc: "Miscellaneous", miscellaneous: "Miscellaneous" };
const catKey = (v) => {
  const k = clean(v, 60).toLowerCase();
  return (CATEGORY_ALIASES[k] || k).toLowerCase();
};
function canonicalMap(values) {
  const variants = new Map(); // key -> Map(variant -> count)
  for (const v of values) {
    const name = clean(v, 60); if (!name) continue;
    const k = catKey(name);
    if (!variants.has(k)) variants.set(k, new Map());
    const m = variants.get(k); m.set(name, (m.get(name) || 0) + 1);
  }
  const out = new Map();
  for (const [k, m] of variants) {
    const alias = CATEGORY_ALIASES[k];
    const acronym = [...m.keys()].find((v) => /^[A-Z][A-Z0-9-]{1,5}$/.test(v));
    const best = alias || acronym || [...m.entries()]
      .sort((a, b) => (b[1] * 100 + (b[0].match(/[A-Z]/g) || []).length)
                     - (a[1] * 100 + (a[0].match(/[A-Z]/g) || []).length))[0][0];
    out.set(k, best);
  }
  return out;
}
const canonical = (map, v) => map.get(catKey(v)) || clean(v, 60);
function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, "").toLowerCase(); } catch { return ""; } }
function normClaim(u) {
  try {
    const x = new URL(u);
    const q = [...x.searchParams.entries()].filter(([k]) => !/^utm_|^ref$|^referral/.test(k));
    return (x.hostname.replace(/^www\./, "") + x.pathname.replace(/\/$/, "") +
      (q.length ? "?" + q.map(([k, v]) => k + "=" + v).join("&") : "")).toLowerCase();
  } catch { return String(u || "").toLowerCase(); }
}
const GENERIC_HOSTS = new Set(["github.com", "gitlab.com", "bitbucket.org",
  "sourceforge.net", "tally.so", "typeform.com", "forms.gle",
  "docs.google.com", "calendly.com", "linkedin.com", "producthunt.com",
  "gumroad.com", "lemonsqueezy.com", "airtable.com", "stripe.com",
  "docker.com", "notion.site", "medium.com", "youtube.com", "x.com",
  "twitter.com", "apps.apple.com", "play.google.com",
  "chromewebstore.google.com", "marketplace.visualstudio.com", "npmjs.com",
  "pypi.org", "hub.docker.com"]);
const isGenericDomain = (domain, name) =>
  !!domain && GENERIC_HOSTS.has(domain) && normName(domain.split(".")[0]) !== normName(name);

const STOP = new Set(["the", "a", "for", "and", "free", "plan", "startup",
  "startups", "program", "programme", "offer", "deal", "tier"]);
function jaccard(a, b) {
  const ta = new Set(String(a).toLowerCase().match(/[a-z0-9]+/g) || []);
  const tb = new Set(String(b).toLowerCase().match(/[a-z0-9]+/g) || []);
  for (const t of STOP) { ta.delete(t); tb.delete(t); }
  if (!ta.size || !tb.size) return 0;
  let inter = 0; for (const t of ta) if (tb.has(t)) inter++;
  return inter / (ta.size + tb.size - inter);
}
const freeish = (s) => /free tier|free plan|free forever|always free|free to start|free account/i.test(s || "");
/* ---- expired/dead/duplicate filter (17 Dec 2026 audit) ----
   In sources me endsOn hota hi nahi (free tier), isliye expired lagu nahi;
   dead = khaali naam ya bina http claim. Duplicate: generic "Brand — Free
   Tier" listing jab pool me usi brand ki curated/richer free listing pehle
   se hai. Alag product/programme wali listing duplicate nahi hai.
   ip-api (ip-api.com) aur ipapi (ipapi.co) alag provider hain, dono bachein. */
const GENERIC_WORDS = new Set(["free", "tier", "plan", "available", "the", "a", "for", "and",
  "with", "your", "get", "start", "to", "of", "on", "starter", "cloud", "api", "app",
  "platform", "service", "services", "online", "account", "basic", "personal",
  "individual", "hobby", "community", "edition", "version"]);
const toksOf = (s) => new Set(String(s || "").toLowerCase().match(/[a-z0-9]+/g) || []);
function titleRemainder(name, title) {
  const nt = toksOf(name);
  return [...toksOf(title)].filter((t) => !nt.has(t) && !GENERIC_WORDS.has(t));
}
const isGenericFree = (d) => titleRemainder(d.name, d.title).length === 0;
const isDead = (d) => !String(d.name || "").trim() || !String(d.title || "").trim() ||
  !/^https?:\/\/[^\s]+\.[^\s]+/.test(String(d.claim || "").trim());
/* haath se verify kiye exception: alag company/product, duplicate nahi */
const KEEP_GENERIC = new Set(["fs-muse-website-builder", "fs-jetbrains-ide", "ff-digitalocean-web-hosting",
  "ff-ipapi-apis-data-and-ml", "ff-bunny-font", "ff-jetbrains-com-ide-and-code-editing",
  "fs-socket-io-real-time", "ff-forms-major-cloud-providers", "fs-axiom-ai-browser-automation",
  "ff-storage-major-cloud-providers", "ff-functions-major-cloud-providers", "ff-temp-mail-org-email"]);
/* naam ke variant ek karo: "checklyhq.com"/"render.com"/"ipgeolocation.io"
   asal brand Checkly/Render/IPGeolocation hi hain */
const aliasName = (v) => normName(String(v || "").toLowerCase()
  .replace(/\.(com|io|dev|app|co|net|org|ai|so|me|tech|cloud)\b/g, " ")
  .replace(/\bcloud\b/g, " "));
/* haath se pakde duplicate jinki richer listing ke title me product shabd hai */
const EXCLUDE_IDS = new Set(["ff-ory-authentication-authorization-and-user-management",
  "ff-ipstack-data-visualization-on-maps", "ff-growthbook-feature-toggles-management-platforms",
  "ff-gcore-cdn-and-protection", "ff-checklyhq-com-monitoring",
  "ff-cockroachdb-cloud-managed-data-services", "fs-cronjob-org-cron",
  "fs-railway-infrastructure", "fs-tally-forms-form"]);

/* ---- topic mapping: unki category -> FreeAtlas 8 topics ---- */
const SECTION_TOPIC = {
  "Major Cloud Providers": "Cloud & Hosting", "Cloud management solutions": "Cloud & Hosting",
  "Source Code Repos": "Productivity", "APIs, Data, and ML": "Productivity",
  "Artifact Repos": "Productivity", "Tools for Teams and Collaboration": "Productivity",
  "CMS": "Productivity", "Code Generation": "Generative AI", "Code Quality": "Productivity",
  "Code Search and Browsing": "Productivity", "CI and CD": "Productivity",
  "Testing": "Productivity", "Security and PKI": "Cloud & Hosting",
  "Authentication, Authorization, and User Management": "Productivity",
  "Mobile App Distribution and Feedback": "Productivity", "Management System": "Productivity",
  "Messaging and Streaming": "Cloud & Hosting", "Log Management": "Cloud & Hosting",
  "Translation Management": "Productivity", "Monitoring": "Cloud & Hosting",
  "Crash and Exception Handling": "Productivity", "Search": "Productivity",
  "Education and Career Development": "Education", "Email": "Marketing",
  "Feature Toggles Management Platforms": "Productivity", "Font": "Design & Creative",
  "Forms": "Productivity", "Generative AI": "Generative AI",
  "CDN and Protection": "Cloud & Hosting", "PaaS": "Cloud & Hosting",
  "BaaS": "Cloud & Hosting", "Low-code Platform": "Productivity",
  "Web Hosting": "Cloud & Hosting", "DNS": "Cloud & Hosting", "Domain": "Cloud & Hosting",
  "IaaS": "Cloud & Hosting", "Managed Data Services": "Cloud & Hosting",
  "Tunneling, Web Socket Servers and Other Routers": "Cloud & Hosting",
  "Tunneling, WebRTC, Web Socket Servers and Other Routers": "Cloud & Hosting",
  "Issue Tracking and Project Management": "Productivity",
  "Storage and Media Processing": "Cloud & Hosting", "Design and UI": "Design & Creative",
  "Data Visualization on Maps": "Design & Creative", "Package Build System": "Productivity",
  "IDE and Code Editing": "Productivity", "Analytics, Events and Statistics": "Marketing",
  "Visitor Session Recording": "Marketing",
  "International Mobile Number Verification API and SDK": "Productivity",
  "Payment and Billing Integration": "Productivity", "Docker Related": "Cloud & Hosting",
  "Dev Blogging Sites": "Productivity", "Commenting Platforms": "Productivity",
  "Screenshot APIs": "Design & Creative",
  "Flutter Related and Building IOS Apps without Mac": "Productivity",
  "Privacy Management": "Productivity", "Miscellaneous": "Miscellaneous",
  "Remote Desktop Tools": "Productivity", "Other Free Resources": "Miscellaneous",
};
function topicOf(sourceCategory, name, tags) {
  const text = `${sourceCategory} ${name} ${(tags || []).join(" ")}`.toLowerCase().replace(/[-_]/g, " ");
  if (sourceCategory === "APIs, Data, and ML" && /\b(ai|llm|gpt|ml|machine learning|embedding|vector)\b/.test(text)) return "Generative AI";
  if (SECTION_TOPIC[sourceCategory] && sourceCategory !== "Miscellaneous" && sourceCategory !== "Other Free Resources")
    return SECTION_TOPIC[sourceCategory];
  if (/\b(ai|llm|gpt|chatbot|machine learning|mlops|embedding|vector database|image generation|text to speech|speech to text)\b/.test(text)) return "Generative AI";
  if (/\b(student|education|learning|learn|course|school|tutorial|playground|code practice|certification)\b/.test(text)) return "Education";
  if (/\b(design|image|photo|creative|illustration|font|icon|color|colors|ui|ux|mockup|screenshot|css|template|asset|background removal)\b/.test(text)) return "Design & Creative";
  if (/\b(music|streaming|gaming|podcast|entertainment|video)\b/.test(text)) return "Entertainment";
  if (/\b(marketing|seo|email|social|analytics|ads|newsletter|crm|landing|blogging|comment)\b/.test(text)) return "Marketing";
  if (/\b(hosting|cloud|server|serverless|database|storage|domain|dns|ssl|vpn|deploy|deployment|paas|iaas|baas|cdn|kubernetes|docker|aws|virtual machine|network|monitoring|security|sql|mysql|postgres|redis|mongodb|backup)\b/.test(text)) return "Cloud & Hosting";
  if (/\b(productivity|notes|note taking|tasks|docs|documentation|collaboration|developer|devtools|api|tools?|auth|authentication|testing|ci|cd|ide|text editor|project management|cms|git|code|terminal|markdown|json|browser|remote|website builder|internal tool|admin panel|real time|cron|graphql|javascript|html|web development|ssg|profiling|privacy|form|search|translation|payment|billing)\b/.test(text)) return "Productivity";
  return "Miscellaneous";
}

/* ---- repo fetch (git clone/pull, tmp me) ---- */
function fetchRepo(src) {
  const dest = join(tmpdir(), "freeatlas-import", src.dir);
  if (existsSync(join(dest, ".git"))) {
    execFileSync("git", ["-C", dest, "fetch", "--depth", "1", "-q", "origin"], { stdio: "inherit" });
    execFileSync("git", ["-C", dest, "reset", "--hard", "-q", "origin/HEAD"], { stdio: "inherit" });
  } else {
    execFileSync("git", ["clone", "--depth", "1", "-q", src.repo, dest], { stdio: "inherit" });
  }
  const licenceFiles = readdirSync(dest).filter((f) => /^licen[cs]e|^copying/i.test(f));
  const readme = existsSync(join(dest, "README.md")) ? readFileSync(join(dest, "README.md"), "utf8") : "";
  const readmeLicence = (readme.match(/^#{1,3}\s*Licen[cs]e\s*\n([^\n]+)/im) || [])[1] || null;
  return { dest, licenceFiles, readmeLicence: readmeLicence && readmeLicence.trim() };
}

/* ---- parse: free-for-dev README (sirf naam/link/section; desc copy nahi) ---- */
function parseFreeFor(dest) {
  const md = readFileSync(join(dest, "README.md"), "utf8");
  const entries = []; const unparsed = [];
  let section = null;
  for (const line of md.split("\n")) {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) { section = h[1].replace(/\s+/g, " ").trim(); continue; }
    if (!section) continue; // Table of Contents wala hissa
    const m = line.match(/^\s*\*\s*\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/);
    if (m) {
      entries.push({ name: clean(m[1].replace(/\*\*/g, ""), 60), claim: m[2], sourceCategory: section });
    } else if (/^\s*\*/.test(line) && line.includes("](") && !line.includes("Back to Top")) {
      unparsed.push(line.trim().slice(0, 140));
    }
  }
  return { entries, unparsed };
}

/* ---- parse: freestuff tools/*.md frontmatter (snippet copy nahi) ---- */
function parseFreeStuff(dest) {
  const dir = join(dest, "src/content/tools");
  const entries = []; const unparsed = []; let paid = 0;
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".md")).sort()) {
    const text = readFileSync(join(dir, file), "utf8");
    const fm = text.match(/^---\n([\s\S]*?)\n---/);
    if (!fm) { unparsed.push(file + ": no frontmatter"); continue; }
    const get = (k) => {
      const m = fm[1].match(new RegExp("^" + k + "\\s*:\\s*(.+)$", "m"));
      if (!m) return "";
      let v = m[1].trim();
      if (/^>[-+]?$/.test(v)) { // folded scalar: value agli line par
        const rest = fm[1].slice(m.index + m[0].length);
        const nx = rest.match(/^\n\s+(\S.*)$/m);
        v = nx ? nx[1].trim() : "";
      }
      return v.replace(/^["']|["']$/g, "");
    };
    const title = get("title"), link = get("link");
    const isPaid = /^true$/i.test(get("isPaid"));
    let tags = [];
    const tm = fm[1].match(/^tags\s*:\s*\[(.*)\]\s*$/m);
    if (tm) tags = tm[1].split(",").map((t) => t.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
    else {
      const block = fm[1].match(/^tags\s*:\s*\n((?:\s*-\s*.+\n?)+)/m);
      if (block) tags = block[1].split("\n").map((t) => t.replace(/^\s*-\s*/, "").trim().replace(/^["']|["']$/g, "")).filter(Boolean);
    }
    if (!title || !/^https?:\/\//.test(link)) { unparsed.push(file + ": title/link missing"); continue; }
    if (isPaid) { paid++; continue; } // paid = free offer nahi, FreeAtlas par free kehna jhooth hoga
    entries.push({ name: clean(title, 60), claim: link, tags,
      sourceCategory: tags[0] || "Untagged" });
  }
  return { entries, unparsed, paid };
}

/* ---- curated deals app.js se (vm stub, sirf data hissa) ---- */
function curatedDeals() {
  const code = readFileSync(join(ROOT, "app.js"), "utf8");
  const cut = code.indexOf("let state=");
  const el = new Proxy(function () {}, {
    get: (t, p) => (p === "classList" ? { add() {}, remove() {}, toggle() {}, contains: () => false }
      : p === "dataset" ? {} : p === "style" ? {} : el),
    set: () => true, apply: () => el,
  });
  const sandbox = {
    console, setTimeout, clearTimeout, fetch: () => Promise.reject(new Error("stub")),
    document: { getElementById: () => el, createElement: () => el, querySelectorAll: () => [],
      addEventListener() {}, documentElement: { dataset: {} }, body: el },
    window: { addEventListener() {} }, location: { hash: "#/" },
    localStorage: { getItem: () => null, setItem() {} }, navigator: {},
  };
  vm.createContext(sandbox);
  vm.runInContext(code.slice(0, cut) + "\n;globalThis.__DEALS = DEALS;", sandbox);
  return sandbox.__DEALS;
}

/* ---- dedupe pool ---- */
class Pool {
  constructor() { this.byClaim = new Map(); this.byName = new Map(); this.byDomain = new Map(); this.all = []; }
  add(d, origin) {
    const rec = { ...d, _origin: origin, _claim: normClaim(d.claim), _name: aliasName(d.name) };
    this.all.push(rec);
    if (rec._claim) this.byClaim.set(rec._claim, rec);
    if (!this.byName.has(rec._name)) this.byName.set(rec._name, []);
    this.byName.get(rec._name).push(rec);
    if (d.domain) { if (!this.byDomain.has(d.domain)) this.byDomain.set(d.domain, []); this.byDomain.get(d.domain).push(rec); }
    return rec;
  }
  duplicateOf(d) {
    if (KEEP_GENERIC.has(d.id)) return null;
    const claim = normClaim(d.claim);
    if (claim && this.byClaim.has(claim)) return { of: this.byClaim.get(claim), rule: "same claim URL" };
    const cands = new Map();
    for (const r of this.byName.get(aliasName(d.name)) || []) cands.set(r, 1);
    if (d.domain) for (const r of this.byDomain.get(d.domain) || []) cands.set(r, 1);
    for (const r of cands.keys()) {
      /* generic free-tier duplicate: pool me usi brand ki curated ya richer
         free listing hai to ye wali duplicate hai (domain alag ho tab bhi) */
      if (r._name === aliasName(d.name) && isGenericFree(d) && !KEEP_GENERIC.has(d.id) &&
          ((r._origin === "curated" && /\bfree\b/i.test(r.title + " " + (r.offer || ""))) || isGenericFree(r) ||
           (titleRemainder(r.name, r.title).length === 0 &&
            !/startup|student|referral|discount|% off|trial|open source|oss|credits/i.test(r.title))))
        return { of: r, rule: "generic free-tier duplicate of richer listing" };
      const sim = jaccard(d.title + " " + d.offer, r.title + " " + (r.offer || ""));
      const sameName = r._name === aliasName(d.name);
      const sameDomain = d.domain && r.domain === d.domain;
      if (sameName && sameDomain && (sim >= 0.35 || (freeish(d.offer) && freeish(r.title + " " + (r.offer || "")))))
        return { of: r, rule: "same domain+brand, similar offer" };
      if (sameName && sim >= 0.6) return { of: r, rule: "same brand, near-identical title" };
    }
    return null;
  }
}

/* ---- raw entry -> deal schema (slim, deals.json jaisa) ---- */
function toDeal(src, raw, usedIds) {
  const domain = hostOf(raw.claim);
  let id = src.idPrefix + (slug(raw.name) || "tool") + "-" + (slug(raw.sourceCategory) || "misc");
  if (usedIds.has(id)) { let n = 2; while (usedIds.has(id + "-" + n)) n++; id = id + "-" + n; }
  usedIds.add(id);
  const deal = {
    id, name: raw.name,
    title: clean(`${raw.name} — Free Tier`, 110),
    offer: "Free tier available",
    claim: raw.claim,
    domain: isGenericDomain(domain, raw.name) ? "" : domain,
    topic: topicOf(raw.sourceCategory, raw.name, raw.tags),
    category: "Freebies", cats: ["Freebies"], cat: "Developer Tools",
    benefit: "Free tier", eligibility: "See official terms",
    valueUsd: 0, endsOn: null, verified: TODAY, added: TODAY, lastChecked: TODAY, more: 1,
    source: src.key, sourceCategory: clean(raw.sourceCategory, 60),
  };
  if (raw.tags && raw.tags.length) deal.tags = raw.tags.slice(0, 6).map((t) => clean(t, 40));
  return deal;
}

/* ---- main ---- */
const curated = curatedDeals();
const dataset = JSON.parse(readFileSync(join(ROOT, "deals.json"), "utf8")).deals;
const pool = new Pool();
curated.forEach((d) => pool.add(d, "curated"));
dataset.forEach((d) => pool.add(d, "startupperks"));
console.log(`Existing pool: curated ${curated.length} + StartupPerks ${dataset.length} (runtime dedupe ke baad asal total site par ginna)`);

const report = { date: TODAY, sources: {} };
const acceptedAll = [];
for (const src of SOURCES) {
  const { dest, licenceFiles, readmeLicence } = fetchRepo(src);
  console.log(`\n${src.label}: licenceFiles=[${licenceFiles.join(",") || "none"}] readmeLicence=${readmeLicence || "none"}`);
  const parsed = src.key === "free-for-dev" ? parseFreeFor(dest) : parseFreeStuff(dest);
  const catCanon = canonicalMap(parsed.entries.map((e) => e.sourceCategory));
  const tagCanon = canonicalMap(parsed.entries.flatMap((e) => e.tags || []));
  for (const e of parsed.entries) {
    e.sourceCategory = canonical(catCanon, e.sourceCategory);
    if (e.tags) e.tags = [...new Set(e.tags.map((t) => canonical(tagCanon, t)))];
  }
  const usedIds = new Set(pool.all.map((d) => d.id));
  const accepted = []; const dupByOrigin = {}; const dupByRule = {};
  let noDomain = 0, deadSkipped = 0;
  for (const raw of parsed.entries) {
    const deal = toDeal(src, raw, usedIds);
    if (!deal.domain) noDomain++;
    if (isDead(deal)) { deadSkipped++; continue; }
    if (EXCLUDE_IDS.has(deal.id)) {
      dupByRule["manual duplicate exclusion (17 Dec audit)"] =
        (dupByRule["manual duplicate exclusion (17 Dec audit)"] || 0) + 1;
      continue;
    }
    const dup = pool.duplicateOf(deal);
    if (dup) {
      dupByOrigin[dup.of._origin] = (dupByOrigin[dup.of._origin] || 0) + 1;
      dupByRule[dup.rule] = (dupByRule[dup.rule] || 0) + 1;
      continue;
    }
    pool.add(deal, src.key);
    accepted.push(deal); acceptedAll.push(deal);
  }
  const cats = {};
  accepted.forEach((d) => { cats[d.sourceCategory] = (cats[d.sourceCategory] || 0) + 1; });
  const out = {
    generatedAt: new Date().toISOString(), source: src.key, label: src.label, site: src.site,
    licence: src.licence, attribution: src.attribution, total: accepted.length,
    categories: Object.fromEntries(Object.entries(cats).sort((a, b) => b[1] - a[1])),
    deals: accepted,
  };
  if (!DRY) writeFileSync(src.outFile, JSON.stringify(out));
  report.sources[src.key] = {
    parsed: parsed.entries.length, unparsed: parsed.unparsed.length,
    unparsedSample: parsed.unparsed.slice(0, 10),
    paidExcluded: parsed.paid || 0,
    duplicates: parsed.entries.length - accepted.length - deadSkipped, dupByOrigin, dupByRule,
    deadSkipped,
    accepted: accepted.length, categories: Object.keys(cats).length,
    noDomain, licenceFiles, readmeLicence,
    bytes: JSON.stringify(out).length,
  };
  console.log(JSON.stringify(report.sources[src.key], null, 1));
}
/* more = ek brand ke kul deals (poora catalogue) */
const brandCount = {};
pool.all.forEach((d) => { brandCount[normName(d.name)] = (brandCount[normName(d.name)] || 0) + 1; });
if (!DRY) {
  for (const src of SOURCES) {
    const out = JSON.parse(readFileSync(src.outFile, "utf8"));
    out.deals.forEach((d) => { d.more = brandCount[normName(d.name)] || 1; });
    writeFileSync(src.outFile, JSON.stringify(out));
  }
}
const newUnique = acceptedAll.length;
console.log(`\nTOTAL: naye unique ${newUnique} (asal runtime total site harness se verify karo)`);
console.log(DRY ? "[dry-run] kuch likha nahi" : "freefor.json + freestuff.json likh diye");
