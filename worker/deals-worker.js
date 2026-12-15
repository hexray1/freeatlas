const ALLOWED = ["https://freeatlas.vercel.app"];
function cors(req){
  const o = req.headers.get("Origin")||"";
  const ok = ALLOWED.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
  return {"Access-Control-Allow-Origin": ok?o:ALLOWED[0],"Access-Control-Allow-Methods":"GET,POST,DELETE,OPTIONS","Access-Control-Allow-Headers":"Content-Type,X-Admin-Token","Vary":"Origin"};
}
function json(req,obj,status=200){return new Response(JSON.stringify(obj),{status,headers:{"Content-Type":"application/json",...cors(req)}});}
const clean=(v,n)=>String(v??"").trim().slice(0,n);
const isEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
/* ---- StartupPerks open dataset catalogue (CC BY 4.0) ----
   Data from StartupPerks (https://startupperks.co), licensed CC BY 4.0.
   Fetched from the public dataset API, transformed to FreeAtlas topics/
   categories, cached in KV and refreshed when older than 24 hours. */
const DATASET_URL="https://startupperks.co/api/dataset";
const CATALOGUE_KEY="catalogue:v1";
const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const PALETTE=["#2563eb","#0e9f5a","#7c3aed","#ea580c","#0891b2","#db2777","#4d7c0f","#b45309"];
function hostOf(u){try{const h=new URL(u).hostname;return h.replace(/^www\./,"");}catch{return "";}}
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
  deals.sort((a,b)=>(b.verified||"").localeCompare(a.verified||"")||b.valueUsd-a.valueUsd);
  const topics={},categories={};
  for(const d of deals){topics[d.topic]=(topics[d.topic]||0)+1;
    for(const c of d.cats)categories[c]=(categories[c]||0)+1;}
  return {fetchedAt:new Date().toISOString(),generatedAt:data.generated_at||null,
    license:data.license,attribution:data.attribution,
    total:deals.length,brands:new Set(deals.map(d=>d.domain).filter(Boolean)).size,
    providers:new Set(records.map(r=>r.provider_slug)).size,
    topics,categories,deals};
}
async function getCatalogue(env,ctx){
  let cached=null;
  try{const raw=await env.DB.get(CATALOGUE_KEY); if(raw)cached=JSON.parse(raw);}catch{}
  const fresh=cached&&(Date.now()-new Date(cached.fetchedAt).getTime()<24*3600*1000);
  if(fresh)return cached;
  try{
    const r=await fetch(DATASET_URL,{headers:{"Accept":"application/json"}});
    if(!r.ok)throw new Error("dataset HTTP "+r.status);
    const data=await r.json();
    if(data.license!=="CC BY 4.0")throw new Error("unexpected licence");
    const cat=transformDataset(data);
    const put=env.DB.put(CATALOGUE_KEY,JSON.stringify(cat));
    if(ctx&&ctx.waitUntil)ctx.waitUntil(put); else await put;
    return cat;
  }catch(e){
    if(cached)return cached;
    throw e;
  }
}
function dealsJson(req,obj){
  const res=json(req,obj);
  res.headers.set("Cache-Control","public, max-age=3600");
  return res;
}


export default {
  async fetch(req,env,ctx){
    const url=new URL(req.url); const path=url.pathname;
    if(req.method==="OPTIONS") return new Response(null,{status:204,headers:cors(req)});
    try{
      if(path==="/health"&&req.method==="GET") return json(req,{ok:true,service:"freeatlas-deals",time:new Date().toISOString()});
      if(path.startsWith("/deals")&&req.method==="GET"){
        const cat=await getCatalogue(env,ctx);
        if(path==="/deals/meta"){
          const {deals,...meta}=cat;
          return dealsJson(req,{ok:true,...meta});
        }
        if(path==="/deals"){
          const q=(url.searchParams.get("q")||"").toLowerCase();
          const topic=url.searchParams.get("topic")||"";
          const category=url.searchParams.get("category")||"";
          const page=Math.max(1,parseInt(url.searchParams.get("page")||"1",10)||1);
          const per=Math.min(600,Math.max(1,parseInt(url.searchParams.get("per")||"48",10)||48));
          let list=cat.deals;
          if(topic)list=list.filter(d=>d.topic===topic);
          if(category)list=list.filter(d=>d.cats.includes(category));
          if(q)list=list.filter(d=>(d.name+" "+d.title+" "+d.offer+" "+d.topic+" "+d.cat).toLowerCase().includes(q));
          const total=list.length, pages=Math.max(1,Math.ceil(total/per));
          return dealsJson(req,{ok:true,total,page,per,pages,
            attribution:cat.attribution,deals:list.slice((page-1)*per,page*per)});
        }
        const one=cat.deals.find(d=>d.id===decodeURIComponent(path.slice(7)));
        if(one)return dealsJson(req,{ok:true,attribution:cat.attribution,deal:one});
        return json(req,{ok:false,error:"Deal not found"},404);
      }
      return json(req,{ok:false,error:"Not found"},404);
    }catch(e){return json(req,{ok:false,error:"Catalogue unavailable"},502);}
  }
};
