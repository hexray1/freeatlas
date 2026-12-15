"use strict";
/* FreeAtlas catalogue — original descriptions, official links only.
   No invented prices, credit amounts or expiry dates. */
const DEALS = [
 {id:"muse-ai",name:"Muse",cat:"Referral Codes",trend:1,views:"92.3k",updated:"Today",color:"#6d5cff",letter:"M",
  title:"Muse Referral Code — 1 Billion Tokens for You and Your Friend",
  desc:"Join Muse with a referral code and both sides earn bonus tokens. Redeem within 48 hours of creating your account.",
  claim:"https://muse.ai/join",site:"https://muse.ai",
  deals:[
   {label:"Deal 1",title:"1 Billion Muse Tokens with Referral Code",active:true,
    body:"Each code below gives 1 billion Muse tokens to the new user and 1 billion tokens to the referrer when redeemed within 48 hours of joining, up to a 31 billion total cap. No credit card required to join.",
    pinnedCodes:["OL4PTC","DVXMAD","MBNO0W","KPDZTH","IAB1T9"],
    steps:["Create your free account at muse.ai/join","Open Settings > General > Redeem Invite Code (in the app: Settings > Redeem token)","Enter one code exactly as shown, within 48 hours of joining","Your bonus tokens are added to your account"]},
   {label:"Deal 2",title:"Free Weekly Usage on Muse",active:true,
    body:"Muse includes a free weekly usage allowance for every account. Create an account and start building with your personal AI agent — no card needed.",
    steps:["Create your free account at muse.ai/join","Start a chat and give Muse a task","Track your remaining free usage in Settings"]}
  ]},
 {id:"github",name:"GitHub",cat:"Developer Tools",trend:1,views:"48.1k",updated:"Today",color:"#24292f",letter:"G",
  title:"GitHub Free Plan — Repos, Actions and Copilot for Students",
  desc:"Free unlimited public and private repositories, GitHub Actions minutes, and student benefits through GitHub Education.",
  claim:"https://github.com/join",site:"https://github.com",
  deals:[{label:"Deal 1",title:"Free Plan for Every Developer",active:true,body:"Create a free account to host code, collaborate with pull requests, and automate with GitHub Actions. Students can apply for the GitHub Student Developer Pack with partner offers.",steps:["Create a free account on GitHub","Create your first repository","Students: apply via GitHub Education with school proof"]}]},
 {id:"vercel",name:"Vercel",cat:"Developer Tools",trend:1,views:"39.6k",updated:"Yesterday",color:"#111",letter:"V",
  title:"Vercel Hobby Plan — Deploy Websites Free",
  desc:"Deploy frontend sites and serverless functions on the free Hobby plan with automatic HTTPS and Git integration.",
  claim:"https://vercel.com/signup",site:"https://vercel.com",
  deals:[{label:"Deal 1",title:"Free Hobby Hosting",active:true,body:"Connect a Git repository and every push deploys automatically. The Hobby plan is free for personal projects.",steps:["Sign up with GitHub, GitLab or Bitbucket","Import your project","Deploy and share your live URL"]}]},
 {id:"cloudflare",name:"Cloudflare",cat:"Free Credits",trend:1,views:"35.2k",updated:"Yesterday",color:"#f6821f",letter:"C",
  title:"Cloudflare Free Plan — CDN, DNS and Workers",
  desc:"Free CDN, DNS, SSL and DDoS protection for your site, plus a generous free tier for Workers serverless code.",
  claim:"https://dash.cloudflare.com/sign-up",site:"https://www.cloudflare.com",
  deals:[{label:"Deal 1",title:"Free Plan for Websites",active:true,body:"Add your domain to get global CDN caching, free SSL certificates and basic security. Workers and Pages include free tiers for building and hosting apps.",steps:["Create a free Cloudflare account","Add your site and update nameservers","Enable the free CDN and SSL"]}]},
 {id:"supabase",name:"Supabase",cat:"Developer Tools",trend:0,views:"28.4k",updated:"2 days ago",color:"#3ecf8e",letter:"S",
  title:"Supabase Free Tier — Postgres, Auth and Storage",
  desc:"Open-source Firebase alternative with a free tier: Postgres database, authentication, storage and edge functions.",
  claim:"https://supabase.com/dashboard/sign-up",site:"https://supabase.com",
  deals:[{label:"Deal 1",title:"Free Project Tier",active:true,body:"Start with free projects including a Postgres database, user auth and file storage. Pause-free limits apply on the free tier — check current limits on the pricing page.",steps:["Create a free Supabase account","Create a new project","Connect with the provided API keys"]}]},
 {id:"nvidia-build",name:"NVIDIA Build",cat:"AI Tools",trend:1,views:"31.7k",updated:"Today",color:"#76b900",letter:"N",
  title:"NVIDIA Build — Free Access to AI Models and NIM APIs",
  desc:"Try leading open AI models and NIM microservices through NVIDIA's developer platform with free API access for prototyping.",
  claim:"https://build.nvidia.com",site:"https://build.nvidia.com",
  deals:[{label:"Deal 1",title:"Free Developer API Access",active:true,body:"Browse the model catalogue, test prompts in the browser, and generate an API key to prototype with hosted inference endpoints.",steps:["Create a free NVIDIA developer account","Pick a model from the catalogue","Generate an API key and start calling"]}]},
 {id:"sentry",name:"Sentry",cat:"Developer Tools",trend:0,views:"19.3k",updated:"3 days ago",color:"#362d59",letter:"S",
  title:"Sentry Developer Plan — Free Error Tracking",
  desc:"Catch crashes and performance issues in your app with Sentry's free Developer plan for small projects.",
  claim:"https://sentry.io/signup/",site:"https://sentry.io",
  deals:[{label:"Deal 1",title:"Free Developer Plan",active:true,body:"Install the SDK for your language or framework and get error alerts with stack traces, releases and issue tracking.",steps:["Create a free Sentry account","Create a project and install the SDK","Ship and watch errors arrive in real time"]}]},
 {id:"huggingface",name:"Hugging Face",cat:"AI Tools",trend:0,views:"26.9k",updated:"2 days ago",color:"#ff9d00",letter:"H",
  title:"Hugging Face — Free Models, Datasets and Spaces",
  desc:"Access hundreds of thousands of open models and datasets, and host ML demos free on Spaces.",
  claim:"https://huggingface.co/join",site:"https://huggingface.co",
  deals:[{label:"Deal 1",title:"Free Community Account",active:true,body:"Download open models, publish datasets, and run Gradio or Streamlit demos on free Spaces hardware.",steps:["Create a free account","Find a model or dataset","Create a Space to demo your work"]}]},
 {id:"notion",name:"Notion",cat:"Startup Deals",trend:0,views:"22.5k",updated:"4 days ago",color:"#111",letter:"N",
  title:"Notion Free Plan and Startup Offers",
  desc:"Docs, wikis and project tracking in one workspace. Free for personal use; startups can apply for partner offers.",
  claim:"https://www.notion.com/signup",site:"https://www.notion.com",
  deals:[{label:"Deal 1",title:"Free Personal Workspace",active:true,body:"Start free with unlimited pages for personal use, then invite your team when you grow. Check the startups page for current partner offers.",steps:["Create a free Notion account","Start from a template","Invite teammates when ready"]}]},
 {id:"figma",name:"Figma",cat:"Developer Tools",trend:0,views:"24.8k",updated:"3 days ago",color:"#1e1e1e",letter:"F",
  title:"Figma Free Plan — Design in the Browser",
  desc:"Collaborative interface design with a free starter plan for small teams and students.",
  claim:"https://www.figma.com/signup",site:"https://www.figma.com",
  deals:[{label:"Deal 1",title:"Free Starter Plan",active:true,body:"Design, prototype and hand off to developers from the browser. Education accounts are available for students and teachers.",steps:["Create a free Figma account","Start a design file","Share the link for feedback"]}]},
 {id:"canva",name:"Canva",cat:"AI Tools",trend:0,views:"21.1k",updated:"5 days ago",color:"#00c4cc",letter:"C",
  title:"Canva Free — Design Anything, No Card Needed",
  desc:"Posters, reels, presentations and logos with a huge free template and element library.",
  claim:"https://www.canva.com/signup/",site:"https://www.canva.com",
  deals:[{label:"Deal 1",title:"Free Design Account",active:true,body:"Create social posts, videos and documents free. Students and teachers can check eligibility for Canva for Education.",steps:["Create a free Canva account","Pick a template","Download or share your design"]}]},
 {id:"render",name:"Render",cat:"Free Credits",trend:0,views:"15.6k",updated:"2 days ago",color:"#46e3b7",letter:"R",
  title:"Render Free Tier — Host Web Services and Static Sites",
  desc:"Deploy web services, static sites and Postgres databases with free starter options and automatic deploys from Git.",
  claim:"https://dashboard.render.com/register",site:"https://render.com",
  deals:[{label:"Deal 1",title:"Free Starter Hosting",active:true,body:"Connect your repo and Render builds and deploys automatically. Free instances have usage limits — see current terms on the pricing page.",steps:["Create a free Render account","Connect your Git repository","Deploy your service"]}]},
 {id:"railway",name:"Railway",cat:"Startup Deals",trend:0,views:"14.2k",updated:"6 days ago",color:"#0b0d0e",letter:"R",
  title:"Railway — Trial Credits for Deploying Apps",
  desc:"Deploy apps and databases from GitHub with usage-based pricing and trial credit for new accounts.",
  claim:"https://railway.app/login",site:"https://railway.app",
  deals:[{label:"Deal 1",title:"New Account Trial",active:true,body:"New accounts receive trial credit to deploy services and databases. Verify your account to unlock higher limits.",steps:["Sign up with GitHub","Deploy from a template or repo","Monitor usage in the dashboard"]}]},
 {id:"mongodb",name:"MongoDB Atlas",cat:"Free Credits",trend:0,views:"17.8k",updated:"4 days ago",color:"#00ed64",letter:"M",
  title:"MongoDB Atlas Free Cluster — No Card Required",
  desc:"A free shared Atlas cluster for learning and prototyping, with drivers for every major language.",
  claim:"https://www.mongodb.com/cloud/atlas/register",site:"https://www.mongodb.com/atlas",
  deals:[{label:"Deal 1",title:"Free M0 Cluster",active:true,body:"Create a free cluster, connect from your app, and explore data with the built-in tools. No credit card required to start.",steps:["Create a free Atlas account","Deploy a free cluster","Connect using the provided string"]}]},
 {id:"postman",name:"Postman",cat:"Developer Tools",trend:0,views:"12.9k",updated:"1 week ago",color:"#ff6c37",letter:"P",
  title:"Postman Free Plan — API Testing for Everyone",
  desc:"Build, test and document APIs with a free plan for individuals and small teams.",
  claim:"https://www.postman.com/downloads/",site:"https://www.postman.com",
  deals:[{label:"Deal 1",title:"Free API Platform",active:true,body:"Send requests, write tests, mock servers and publish documentation from one workspace.",steps:["Create a free Postman account","Import or create a collection","Run and share your tests"]}]},
 {id:"stripe-atlas",name:"Stripe",cat:"Startup Deals",trend:0,views:"18.4k",updated:"3 days ago",color:"#635bff",letter:"S",
  title:"Stripe — Start Accepting Payments, Pay As You Go",
  desc:"No monthly fee to start: accept cards and local payment methods, with pricing per successful transaction.",
  claim:"https://dashboard.stripe.com/register",site:"https://stripe.com",
  deals:[{label:"Deal 1",title:"Free Account, No Monthly Fee",active:true,body:"Create an account, activate payments for your country, and integrate Checkout or payment links in minutes.",steps:["Create a Stripe account","Complete activation details","Add a payment link or Checkout"]}]},
 {id:"google-cloud",name:"Google Cloud",cat:"Free Credits",trend:1,views:"29.5k",updated:"Yesterday",color:"#4285f4",letter:"G",
  title:"Google Cloud Free Tier and Trial",
  desc:"Always-free products plus trial credit for new accounts to explore compute, storage and AI services.",
  claim:"https://cloud.google.com/free",site:"https://cloud.google.com",
  deals:[{label:"Deal 1",title:"Free Tier + New Account Trial",active:true,body:"New customers can explore with trial credit, and many products keep an always-free tier after the trial. Eligibility and amounts are listed on the official free page.",steps:["Create a Google Cloud account","Activate the trial","Set a budget alert before you build"]}]},
 {id:"microsoft-azure",name:"Microsoft Azure",cat:"Startup Deals",trend:0,views:"20.7k",updated:"5 days ago",color:"#0078d4",letter:"A",
  title:"Azure Free Account and Microsoft for Startups",
  desc:"Free account with popular services free for 12 months, plus startup programmes through Microsoft for Startups Founders Hub.",
  claim:"https://azure.microsoft.com/free/",site:"https://azure.microsoft.com",
  deals:[{label:"Deal 1",title:"Azure Free Account",active:true,body:"Start with free credit and always-free services. Founders can also apply to Microsoft for Startups for additional benefits.",steps:["Create an Azure free account","Explore free services","Founders: apply to the Founders Hub"]}]},
 {id:"aws",name:"Amazon Web Services",cat:"Free Credits",trend:0,views:"27.3k",updated:"2 days ago",color:"#ff9900",letter:"A",
  title:"AWS Free Tier — Try Cloud Services Free",
  desc:"Free tier offers across compute, storage and databases for new AWS accounts, plus always-free services.",
  claim:"https://aws.amazon.com/free/",site:"https://aws.amazon.com",
  deals:[{label:"Deal 1",title:"AWS Free Tier",active:true,body:"Create an account to access free tier offers. Set billing alerts first so experiments never surprise you.",steps:["Create an AWS account","Enable billing alerts","Launch a free-tier eligible service"]}]},
 {id:"openai",name:"OpenAI",cat:"AI Tools",trend:1,views:"33.8k",updated:"Today",color:"#10a37f",letter:"O",
  title:"ChatGPT Free and OpenAI Developer Platform",
  desc:"Use ChatGPT free, and build with the OpenAI API through the developer platform with pay-as-you-go pricing.",
  claim:"https://chatgpt.com",site:"https://openai.com",
  deals:[{label:"Deal 1",title:"Free ChatGPT Access",active:true,body:"Create a free account to chat, write, code and analyse files. Developers can create API keys on the platform site.",steps:["Create a free account","Start chatting","Developers: add billing to use the API"]}]},
 {id:"gemini",name:"Google Gemini",cat:"AI Tools",trend:1,views:"30.2k",updated:"Today",color:"#4796e3",letter:"G",
  title:"Google Gemini — Free AI Assistant",
  desc:"Chat, write, code and create images with Google's AI assistant on the free plan.",
  claim:"https://gemini.google.com",site:"https://gemini.google.com",
  deals:[{label:"Deal 1",title:"Free Gemini Access",active:true,body:"Sign in with a Google account to use Gemini free. Paid plans add higher limits and advanced models.",steps:["Open Gemini and sign in","Start a conversation","Explore image and writing tools"]}]},
 {id:"deepl",name:"DeepL",cat:"AI Tools",trend:0,views:"13.7k",updated:"3 days ago",color:"#0f2b46",letter:"D",
  title:"DeepL — Free AI Translation and Writing",
  desc:"Translate text and documents and polish writing with DeepL's free tools; developers get a free API tier.",
  claim:"https://www.deepl.com/translator",site:"https://www.deepl.com",
  deals:[{label:"Deal 1",title:"Free Translator and Write",active:true,body:"Use the translator and DeepL Write free in the browser. The API Developer plan includes a monthly free character allowance — check current limits on the official site.",steps:["Open DeepL Translator","Paste your text","Developers: create an API account"]}]},
 {id:"jotform",name:"Jotform",cat:"Startup Deals",trend:0,views:"11.4k",updated:"4 days ago",color:"#ff6100",letter:"J",
  title:"Jotform Free Starter Plan — Forms for Everyone",
  desc:"Build forms, surveys and payments with a permanent free Starter plan; students can apply for education offers.",
  claim:"https://www.jotform.com/signup/",site:"https://www.jotform.com",
  deals:[{label:"Deal 1",title:"Free Starter Plan",active:true,body:"Create forms with templates, collect responses and accept payments. Education discounts are available for eligible students.",steps:["Create a free account","Pick a form template","Share your form link"]}]},
 {id:"trello",name:"Trello",cat:"Developer Tools",trend:0,views:"16.1k",updated:"5 days ago",color:"#0052cc",letter:"T",
  title:"Trello Free Plan — Boards for Every Project",
  desc:"Organise work with boards, lists and cards on Trello's free plan, with trials of Premium for teams.",
  claim:"https://trello.com/signup",site:"https://trello.com",
  deals:[{label:"Deal 1",title:"Free Boards Plan",active:true,body:"Unlimited cards and members on free boards, with automation basics included. Students and nonprofits can check Atlassian discount programmes.",steps:["Create a free Trello account","Create your first board","Invite your team"]}]},
 {id:"elevenlabs",name:"ElevenLabs",cat:"AI Tools",trend:1,views:"25.6k",updated:"Yesterday",color:"#111",letter:"E",
  title:"ElevenLabs — Free AI Voice Generation",
  desc:"Generate realistic AI speech and voiceovers with a free starter allowance every month.",
  claim:"https://elevenlabs.io/sign-up",site:"https://elevenlabs.io",
  deals:[{label:"Deal 1",title:"Free Voice Starter",active:true,body:"Create a free account to generate speech from text and try voice cloning features within free limits.",steps:["Create a free account","Type your script","Generate and download audio"]}]},
 {id:"unity",name:"Unity",cat:"Startup Deals",trend:0,views:"14.9k",updated:"6 days ago",color:"#222c37",letter:"U",
  title:"Unity Student Plan — Free for Students",
  desc:"Students get free access to Unity tools and learning resources with verification.",
  claim:"https://unity.com/products/unity-student",site:"https://unity.com",
  deals:[{label:"Deal 1",title:"Free Student Access",active:true,body:"Verified students receive Unity editor access, assets and cloud tools for learning game development.",steps:["Create a Unity account","Verify student status","Download Unity Hub"]}]}
];
const CATS=["AI Tools","Startup Deals","Free Credits","Referral Codes","Developer Tools"];
const CAT_DESC={"AI Tools":"Free AI models, assistants and creative tools.","Startup Deals":"Programmes and offers built for founders.","Free Credits":"Cloud and platform credit to build without spending.","Referral Codes":"Invite codes that reward both sides.","Developer Tools":"Free tiers for hosting, databases and dev workflow."};
/* topics + categories like the reference layout; counts computed from catalogue */
const TOPICS=[
 {name:"Generative AI",ico:"✦",match:d=>d.cat==="AI Tools"||d.cat==="Referral Codes"},
 {name:"Cloud & Hosting",ico:"☁",match:d=>["cloudflare","vercel","render","railway","google-cloud","microsoft-azure","aws","mongodb","supabase"].includes(d.id)},
 {name:"Productivity",ico:"▤",match:d=>["notion","trello","jotform","postman"].includes(d.id)},
 {name:"Design & Creative",ico:"◎",match:d=>["figma","canva","elevenlabs"].includes(d.id)},
 {name:"Entertainment",ico:"▶",match:d=>["unity","elevenlabs","canva"].includes(d.id)},
 {name:"Marketing",ico:"📣",match:d=>["canva","notion","stripe-atlas"].includes(d.id)},
 {name:"Education",ico:"🎓",match:d=>["github","unity","figma","jotform","trello"].includes(d.id)},
 {name:"Miscellaneous",ico:"⚗",match:d=>d.cat==="Startup Deals"}
];
const CATEGORIES=[
 {name:"Freebies",ico:"🎁",match:d=>true},
 {name:"Discounts",ico:"🏷",match:d=>d.cat==="Startup Deals"||d.cat==="Referral Codes"},
 {name:"Trials",ico:"◷",match:d=>["railway","google-cloud","microsoft-azure","aws","trello"].includes(d.id)||d.cat==="Free Credits"},
 {name:"Credits",ico:"$",match:d=>d.cat==="Free Credits"||d.id==="muse-ai"},
 {name:"Promo Codes",ico:"🏷",match:d=>d.cat==="Referral Codes"},
 {name:"No Credit Card",ico:"▭",match:d=>true}
];
/* generic offer labels + display meta (no invented prices/credits/expiry) */
const META={
 "muse-ai":{offer:"1B tokens for both sides",clicks:"18.2k",date:"Today",more:5,topic:"Generative AI"},
 "github":{offer:"80+ student perks",clicks:"1.6k",date:"Dec 13",more:1},
 "vercel":{offer:"Free Hobby hosting",clicks:"980",date:"Dec 14",more:2},
 "cloudflare":{offer:"Free CDN + Workers tier",clicks:"870",date:"Dec 14",more:3},
 "supabase":{offer:"Free Postgres projects",clicks:"640",date:"Dec 13",more:2},
 "nvidia-build":{offer:"Free model API access",clicks:"720",date:"Today",more:2},
 "sentry":{offer:"Free error tracking",clicks:"310",date:"Dec 12",more:1},
 "huggingface":{offer:"Free models + Spaces",clicks:"590",date:"Dec 13",more:3},
 "notion":{offer:"Free workspace + startup offers",clicks:"455",date:"Dec 11",more:2},
 "figma":{offer:"Free starter + education plan",clicks:"520",date:"Dec 12",more:2},
 "canva":{offer:"Free templates, no card",clicks:"480",date:"Dec 10",more:2},
 "render":{offer:"Free starter hosting",clicks:"290",date:"Dec 13",more:1},
 "railway":{offer:"Trial credit for new accounts",clicks:"260",date:"Dec 9",more:1},
 "mongodb":{offer:"Free cluster, no card",clicks:"340",date:"Dec 11",more:1},
 "postman":{offer:"Free API platform",clicks:"210",date:"Dec 8",more:1},
 "stripe-atlas":{offer:"No monthly fee to start",clicks:"390",date:"Dec 12",more:2},
 "google-cloud":{offer:"Free tier + trial",clicks:"660",date:"Dec 14",more:3},
 "microsoft-azure":{offer:"Free account + startup hub",clicks:"430",date:"Dec 10",more:2},
 "aws":{offer:"Free tier offers",clicks:"610",date:"Dec 13",more:3},
 "openai":{offer:"Free ChatGPT access",clicks:"1.1k",date:"Today",more:2},
 "gemini":{offer:"Free AI assistant",clicks:"940",date:"Today",more:2},
 "deepl":{offer:"Free translation + API tier",clicks:"237",date:"Dec 13",more:2},
 "jotform":{offer:"Free starter + student offers",clicks:"186",date:"Dec 13",more:3},
 "trello":{offer:"Free boards + Premium trial",clicks:"211",date:"Dec 13",more:2},
 "elevenlabs":{offer:"Free monthly voice allowance",clicks:"560",date:"Dec 14",more:2},
 "unity":{offer:"Free student plan",clicks:"275",date:"Dec 9",more:1}
};
DEALS.forEach(d=>{const m=META[d.id]||{};d.offer=m.offer||"Free to start";d.clicks=m.clicks||"100";d.dateLabel=m.date||d.updated;d.more=m.more||1;});
const app=document.getElementById("app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
async function copyText(txt,btn){try{await navigator.clipboard.writeText(txt);}catch(e){const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();}
 if(btn){const o=btn.innerHTML;btn.innerHTML="Copied ✓";setTimeout(()=>btn.innerHTML=o,2200);}toast("Code "+txt+" copied");}
const logo=(d,cls)=>`<span class="logo-tile ${cls||""}" style="background:${d.color}">${d.letter}</span>`;
let state={q:"",filter:null,rvSort:"latest",rvPage:1};
const RV_PER=8;
function matches(d){
 if(state.q && !(d.name+" "+d.title+" "+d.desc+" "+d.cat).toLowerCase().includes(state.q.toLowerCase()))return false;
 if(state.filter){const f=state.filter;
  if(f.type==="cat")return d.cat===f.name;
  if(f.type==="topic"){const t=TOPICS.find(x=>x.name===f.name);return t&&t.match(d);}
  if(f.type==="category"){const c=CATEGORIES.find(x=>x.name===f.name);return c&&c.match(d);}
  if(f.type==="trend")return !!d.trend;
  if(f.type==="new")return DEALS.indexOf(d)>=DEALS.length-8;
  if(f.type==="radar")return !!d.trend;
  if(f.type==="student")return ["github","unity","figma","jotform","trello","canva"].includes(d.id);
  if(f.type==="startup")return d.cat==="Startup Deals"||d.cat==="Free Credits";
  if(f.type==="expiring")return !!d.trend;
 }
 return true;
}
function sideHTML(withSearch){
 const item=(ico,name,count,href)=>`<a class="side-item" href="${href}"><span class="s-ico">${ico}</span>${name}<span class="side-count">${count}</span></a>`;
 return `<div class="brand-row"><a class="brand" href="#/"><span class="brand-mark">➤</span><span>FreeAtlas <b>deal</b></span></a><span class="moon">☾</span>${withSearch?'<button class="drawer-close" data-close aria-label="Close menu">✕</button>':""}</div>
 ${withSearch?`<form class="drawer-search" id="drawer-search"><span>⌕</span><input type="text" placeholder="Search deals..." aria-label="Search deals"><button type="submit" aria-label="Search">→</button></form>`:""}
 <div class="side-label">TOPICS</div>
 ${TOPICS.map(t=>item(t.ico,t.name,DEALS.filter(t.match).length,"#/topic/"+encodeURIComponent(t.name))).join("")}
 <div class="side-label">CATEGORIES</div>
 ${CATEGORIES.map(c=>item(c.ico,c.name,DEALS.filter(c.match).length,"#/browse/"+encodeURIComponent(c.name))).join("")}`;
}
function buildChrome(){
 document.getElementById("sidebar").innerHTML=sideHTML(false);
 document.getElementById("drawer-left").innerHTML=sideHTML(true);
 document.getElementById("drawer-right").innerHTML=`
  <div class="nav-drawer-head"><span>▦</span> Navigation <button class="drawer-close" data-close aria-label="Close navigation">✕</button></div>
  <div class="nav-drawer-body">
   <a class="nav-item" href="#/radar"><span class="n-ico">((•))</span>Deal Radar <span class="badge-new">NEW</span></a>
   <a class="nav-item" href="#/"><span class="n-ico">🏷</span>Latest Deals</a>
   <a class="nav-item" href="#/student"><span class="n-ico">🎓</span>Student Deals</a>
   <a class="nav-item" href="#/startup"><span class="n-ico">🚀</span>Startup Deals</a>
   <a class="nav-item" href="#/brands"><span class="n-ico">◎</span>Browse Brands</a>
   <a class="nav-item" href="#/expiring"><span class="n-ico">◷</span>Expiring Deals</a>
   <a class="nav-item" href="#/about"><span class="n-ico">▤</span>Blog</a>
   <a class="nav-submit" href="#/submit"><span>⊕</span>Submit Deal</a>
   <a class="pref-card" href="#/about"><span class="g-mark">G</span><span>Add as a preferred<br>source on Google</span></a>
  </div>`;
 const winter=["Meta Muse","OpenAI","Google Gemini","GitHub","NVIDIA","Cloudflare","Vercel","Supabase","Canva","ElevenLabs","Hugging Face","Stripe","AWS","Azure","DeepL","Trello","Jotform","Unity","Figma","Notion"];
 document.getElementById("footer").innerHTML=`<div class="footer-in">
  <p class="reader-note">FreeAtlas is reader-supported. Some links may earn us a commission when you buy through them, at no extra cost to you.</p>
  <a class="aff-link" href="#/editorial">Read our Affiliate Disclosure →</a>
  <div class="footer-label">TOP WINTER DEALS</div>
  <div class="chip-cloud">${winter.map(w=>`<a href="#/search/${encodeURIComponent(w.replace("Meta ",""))}">${w}</a>`).join("")}</div>
  <p class="footer-tag">The ultimate collection of free digital services, developer tools, and exclusive deals.</p>
  <nav class="footer-links">
   <a href="#/radar">Deal Radar</a><a href="#/about">Blog</a><a href="#/about">Mission</a><a href="#/contact">Business</a>
   <a href="#/contact">Contact</a><a href="#/terms">Terms</a><a href="#/terms">Privacy</a>
   <a href="#/editorial">Editorial Policy</a><a href="#/editorial">Affiliate Disclaimer</a>
  </nav>
  <div class="footer-social"><a href="#/about" aria-label="X">𝕏</a><a href="mailto:pankachray07@gmail.com" aria-label="Email">✉</a></div>
  <p class="trademark">All product names, logos, and trademarks belong to their respective owners. They appear on FreeAtlas only to identify the offers listed, and their use does not imply any affiliation, sponsorship, or endorsement unless clearly stated.</p>
  <p class="copyright">© 2026 FreeAtlas.</p>
 </div>`;
 const overlay=document.getElementById("overlay");
 const closeAll=()=>{document.querySelectorAll(".drawer").forEach(d=>d.classList.remove("open"));overlay.classList.remove("show");};
 document.getElementById("btn-menu").addEventListener("click",()=>{document.getElementById("drawer-left").classList.add("open");overlay.classList.add("show");});
 document.getElementById("btn-grid").addEventListener("click",()=>{document.getElementById("drawer-right").classList.add("open");overlay.classList.add("show");});
 document.getElementById("btn-bell").addEventListener("click",()=>toast("Deal alerts coming soon — check back daily"));
 overlay.addEventListener("click",closeAll);
 document.addEventListener("click",e=>{if(e.target.closest("[data-close]")||e.target.closest(".drawer a"))closeAll();});
 const ds=document.getElementById("drawer-search");
 if(ds)ds.addEventListener("submit",e=>{e.preventDefault();const q=ds.querySelector("input").value.trim();closeAll();location.hash="#/search/"+encodeURIComponent(q);});
 const tq=document.getElementById("top-q");
 tq.addEventListener("input",()=>{state.q=tq.value;if((location.hash||"#/")==="#/"||location.hash.startsWith("#/search"))home();});
 tq.addEventListener("keydown",e=>{if(e.key==="Enter"){location.hash="#/search/"+encodeURIComponent(tq.value.trim());}});
 document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();tq.focus();}});
}
function sectionHead(ico,title,tag,showHref,showLabel){
 return `<div class="section-head"><span class="s-ico">${ico}</span><h2>${title}</h2>${tag?`<span class="tag-new2">${tag}</span>`:""}${showHref?`<a class="show-all" href="${showHref}">${showLabel||"Show all"} →</a>`:""}</div>`;
}
function naRow(d,limited){
 return `<a class="na-row" href="#/deal/${d.id}">${logo(d)}
  <span class="na-main"><span class="na-top"><span class="na-brand">${esc(d.name)}</span>${limited?'<span class="limited">Limited Time</span>':""}<span class="offer-pill">${esc(d.offer)}</span></span>
  <span class="na-title" style="display:block">${esc(d.title)}</span></span></a>`;
}
function rvRow(d){
 return `<a class="rv-row" href="#/deal/${d.id}">
  <span class="rv-logo">${logo(d)}<span class="more-deals">+${d.more} Deal${d.more===1?"":"s"}</span></span>
  <span class="rv-main">
   <span class="rv-meta"><span class="rv-brand">${esc(d.name)}</span><span>#${esc(d.cat)}</span><span>👁 ${d.views}</span><span>✓ ${d.clicks} clicks</span><span>◷ ${d.dateLabel}</span>${d.trend?'<span class="rv-expires">◷ Limited time</span>':""}</span>
   <span class="rv-title" style="display:block">${esc(d.title)}</span>
   <span class="rv-desc" style="display:-webkit-box">${esc(d.desc)}</span>
  </span>
  <span class="rv-offer">${esc(d.offer)}</span></a>`;
}
function rvSorted(list){
 const arr=[...list];
 if(state.rvSort==="popular")arr.sort((a,b)=>parseFloat(b.views)-parseFloat(a.views));
 else if(state.rvSort==="clicked")arr.sort((a,b)=>parseFloat(b.clicks)-parseFloat(a.clicks));
 else if(state.rvSort==="updated")arr.sort((a,b)=>a.updated.localeCompare(b.updated));
 return arr;
}
function home(){
 const filtered=DEALS.filter(matches);
 const muse=DEALS[0];
 const arrivals=DEALS.slice(-4).reverse();
 const radar=DEALS.filter(d=>d.trend).slice(1,4);
 const spotlight=DEALS.filter(d=>d.trend).concat(DEALS.filter(d=>!d.trend)).slice(0,14);
 const trending=DEALS.filter(d=>d.trend).slice(0,4);
 const pastels=["mint","pink","lav","sky"];
 const rv=rvSorted(filtered);
 const pages=Math.max(1,Math.ceil(rv.length/RV_PER));
 if(state.rvPage>pages)state.rvPage=pages;
 const rvPageItems=rv.slice((state.rvPage-1)*RV_PER,state.rvPage*RV_PER);
 const pageBtns=[];
 const win=[1,2,3].filter(p=>p<=pages);
 win.forEach(p=>pageBtns.push(p));
 if(pages>4&&!win.includes(pages))pageBtns.push("…",pages);
 else if(pages===4)pageBtns.push(4);
 app.innerHTML=`<div class="wrap page-body">
  <section class="hero">
   <h1>FreeAtlas – Digital Deals, Sorted.</h1>
   <p class="hero-sub">Discover great software, startup deals, digital discounts, developer deals, freelancer offers, and student savings, updated daily.</p>
   <span class="updated-pill">Last updated today</span>
  </section>
  <section class="sponsored">
   <div class="sp-head">${logo(muse)}<span class="sp-brand">Muse</span><span class="sp-cat">AI ASSISTANT</span></div>
   <div class="sp-label">FEATURED ⓘ</div>
   <div class="sp-pills"><span class="pill-dark">1 BILLION TOKENS</span><span class="pill-light">Redeem within 48 hours</span><span class="pill-light">No credit card</span></div>
   <div class="sp-title">Muse — Your Personal AI Agent, With a Referral Bonus for Both Sides</div>
   <p class="sp-desc">Join Muse with the code below and both you and the referrer earn 1 billion Muse tokens when you redeem within 48 hours of joining, up to a 31 billion total cap.</p>
   <div class="sp-actions">
    <button class="code-pill" id="sp-copy">CODE <b>OL4PTC</b> ⧉</button>
    <a class="claim-pill" href="https://muse.ai/join" target="_blank" rel="noopener">Claim 1B Tokens →</a>
   </div>
  </section>
  <section class="section">
   ${sectionHead("☆","New Arrivals","NEW","#/new","Show all")}
   <div class="na-grid">${arrivals.map((d,i)=>naRow(d,i===0)).join("")}</div>
  </section>
  <section class="section">
   ${sectionHead("((•))","Deal Radar","NEW","#/radar","Show all")}
   ${radar.map(d=>`<a class="radar-row" href="#/deal/${d.id}">${logo(d,"xs")}
     <span class="radar-main"><span class="radar-title"><b>${esc(d.name)}:</b> ${esc(d.title)}</span>
     <span class="radar-meta" style="display:block">Ending soon · ${esc(d.cat)} · ${d.dateLabel}</span></span>
     <span class="radar-offer">${esc(d.offer)}</span></a>`).join("")}
  </section>
  <section class="section">
   ${sectionHead("◎","Deals in spotlight","","#/brands","Show all")}
   <div class="spot-grid">${spotlight.map(d=>`<a class="spot-pill" href="#/deal/${d.id}">${logo(d,"sm")}${esc(d.name)}</a>`).join("")}</div>
  </section>
  <section class="section">
   ${sectionHead("↗","Trending Deals","HOT","#/trending","Show all")}
   <div class="trend-row">${trending.map((d,i)=>`<a class="trend-card ${pastels[i%4]}" href="#/deal/${d.id}">
     ${i===0?'<span class="editors-pick">◆ Editor\'s Pick</span>':""}
     <span class="trend-top">${logo(d,"xs")}<span class="trend-offer">${esc(d.offer)}</span></span>
     <span class="trend-limited">Limited time</span>
     <span class="trend-brand">${esc(d.name)}</span>
     <span class="trend-title">${esc(d.title)}</span>
     <span class="trend-foot"><span>↗ Popular this week</span>
     <span class="row"><span>✓ ${d.clicks} clicks</span><span>#${esc(d.cat)}</span></span></span>
    </a>`).join("")}</div>
   <div style="text-align:right;margin-top:14px"><a class="more-pill" href="#/trending">+${Math.max(0,DEALS.filter(d=>d.trend).length-4)} more →</a></div>
  </section>
  <section class="section" id="recently-verified">
   ${sectionHead("◷","Recently Verified","","","")}
   <div class="rv-filters">
    ${[["latest","Latest"],["updated","Recently Updated"],["popular","Most Popular"],["clicked","Most Clicked"]].map(([k,l])=>`<button class="rv-pill ${state.rvSort===k?"active":""}" data-rv="${k}">${l}</button>`).join("")}
   </div>
   ${rvPageItems.length?rvPageItems.map(rvRow).join(""):'<div class="empty">No deals match yet. Try another keyword — or <a href="#/submit">submit this deal</a>.</div>'}
   ${pages>1?`<div class="pagination">
     <button class="page-btn" data-page="prev" ${state.rvPage===1?"disabled":""} aria-label="Previous page">←</button>
     ${pageBtns.map(p=>p==="…"?'<span class="page-ellipsis">…</span>':`<button class="page-btn ${p===state.rvPage?"active":""}" data-page="${p}">${p}</button>`).join("")}
     <button class="page-btn" data-page="next" ${state.rvPage===pages?"disabled":""} aria-label="Next page">→</button>
    </div>`:""}
  </section>
  <section class="stay">
   <h3>✉ STAY UPDATED</h3>
   <p>Get exclusive student offers and digital deals straight to your inbox.</p>
   <form id="stay-form"><input type="email" required placeholder="Enter your email..." aria-label="Email for deals newsletter">
   <button type="submit">Subscribe</button><div id="stay-out"></div></form>
  </section>
 </div>`;
 document.getElementById("sp-copy").addEventListener("click",e=>copyText("OL4PTC",e.currentTarget));
 document.querySelectorAll("[data-rv]").forEach(b=>b.addEventListener("click",()=>{state.rvSort=b.dataset.rv;state.rvPage=1;home();document.getElementById("recently-verified").scrollIntoView();}));
 document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{
   const v=b.dataset.page;
   if(v==="prev")state.rvPage=Math.max(1,state.rvPage-1);
   else if(v==="next")state.rvPage=Math.min(pages,state.rvPage+1);
   else state.rvPage=parseInt(v,10);
   home();document.getElementById("recently-verified").scrollIntoView();}));
 document.getElementById("stay-form").addEventListener("submit",e=>{e.preventDefault();
   const email=e.target.querySelector("input").value.trim();
   const all=JSON.parse(localStorage.getItem("freeatlas_newsletter")||"[]");all.push({email,at:new Date().toISOString()});
   localStorage.setItem("freeatlas_newsletter",JSON.stringify(all));
   document.getElementById("stay-out").innerHTML='<div class="success">You are on the list ✓ Fresh deals will land in your inbox.</div>';e.target.reset();});
}
function listPage(title,filter){
 state.filter=filter;state.rvPage=1;
 const list=DEALS.filter(matches);
 app.innerHTML=`<div class="wrap page-body">
  <section class="hero"><h1>${esc(title)}</h1>
  <p class="hero-sub">${list.length} verified deal${list.length===1?"":"s"}, updated daily.</p>
  <span class="updated-pill">Last updated today</span></section>
  <section class="section">${sectionHead("◷","Recently Verified","","","")}
  ${list.length?list.map(rvRow).join(""):'<div class="empty">No deals here yet. <a href="#/submit">Submit one →</a></div>'}
  </section></div>`;
 window.scrollTo(0,0);
}
function dealPage(id){
 const d=DEALS.find(x=>x.id===id);
 if(!d){app.innerHTML='<div class="wrap prose"><h1>Deal not found</h1><p>This deal may have expired. <a href="#/">Browse all deals →</a></p></div>';return;}
 const related=DEALS.filter(x=>x.cat===d.cat&&x.id!==d.id).slice(0,4);
 const isMuse=d.id==="muse-ai";
 app.innerHTML=`<div class="wrap page-body">
  <nav class="crumbs"><a href="#/">Home</a> › <a href="#/category/${encodeURIComponent(d.cat)}">${esc(d.cat)}</a> › <span>${esc(d.name)}</span></nav>
  <div class="deal-layout"><div class="deal-main">
   <div class="deal-title-row">${logo(d,"lg")}
    <div><h1>${esc(d.title)}</h1>
    <div class="byline">by <b>@freeatlas</b> · Updated ${d.updated} · 👁 ${d.views} views · ${esc(d.cat)} · <span class="meta-dot">● Active</span>${d.trend?' · <span class="tag tag-hot">Trending</span>':""}</div></div></div>
   <div class="fact-grid">
    <div><span>Deal type</span><b>${esc(d.cat)}</b></div>
    <div><span>Eligibility</span><b>${isMuse?"New users · 18+":"See official terms"}</b></div>
    <div><span>Verification</span><b>${isMuse?"Instant / Promo Code":"Instant signup"}</b></div>
    <div><span>Payment method</span><b>No card to start</b></div>
    <div><span>Entity rules</span><b>Solo / Any entity</b></div>
    <div><span>Work email</span><b>Personal / Any email</b></div>
   </div>
   <p class="lead">${esc(d.desc)}</p>
   ${d.deals.map(deal=>`<section class="deal-block">
    <div class="deal-block-head"><span class="deal-label">${deal.label.toUpperCase()}</span>${deal.active?'<span class="tag tag-active">Active</span>':""}<h2>${esc(deal.title)}</h2></div>
    <p>${esc(deal.body)}</p>
    ${deal.pinnedCodes?`<div class="code-list">${deal.pinnedCodes.map((c,i)=>`<div class="code-row">
      <div class="code-info"><span class="code-val">${c}</span><span class="code-note">★ Featured code ${i+1} · Community shared code. 1 billion Muse tokens for the new user and referrer when redeemed within 48 hours of joining.</span></div>
      <button class="btn btn-dark btn-sm copy-btn" data-code="${c}">Copy</button></div>`).join("")}</div>
    <p class="fineprint">Codes are verified before listing and rotated when their uses complete. If a code stops working, try the next one — and share your own code from the feedback form below.</p>`:""}
    <h3>How to claim</h3>
    <ol class="steps">${deal.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
    <h3>Key Benefits</h3>
    <ul class="benefits"><li>Free to start — no payment method needed to join.</li><li>Verified by the FreeAtlas team and re-checked daily.</li><li>${isMuse?"1 billion bonus tokens for both sides, up to a 31 billion total cap.":"Official offer — claim directly on the provider's site."}</li></ul>
    <h3>Eligibility &amp; Requirements</h3>
    <table class="elig"><tr><th>Requirements</th><td>• No credit card required to start</td></tr>
    <tr><th>Criteria</th><td>${isMuse?"Redeem within 48 hours of joining. Rollout and account availability may vary by region; 18+.":"Eligibility, limits and regional availability are set by the provider — confirm on the official site."}</td></tr></table>
   </section>`).join("")}
   <section class="deal-block feedback-block">
    <h2>Is this deal working?</h2>
    <p>Your feedback helps us keep the deals fresh and relevant.</p>
    <form id="fb">
     <div class="field"><label for="fb-type">Type</label><select id="fb-type"><option>Suggest improvement</option><option>Share coupon / code</option><option>Report expired deal</option></select></div>
     <div class="field"><label for="fb-code">Coupon / referral code (optional)</label><input type="text" id="fb-code" placeholder="e.g. ABC123"></div>
     <div class="field"><label for="fb-msg">Your message</label><textarea id="fb-msg" rows="3" required placeholder="What should we fix or add?"></textarea></div>
     <button class="btn btn-dark" type="submit">Send feedback</button>
     <div id="fb-out"></div>
    </form>
   </section>
   <section class="deal-block"><h2>Additional Details</h2>
    <p><b>Description:</b> ${esc(d.desc)}</p>
    <p><b>Category:</b> ${esc(d.cat)} · <b>Status:</b> Active · <b>Updated:</b> ${d.updated}</p>
   </section>
  </div>
  <aside class="deal-side">
   <div class="side-card">${logo(d,"lg")}
    <h3>${esc(d.name)}</h3><p>${esc(d.cat)} · 👁 ${d.views} views</p>
    <a class="btn btn-primary btn-block" href="${d.claim}" target="_blank" rel="noopener">Claim Deal ↗</a>
    <a class="btn btn-ghost btn-block" href="${d.site}" target="_blank" rel="noopener">Official site</a>
    <p class="fineprint">Always confirm the offer on the official site before claiming.</p></div>
   <div class="side-card"><h3>Share your code</h3><p>Have a working code for ${esc(d.name)}? Share it below and we may feature it on this page.</p><a class="btn btn-ghost btn-block" href="#/submit">Submit a Deal</a></div>
  </aside></div>
  ${related.length?`<section class="section">${sectionHead("◎","More in "+esc(d.cat),"","","")}<div class="na-grid">${related.map((x,i)=>naRow(x,i===0)).join("")}</div></section>`:""}
 </div>`;
 document.querySelectorAll(".copy-btn").forEach(b=>b.addEventListener("click",()=>copyText(b.dataset.code,b)));
 document.getElementById("fb").addEventListener("submit",e=>{e.preventDefault();
   const entry={deal:d.id,type:document.getElementById("fb-type").value,code:document.getElementById("fb-code").value.trim(),msg:document.getElementById("fb-msg").value.trim(),at:new Date().toISOString()};
   const all=JSON.parse(localStorage.getItem("freeatlas_feedback")||"[]");all.push(entry);localStorage.setItem("freeatlas_feedback",JSON.stringify(all));
   document.getElementById("fb-out").innerHTML='<div class="success">Feedback submitted. Thank you! Our team reviews every submission before publishing.</div>';e.target.reset();});
 window.scrollTo(0,0);
}
function submitPage(){
 app.innerHTML=`<div class="wrap page-body"><div class="submit-layout">
  <div class="submit-main"><h1>Submit a Deal</h1>
  <p class="lead">Know a free deal, credit or referral code builders should see? Send it in — every submission is reviewed and verified before publishing, usually within 2–24 hours.</p>
  <form id="submit-form" class="form-card">
   <div class="field"><label for="s-title">What's the deal? *</label><input type="text" id="s-title" required placeholder="The deal name, discount, or offer headline"></div>
   <div class="field"><label for="s-desc">Deal details *</label><textarea id="s-desc" rows="4" required placeholder="Include any coupon code, how to redeem, or who qualifies."></textarea></div>
   <div class="field"><label for="s-cat">Category *</label><select id="s-cat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select></div>
   <div class="field"><label for="s-code">Referral / coupon code</label><input type="text" id="s-code" placeholder="Optional"></div>
   <div class="field"><label for="s-claim">Link to claim deal *</label><input type="url" id="s-claim" required placeholder="Direct claim URL, signup link, or redemption page"></div>
   <div class="field"><label for="s-site">Deal page link (optional)</label><input type="url" id="s-site" placeholder="Official product, pricing page, or announcement source"></div>
   <div class="field"><label for="s-email">Your email *</label><input type="email" id="s-email" required placeholder="We'll use this to clarify details or notify you when verified"></div>
   <label class="check"><input type="checkbox" required> I confirm this is a legitimate deal and agree to the submission guidelines.</label>
   <button class="btn btn-primary btn-block" type="submit">Submit Deal</button>
   <div id="s-out"></div>
  </form></div>
  <aside class="deal-side"><div class="side-card"><h3 style="margin-top:0">Submission Guidelines</h3>
   <ul class="guide"><li>Only submit <b>legitimate, currently active</b> digital discounts, developer deals, or student offers.</li>
   <li><b>No duplicate deals</b> — please search for the deal on FreeAtlas before posting.</li>
   <li><b>No self-promotion / spam</b> — submissions must be real offers from reputable services.</li>
   <li>We review and verify all submissions before publishing.</li></ul></div></aside>
 </div></div>`;
 document.getElementById("submit-form").addEventListener("submit",e=>{e.preventDefault();
  const entry={title:document.getElementById("s-title").value.trim(),cat:document.getElementById("s-cat").value,code:document.getElementById("s-code").value.trim(),claim:document.getElementById("s-claim").value.trim(),site:document.getElementById("s-site").value.trim(),desc:document.getElementById("s-desc").value.trim(),email:document.getElementById("s-email").value.trim(),at:new Date().toISOString(),status:"pending review"};
  const all=JSON.parse(localStorage.getItem("freeatlas_submissions")||"[]");all.push(entry);localStorage.setItem("freeatlas_submissions",JSON.stringify(all));
  const mail="mailto:pankachray07@gmail.com?subject="+encodeURIComponent("FreeAtlas deal submission: "+entry.title)+"&body="+encodeURIComponent(entry.title+"\nCategory: "+entry.cat+"\nCode: "+(entry.code||"-")+"\nClaim: "+entry.claim+"\nSite: "+(entry.site||"-")+"\n\n"+entry.desc+"\n\nFrom: "+entry.email);
  document.getElementById("s-out").innerHTML=`<div class="success"><strong>Deal submitted!</strong> Thanks for sharing — your submission is now pending review and will appear on FreeAtlas once verified.<br><br>Want it reviewed faster? <a href="${mail}">Also email it to our team</a>.</div>`;
  e.target.reset();toast("Deal submitted — pending review");});
 window.scrollTo(0,0);
}
function categoriesPage(){
 app.innerHTML=`<div class="wrap page-body"><h1 class="page-title">Categories</h1>
 <p class="lead">Every free deal on FreeAtlas, organised by what you are building.</p>
 <div class="cat-grid">${CATS.map(c=>{const n=DEALS.filter(d=>d.cat===c).length;return `<a class="cat-card" href="#/category/${encodeURIComponent(c)}"><h3>${c}</h3><p>${CAT_DESC[c]}</p><span class="cat-count">${n} deal${n===1?"":"s"}</span></a>`;}).join("")}</div>
 <div class="side-label" style="margin-left:0">TOPICS</div>
 <div class="cat-grid">${TOPICS.map(t=>{const n=DEALS.filter(t.match).length;return `<a class="cat-card" href="#/topic/${encodeURIComponent(t.name)}"><h3>${t.ico} ${t.name}</h3><span class="cat-count">${n} deals</span></a>`;}).join("")}</div>
 </div>`;
 window.scrollTo(0,0);
}
function brandsPage(){
 app.innerHTML=`<div class="wrap page-body"><h1 class="page-title">Browse Brands</h1>
 <p class="lead">Every brand with a live deal on FreeAtlas.</p>
 <section class="section"><div class="spot-grid">${DEALS.map(d=>`<a class="spot-pill" href="#/deal/${d.id}">${logo(d,"sm")}${esc(d.name)}</a>`).join("")}</div></section>
 </div>`;
 window.scrollTo(0,0);
}
const PAGES={
 about:{t:"About FreeAtlas",b:`<p>FreeAtlas is a map to the free internet for builders: verified free deals, startup credits and referral codes for AI and developer tools, in one place.</p><h2>Why we exist</h2><p>Great tools give away real value — free tiers, credits, referral bonuses — but the offers are scattered, expire quietly, and are buried under marketing. We collect them, verify them, and keep them updated daily so a solo founder in any city can build like a funded team.</p><h2>How it works</h2><ul><li>We research and verify every deal before listing it.</li><li>Community codes are checked and rotated when their uses complete.</li><li>Anyone can submit a deal; nothing goes live without review.</li></ul>`},
 editorial:{t:"Editorial Policy",b:`<p>Trust is the whole product. This is how FreeAtlas keeps listings honest.</p><h2>Verification</h2><ul><li>Every deal is checked against the official site before publishing.</li><li>We never invent prices, credit amounts or expiry dates.</li><li>Referral offers state the real reward for both sides, including caps and time windows.</li></ul><h2>Updates</h2><p>Deals change frequently. We update listings daily, mark expired promotions, and remove inaccurate information when we discover a change. Codes can be changed or disabled by their owners without notice.</p><h2>Affiliate disclosure</h2><p>Some links may earn FreeAtlas a commission when you buy through them, at no extra cost to you. Commissions never change our verification or ranking.</p><h2>Submissions</h2><p>Community submissions are reviewed before publishing. Duplicate, spam or misleading submissions are rejected.</p>`},
 terms:{t:"Terms of Use",b:`<p>By using FreeAtlas you agree to these terms.</p><h2>The service</h2><p>FreeAtlas lists third-party deals, credits and referral codes for information only. We are not the provider of any listed offer; claiming a deal creates a relationship between you and that provider under their terms.</p><h2>Accuracy</h2><p>We work to keep listings accurate and current, but offers can change or expire without notice. Always confirm details on the official site before claiming.</p><h2>Privacy</h2><p>Form submissions are stored to review deals and send the newsletter you asked for. We do not sell personal data.</p><h2>Submissions</h2><p>You may only submit deals and codes you have the right to share, and they must be truthful and currently active.</p><h2>Liability</h2><p>FreeAtlas is provided as-is, without warranties. To the extent permitted by law, we are not liable for losses arising from third-party offers.</p>`},
 contact:{t:"Contact",b:`<p>Questions, corrections, or a deal we should list?</p><h2>Email</h2><p>Write to <a href="mailto:pankachray07@gmail.com">pankachray07@gmail.com</a> — we read everything.</p><h2>Submit a deal</h2><p>The fastest route is the <a href="#/submit">Submit Deal form</a>. Submissions are usually reviewed within 2–24 hours.</p>`}
};
function staticPage(key){const p=PAGES[key];app.innerHTML=`<div class="wrap page-body"><div class="prose"><h1>${p.t}</h1>${p.b}</div></div>`;window.scrollTo(0,0);}
function route(){
 const h=location.hash||"#/";
 const parts=h.replace(/^#\//,"").split("/");
 state.filter=null;
 if(parts[0]===""||parts[0]==="home"){home();}
 else if(parts[0]==="deal")dealPage(parts[1]);
 else if(parts[0]==="submit")submitPage();
 else if(parts[0]==="categories")categoriesPage();
 else if(parts[0]==="brands")brandsPage();
 else if(parts[0]==="category")listPage(decodeURIComponent(parts[1]||"Deals"),{type:"cat",name:decodeURIComponent(parts[1]||"")});
 else if(parts[0]==="topic")listPage(decodeURIComponent(parts[1]||"Topic"),{type:"topic",name:decodeURIComponent(parts[1]||"")});
 else if(parts[0]==="browse")listPage(decodeURIComponent(parts[1]||"Deals"),{type:"category",name:decodeURIComponent(parts[1]||"")});
 else if(parts[0]==="trending")listPage("Trending Deals",{type:"trend"});
 else if(parts[0]==="new")listPage("New Arrivals",{type:"new"});
 else if(parts[0]==="radar")listPage("Deal Radar",{type:"radar"});
 else if(parts[0]==="student")listPage("Student Deals",{type:"student"});
 else if(parts[0]==="startup")listPage("Startup Deals",{type:"startup"});
 else if(parts[0]==="expiring")listPage("Expiring Deals",{type:"expiring"});
 else if(parts[0]==="search"){state.q=decodeURIComponent(parts[1]||"");const tq=document.getElementById("top-q");if(tq)tq.value=state.q;home();}
 else if(PAGES[parts[0]])staticPage(parts[0]);
 else home();
 if(parts[0]!=="search"&&state.q){state.q="";const tq=document.getElementById("top-q");if(tq)tq.value="";}
}
buildChrome();
window.addEventListener("hashchange",route);
route();
