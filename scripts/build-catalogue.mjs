#!/usr/bin/env node
/* Regenerate deals.json from the StartupPerks open dataset.
   Data from StartupPerks (https://startupperks.co), licensed CC BY 4.0.
   Usage: node scripts/build-catalogue.mjs */
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
const clean=(v,n)=>String(v??"").trim().slice(0,n);
/* ---- StartupPerks open dataset catalogue (CC BY 4.0) ----
   Data from StartupPerks (https://startupperks.co), licensed CC BY 4.0.
   Fetched from the public dataset API, transformed to FreeAtlas topics/
   categories, cached in KV and refreshed when older than 24 hours. */
const DATASET_URL="https://startupperks.co/api/dataset";
const CATALOGUE_KEY="catalogue:v1";
const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const PALETTE=["#2563eb","#0e9f5a","#7c3aed","#ea580c","#0891b2","#db2777","#4d7c0f","#b45309"];
function hostOf(u){try{const h=new URL(u).hostname;return h.replace(/^www\./,"");}catch{return "";}}
const GENERIC_HOSTS=new Set(["github.com","gitlab.com","bitbucket.org","sourceforge.net","tally.so","typeform.com","forms.gle","docs.google.com","calendly.com","linkedin.com","producthunt.com","gumroad.com","lemonsqueezy.com","airtable.com","stripe.com","docker.com","notion.site","medium.com","youtube.com","x.com","twitter.com","apps.apple.com","play.google.com","chromewebstore.google.com","marketplace.visualstudio.com","npmjs.com","pypi.org","hub.docker.com"]);
const normName=v=>String(v||"").toLowerCase().replace(/[^a-z0-9]/g,"");
function isGenericDomain(domain,name){
  if(!domain||!GENERIC_HOSTS.has(domain))return false;
  return normName(domain.split(".")[0])!==normName(name);
}
function fixDomains(deals){
  const best=new Map();
  for(const d of deals){
    if(!d.domain||isGenericDomain(d.domain,d.name))continue;
    const k=normName(d.name);if(!best.has(k))best.set(k,new Map());
    const m=best.get(k);m.set(d.domain,(m.get(d.domain)||0)+1);
  }
  for(const d of deals){
    if(isGenericDomain(d.domain,d.name)){
      const m=best.get(normName(d.name));
      d.domain=m?[...m.entries()].sort((a,b)=>b[1]-a[1])[0][0]:"";
    }
  }
}
/* ---- expired / dead / duplicate filter (17 Dec 2026 audit) ----
   Expired: offer_ends_on aaj (IST) se pehle. Dead: khaali provider/naam
   ya bina http claim link. Duplicate: ek hi brand ki generic free-plan
   listing jab curated me wahi brand pehle se hai (curated jeet-ta hai),
   ya dataset ke andar ek hi offer do baar (zyada jaankari wala bachta hai).
   Ek brand ki alag genuine offers (startup credits, trial, discount,
   alag product) duplicate NAHI hain. */
const TODAY_IST=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata"}).format(new Date());
const GENERIC_WORDS=new Set(["free","tier","plan","available","the","a","for","and","with","your","get","start","to","of","on","starter","cloud","api","app","platform","service","services","online","account","basic","personal","individual","hobby","community","edition","version"]);
const toksOf=s=>new Set(String(s||"").toLowerCase().match(/[a-z0-9]+/g)||[]);
function titleRemainder(name,title){
  const nt=toksOf(name);
  return [...toksOf(title)].filter(t=>!nt.has(t)&&!GENERIC_WORDS.has(t));
}
const PROGRAMME_RE=/startup|student|referral|discount|% off|trial|open source|oss|credits/i;
function isGenericFreePlan(name,title,offer){
  /* offer me "10,000 credits/month" usage credits hain, startup programme nahi */
  return titleRemainder(name,title).length===0&&!PROGRAMME_RE.test(title)&&
    !/startup|student|referral|discount|% off|trial/i.test(offer||"");
}
const KEEP_GENERIC=new Set(["sp-fly-io-startup-promo-credits","sp-datadog-free-plan","sp-speechify-free-plan"]);
/* 17 Dec 2026 audit me haath se pakde gaye same-offer duplicate */
const EXCLUDE_IDS=new Set(["sp-cockroach-labs-free-credits","sp-cometchat-free-plan","sp-gamma-free-plan"]);
function curatedNames(){
  try{
    const code=readFileSync(new URL("../app.js",import.meta.url),"utf8");
    const cut=code.indexOf("let state=");
    const el=new Proxy(function(){},{get:(t,p)=>p==="classList"?{add(){},remove(){},toggle(){},contains:()=>false}:p==="dataset"?{}:p==="style"?{}:el,set:()=>true,apply:()=>el});
    const sandbox={console,setTimeout,clearTimeout,fetch:()=>Promise.reject(new Error("stub")),
      document:{getElementById:()=>el,createElement:()=>el,querySelectorAll:()=>[],addEventListener(){},documentElement:{dataset:{}},body:el},
      window:{addEventListener(){}},location:{hash:"#/"},localStorage:{getItem:()=>null,setItem(){}},navigator:{}};
    vm.createContext(sandbox);
    vm.runInContext(code.slice(0,cut)+"\n;globalThis.__DEALS=DEALS;",sandbox);
    return new Set(sandbox.__DEALS.map(d=>normName(d.name)));
  }catch{return new Set();}
}
function cleanDeals(deals){
  const curated=curatedNames();
  const kept=[],seenGeneric=new Set(),byBrandTitle=new Map();
  let expired=0,dead=0,dup=0;
  /* richer pehle: value, phir offer ki lambai */
  const sorted=[...deals].sort((a,b)=>(b.valueUsd||0)-(a.valueUsd||0)||String(b.offer||"").length-String(a.offer||"").length);
  for(const d of sorted){
    if(EXCLUDE_IDS.has(d.id)){dup++;continue;}
    if(d.endsOn&&String(d.endsOn).slice(0,10)<TODAY_IST){expired++;continue;}
    if(!String(d.name||"").trim()||!String(d.title||"").trim()||
       !/^https?:\/\/[^\s]+\.[^\s]+/.test(String(d.claim||"").trim())){dead++;continue;}
    if(isGenericFreePlan(d.name,d.title,d.offer)&&!KEEP_GENERIC.has(d.id)){
      if(curated.has(normName(d.name))){dup++;continue;}
      const k=normName(d.name);
      if(seenGeneric.has(k)){dup++;continue;}
      seenGeneric.add(k);
    }
    /* ek hi brand + lagbhag ek hi offer title (Cockroach $400 trial jaisa) */
    const rem=titleRemainder(d.name,d.title);
    if(rem.length){
      const brand=normName(d.name);
      const prev=byBrandTitle.get(brand)||[];
      const isDup=prev.some(p=>{
        const a=new Set(rem),b=new Set(p);
        let inter=0;for(const t of a)if(b.has(t))inter++;
        return inter/(a.size+b.size-inter)>=0.75;
      });
      if(isDup){dup++;continue;}
      prev.push(rem);byBrandTitle.set(brand,prev);
    }
    kept.push(d);
  }
  console.log(`filter: expired ${expired}, dead ${dead}, duplicate ${dup} hate`);
  /* asal order wapas: verified desc, value desc */
  kept.sort((a,b)=>(b.verified||"").localeCompare(a.verified||"")||b.valueUsd-a.valueUsd);
  return kept;
}
function topicOf(r){
  const text=(r.provider+" "+r.name).toLowerCase();
  const cat=r.category_label||"";
  if(/\b(student|education|classroom|school|university)\b/.test(text))return "Education";
  if(!["Cloud & Infrastructure","Finance & Ops","Banking & Fintech","Security, Legal & HR"].includes(cat)){
    if(/\b(design|video|image|photo|creative|illustration|animation)\b/.test(text))return "Design & Creative";
    if(/\b(music|streaming|gaming|podcast)\b/.test(text))return "Entertainment";
  }
  const base={"AI & ML":"Generative AI","Cloud & Infrastructure":"Cloud & Hosting",
    "Databases & Data":"Cloud & Hosting","Developer Tools":"Productivity",
    "Marketing & Sales":"Marketing","Productivity & SaaS":"Productivity",
    "Security, Legal & HR":"Miscellaneous","Finance & Ops":"Miscellaneous",
    "Banking & Fintech":"Miscellaneous"};
  if(base[cat]==="Productivity"&&/\b(ai|gpt|llm|chatbot|machine learning)\b/.test(text))return "Generative AI";
  return base[cat]||"Miscellaneous";
}
function catsOf(r){
  const b=(r.benefit_type||"").toLowerCase(); const cats=[];
  if(b.includes("credit"))cats.push("Credits");
  else if(b.includes("discount")||b.includes("partner"))cats.push("Discounts");
  else if(b.includes("trial"))cats.push("Trials");
  else cats.push("Freebies");
  const text=((r.name||"")+" "+(r.value_text||"")+" "+(r.eligibility||"")+" "+(r.other_requirements||"")+" "+(r.benefit_type||"")).toLowerCase();
  /* Same honest rules as the runtime re-tagging in app.js. */
  if(/no credit card|no card required|no card needed|without a (credit )?card|no payment method|free tier|free forever|always free/.test(text))cats.push("No Credit Card");
  if(/referral|coupon|promo code|discount code|invite code|with code\s|use code|%\s*off/.test(text))cats.push("Promo Codes");
  return cats;
}
function transformDataset(data){
  const records=(data.records||[]).filter(r=>!["closed","paused"].includes(r.application_status));
  const perProvider={};
  for(const r of records)perProvider[r.provider_slug]=(perProvider[r.provider_slug]||0)+1;
  const deals=records.map(r=>{
    const topic=topicOf(r), cats=catsOf(r);
    const claim=r.apply_url||r.source_url||"";
    const domain=hostOf(claim)||hostOf(r.source_url||"");
    const verified=(r.last_verified||"").slice(0,10);
    const vd=verified?new Date(verified+"T00:00:00Z"):null;
    const hash=[...r.provider].reduce((a,c)=>a+c.charCodeAt(0),0);
    const cat=r.category_label==="Developer Tools"?"Developer Tools":
      topic==="Generative AI"?"AI Tools":cats[0]==="Credits"?"Free Credits":"Startup Deals";
    return {
      id:"sp-"+r.key, name:r.provider, title:r.name,
      offer:clean(r.value_text,90)||clean(r.benefit_type,40),
      desc:`${r.provider} offers ${clean(r.value_text,160)} for eligible startups. Listed under ${r.category_label}; eligibility: ${clean(r.eligibility,120)}. Confirm current terms on the official page before applying.`,
      claim, site:r.source_url||claim, domain, topic, category:cats[0], cats, cat,
      benefit:r.benefit_type, eligibility:r.eligibility, stages:r.stages||[],
      geographies:r.geographies||[], valueUsd:r.value_usd||0,
      endsOn:r.offer_ends_on||null, verified,
      dateLabel:vd?MONTHS[vd.getUTCMonth()]+" "+vd.getUTCDate():"Verified",
      updated:verified||"Recently", trend:(r.value_usd||0)>=10000?1:0,
      student:/student|education/i.test(r.name), startup:true,
      color:PALETTE[hash%PALETTE.length], letter:(r.provider||"?").trim().charAt(0).toUpperCase(),
      more:perProvider[r.provider_slug]||1, views:"0", clicks:"0", source:"startupperks"
    };
  });
  fixDomains(deals);
  const cleaned=cleanDeals(deals);
  const topics={},categories={};
  for(const d of cleaned){topics[d.topic]=(topics[d.topic]||0)+1;
    for(const c of d.cats)categories[c]=(categories[c]||0)+1;}
  return {fetchedAt:new Date().toISOString(),generatedAt:data.generated_at||null,
    license:data.license,attribution:data.attribution,
    total:cleaned.length,brands:new Set(cleaned.map(d=>d.domain).filter(Boolean)).size,
    providers:new Set(cleaned.map(d=>normName(d.name))).size,
    topics,categories,deals:cleaned};
}

const res = await fetch(DATASET_URL, { headers: { Accept: "application/json" } });
if (!res.ok) throw new Error("dataset HTTP " + res.status);
const data = await res.json();
if (data.license !== "CC BY 4.0") throw new Error("unexpected licence: " + data.license);
const cat = transformDataset(data);
for (const d of cat.deals) { delete d.stages; delete d.geographies; delete d.desc; delete d.site;
  delete d.updated; delete d.dateLabel; delete d.color; delete d.letter;
  delete d.views; delete d.clicks; delete d.trend; delete d.student; delete d.startup; }
writeFileSync(new URL("../deals.json", import.meta.url), JSON.stringify(cat));
console.log("deals.json written:", cat.total, "deals,", cat.brands, "domains,", cat.providers, "providers");
console.log("topics", cat.topics);
console.log("categories", cat.categories);
