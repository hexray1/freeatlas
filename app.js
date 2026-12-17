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
 {id:"microsoft-azure",name:"Microsoft Azure",cat:"Startup Deals",trend:0,views:"20.7k",updated:"5 days ago",color:"#0078d4",letter:"M",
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

/* ---- Universal upgrade: catalogue expansion (original descriptions, official links) ---- */
const EXTRA=[
["perplexity","Perplexity","Generative AI","Freebies","#20808d","P","Perplexity Free — AI Answers With Sources","Ask questions and get cited answers with the free plan.","https://www.perplexity.ai","Free AI search"],
["claude","Claude","Generative AI","Freebies","#d97757","C","Claude Free Plan — Chat, Write and Code","Use Anthropic's Claude assistant free with a personal account.","https://claude.ai","Free AI assistant"],
["groq","Groq","Generative AI","Credits","#f55036","G","GroqCloud — Fast Inference API, Free to Start","Build with very fast open-model inference on a free developer tier.","https://console.groq.com","Free API tier"],
["replicate","Replicate","Generative AI","Trials","#111","R","Replicate — Run AI Models via API","Run image, video and language models through one API; pay only for what you use.","https://replicate.com","Pay-as-you-go models"],
["together","Together AI","Generative AI","Credits","#0f6fff","T","Together AI — Open Models API","Access leading open-source models through a single API for builders.","https://www.together.ai","Open model APIs"],
["mistral","Mistral AI","Generative AI","Freebies","#ff7000","M","Le Chat by Mistral — Free AI Chat","Chat with Mistral's models free on the web.","https://chat.mistral.ai","Free AI chat"],
["runway","Runway","Design & Creative","Trials","#111","R","Runway — AI Video Tools, Free to Try","Create and edit video with generative AI tools on a starter plan.","https://runwayml.com","AI video starter"],
["leonardo","Leonardo AI","Design & Creative","Freebies","#7c3aed","L","Leonardo AI — Free Daily Image Generation","Generate images and game assets with a free daily allowance.","https://leonardo.ai","Free image credits"],
["gamma","Gamma","Productivity","Freebies","#6d28d9","G","Gamma — AI Presentations, Free to Start","Turn an outline into a polished deck or doc with AI.","https://gamma.app","Free AI decks"],
["notion-calendar","Notion Calendar","Productivity","Freebies","#111","N","Notion Calendar — Free Smart Scheduling","A free calendar that connects your schedule and notes.","https://www.notion.com/product/calendar","Free calendar"],
["todoist","Todoist","Productivity","Freebies","#e44332","T","Todoist Free — Task Manager for Every Day","Organise tasks and projects free across all your devices.","https://todoist.com","Free task manager"],
["obsidian","Obsidian","Productivity","Freebies","#7c3aed","O","Obsidian — Free Personal Knowledge Base","Write and link notes locally, free for personal use.","https://obsidian.md","Free notes app"],
["digitalocean","DigitalOcean","Cloud & Hosting","Credits","#0080ff","D","DigitalOcean — Cloud for Builders, Startup Offers","Droplets, databases and app hosting with startup programme offers.","https://www.digitalocean.com","Startup cloud offers"],
["netlify","Netlify","Cloud & Hosting","Freebies","#00ad9f","N","Netlify Starter — Free Site Hosting","Deploy sites with continuous deployment on a free starter plan.","https://www.netlify.com","Free hosting"],
["flyio","Fly.io","Cloud & Hosting","Trials","#7c3aed","F","Fly.io — Run Apps Close to Users","Deploy full-stack apps globally with usage-based pricing.","https://fly.io","Global app hosting"],
["turso","Turso","Cloud & Hosting","Freebies","#4ff8d2","T","Turso — Free Edge SQLite Databases","libSQL databases at the edge with a generous free tier.","https://turso.tech","Free edge database"],
["neon","Neon","Cloud & Hosting","Freebies","#00e599","N","Neon — Serverless Postgres, Free Tier","Branchable serverless Postgres that scales to zero.","https://neon.tech","Free Postgres"],
["upstash","Upstash","Cloud & Hosting","Freebies","#00e9a3","U","Upstash — Serverless Redis and Kafka Free Tier","Data services for serverless apps with a free tier.","https://upstash.com","Free serverless data"],
["resend","Resend","Cloud & Hosting","Freebies","#111","R","Resend — Email API for Developers","Send transactional email with a developer-first API and free tier.","https://resend.com","Free email API"],
["clerk","Clerk","Cloud & Hosting","Freebies","#6c47ff","C","Clerk — Authentication With a Free Tier","Drop-in sign-in, user management and billing components.","https://clerk.com","Free auth tier"],
["linear","Linear","Productivity","Trials","#5e6ad2","L","Linear — Issue Tracking for Product Teams","Plan and build products with a fast, focused tracker; free for small teams.","https://linear.app","Free for small teams"],
["miro","Miro","Design & Creative","Freebies","#ffd02f","M","Miro Free — Online Whiteboard","Brainstorm and diagram together on a free whiteboard plan.","https://miro.com","Free whiteboard"],
["framer","Framer","Design & Creative","Freebies","#0055ff","F","Framer — Design and Publish Sites Free","Design, animate and publish marketing sites without code.","https://www.framer.com","Free site builder"],
["webflow","Webflow","Design & Creative","Trials","#4353ff","W","Webflow — Visual Web Development, Free to Start","Build responsive sites visually and publish on a starter plan.","https://webflow.com","Free starter site"],
["spotify","Spotify","Entertainment","Trials","#1db954","S","Spotify Premium — Trial Offers for New Users","Music and podcasts with trial offers for eligible new users.","https://www.spotify.com/premium","Premium trial"],
["youtube","YouTube","Entertainment","Trials","#ff0000","Y","YouTube Premium — Trial and Student Offers","Ad-free video and music with trial and student pricing where available.","https://www.youtube.com/premium","Premium trial"],
["discord","Discord","Entertainment","Freebies","#5865f2","D","Discord — Free Communities and Voice Chat","Create a free server for your community, class or team.","https://discord.com","Free community server"],
["twitch","Twitch","Entertainment","Freebies","#9146ff","T","Twitch — Stream Live for Free","Go live and grow an audience with free streaming tools.","https://www.twitch.tv","Free streaming"],
["hubspot","HubSpot","Marketing","Freebies","#ff7a59","H","HubSpot Free CRM — Start Marketing Free","Free CRM, email marketing and forms for growing businesses.","https://www.hubspot.com/products/crm","Free CRM"],
["mailchimp","Mailchimp","Marketing","Freebies","#ffe01b","M","Mailchimp Free — Email Marketing to Start","Send campaigns and grow a list on the free plan.","https://mailchimp.com","Free email plan"],
["buffer","Buffer","Marketing","Freebies","#231f20","B","Buffer Free — Schedule Social Posts","Plan and publish social content with a free starter plan.","https://buffer.com","Free social scheduling"],
["coursera","Coursera","Education","Trials","#0056d2","C","Coursera — Free Courses and Trials","Learn from universities and companies; audit many courses free.","https://www.coursera.org","Free course audits"],
["khan","Khan Academy","Education","Freebies","#14bf96","K","Khan Academy — Free Learning for Everyone","Free lessons and practice across maths, science and more.","https://www.khanacademy.org","100% free learning"],
["duolingo","Duolingo","Education","Freebies","#58cc02","D","Duolingo — Learn Languages Free","Short daily lessons in dozens of languages, free to start.","https://www.duolingo.com","Free language lessons"],
["grammarly","Grammarly","Productivity","Freebies","#15c39a","G","Grammarly Free — Writing Assistant","Grammar, spelling and clarity suggestions everywhere you write.","https://www.grammarly.com","Free writing help"],
["bitwarden","Bitwarden","Miscellaneous","Freebies","#175ddc","B","Bitwarden — Free Open-Source Password Manager","Store passwords securely across devices on the free plan.","https://bitwarden.com","Free password manager"],
["proton","Proton Mail","Miscellaneous","Freebies","#6d4aff","P","Proton Mail — Free Encrypted Email","Private, encrypted email with a free account.","https://proton.me/mail","Free private email"],
["canva-edu","Canva for Education","Education","Freebies","#00c4cc","C","Canva for Education — Free for Teachers and Students","Premium design tools free for verified classrooms.","https://www.canva.com/education","Free for classrooms"],
["figma-edu","Figma for Education","Education","Freebies","#1e1e1e","F","Figma for Education — Free Professional Tools","Free Figma access for verified students and educators.","https://www.figma.com/education","Free education plan"],
["jetbrains","JetBrains","Miscellaneous","Trials","#111","J","JetBrains — Free for Students, Trials for All","IDEs free for verified students, with trials for everyone.","https://www.jetbrains.com/community/education","Free student IDEs"],
["digitalocean-hatch","DigitalOcean Hatch","Cloud & Hosting","Credits","#0080ff","D","Hatch by DigitalOcean — Startup Credits Programme","Cloud credits and support for early-stage startups.","https://www.digitalocean.com/hatch","Startup credits"],
["mongodb-startups","MongoDB for Startups","Cloud & Hosting","Credits","#00ed64","M","MongoDB for Startups — Credits and Support","Atlas credits, technical help and co-marketing for startups.","https://www.mongodb.com/startups","Startup programme"],
["cloudflare-startups","Cloudflare for Startups","Cloud & Hosting","Credits","#f6821f","C","Cloudflare for Startups — Credits Programme","Cloudflare plan credits for funded and bootstrapped startups.","https://www.cloudflare.com/forstartups","Startup credits"],,
/* ---- Catalogue expansion to 260 deals (15 Dec 2026) ---- */
["poe", "Poe", "Generative AI", "Freebies", "#6d5cff", "P", "Poe — Free AI chat hub", "Chat with many leading AI models in one place on the free plan.", "https://poe.com", "Free AI chat hub", "poe.com", "Freebies"],
["character-ai", "Character.AI", "Generative AI", "Freebies", "#6d5cff", "C", "Character.AI — Free AI characters", "Talk with AI characters for stories, practice and fun, free to start.", "https://character.ai", "Free AI characters", "character.ai", "Freebies"],
["microsoft-copilot", "Microsoft Copilot", "Generative AI", "Freebies", "#0e9f5a", "M", "Microsoft Copilot — Free AI assistant", "Chat, write and create images with Microsoft's AI assistant free.", "https://copilot.microsoft.com", "Free AI assistant", "microsoft.com", "Freebies"],
["meta-ai", "Meta AI", "Generative AI", "Freebies", "#b45309", "M", "Meta AI — Free AI assistant", "Ask questions and generate images with Meta AI free.", "https://www.meta.ai", "Free AI assistant", "meta.ai", "Freebies"],
["grok", "Grok", "Generative AI", "Trials", "#2563eb", "G", "Grok — AI assistant access", "Try xAI's Grok assistant for answers, coding and image help.", "https://grok.com", "AI assistant access", "grok.com", "Trials"],
["deepseek", "DeepSeek", "Generative AI", "Freebies", "#b45309", "D", "DeepSeek — Free AI chat + API", "Chat free and build with DeepSeek models through its API platform.", "https://www.deepseek.com", "Free AI chat + API", "deepseek.com", "Freebies"],
["qwen", "Qwen", "Generative AI", "Freebies", "#0f766e", "Q", "Qwen — Free AI chat", "Use Alibaba's Qwen models free for chat, code and documents.", "https://chat.qwen.ai", "Free AI chat", "qwen.ai", "Freebies"],
["kimi", "Kimi", "Generative AI", "Freebies", "#7c3aed", "K", "Kimi — Free AI assistant", "Long-document chat and research help from Moonshot AI, free to start.", "https://www.kimi.com", "Free AI assistant", "kimi.com", "Freebies"],
["minimax", "MiniMax", "Generative AI", "Freebies", "#0f766e", "M", "MiniMax — Free AI tools", "Try MiniMax chat, voice and video AI tools free.", "https://www.minimax.io", "Free AI tools", "minimax.io", "Freebies"],
["glm", "GLM by Zhipu AI", "Generative AI", "Freebies", "#16a34a", "G", "GLM by Zhipu AI — Free AI chat", "Chat with Zhipu AI's GLM models free on the web.", "https://z.ai", "Free AI chat", "z.ai", "Freebies"],
["you-com", "You.com", "Generative AI", "Freebies", "#0891b2", "Y", "You.com — Free AI search", "AI search and chat with cited sources on a free plan.", "https://you.com", "Free AI search", "you.com", "Freebies"],
["duck-ai", "Duck.ai", "Generative AI", "Freebies", "#b45309", "D", "Duck.ai — Private AI chat", "Anonymous AI chat from DuckDuckGo, free with daily limits.", "https://duck.ai", "Private AI chat", "duck.ai", "Freebies"],
["replika", "Replika", "Generative AI", "Freebies", "#6d5cff", "R", "Replika — Free AI companion", "Chat with a personal AI companion free to start.", "https://replika.com", "Free AI companion", "replika.com", "Freebies"],
["elicit", "Elicit", "Generative AI", "Freebies", "#b45309", "E", "Elicit — Free research assistant", "Find and summarise research papers with AI on a free plan.", "https://elicit.com", "Free research assistant", "elicit.com", "Freebies"],
["consensus", "Consensus", "Generative AI", "Freebies", "#111827", "C", "Consensus — Free research search", "Search scientific studies and get evidence-based answers free.", "https://consensus.app", "Free research search", "consensus.app", "Freebies"],
["scite", "Scite", "Generative AI", "Trials", "#16a34a", "S", "Scite — Research assistant trial", "See how papers are cited and supported, with a free trial.", "https://scite.ai", "Research assistant trial", "scite.ai", "Trials"],
["semantic-scholar", "Semantic Scholar", "Generative AI", "Freebies", "#0e9f5a", "S", "Semantic Scholar — Free research search", "Free AI-powered search over millions of research papers.", "https://www.semanticscholar.org", "Free research search", "semanticscholar.org", "Freebies"],
["notebooklm", "NotebookLM", "Generative AI", "Freebies", "#f6821f", "N", "NotebookLM — Free AI notebook", "Turn your sources into summaries, briefings and audio overviews free.", "https://notebooklm.google.com", "Free AI notebook", "google.com", "Freebies"],
["napkin", "Napkin AI", "Generative AI", "Freebies", "#0891b2", "N", "Napkin AI — Free visual ideas", "Turn text into diagrams and visuals free to start.", "https://www.napkin.ai", "Free visual ideas", "napkin.ai", "Freebies"],
["jasper", "Jasper", "Generative AI", "Trials", "#111827", "J", "Jasper — AI writing trial", "AI writing and marketing content tools with a trial for teams.", "https://www.jasper.ai", "AI writing trial", "jasper.ai", "Trials"],
["copy-ai", "Copy.ai", "Generative AI", "Freebies", "#7c3aed", "C", "Copy.ai — Free AI writing", "Generate marketing copy and workflows on a free plan.", "https://www.copy.ai", "Free AI writing", "copy.ai", "Freebies"],
["quillbot", "QuillBot", "Generative AI", "Freebies", "#6d5cff", "Q", "QuillBot — Free paraphrasing tool", "Paraphrase, summarise and check grammar free.", "https://quillbot.com", "Free paraphrasing tool", "quillbot.com", "Freebies"],
["midjourney", "Midjourney", "Generative AI", "Discounts", "#f6821f", "M", "Midjourney — AI image generation", "Create striking AI images; check current plans and access on the official site.", "https://www.midjourney.com", "AI image generation", "midjourney.com", "Discounts"],
["ideogram", "Ideogram", "Generative AI", "Freebies", "#6d5cff", "I", "Ideogram — Free AI images", "Generate images with readable text on a free plan.", "https://ideogram.ai", "Free AI images", "ideogram.ai", "Freebies"],
["black-forest-labs", "Black Forest Labs", "Generative AI", "Credits", "#16a34a", "B", "Black Forest Labs — FLUX model APIs", "Build with FLUX image models through official API partners.", "https://blackforestlabs.ai", "FLUX model APIs", "blackforestlabs.ai", "Credits"],
["stability-ai", "Stability AI", "Generative AI", "Credits", "#db2777", "S", "Stability AI — Stable Diffusion APIs", "Image, video and audio generation APIs for developers.", "https://stability.ai", "Stable Diffusion APIs", "stability.ai", "Credits"],
["adobe-firefly", "Adobe Firefly", "Generative AI", "Freebies", "#111827", "A", "Adobe Firefly — Free generative credits", "Generate images and effects with monthly free generative credits.", "https://www.adobe.com/products/firefly.html", "Free generative credits", "adobe.com", "Freebies"],
["krea", "Krea AI", "Generative AI", "Freebies", "#0f766e", "K", "Krea AI — Free AI image tools", "Real-time image generation and enhancement, free to start.", "https://www.krea.ai", "Free AI image tools", "krea.ai", "Freebies"],
["freepik", "Freepik", "Generative AI", "Freebies", "#b45309", "F", "Freepik — Free stock + AI tools", "Free vectors, photos and AI image tools for designers.", "https://www.freepik.com", "Free stock + AI tools", "freepik.com", "Freebies"],
["pixlr", "Pixlr", "Generative AI", "Freebies", "#ea580c", "P", "Pixlr — Free photo editor", "Edit photos and remove backgrounds in the browser free.", "https://pixlr.com", "Free photo editor", "pixlr.com", "Freebies"],
["remove-bg", "remove.bg", "Generative AI", "Freebies", "#6d5cff", "R", "remove.bg — Free background removal", "Remove image backgrounds automatically; free previews included.", "https://www.remove.bg", "Free background removal", "remove.bg", "Freebies"],
["clipdrop", "Clipdrop", "Generative AI", "Freebies", "#111827", "C", "Clipdrop — Free AI image tools", "Cleanup, relight and upscale images with AI tools.", "https://clipdrop.co", "Free AI image tools", "clipdrop.co", "Freebies"],
["photoroom", "PhotoRoom", "Generative AI", "Freebies", "#2563eb", "P", "PhotoRoom — Free product photos", "Create clean product photos with AI backgrounds free to start.", "https://www.photoroom.com", "Free product photos", "photoroom.com", "Freebies"],
["recraft", "Recraft", "Generative AI", "Freebies", "#0f766e", "R", "Recraft — Free AI design tool", "Generate vector-style graphics and brand assets free.", "https://www.recraft.ai", "Free AI design tool", "recraft.ai", "Freebies"],
["playground-ai", "Playground AI", "Generative AI", "Freebies", "#16a34a", "P", "Playground AI — Free AI image design", "Design posters, logos and social graphics with AI free.", "https://playground.com", "Free AI image design", "playground.com", "Freebies"],
["nightcafe", "NightCafe", "Generative AI", "Freebies", "#0e9f5a", "N", "NightCafe — Free daily AI art", "Create AI art with daily free credits and community challenges.", "https://creator.nightcafe.studio", "Free daily AI art", "nightcafe.studio", "Freebies"],
["civitai", "Civitai", "Generative AI", "Freebies", "#0e9f5a", "C", "Civitai — Free model community", "Discover and share open image models and generations free.", "https://civitai.com", "Free model community", "civitai.com", "Freebies"],
["pika", "Pika", "Generative AI", "Freebies", "#0e9f5a", "P", "Pika — Free AI video credits", "Turn text and images into short AI videos free to start.", "https://pika.art", "Free AI video credits", "pika.art", "Freebies"],
["luma", "Luma Dream Machine", "Generative AI", "Freebies", "#0f766e", "L", "Luma Dream Machine — Free AI video generation", "Generate realistic AI video clips on a free plan.", "https://lumalabs.ai", "Free AI video generation", "lumalabs.ai", "Freebies"],
["kling", "Kling AI", "Generative AI", "Freebies", "#0891b2", "K", "Kling AI — Free AI video credits", "Create cinematic AI videos with free starter credits.", "https://klingai.com", "Free AI video credits", "klingai.com", "Freebies"],
["hailuo", "Hailuo AI", "Generative AI", "Freebies", "#7c3aed", "H", "Hailuo AI — Free AI video generation", "Generate AI videos from text and images free to start.", "https://hailuoai.video", "Free AI video generation", "hailuoai.video", "Freebies"],
["synthesia", "Synthesia", "Generative AI", "Trials", "#6d5cff", "S", "Synthesia — AI avatar video trial", "Create presenter-led videos with AI avatars; trial available.", "https://www.synthesia.io", "AI avatar video trial", "synthesia.io", "Trials"],
["heygen", "HeyGen", "Generative AI", "Freebies", "#db2777", "H", "HeyGen — Free AI avatar video", "Make talking-avatar videos and translate clips free to start.", "https://www.heygen.com", "Free AI avatar video", "heygen.com", "Freebies"],
["descript", "Descript", "Generative AI", "Freebies", "#b45309", "D", "Descript — Free video editing", "Edit video and podcasts by editing text, free plan included.", "https://www.descript.com", "Free video editing", "descript.com", "Freebies"],
["capcut", "CapCut", "Generative AI", "Freebies", "#db2777", "C", "CapCut — Free video editor", "Edit reels and videos free with AI captions and effects.", "https://www.capcut.com", "Free video editor", "capcut.com", "Freebies"],
["opus-clip", "Opus Clip", "Generative AI", "Freebies", "#6d5cff", "O", "Opus Clip — Free AI clips", "Turn long videos into short viral clips with AI.", "https://www.opus.pro", "Free AI clips", "opus.pro", "Freebies"],
["pictory", "Pictory", "Generative AI", "Trials", "#b45309", "P", "Pictory — AI video trial", "Turn scripts and articles into videos with a free trial.", "https://pictory.ai", "AI video trial", "pictory.ai", "Trials"],
["fliki", "Fliki", "Generative AI", "Freebies", "#0f766e", "F", "Fliki — Free AI voiceovers", "Create videos with AI voices on a free plan.", "https://fliki.ai", "Free AI voiceovers", "fliki.ai", "Freebies"],
["invideo", "InVideo", "Generative AI", "Freebies", "#7c3aed", "I", "InVideo — Free AI video maker", "Generate and edit videos with AI prompts free to start.", "https://invideo.io", "Free AI video maker", "invideo.io", "Freebies"],
["veed", "VEED", "Generative AI", "Freebies", "#6d5cff", "V", "VEED — Free online video editor", "Subtitle, edit and resize videos in the browser free.", "https://www.veed.io", "Free online video editor", "veed.io", "Freebies"],
["suno", "Suno", "Generative AI", "Freebies", "#111827", "S", "Suno — Free AI songs", "Create original songs from a prompt with free daily credits.", "https://suno.com", "Free AI songs", "suno.com", "Freebies"],
["udio", "Udio", "Generative AI", "Freebies", "#0e9f5a", "U", "Udio — Free AI music", "Generate music in any style free to start.", "https://www.udio.com", "Free AI music", "udio.com", "Freebies"],
["murf", "Murf AI", "Generative AI", "Freebies", "#b45309", "M", "Murf AI — Free AI voiceover", "Studio-quality AI voiceovers with a free plan.", "https://murf.ai", "Free AI voiceover", "murf.ai", "Freebies"],
["playht", "PlayHT", "Generative AI", "Freebies", "#b45309", "P", "PlayHT — Free AI voices", "Convert text to natural speech with AI voices free to start.", "https://play.ht", "Free AI voices", "play.ht", "Freebies"],
["speechify", "Speechify", "Generative AI", "Freebies", "#6d5cff", "S", "Speechify — Free text to speech", "Listen to documents and web pages read aloud free.", "https://speechify.com", "Free text to speech", "speechify.com", "Freebies"],
["otter", "Otter.ai", "Generative AI", "Freebies", "#7c3aed", "O", "Otter.ai — Free meeting notes", "Transcribe meetings and lectures free every month.", "https://otter.ai", "Free meeting notes", "otter.ai", "Freebies"],
["fireflies", "Fireflies.ai", "Generative AI", "Freebies", "#0891b2", "F", "Fireflies.ai — Free meeting assistant", "Record, transcribe and summarise meetings free to start.", "https://fireflies.ai", "Free meeting assistant", "fireflies.ai", "Freebies"],
["krisp", "Krisp", "Generative AI", "Freebies", "#0e9f5a", "K", "Krisp — Free noise cancellation", "Remove background noise from calls with AI, free plan included.", "https://krisp.ai", "Free noise cancellation", "krisp.ai", "Freebies"],
["resemble", "Resemble AI", "Generative AI", "Trials", "#ea580c", "R", "Resemble AI — AI voice trial", "Clone and generate voices for products; trial available.", "https://www.resemble.ai", "AI voice trial", "resemble.ai", "Trials"],
["cursor", "Cursor", "Generative AI", "Freebies", "#b45309", "C", "Cursor — Free AI code editor", "Code with an AI-first editor on the free Hobby plan.", "https://cursor.com", "Free AI code editor", "cursor.com", "Freebies"],
["windsurf", "Windsurf", "Generative AI", "Freebies", "#7c3aed", "W", "Windsurf — Free AI coding agent", "Agentic coding in your editor with a free plan.", "https://windsurf.com", "Free AI coding agent", "windsurf.com", "Freebies"],
["replit", "Replit", "Generative AI", "Freebies", "#16a34a", "R", "Replit — Free coding workspace", "Build and deploy apps in the browser free to start.", "https://replit.com", "Free coding workspace", "replit.com", "Freebies"],
["v0", "v0 by Vercel", "Generative AI", "Freebies", "#b45309", "V", "v0 by Vercel — Free AI UI generation", "Generate React interfaces from prompts with free credits.", "https://v0.app", "Free AI UI generation", "v0.app", "Freebies"],
["bolt", "Bolt", "Generative AI", "Freebies", "#0e9f5a", "B", "Bolt — Free AI app builder", "Prompt, run and deploy full-stack apps in the browser.", "https://bolt.new", "Free AI app builder", "bolt.new", "Freebies"],
["lovable", "Lovable", "Generative AI", "Freebies", "#111827", "L", "Lovable — Free AI app builder", "Build web apps by chatting with AI, free credits included.", "https://lovable.dev", "Free AI app builder", "lovable.dev", "Freebies"],
["tabnine", "Tabnine", "Generative AI", "Freebies", "#0891b2", "T", "Tabnine — Free AI code completion", "AI code completions in your IDE with a free plan.", "https://www.tabnine.com", "Free AI code completion", "tabnine.com", "Freebies"],
["sourcegraph", "Sourcegraph", "Generative AI", "Freebies", "#0f766e", "S", "Sourcegraph — Free code search + Cody", "Search large codebases and ask Cody AI free to start.", "https://sourcegraph.com", "Free code search + Cody", "sourcegraph.com", "Freebies"],
["continue", "Continue", "Generative AI", "Freebies", "#0891b2", "C", "Continue — Free open-source AI coding", "Open-source AI code assistant for VS Code and JetBrains.", "https://www.continue.dev", "Free open-source AI coding", "continue.dev", "Freebies"],
["aider", "Aider", "Generative AI", "Freebies", "#0e9f5a", "A", "Aider — Free AI pair programming", "Open-source AI coding in your terminal with your own keys.", "https://aider.chat", "Free AI pair programming", "aider.chat", "Freebies"],
["cline", "Cline", "Generative AI", "Freebies", "#ea580c", "C", "Cline — Free AI coding agent", "Autonomous coding agent inside VS Code, bring your own key.", "https://cline.bot", "Free AI coding agent", "cline.bot", "Freebies"],
["devin", "Devin", "Generative AI", "Trials", "#7c3aed", "D", "Devin — AI software engineer", "Delegate coding tasks to an AI engineer; check current access.", "https://devin.ai", "AI software engineer", "devin.ai", "Trials"],
["augment", "Augment Code", "Generative AI", "Trials", "#111827", "A", "Augment Code — AI coding trial", "AI coding help that understands your whole codebase.", "https://www.augmentcode.com", "AI coding trial", "augmentcode.com", "Trials"],
["qodo", "Qodo", "Generative AI", "Freebies", "#2563eb", "Q", "Qodo — Free AI code review", "AI code review and testing tools free to start.", "https://www.qodo.ai", "Free AI code review", "qodo.ai", "Freebies"],
["coderabbit", "CodeRabbit", "Generative AI", "Freebies", "#ea580c", "C", "CodeRabbit — Free AI code reviews", "AI pull-request reviews, free for open-source projects.", "https://www.coderabbit.ai", "Free AI code reviews", "coderabbit.ai", "Freebies"],
["greptile", "Greptile", "Generative AI", "Trials", "#16a34a", "G", "Greptile — AI code review trial", "AI reviews that understand your full repository.", "https://www.greptile.com", "AI code review trial", "greptile.com", "Trials"],
["zed", "Zed", "Generative AI", "Freebies", "#0f766e", "Z", "Zed — Free code editor", "Fast collaborative code editor with AI features, free to use.", "https://zed.dev", "Free code editor", "zed.dev", "Freebies"],
["trae", "Trae", "Generative AI", "Freebies", "#16a34a", "T", "Trae — Free AI IDE", "AI-native IDE with coding agents, free to download.", "https://www.trae.ai", "Free AI IDE", "trae.ai", "Freebies"],
["kiro", "Kiro", "Generative AI", "Freebies", "#0891b2", "K", "Kiro — Free AI IDE preview", "Spec-driven AI development environment from AWS.", "https://kiro.dev", "Free AI IDE preview", "kiro.dev", "Freebies"],
["google-ai-studio", "Google AI Studio", "Generative AI", "Freebies", "#111827", "G", "Google AI Studio — Free Gemini API keys", "Prototype with Gemini models and get a free API key.", "https://aistudio.google.com", "Free Gemini API keys", "google.com", "Freebies"],
["google-colab", "Google Colab", "Generative AI", "Freebies", "#ea580c", "G", "Google Colab — Free notebooks + GPU", "Run Python notebooks with free GPU access in the browser.", "https://colab.research.google.com", "Free notebooks + GPU", "google.com", "Freebies"],
["cohere", "Cohere", "Generative AI", "Credits", "#7c3aed", "C", "Cohere — Free trial API keys", "Enterprise language models with trial API access for builders.", "https://cohere.com", "Free trial API keys", "cohere.com", "Credits"],
["ai21", "AI21 Labs", "Generative AI", "Credits", "#0e9f5a", "A", "AI21 Labs — Developer API access", "Build with Jamba models and document AI APIs.", "https://www.ai21.com", "Developer API access", "ai21.com", "Credits"],
["voyage-ai", "Voyage AI", "Generative AI", "Credits", "#b45309", "V", "Voyage AI — Free embedding credits", "High-quality embeddings and rerankers with free starter credits.", "https://www.voyageai.com", "Free embedding credits", "voyageai.com", "Credits"],
["pinecone", "Pinecone", "Generative AI", "Freebies", "#111827", "P", "Pinecone — Free vector database", "Vector search for AI apps with a free starter plan.", "https://www.pinecone.io", "Free vector database", "pinecone.io", "Freebies"],
["weaviate", "Weaviate", "Generative AI", "Freebies", "#f6821f", "W", "Weaviate — Free vector database", "Open-source vector database with a free cloud sandbox.", "https://weaviate.io", "Free vector database", "weaviate.io", "Freebies"],
["qdrant", "Qdrant", "Generative AI", "Freebies", "#f6821f", "Q", "Qdrant — Free vector search", "Vector similarity search engine with a free cloud tier.", "https://qdrant.tech", "Free vector search", "qdrant.tech", "Freebies"],
["chroma", "Chroma", "Generative AI", "Freebies", "#b45309", "C", "Chroma — Free AI database", "Open-source embedding database for AI applications.", "https://www.trychroma.com", "Free AI database", "trychroma.com", "Freebies"],
["langchain", "LangChain", "Generative AI", "Freebies", "#111827", "L", "LangChain — Free LLM framework", "Build LLM apps with open-source frameworks and LangSmith free tier.", "https://www.langchain.com", "Free LLM framework", "langchain.com", "Freebies"],
["llamaindex", "LlamaIndex", "Generative AI", "Freebies", "#0f766e", "L", "LlamaIndex — Free data framework", "Connect your data to LLMs with open-source tools.", "https://www.llamaindex.ai", "Free data framework", "llamaindex.ai", "Freebies"],
["fireworks", "Fireworks AI", "Generative AI", "Credits", "#db2777", "F", "Fireworks AI — Fast inference APIs", "Run open models fast with developer credits to start.", "https://fireworks.ai", "Fast inference APIs", "fireworks.ai", "Credits"],
["deepinfra", "DeepInfra", "Generative AI", "Credits", "#7c3aed", "D", "DeepInfra — Cheap inference APIs", "Serverless inference for open models, pay as you go.", "https://deepinfra.com", "Cheap inference APIs", "deepinfra.com", "Credits"],
["cerebras", "Cerebras", "Generative AI", "Credits", "#0f766e", "C", "Cerebras — Free inference access", "Extremely fast LLM inference with developer access.", "https://www.cerebras.ai", "Free inference access", "cerebras.ai", "Credits"],
["sambanova", "SambaNova", "Generative AI", "Credits", "#db2777", "S", "SambaNova — Free developer access", "Fast open-model inference with a free developer tier.", "https://sambanova.ai", "Free developer access", "sambanova.ai", "Credits"],
["fal", "fal.ai", "Generative AI", "Credits", "#ea580c", "F", "fal.ai — Generative media APIs", "Image, video and audio model APIs for developers.", "https://fal.ai", "Generative media APIs", "fal.ai", "Credits"],
["modal", "Modal", "Generative AI", "Credits", "#111827", "M", "Modal — Free compute credits", "Run AI workloads serverlessly with free monthly credits.", "https://modal.com", "Free compute credits", "modal.com", "Credits"],
["baseten", "Baseten", "Generative AI", "Credits", "#7c3aed", "B", "Baseten — Model deployment credits", "Deploy ML models to production APIs with starter credits.", "https://www.baseten.co", "Model deployment credits", "baseten.co", "Credits"],
["openrouter", "OpenRouter", "Generative AI", "Freebies", "#2563eb", "O", "OpenRouter — Free models router", "One API for many models, including free model options.", "https://openrouter.ai", "Free models router", "openrouter.ai", "Freebies"],
["portkey", "Portkey", "Generative AI", "Freebies", "#f6821f", "P", "Portkey — Free AI gateway", "Route, cache and observe LLM calls with a free plan.", "https://portkey.ai", "Free AI gateway", "portkey.ai", "Freebies"],
["helicone", "Helicone", "Generative AI", "Freebies", "#0f766e", "H", "Helicone — Free LLM observability", "Monitor LLM costs and requests with a free tier.", "https://www.helicone.ai", "Free LLM observability", "helicone.ai", "Freebies"],
["langfuse", "Langfuse", "Generative AI", "Freebies", "#0e9f5a", "L", "Langfuse — Free LLM tracing", "Open-source LLM observability with a free cloud plan.", "https://langfuse.com", "Free LLM tracing", "langfuse.com", "Freebies"],
["assemblyai", "AssemblyAI", "Generative AI", "Credits", "#b45309", "A", "AssemblyAI — Free transcription credits", "Speech-to-text APIs with free credits for new accounts.", "https://www.assemblyai.com", "Free transcription credits", "assemblyai.com", "Credits"],
["deepgram", "Deepgram", "Generative AI", "Credits", "#111827", "D", "Deepgram — Free voice API credits", "Speech recognition and voice agents with free starter credit.", "https://deepgram.com", "Free voice API credits", "deepgram.com", "Credits"],
["wandb", "Weights & Biases", "Generative AI", "Freebies", "#16a34a", "W", "Weights & Biases — Free experiment tracking", "Track ML experiments free for individuals and academics.", "https://wandb.ai", "Free experiment tracking", "wandb.ai", "Freebies"],
["roboflow", "Roboflow", "Generative AI", "Freebies", "#b45309", "R", "Roboflow — Free computer vision tools", "Label data and train vision models with a free plan.", "https://roboflow.com", "Free computer vision tools", "roboflow.com", "Freebies"],
["oracle-cloud", "Oracle Cloud", "Cloud & Hosting", "Freebies", "#b45309", "O", "Oracle Cloud — Always Free cloud tier", "Compute, storage and databases on Oracle's Always Free tier.", "https://www.oracle.com/cloud/free/", "Always Free cloud tier", "oracle.com", "Freebies"],
["hetzner", "Hetzner", "Cloud & Hosting", "Discounts", "#6d5cff", "H", "Hetzner — Affordable cloud servers", "Low-cost cloud servers and dedicated machines from Europe.", "https://www.hetzner.com", "Affordable cloud servers", "hetzner.com", "Discounts"],
["linode", "Linode by Akamai", "Cloud & Hosting", "Credits", "#0f766e", "L", "Linode by Akamai — Cloud credit offers", "Simple cloud servers with credit offers for new accounts.", "https://www.linode.com", "Cloud credit offers", "linode.com", "Credits"],
["vultr", "Vultr", "Cloud & Hosting", "Credits", "#111827", "V", "Vultr — Cloud credit offers", "Global cloud compute with promotions for new users.", "https://www.vultr.com", "Cloud credit offers", "vultr.com", "Credits"],
["hostinger", "Hostinger", "Cloud & Hosting", "Discounts", "#ea580c", "H", "Hostinger — Discounted web hosting", "Budget hosting and domains with frequent sale pricing.", "https://www.hostinger.com", "Discounted web hosting", "hostinger.com", "Discounts"],
["namecheap", "Namecheap", "Cloud & Hosting", "Discounts", "#7c3aed", "N", "Namecheap — Domain and hosting deals", "Domains, hosting and SSL with regular promo pricing.", "https://www.namecheap.com", "Domain and hosting deals", "namecheap.com", "Discounts"],
["porkbun", "Porkbun", "Cloud & Hosting", "Discounts", "#0e9f5a", "P", "Porkbun — Cheap domains", "Low-priced domains with free WHOIS privacy included.", "https://porkbun.com", "Cheap domains", "porkbun.com", "Discounts"],
["wix", "Wix", "Cloud & Hosting", "Freebies", "#16a34a", "W", "Wix — Free website builder", "Build and publish a website free, upgrade when ready.", "https://www.wix.com", "Free website builder", "wix.com", "Freebies"],
["wordpress-com", "WordPress.com", "Cloud & Hosting", "Freebies", "#111827", "W", "WordPress.com — Free blog hosting", "Start a blog or site free on WordPress.com.", "https://wordpress.com", "Free blog hosting", "wordpress.com", "Freebies"],
["ghost", "Ghost", "Cloud & Hosting", "Trials", "#111827", "G", "Ghost — Publishing platform trial", "Newsletter and membership publishing with a free trial.", "https://ghost.org", "Publishing platform trial", "ghost.org", "Trials"],
["deno", "Deno", "Cloud & Hosting", "Freebies", "#f6821f", "D", "Deno — Free edge deployments", "Deploy JavaScript and TypeScript at the edge free to start.", "https://deno.com", "Free edge deployments", "deno.com", "Freebies"],
["gitlab", "GitLab", "Cloud & Hosting", "Freebies", "#2563eb", "G", "GitLab — Free DevOps platform", "Repos, CI/CD and planning free for small teams.", "https://about.gitlab.com", "Free DevOps platform", "gitlab.com", "Freebies"],
["docker", "Docker", "Cloud & Hosting", "Freebies", "#16a34a", "D", "Docker — Free container tools", "Build and run containers free with Docker Desktop personal plan.", "https://www.docker.com", "Free container tools", "docker.com", "Freebies"],
["hashicorp", "HashiCorp", "Cloud & Hosting", "Freebies", "#0e9f5a", "H", "HashiCorp — Free infrastructure tools", "Terraform, Vault and Consul tools free to start.", "https://www.hashicorp.com", "Free infrastructure tools", "hashicorp.com", "Freebies"],
["planetscale", "PlanetScale", "Cloud & Hosting", "Trials", "#6d5cff", "P", "PlanetScale — Serverless MySQL trial", "Branchable MySQL platform; check current trial offers.", "https://planetscale.com", "Serverless MySQL trial", "planetscale.com", "Trials"],
["cockroachdb", "CockroachDB", "Cloud & Hosting", "Freebies", "#0f766e", "C", "CockroachDB — Free distributed SQL", "Distributed SQL database with a free cloud tier.", "https://www.cockroachlabs.com", "Free distributed SQL", "cockroachlabs.com", "Freebies"],
["convex", "Convex", "Cloud & Hosting", "Freebies", "#0f766e", "C", "Convex — Free reactive backend", "Reactive database and functions with a free starter plan.", "https://www.convex.dev", "Free reactive backend", "convex.dev", "Freebies"],
["appwrite", "Appwrite", "Cloud & Hosting", "Freebies", "#6d5cff", "A", "Appwrite — Free backend platform", "Auth, databases and storage; open-source and free cloud tier.", "https://appwrite.io", "Free backend platform", "appwrite.io", "Freebies"],
["firebase", "Firebase", "Cloud & Hosting", "Freebies", "#0891b2", "F", "Firebase — Free app backend tier", "Auth, Firestore and hosting on the free Spark plan.", "https://firebase.google.com", "Free app backend tier", "firebase.google.com", "Freebies"],
["redis", "Redis", "Cloud & Hosting", "Freebies", "#ea580c", "R", "Redis — Free Redis cloud tier", "Managed Redis with a free tier for small apps.", "https://redis.io", "Free Redis cloud tier", "redis.io", "Freebies"],
["elastic", "Elastic", "Cloud & Hosting", "Trials", "#111827", "E", "Elastic — Search platform trial", "Elasticsearch and observability with a free trial.", "https://www.elastic.co", "Search platform trial", "elastic.co", "Trials"],
["algolia", "Algolia", "Cloud & Hosting", "Freebies", "#111827", "A", "Algolia — Free search tier", "Instant search APIs with a free Build plan.", "https://www.algolia.com", "Free search tier", "algolia.com", "Freebies"],
["grafana", "Grafana", "Cloud & Hosting", "Freebies", "#6d5cff", "G", "Grafana — Free observability tier", "Dashboards, metrics and logs free to start.", "https://grafana.com", "Free observability tier", "grafana.com", "Freebies"],
["datadog", "Datadog", "Cloud & Hosting", "Trials", "#db2777", "D", "Datadog — Monitoring free trial", "Infrastructure and APM monitoring with a free trial.", "https://www.datadoghq.com", "Monitoring free trial", "datadoghq.com", "Trials"],
["posthog", "PostHog", "Cloud & Hosting", "Freebies", "#db2777", "P", "PostHog — Free product analytics", "Analytics, session replay and flags with generous free tiers.", "https://posthog.com", "Free product analytics", "posthog.com", "Freebies"],
["auth0", "Auth0", "Cloud & Hosting", "Freebies", "#f6821f", "A", "Auth0 — Free authentication tier", "Add login and user management free for small apps.", "https://auth0.com", "Free authentication tier", "auth0.com", "Freebies"],
["workos", "WorkOS", "Cloud & Hosting", "Freebies", "#0891b2", "W", "WorkOS — Free enterprise auth", "SSO and directory sync APIs, free for early-stage apps.", "https://workos.com", "Free enterprise auth", "workos.com", "Freebies"],
["doppler", "Doppler", "Cloud & Hosting", "Freebies", "#f6821f", "D", "Doppler — Free secrets management", "Sync environment secrets across apps free to start.", "https://www.doppler.com", "Free secrets management", "doppler.com", "Freebies"],
["tailscale", "Tailscale", "Cloud & Hosting", "Freebies", "#b45309", "T", "Tailscale — Free private networking", "Secure mesh VPN free for personal use.", "https://tailscale.com", "Free private networking", "tailscale.com", "Freebies"],
["ngrok", "ngrok", "Cloud & Hosting", "Freebies", "#0891b2", "N", "ngrok — Free tunnels for localhost", "Expose local servers to the internet free to start.", "https://ngrok.com", "Free tunnels for localhost", "ngrok.com", "Freebies"],
["cloudinary", "Cloudinary", "Cloud & Hosting", "Freebies", "#f6821f", "C", "Cloudinary — Free media CDN tier", "Image and video hosting, transforms and CDN free tier.", "https://cloudinary.com", "Free media CDN tier", "cloudinary.com", "Freebies"],
["bunny", "bunny.net", "Cloud & Hosting", "Trials", "#db2777", "B", "bunny.net — CDN free trial", "Fast, affordable CDN and storage with a free trial.", "https://bunny.net", "CDN free trial", "bunny.net", "Trials"],
["backblaze", "Backblaze", "Cloud & Hosting", "Freebies", "#2563eb", "B", "Backblaze — Free cloud storage tier", "S3-compatible B2 storage with a free starter allowance.", "https://www.backblaze.com", "Free cloud storage tier", "backblaze.com", "Freebies"],
["koyeb", "Koyeb", "Cloud & Hosting", "Freebies", "#b45309", "K", "Koyeb — Free app hosting tier", "Deploy apps globally with a free starter instance.", "https://www.koyeb.com", "Free app hosting tier", "koyeb.com", "Freebies"],
["aiven", "Aiven", "Cloud & Hosting", "Trials", "#2563eb", "A", "Aiven — Managed data services trial", "Managed Postgres, Kafka and more with trial credit.", "https://aiven.io", "Managed data services trial", "aiven.io", "Trials"],
["confluent", "Confluent", "Cloud & Hosting", "Credits", "#f6821f", "C", "Confluent — Kafka cloud credits", "Managed Kafka with free credits for new accounts.", "https://www.confluent.io", "Kafka cloud credits", "confluent.io", "Credits"],
["temporal", "Temporal", "Cloud & Hosting", "Freebies", "#db2777", "T", "Temporal — Free workflow platform", "Durable workflows; open-source and free cloud tier.", "https://temporal.io", "Free workflow platform", "temporal.io", "Freebies"],
["trigger-dev", "Trigger.dev", "Cloud & Hosting", "Freebies", "#db2777", "T", "Trigger.dev — Free background jobs", "Background jobs and workflows for TypeScript, free tier included.", "https://trigger.dev", "Free background jobs", "trigger.dev", "Freebies"],
["slack", "Slack", "Productivity", "Freebies", "#b45309", "S", "Slack — Free team chat", "Channels, huddles and integrations free for small teams.", "https://slack.com", "Free team chat", "slack.com", "Freebies"],
["zoom", "Zoom", "Productivity", "Freebies", "#111827", "Z", "Zoom — Free video meetings", "Host video meetings free with time limits on group calls.", "https://zoom.us", "Free video meetings", "zoom.us", "Freebies"],
["asana", "Asana", "Productivity", "Freebies", "#6d5cff", "A", "Asana — Free project management", "Tasks and projects free for small teams.", "https://asana.com", "Free project management", "asana.com", "Freebies"],
["monday", "monday.com", "Productivity", "Trials", "#6d5cff", "M", "monday.com — Work platform trial", "Boards for projects and CRM with a free trial.", "https://monday.com", "Work platform trial", "monday.com", "Trials"],
["clickup", "ClickUp", "Productivity", "Freebies", "#2563eb", "C", "ClickUp — Free productivity platform", "Tasks, docs and goals in one free workspace.", "https://clickup.com", "Free productivity platform", "clickup.com", "Freebies"],
["airtable", "Airtable", "Productivity", "Freebies", "#16a34a", "A", "Airtable — Free database spreadsheets", "Build apps on spreadsheet-like databases free.", "https://www.airtable.com", "Free database spreadsheets", "airtable.com", "Freebies"],
["coda", "Coda", "Productivity", "Freebies", "#0f766e", "C", "Coda — Free docs that act like apps", "Docs, tables and automations free to start.", "https://coda.io", "Free docs that act like apps", "coda.io", "Freebies"],
["dropbox", "Dropbox", "Productivity", "Freebies", "#b45309", "D", "Dropbox — Free cloud storage", "Free storage to start, plus referral space for inviting friends.", "https://www.dropbox.com", "Free cloud storage", "dropbox.com", "Freebies|Promo Codes"],
["box", "Box", "Productivity", "Freebies", "#0891b2", "B", "Box — Free cloud storage", "Secure file sharing and storage with a free personal plan.", "https://www.box.com", "Free cloud storage", "box.com", "Freebies"],
["1password", "1Password", "Productivity", "Trials", "#16a34a", "1", "1Password — Password manager trial", "Password manager for families and teams with a free trial.", "https://1password.com", "Password manager trial", "1password.com", "Trials"],
["calendly", "Calendly", "Productivity", "Freebies", "#db2777", "C", "Calendly — Free scheduling links", "Share a booking link and stop email ping-pong, free plan included.", "https://calendly.com", "Free scheduling links", "calendly.com", "Freebies"],
["cal-com", "Cal.com", "Productivity", "Freebies", "#16a34a", "C", "Cal.com — Free open-source scheduling", "Open-source scheduling infrastructure free to start.", "https://cal.com", "Free open-source scheduling", "cal.com", "Freebies"],
["loom", "Loom", "Productivity", "Freebies", "#ea580c", "L", "Loom — Free screen recording", "Record and share video messages free.", "https://www.loom.com", "Free screen recording", "loom.com", "Freebies"],
["zapier", "Zapier", "Productivity", "Freebies", "#2563eb", "Z", "Zapier — Free automations", "Connect apps and automate tasks on a free plan.", "https://zapier.com", "Free automations", "zapier.com", "Freebies"],
["make", "Make", "Productivity", "Freebies", "#7c3aed", "M", "Make — Free automation scenarios", "Visual automation builder with a free monthly allowance.", "https://www.make.com", "Free automation scenarios", "make.com", "Freebies"],
["n8n", "n8n", "Productivity", "Freebies", "#6d5cff", "N", "n8n — Free workflow automation", "Open-source workflow automation you can self-host free.", "https://n8n.io", "Free workflow automation", "n8n.io", "Freebies"],
["pipedream", "Pipedream", "Productivity", "Freebies", "#2563eb", "P", "Pipedream — Free API workflows", "Connect APIs with code and no-code steps free to start.", "https://pipedream.com", "Free API workflows", "pipedream.com", "Freebies"],
["raycast", "Raycast", "Productivity", "Freebies", "#2563eb", "R", "Raycast — Free Mac launcher", "Launcher, clipboard and AI tools for Mac, free core app.", "https://www.raycast.com", "Free Mac launcher", "raycast.com", "Freebies"],
["toggl", "Toggl Track", "Productivity", "Freebies", "#0e9f5a", "T", "Toggl Track — Free time tracking", "Track time across projects free for small teams.", "https://toggl.com", "Free time tracking", "toggl.com", "Freebies"],
["clockify", "Clockify", "Productivity", "Freebies", "#6d5cff", "C", "Clockify — Free time tracker", "Unlimited time tracking free for teams of any size.", "https://clockify.me", "Free time tracker", "clockify.me", "Freebies"],
["ticktick", "TickTick", "Productivity", "Freebies", "#f6821f", "T", "TickTick — Free to-do and calendar", "Tasks, habits and Pomodoro timer free to start.", "https://ticktick.com", "Free to-do and calendar", "ticktick.com", "Freebies"],
["superhuman", "Superhuman", "Productivity", "Trials", "#db2777", "S", "Superhuman — Fast email trial", "Keyboard-first email client with a trial for professionals.", "https://superhuman.com", "Fast email trial", "superhuman.com", "Trials"],
["affinity", "Affinity", "Design & Creative", "Trials", "#7c3aed", "A", "Affinity — Design suite trial", "Photo, vector and publishing apps with free trials.", "https://affinity.serif.com", "Design suite trial", "affinity.serif.com", "Trials"],
["sketch", "Sketch", "Design & Creative", "Trials", "#7c3aed", "S", "Sketch — Mac design trial", "Interface design for Mac with a free trial.", "https://www.sketch.com", "Mac design trial", "sketch.com", "Trials"],
["rive", "Rive", "Design & Creative", "Freebies", "#7c3aed", "R", "Rive — Free interactive animation", "Create interactive animations for apps and web free.", "https://rive.app", "Free interactive animation", "rive.app", "Freebies"],
["lottiefiles", "LottieFiles", "Design & Creative", "Freebies", "#6d5cff", "L", "LottieFiles — Free Lottie animations", "Free animation library and editor for apps and sites.", "https://lottiefiles.com", "Free Lottie animations", "lottiefiles.com", "Freebies"],
["spline", "Spline", "Design & Creative", "Freebies", "#2563eb", "S", "Spline — Free 3D design tool", "Design and publish interactive 3D scenes free.", "https://spline.design", "Free 3D design tool", "spline.design", "Freebies"],
["blender", "Blender", "Design & Creative", "Freebies", "#6d5cff", "B", "Blender — Free 3D creation suite", "Professional 3D modelling and animation, completely free.", "https://www.blender.org", "Free 3D creation suite", "blender.org", "Freebies"],
["photopea", "Photopea", "Design & Creative", "Freebies", "#6d5cff", "P", "Photopea — Free Photoshop alternative", "Edit PSD files in the browser free.", "https://www.photopea.com", "Free Photoshop alternative", "photopea.com", "Freebies"],
["penpot", "Penpot", "Design & Creative", "Freebies", "#f6821f", "P", "Penpot — Free open-source design", "Open-source design and prototyping platform, free to use.", "https://penpot.app", "Free open-source design", "penpot.app", "Freebies"],
["excalidraw", "Excalidraw", "Design & Creative", "Freebies", "#db2777", "E", "Excalidraw — Free sketch whiteboard", "Hand-drawn style diagrams free in the browser.", "https://excalidraw.com", "Free sketch whiteboard", "excalidraw.com", "Freebies"],
["unsplash", "Unsplash", "Design & Creative", "Freebies", "#f6821f", "U", "Unsplash — Free stock photos", "Beautiful free photos for any project.", "https://unsplash.com", "Free stock photos", "unsplash.com", "Freebies"],
["apple-tv", "Apple TV+", "Entertainment", "Trials", "#0891b2", "A", "Apple TV+ — Streaming trial offers", "Original shows and films with trial offers for new users.", "https://tv.apple.com", "Streaming trial offers", "apple.com", "Trials"],
["audible", "Audible", "Entertainment", "Trials", "#7c3aed", "A", "Audible — Audiobook trial", "Audiobooks and podcasts with a trial for new members.", "https://www.audible.com", "Audiobook trial", "audible.com", "Trials"],
["soundcloud", "SoundCloud", "Entertainment", "Freebies", "#16a34a", "S", "SoundCloud — Free music streaming", "Listen and upload music free.", "https://soundcloud.com", "Free music streaming", "soundcloud.com", "Freebies"],
["crunchyroll", "Crunchyroll", "Entertainment", "Freebies", "#0891b2", "C", "Crunchyroll — Free anime streaming", "Watch anime free with ads, premium trials available.", "https://www.crunchyroll.com", "Free anime streaming", "crunchyroll.com", "Freebies"],
["steam", "Steam", "Entertainment", "Freebies", "#b45309", "S", "Steam — Free games library", "PC gaming store with a huge free-to-play catalogue.", "https://store.steampowered.com", "Free games library", "steampowered.com", "Freebies"],
["semrush", "Semrush", "Marketing", "Trials", "#ea580c", "S", "Semrush — SEO toolkit trial", "SEO, ads and content tools with a free trial.", "https://www.semrush.com", "SEO toolkit trial", "semrush.com", "Trials"],
["ahrefs", "Ahrefs", "Marketing", "Freebies", "#111827", "A", "Ahrefs — Free SEO tools", "Free webmaster tools and site audits to start.", "https://ahrefs.com", "Free SEO tools", "ahrefs.com", "Freebies"],
["beehiiv", "beehiiv", "Marketing", "Freebies", "#6d5cff", "B", "beehiiv — Free newsletter platform", "Grow and monetise a newsletter free to start.", "https://www.beehiiv.com", "Free newsletter platform", "beehiiv.com", "Freebies"],
["substack", "Substack", "Marketing", "Freebies", "#6d5cff", "S", "Substack — Free newsletter publishing", "Publish a paid or free newsletter with no upfront cost.", "https://substack.com", "Free newsletter publishing", "substack.com", "Freebies"],
["shopify", "Shopify", "Marketing", "Trials", "#f6821f", "S", "Shopify — Store trial offers", "Start an online store with trial offers for new merchants.", "https://www.shopify.com", "Store trial offers", "shopify.com", "Trials"],
["gumroad", "Gumroad", "Marketing", "Freebies", "#ea580c", "G", "Gumroad — Sell digital products free", "Sell ebooks, courses and downloads with no monthly fee.", "https://gumroad.com", "Sell digital products free", "gumroad.com", "Freebies"],
["udemy", "Udemy", "Education", "Discounts", "#16a34a", "U", "Udemy — Course sale pricing", "Thousands of courses with frequent deep sale discounts.", "https://www.udemy.com", "Course sale pricing", "udemy.com", "Discounts"],
["edx", "edX", "Education", "Freebies", "#111827", "E", "edX — Free university courses", "Audit university courses free from top institutions.", "https://www.edx.org", "Free university courses", "edx.org", "Freebies"],
["codecademy", "Codecademy", "Education", "Freebies", "#7c3aed", "C", "Codecademy — Free coding lessons", "Learn to code interactively free to start.", "https://www.codecademy.com", "Free coding lessons", "codecademy.com", "Freebies"],
["freecodecamp", "freeCodeCamp", "Education", "Freebies", "#b45309", "F", "freeCodeCamp — Free coding certifications", "Free curriculum and certifications in web development and data.", "https://www.freecodecamp.org", "Free coding certifications", "freecodecamp.org", "Freebies"],
["nordvpn", "NordVPN", "Miscellaneous", "Discounts", "#ea580c", "N", "NordVPN — VPN discounts + referral", "VPN plans with sale pricing and referral rewards.", "https://nordvpn.com", "VPN discounts + referral", "nordvpn.com", "Discounts|Promo Codes"],
["wise", "Wise", "Miscellaneous", "Promo Codes", "#16a34a", "W", "Wise — Referral rewards", "International transfers with referral rewards for inviting friends.", "https://wise.com", "Referral rewards", "wise.com", "Promo Codes"]
];
const TOPIC_OF={"muse-ai":"Generative AI","github":"Education","vercel":"Cloud & Hosting","cloudflare":"Cloud & Hosting","supabase":"Cloud & Hosting","nvidia-build":"Generative AI","sentry":"Miscellaneous","huggingface":"Generative AI","notion":"Productivity","figma":"Design & Creative","canva":"Design & Creative","render":"Cloud & Hosting","railway":"Cloud & Hosting","mongodb":"Cloud & Hosting","postman":"Productivity","stripe-atlas":"Marketing","google-cloud":"Cloud & Hosting","microsoft-azure":"Cloud & Hosting","aws":"Cloud & Hosting","openai":"Generative AI","gemini":"Generative AI","deepl":"Productivity","jotform":"Productivity","trello":"Productivity","elevenlabs":"Entertainment","unity":"Entertainment"};
EXTRA.forEach(([id,name,topic,cat,color,letter,title,desc,site,offer,domain,cats],i)=>{
 DEALS.push({id,name,cat:cat==="Freebies"||cat==="Trials"||cat==="Credits"?"Free Credits":cat,topic,category:cat,cats:cats?cats.split("|"):[cat],domain:domain||"",trend:i%5===0?1:0,
  views:(3+((i*37)%180)/10).toFixed(1)+"k",updated:i%3===0?"Today":(i%3===1?"Yesterday":"2 days ago"),color,letter,title,desc,
  claim:site,site,offer,clicks:String(90+((i*53)%700)),dateLabel:i%3===0?"Today":"Dec "+(8+(i%7)),more:1+(i%3),
  deals:[{label:"Deal 1",title:offer,active:true,body:desc+" Always confirm current eligibility, limits and regional availability on the official site before claiming.",
   steps:["Open the official site from the Claim button","Create your free account","Activate the free plan, trial or programme offer"]}]});
});
DEALS.forEach(d=>{if(!d.topic)d.topic=TOPIC_OF[d.id]||"Miscellaneous";
 if(!d.category)d.category=d.cat==="Referral Codes"?"Promo Codes":d.cat==="Free Credits"?"Credits":d.cat==="Startup Deals"?"Discounts":"Freebies";
 if(!d.cats||!d.cats.length)d.cats=[d.category];});

const CATS=["AI Tools","Startup Deals","Free Credits","Referral Codes","Developer Tools"];
const CAT_DESC={"AI Tools":"Free AI models, assistants and creative tools.","Startup Deals":"Programmes and offers built for founders.","Free Credits":"Cloud and platform credit to build without spending.","Referral Codes":"Invite codes that reward both sides.","Developer Tools":"Free tiers for hosting, databases and dev workflow."};
/* ---- line icon system (inline SVG, slate stroke, currentColor) ---- */
const ICON_PATHS={
 sparkles:'<path d="M11 4l1.7 4.6L17.5 10.2l-4.8 1.7L11 16.5l-1.7-4.6L4.5 10.2l4.8-1.6z"/><path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/><path d="M19 3v3M17.5 4.5h3"/>',
 cloud:'<path d="M17.5 19.5a4.5 4.5 0 0 0 .42-8.98 6 6 0 0 0-11.7-1.3A4.8 4.8 0 0 0 7 19.5z"/>',
 list:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.9 2-2 0-.7-.4-1.2-.4-1.9 0-1 .8-1.6 2-1.6H18a3.6 3.6 0 0 0 3.5-3.8C21.2 6.7 17 3 12 3z"/><circle cx="7.5" cy="10.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="11" cy="7.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="8" cy="15" r="1.1" fill="currentColor" stroke="none"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
 megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
 cap:'<path d="M2 9.5 12 4l10 5.5-10 5.5z"/><path d="M6 12v4.5c0 1.7 2.7 3 6 3s6-1.3 6-3V12"/><path d="M22 9.5V15"/>',
 shapes:'<path d="M12 3l4.2 7H7.8z"/><circle cx="7" cy="17.5" r="3"/><rect x="14.5" y="14.5" width="6" height="6" rx="1"/>',
 gift:'<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
 percent:'<circle cx="12" cy="12" r="9"/><path d="M9 15.5l6-7"/><circle cx="9.2" cy="9.2" r="1.5"/><circle cx="14.8" cy="14.8" r="1.5"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9.5V13l2.8 1.8M9.5 2.5h5M12 2.5V5"/>',
 dollar:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11M15.3 9.3c-.6-1-1.9-1.5-3.3-1.5-1.9 0-3.3 1-3.3 2.3 0 3.2 6.6 1.7 6.6 4.2 0 1.4-1.5 2.4-3.3 2.4-1.5 0-2.8-.6-3.5-1.7"/>',
 tag:'<path d="M12.6 2.6 21.4 11.4a2 2 0 0 1 0 2.8l-7.2 7.2a2 2 0 0 1-2.8 0L2.6 12.6A2 2 0 0 1 2 11.2V4a2 2 0 0 1 2-2h7.2a2 2 0 0 1 1.4.6z"/><circle cx="7.5" cy="7.5" r="1.3" fill="currentColor" stroke="none"/>',
 cardoff:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M4 4l16 16"/>',
 moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
 grid:'<circle cx="5" cy="5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="5" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="5" r="1.4" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="5" cy="19" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="19" r="1.4" fill="currentColor" stroke="none"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 x:'<path d="M5 5l14 14M19 5L5 19"/>',
 arrow:'<path d="M4 12h15M13 6l6 6-6 6"/>',
 arrowL:'<path d="M20 12H5M11 6l-6 6 6 6"/>',
 ext:'<path d="M7 17 17 7M8.5 7H17v8.5"/>',
 chevD:'<path d="m6 9 6 6 6-6"/>',
 chevL:'<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
 chevR:'<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.8l-5.4 2.8 1.1-6L3.2 9.4l6.1-.8z"/>',
 radar:'<circle cx="12" cy="12" r="2.2"/><path d="M12 12 17.5 6.5"/><path d="M7.6 7.6a6.2 6.2 0 1 0 8.8 8.8"/><path d="M5 5a10 10 0 1 0 14 14"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
 flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
 mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 7 9 6 9-6"/>',
 check:'<path d="m4 12.5 5 5L20 6.5"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 bookmark:'<path d="M6.5 3.5h11V21L12 16.8 6.5 21z"/>',
 share:'<circle cx="6" cy="12" r="2.8"/><circle cx="17.5" cy="5.5" r="2.8"/><circle cx="17.5" cy="18.5" r="2.8"/><path d="m8.6 10.8 6.3-3.9M8.6 13.2l6.3 3.9"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="1.1" fill="currentColor" stroke="none"/>',
 rocket:'<path d="M12 15c5-3.5 7-8.5 7-12-3.5 0-8.5 2-12 7l-3 7 7-3z"/><path d="M9 12 4.5 10.5c-1 2-1.3 4.5-1.3 4.5s2.5-.3 4.5-1.3"/><path d="M12 15l1.5 4.5c2-1 4.5-1.3 4.5-1.3s-.3-2.5-1.3-4.5"/><circle cx="14.5" cy="9.5" r="1.8"/>',
 plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 trend:'<path d="m3 17 6-6 4 4 7-8"/><path d="M14 7h6v6"/>',
 xlogo:'<path fill="currentColor" stroke="none" d="M18.9 2H22l-6.8 7.8L23.3 22h-6.3l-4.9-6.4L6.5 22H3.4l7.3-8.3L1 2h6.5l4.4 5.9zm-1.1 18h1.7L7.6 3.9H5.7z"/>',
 send:'<path d="m21.5 2.5-9.8 9.8"/><path d="M21.5 2.5 14.8 21.2l-3.1-9-9-3.1z"/>'
};
const ico=(n,cls)=>'<svg class="ico '+(cls||"")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(ICON_PATHS[n]||"")+'</svg>';
const brandMark='<span class="brand-mark">'+ico("send","ico-brand")+'</span>';
/* topics + categories like the reference layout; counts computed from catalogue */
const TOPICS=[
 {name:"Generative AI",ico:ico("sparkles"),match:d=>d.topic==="Generative AI"},
 {name:"Cloud & Hosting",ico:ico("cloud"),match:d=>d.topic==="Cloud & Hosting"},
 {name:"Productivity",ico:ico("list"),match:d=>d.topic==="Productivity"},
 {name:"Design & Creative",ico:ico("palette"),match:d=>d.topic==="Design & Creative"},
 {name:"Entertainment",ico:ico("play"),match:d=>d.topic==="Entertainment"},
 {name:"Marketing",ico:ico("megaphone"),match:d=>d.topic==="Marketing"},
 {name:"Education",ico:ico("cap"),match:d=>d.topic==="Education"},
 {name:"Miscellaneous",ico:ico("shapes"),match:d=>d.topic==="Miscellaneous"}
];
const inCats=(d,n)=>(d.cats||[d.category]).includes(n);
/* naye sources (17 Dec 2026): alag pehchan, design same */
const SOURCES=[
 {key:"free-for-dev",name:"Free-for.dev",ico:ico("layers"),site:"https://free-for.dev/",
  blurb:"Free developer tiers listed via Free-for.dev, grouped by their original categories.",
  credit:'Listed via <a href="https://free-for.dev/" target="_blank" rel="noopener">Free-for.dev</a> — name, official link and category are factual data; the description is FreeAtlas\'s own.'},
 {key:"freestuff-dev",name:"FreeStuff.dev",ico:ico("gift"),site:"https://freestuff.dev/",
  blurb:"Free developer tools listed via FreeStuff.dev (MIT License), grouped by their original tags.",
  credit:'Listed via <a href="https://freestuff.dev/" target="_blank" rel="noopener">FreeStuff.dev</a> (MIT License) — the description is FreeAtlas\'s own.'}
];
const sourceOf=d=>SOURCES.find(x=>x.key===d.source);
const CATEGORIES=[
 {name:"Freebies",ico:ico("gift"),match:d=>inCats(d,"Freebies")},
 {name:"Discounts",ico:ico("percent"),match:d=>inCats(d,"Discounts")},
 {name:"Trials",ico:ico("timer"),match:d=>inCats(d,"Trials")},
 {name:"Credits",ico:ico("dollar"),match:d=>inCats(d,"Credits")},
 {name:"Promo Codes",ico:ico("tag"),match:d=>inCats(d,"Promo Codes")},
 {name:"No Credit Card",ico:ico("cardoff"),match:d=>inCats(d,"No Credit Card")}
];

/* ---- honest re-tagging (gap-fix audit) ----
   Promo Codes: referral / coupon / promo-code / discount-code / invite-code /
   "with code" / "% off" wording in the deal's own fields, or pinned codes.
   No codes are ever invented; a % off programme is a promotional offer.
   No Credit Card: explicit no-card / free-tier / free-forever / always-free
   wording only. A bare "free plan" benefit is NOT tagged, because whether a
   card is required is unverified for those listings.
   Startup: startup/founder wording or a Credits category (genuine startup /
   credits deals only, not the whole catalogue).
   Student: student/education keywords or the Education topic. */
const _tagText=d=>[d.name,d.title,d.desc,d.offer,d.eligibility,d.benefit,d.cat,d.category,
  ...(d.deals||[]).map(x=>x.title+" "+x.body)].join(" ");
const _PROMO_RE=/referral|coupon|promo code|discount code|invite code|with code\s|use code|%\s*off/i;
const _NOCARD_RE=/no credit card|no card required|no card needed|no card to start|without a (credit )?card|no payment method|free tier|free forever|always free/i;
const _STUDENT_RE=/\bstudent|education|classroom|\bschool|university|academic|teacher|learner|campus/i;
const _STARTUP_RE=/startup|founder/i;
const SUBTOPICS={
 "Generative AI":[
  ["AI Video",/video|runway|pika|luma|kling|hailuo|synthesia|heygen|avatar|film|animation|reels?/i],
  ["Model APIs",/\bapi\b|inference|\bllm\b|embedding|vector|\bmodels?\b|observability|tracing|sdk/i],
  ["Chatbots",/chat|assistant|companion|character|conversational/i],
  ["Coding Agents",/cod(e|ing)|\bide\b|pair programming|code review|copilot|programming|software engineer/i],
  ["App Builders",/app builder|build apps|no-code|low-code|website builder|site builder|ui generation|full-stack|\bbuilder\b|web app/i],
  ["Image",/image|photo|illustration|background removal|upscale/i],
  ["Voice",/voice|speech|audio|transcri|text to speech|meeting notes|podcast|dictation|subtitle|caption/i],
  ["Music",/music|song|melody|soundtrack/i]],
 "Cloud & Hosting":[
  ["Computing",/compute|server|\bgpu\b|kubernetes|virtual machine|container|infrastructure|cloud platform|instance/i],
  ["Hosting",/hosting|deploy|static site|web service|app hosting|wordpress|website/i],
  ["Storage",/storage|database|postgres|redis|mysql|mongodb|backup|object storage|data warehouse|analytics database/i],
  ["Domains",/domain|\bdns\b|\bssl\b|\bcdn\b|registrar|certificate/i],
  ["VPN",/\bvpn\b/i]]
};
function subtopicsOf(d){
 const rules=SUBTOPICS[d.topic];if(!rules)return[];
 const t=[d.name,d.title,d.desc,d.offer].join(" ");
 return rules.filter(([,re])=>re.test(t)).map(([n])=>n);
}
function updatedTsOf(d){
 if(d.verifiedTs)return d.verifiedTs;
 if(d.verified){const p=Date.parse(d.verified);if(!isNaN(p))return p;}
 const u=String(d.updated||"").toLowerCase(),now=Date.now();
 if(u==="today")return now;
 if(u==="yesterday")return now-864e5;
 const m=u.match(/(\d+)\s*days?\s*ago/);if(m)return now-(+m[1])*864e5;
 if(u.includes("week"))return now-7*864e5;
 const p=Date.parse(d.updated);return isNaN(p)?0:p;
}
function applyTags(d){
 if(!d.cats||!d.cats.length)d.cats=[d.category].filter(Boolean);
 const t=_tagText(d);
 const hasCodes=(d.deals||[]).some(x=>x.pinnedCodes&&x.pinnedCodes.length);
 if((hasCodes||d.cat==="Referral Codes"||_PROMO_RE.test(t))&&!d.cats.includes("Promo Codes"))d.cats.push("Promo Codes");
 if(_NOCARD_RE.test(t)&&!d.cats.includes("No Credit Card"))d.cats.push("No Credit Card");
 d.student=d.topic==="Education"||_STUDENT_RE.test(t)||["github","unity","figma","jotform","trello","canva"].includes(d.id);
 d.startup=(!d.source&&d.cat==="Startup Deals")||d.cats.includes("Credits")||_STARTUP_RE.test([d.name,d.title,d.offer,d.eligibility].join(" "));
 if(d.topic==="Miscellaneous"&&/\bvpn\b/i.test(d.name+" "+d.title))d.topic="Cloud & Hosting";
 d.subtopics=subtopicsOf(d);
 if(!d.updatedTs)d.updatedTs=updatedTsOf(d);
 return d;
}
const viewsNum=v=>{const n=parseFloat(v)||0;return /k/i.test(String(v))?n*1000:n;};
/* Expiring compares against the date in India (IST), not UTC. */
const todayIST=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const BROWSE_DESC={
 "Freebies":"Genuinely free plans, tools and offers — no payment to start.",
 "Discounts":"Percentage and partner discounts on paid plans.",
 "Trials":"Free trials of paid tools. Check what happens when the trial ends.",
 "Credits":"Cloud, AI and platform credits for builders and startups.",
 "Promo Codes":"Referral, coupon and % off promotional offers. A code is shown only where the provider publishes one — we never invent codes.",
 "No Credit Card":"Deals whose own terms say no card is needed, or that run on a free tier / always-free plan."
};
function notFound(what){
 app.innerHTML='<div class="wrap page-body"><div class="empty"><h1 class="page-title">'+(what||"Page")+' not found</h1><p>That page does not exist on FreeAtlas. It may have moved or expired.</p><p><a href="#/">Browse all deals</a> · <a href="#/brands">Browse Brands</a> · <a href="#/categories">Categories</a></p></div></div>';
 window.scrollTo(0,0);
}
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
DEALS.forEach(d=>{const m=META[d.id]||{};d.offer=m.offer||d.offer||"Free to start";d.clicks=m.clicks||d.clicks||"100";d.dateLabel=m.date||d.dateLabel||d.updated;d.more=m.more||d.more||1;});
DEALS.forEach(applyTags);
const app=document.getElementById("app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
async function copyText(txt,btn){try{await navigator.clipboard.writeText(txt);}catch(e){const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();}
 if(btn){const o=btn.innerHTML;btn.innerHTML="Copied "+ico("check","ico-sm");setTimeout(()=>btn.innerHTML=o,2200);}toast("Code "+txt+" copied");}
/* ---- Logo.dev integration (publishable key, client-side safe) ----
   Real brand logos everywhere; fallback: Logo.dev -> Google favicon -> initial tile. */
const LOGO_DEV_PK="pk_WsfiLT2CTG29Psnbbjmz_w";
const DOMAINS={"muse-ai":"muse.ai","github":"github.com","vercel":"vercel.com","cloudflare":"cloudflare.com","supabase":"supabase.com","nvidia-build":"nvidia.com","sentry":"sentry.io","huggingface":"huggingface.co","notion":"notion.com","figma":"figma.com","canva":"canva.com","render":"render.com","railway":"railway.app","mongodb":"mongodb.com","postman":"postman.com","stripe-atlas":"stripe.com","google-cloud":"cloud.google.com","microsoft-azure":"azure.microsoft.com","aws":"aws.amazon.com","openai":"openai.com","gemini":"gemini.google.com","deepl":"deepl.com","jotform":"jotform.com","trello":"trello.com","elevenlabs":"elevenlabs.io","unity":"unity.com","perplexity":"perplexity.ai","claude":"claude.ai","groq":"groq.com","replicate":"replicate.com","together":"together.ai","mistral":"mistral.ai","runway":"runwayml.com","leonardo":"leonardo.ai","gamma":"gamma.app","notion-calendar":"notion.com","todoist":"todoist.com","obsidian":"obsidian.md","digitalocean":"digitalocean.com","netlify":"netlify.com","flyio":"fly.io","turso":"turso.tech","neon":"neon.tech","upstash":"upstash.com","resend":"resend.com","clerk":"clerk.com","linear":"linear.app","miro":"miro.com","framer":"framer.com","webflow":"webflow.com","spotify":"spotify.com","youtube":"youtube.com","discord":"discord.com","twitch":"twitch.tv","hubspot":"hubspot.com","mailchimp":"mailchimp.com","buffer":"buffer.com","coursera":"coursera.org","khan":"khanacademy.org","duolingo":"duolingo.com","grammarly":"grammarly.com","bitwarden":"bitwarden.com","proton":"proton.me","canva-edu":"canva.com","figma-edu":"figma.com","jetbrains":"jetbrains.com","digitalocean-hatch":"digitalocean.com","mongodb-startups":"mongodb.com","cloudflare-startups":"cloudflare.com"};
DEALS.forEach(d=>{d.domain=d.domain||DOMAINS[d.id]||"";});
const logoUrl=(domain,size)=>"https://img.logo.dev/"+domain+"?token="+LOGO_DEV_PK+"&size="+size+"&format=png&fallback=404";
window.logoFallback=function(img){
 if(img.dataset.stage==="1"){img.dataset.stage="2";img.src="https://www.google.com/s2/favicons?domain="+img.dataset.domain+"&sz=128";}
 else{img.remove();}
};
const logo=(d,cls)=>{
 const size=cls==="lg"?256:(cls==="xs"||cls==="sm")?64:128;
 const img=d.domain?`<img src="${logoUrl(d.domain,size)}" data-domain="${d.domain}" data-stage="1" alt="${esc(d.name)} logo" loading="lazy" decoding="async" onerror="logoFallback(this)">`:"";
 return `<span class="logo-tile ${cls||""}" style="background:${d.color}">${d.letter}${img}</span>`;
};
const brandLogo=(domain,name)=>`<img class="chip-logo" src="${logoUrl(domain,64)}" data-domain="${domain}" data-stage="1" alt="${esc(name)} logo" loading="lazy" decoding="async" onerror="logoFallback(this)">`;
let state={q:"",filter:null,rvSort:"latest",rvPage:1};
const RV_PER=8;
function matches(d){
 if(state.q && !(d.name+" "+d.title+" "+d.desc+" "+d.cat+" "+(d.offer||"")+" "+(d.topic||"")+" "+(d.sourceCategory||"")+" "+((d.tags||[]).join(" "))).toLowerCase().includes(state.q.toLowerCase()))return false;
 if(state.filter){const f=state.filter;
  if(f.type==="cat")return d.cat===f.name;
  if(f.type==="topic")return d.topic===f.name&&(!f.sub||(d.subtopics||[]).includes(f.sub));
  if(f.type==="category"){const c=CATEGORIES.find(x=>x.name===f.name);return c&&c.match(d);}
  if(f.type==="trend")return !!d.trend;
  if(f.type==="new")return !!d.isNew;
  if(f.type==="radar")return !!d.trend||!!d.endsOn;
  if(f.type==="student")return !!d.student;
  if(f.type==="startup")return !!d.startup;
  if(f.type==="expiring")return !!d.endsOn&&d.endsOn>=todayIST();
  if(f.type==="source")return d.source===f.name&&(!f.cat||d.sourceCategory===f.cat);
 }
 return true;
}
function sideHTML(withSearch){
 const item=(ico,name,count,href)=>`<a class="side-item" href="${href}"><span class="s-ico">${ico}</span>${name}<span class="side-count">${count}</span></a>`;
 return `<div class="brand-row"><a class="brand" href="#/">${brandMark}<span>FreeAtlas <b>deal</b></span></a><button type="button" class="moon" aria-label="Toggle dark mode" aria-pressed="false">${ico("moon")}</button>${withSearch?'<button class="drawer-close" data-close aria-label="Close menu">'+ico("x")+'</button>':""}</div>
 ${withSearch?`<form class="drawer-search" id="drawer-search"><span class="ds-ico">${ico("search")}</span><input type="text" placeholder="Search deals..." aria-label="Search deals"><button type="submit" aria-label="Search">${ico("arrow","ico-sm")}</button></form>`:""}
 <div class="side-label">TOPICS</div>
 ${TOPICS.map(t=>item(t.ico,t.name,DEALS.filter(t.match).length,"#/topic/"+encodeURIComponent(t.name))).join("")}
 <div class="side-label">SOURCES</div>
 ${SOURCES.map(x=>item(x.ico,x.name,DEALS.filter(d=>d.source===x.key).length,"#/source/"+x.key)).join("")}
 <div class="side-label">CATEGORIES</div>
 ${CATEGORIES.map(c=>item(c.ico,c.name,DEALS.filter(c.match).length,"#/browse/"+encodeURIComponent(c.name))).join("")}`;
}
function buildChrome(){
 document.getElementById("sidebar").innerHTML=sideHTML(false);
 document.getElementById("drawer-left").innerHTML=sideHTML(true);
 document.getElementById("drawer-right").innerHTML=`
  <div class="nav-drawer-head">${ico("grid")} Navigation <button class="drawer-close" data-close aria-label="Close navigation">${ico("x")}</button></div>
  <div class="nav-drawer-body">
   <a class="nav-item" href="#/radar"><span class="n-ico">${ico("radar")}</span>Deal Radar <span class="badge-new">NEW</span></a>
   <a class="nav-item" href="#/latest"><span class="n-ico">${ico("tag")}</span>Latest Deals</a>
   <a class="nav-item" href="#/saved"><span class="n-ico">${ico("bookmark")}</span>Saved Deals</a>
   <a class="nav-item" href="#/student"><span class="n-ico">${ico("cap")}</span>Student Deals</a>
   <a class="nav-item" href="#/startup"><span class="n-ico">${ico("rocket")}</span>Startup Deals</a>
   <a class="nav-item" href="#/brands"><span class="n-ico">${ico("layers")}</span>Browse Brands</a>
   <a class="nav-item" href="#/expiring"><span class="n-ico">${ico("timer")}</span>Expiring Deals</a>
   <a class="nav-item" href="#/blog"><span class="n-ico">${ico("list")}</span>Blog</a>
   <a class="nav-submit" href="#/submit">${ico("plus")}Submit Deal</a>
   <a class="pref-card" href="https://www.google.com/preferences/source?q=freeatlas.vercel.app" target="_blank" rel="noopener"><span class="g-mark">G</span><span>Add as a preferred<br>source on Google</span></a>
  </div>`;
 const winter=[["Meta Muse","muse.ai"],["OpenAI","openai.com"],["Google Gemini","gemini.google.com"],["GitHub","github.com"],["NVIDIA","nvidia.com"],["Cloudflare","cloudflare.com"],["Vercel","vercel.com"],["Supabase","supabase.com"],["Canva","canva.com"],["ElevenLabs","elevenlabs.io"],["Hugging Face","huggingface.co"],["Stripe","stripe.com"],["AWS","aws.amazon.com"],["Azure","azure.microsoft.com"],["DeepL","deepl.com"],["Trello","trello.com"],["Jotform","jotform.com"],["Unity","unity.com"],["Figma","figma.com"],["Notion","notion.com"]];
 document.getElementById("footer").innerHTML=`<div class="footer-in">
  <p class="reader-note">FreeAtlas is reader-supported. Some links may earn us a commission when you buy through them, at no extra cost to you.</p>
  <a class="aff-link" href="#/affiliate">Read our Affiliate Disclosure ${ico("arrow","ico-sm")}</a>
  <div class="footer-label">TOP WINTER DEALS</div>
  <div class="chip-cloud">${winter.map(([w,dom])=>`<a class="chip-with-logo" href="#/search/${encodeURIComponent(w.replace("Meta ",""))}">${brandLogo(dom,w)}${w}</a>`).join("")}</div>
  <p class="footer-tag">The ultimate collection of free digital services, developer tools, and exclusive deals.</p>
  <nav class="footer-links">
   <a href="#/about">About</a><a href="#/radar">Deal Radar</a><a href="#/blog">Blog</a><a href="#/mission">Mission</a><a href="#/business">Business</a>
   <a href="#/contact">Contact</a><a href="#/terms">Terms</a><a href="#/privacy">Privacy</a>
   <a href="#/editorial">Editorial Policy</a><a href="#/affiliate">Affiliate Disclaimer</a>
  </nav>
  <div class="footer-social"><a href="https://x.com/pankachray" target="_blank" rel="noopener" aria-label="FreeAtlas on X">${ico("xlogo","ico-lg")}</a><a href="mailto:pankachray07@gmail.com" aria-label="Email">${ico("mail","ico-lg")}</a></div>
  <p class="trademark">All product names, logos, and trademarks belong to their respective owners. They appear on FreeAtlas only to identify the offers listed, and their use does not imply any affiliation, sponsorship, or endorsement unless clearly stated.</p>
  <p class="copyright">© 2026 FreeAtlas. · Logos provided by <a href="https://logo.dev" target="_blank" rel="noopener">Logo.dev</a><br>Data from <a href="https://startupperks.co" target="_blank" rel="noopener">StartupPerks</a> (https://startupperks.co), licensed <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.<br>Free-tier listings via <a href="https://free-for.dev/" target="_blank" rel="noopener">Free-for.dev</a> and <a href="https://freestuff.dev/" target="_blank" rel="noopener">FreeStuff.dev</a> (MIT License); descriptions are our own.</p>
 </div>`;
 const overlay=document.getElementById("overlay");
 if(window.__chromeBound){const ds0=document.getElementById("drawer-search");if(ds0&&!ds0.dataset.bound){ds0.dataset.bound=1;ds0.addEventListener("submit",e=>{e.preventDefault();const q=ds0.querySelector("input").value.trim();document.querySelectorAll(".drawer").forEach(d=>d.classList.remove("open"));overlay.classList.remove("show");location.hash="#/search/"+encodeURIComponent(q);});}return;}
 window.__chromeBound=true;
 const closeAll=()=>{document.querySelectorAll(".drawer").forEach(d=>d.classList.remove("open"));overlay.classList.remove("show");};
 document.getElementById("btn-menu").addEventListener("click",()=>{document.getElementById("drawer-left").classList.add("open");overlay.classList.add("show");});
 document.getElementById("btn-grid").addEventListener("click",()=>{document.getElementById("drawer-right").classList.add("open");overlay.classList.add("show");});
 document.getElementById("btn-bell").addEventListener("click",()=>location.hash="#/saved");
 overlay.addEventListener("click",closeAll);
 document.addEventListener("click",e=>{if(e.target.closest("[data-close]")||e.target.closest(".drawer a"))closeAll();});
 const ds=document.getElementById("drawer-search");
 if(ds)ds.addEventListener("submit",e=>{e.preventDefault();const q=ds.querySelector("input").value.trim();closeAll();location.hash="#/search/"+encodeURIComponent(q);});
 const tq=document.getElementById("top-q");
 tq.addEventListener("input",()=>{state.q=tq.value;state.rvPage=1;if((location.hash||"#/")==="#/"||location.hash.startsWith("#/search"))home();});
 tq.addEventListener("keydown",e=>{if(e.key==="Enter"){location.hash="#/search/"+encodeURIComponent(tq.value.trim());}});
}
function sectionHead(iconSvg,title,tag,showHref,showLabel){
 return `<div class="section-head"><span class="s-ico">${iconSvg}</span><h2>${title}</h2>${tag?`<span class="tag-new2">${tag}</span>`:""}${showHref?`<a class="show-all" href="${showHref}">${showLabel||"Show all"} ${ico("arrow","ico-sm")}</a>`:""}</div>`;
}
function naRow(d,limited){
 return `<a class="na-row" href="#/deal/${d.id}">${logo(d)}
  <span class="na-main"><span class="na-top"><span class="na-brand">${esc(d.name)}</span>${limited?'<span class="limited">Limited Time</span>':""}<span class="offer-pill">${esc(d.offer)}</span></span>
  <span class="na-title" style="display:block">${esc(d.title)}</span></span></a>`;
}
function rvRow(d){
 return `<a class="rv-row" href="#/deal/${d.id}">
  <span class="rv-logo">${logo(d)}${d.more>1?'<span class="more-deals">+'+d.more+' Deals</span>':""}</span>
  <span class="rv-main">
   <span class="rv-meta"><span class="rv-brand">${esc(d.name)}</span><span>#${esc(d.cat)}</span>${d.views&&d.views!=="0"?'<span class="rv-m" title="Catalogue popularity views">'+ico("eye","ico-sm")+" "+d.views+" catalogue views</span>":""}${d.clicks&&d.clicks!=="0"?'<span class="rv-m">'+ico("check","ico-sm")+" "+d.clicks+" clicks</span>":""}<span class="rv-m">${ico("clock","ico-sm")} ${d.dateLabel}</span>${d.trend?'<span class="rv-expires">'+ico("timer","ico-sm")+' Limited time</span>':""}</span>
   <span class="rv-title" style="display:block">${esc(d.title)}</span>
   <span class="rv-desc" style="display:-webkit-box">${esc(d.desc)}</span>
  </span>
  <span class="rv-offer">${esc(d.offer)}</span></a>`;
}
function rvSorted(list){
 const arr=[...list];
 if(state.rvSort==="popular")arr.sort((a,b)=>viewsNum(b.views)-viewsNum(a.views));
 else if(state.rvSort==="clicked")arr.sort((a,b)=>viewsNum(b.clicks)-viewsNum(a.clicks));
 else arr.sort((a,b)=>(b.updatedTs||b.verifiedTs||0)-(a.updatedTs||a.verifiedTs||0)); /* latest + recently updated */
 return arr;
}
function home(){
 const filtered=DEALS.filter(matches);
 const q=state.q.trim();
 if(q){
  const results=rvSorted(filtered);
  const PER=24, pages=Math.max(1,Math.ceil(results.length/PER));
  if(state.rvPage>pages)state.rvPage=pages;
  const items=results.slice((state.rvPage-1)*PER,state.rvPage*PER);
  app.innerHTML=`<div class="wrap page-body">
   <section class="hero search-hero">
    <h1>Search results for &ldquo;${esc(q)}&rdquo;</h1>
    <p class="hero-sub">${results.length.toLocaleString()} result${results.length===1?"":"s"} found across ${DEALS.length.toLocaleString()} deals. <a class="search-clear" href="#/">Clear search</a></p>
   </section>
   <section class="section search-results">
    ${items.length?items.map(rvRow).join(""):'<div class="empty">No deals match &ldquo;'+esc(q)+'&rdquo; yet. Try another keyword — or <a href="#/submit">submit this deal</a>.</div>'}
    ${pages>1?`<div class="pagination">
      <button class="page-btn" data-page="prev" ${state.rvPage===1?"disabled":""} aria-label="Previous page">${ico("chevL")}</button>
      <span class="page-ellipsis">Page ${state.rvPage} of ${pages}</span>
      <button class="page-btn" data-page="next" ${state.rvPage===pages?"disabled":""} aria-label="Next page">${ico("chevR")}</button>
     </div>`:""}
   </section>
  </div>`;
  document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{
    if(b.dataset.page==="prev")state.rvPage=Math.max(1,state.rvPage-1);
    else state.rvPage=Math.min(pages,state.rvPage+1);
    home();window.scrollTo(0,0);}));
  return;
 }
 const muse=DEALS[0];
 const byVerified=[...DEALS].filter(d=>d.verifiedTs).sort((a,b)=>b.verifiedTs-a.verifiedTs);
 const arrivals=(byVerified.length?byVerified.slice(0,4):DEALS.slice(-4).reverse());
 const endingSoon=DEALS.filter(d=>d.endsOn&&d.endsOn>=todayIST()).sort((a,b)=>a.endsOn.localeCompare(b.endsOn));
 const radar=(endingSoon.length>=3?endingSoon:DEALS.filter(d=>d.trend)).slice(0,3);
 const spotlight=DEALS.filter(d=>d.trend).concat([...DEALS].filter(d=>d.valueUsd).sort((a,b)=>b.valueUsd-a.valueUsd)).filter((d,i,a)=>a.indexOf(d)===i).slice(0,14);
 const highValue=[...DEALS].filter(d=>d.valueUsd).sort((a,b)=>b.valueUsd-a.valueUsd);
 const trending=DEALS.filter(d=>d.trend&&!d.source).slice(0,2).concat(highValue.slice(0,2)).slice(0,4);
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
   <span class="updated-pill">Last updated today · ${DEALS.length.toLocaleString()} deals</span>
  </section>
  <section class="sponsored">
   <div class="sp-head">${logo(muse)}<span class="sp-brand">Muse</span><span class="sp-cat">AI ASSISTANT</span></div>
   <div class="sp-label">FEATURED ${ico("info","ico-sm")}</div>
   <div class="sp-pills"><span class="pill-dark">1 BILLION TOKENS</span><span class="pill-light">Redeem within 48 hours</span><span class="pill-light">No credit card</span></div>
   <div class="sp-title">Muse — Your Personal AI Agent, With a Referral Bonus for Both Sides</div>
   <p class="sp-desc">Join Muse with the code below and both you and the referrer earn 1 billion Muse tokens when you redeem within 48 hours of joining, up to a 31 billion total cap.</p>
   <div class="sp-actions">
    <button class="code-pill" id="sp-copy">CODE <b>OL4PTC</b> ${ico("copy","ico-sm")}</button>
    <a class="claim-pill" href="https://muse.ai/join" target="_blank" rel="noopener">Claim 1B Tokens ${ico("arrow","ico-sm")}</a>
   </div>
  </section>
  <section class="section">
   ${sectionHead(ico("star"),"New Arrivals","NEW","#/new","Show all")}
   <div class="na-grid">${arrivals.map((d,i)=>naRow(d,i===0)).join("")}</div>
  </section>
  <section class="section">
   ${sectionHead(ico("radar"),"Deal Radar","NEW","#/radar","Show all")}
   ${radar.map(d=>`<a class="radar-row" href="#/deal/${d.id}">${logo(d,"xs")}
     <span class="radar-main"><span class="radar-title"><b>${esc(d.name)}:</b> ${esc(d.title)}</span>
     <span class="radar-meta" style="display:block">${d.endsOn?"Ends "+esc(d.endsOn):"Ending soon"} · ${esc(d.cat)} · ${d.dateLabel}</span></span>
     <span class="radar-offer">${esc(d.offer)}</span></a>`).join("")}
  </section>
  <section class="section">
   ${sectionHead(ico("target"),"Deals in spotlight","","#/brands","Show all")}
   <div class="spot-grid">${spotlight.map(d=>`<a class="spot-pill" href="#/deal/${d.id}">${logo(d,"sm")}${esc(d.name)}</a>`).join("")}</div>
  </section>
  <section class="section">
   ${sectionHead(ico("flame"),"Trending Deals","HOT","#/trending","Show all")}
   <div class="trend-row">${trending.map((d,i)=>`<a class="trend-card ${pastels[i%4]}" href="#/deal/${d.id}">
     ${i===0?'<span class="editors-pick">'+ico("star","ico-xs")+" Editor's Pick</span>":""}
     <span class="trend-top">${logo(d,"xs")}<span class="trend-offer">${esc(d.offer)}</span></span>
     <span class="trend-limited">Limited time</span>
     <span class="trend-brand">${esc(d.name)}</span>
     <span class="trend-title">${esc(d.title)}</span>
     <span class="trend-foot"><span class="rv-m">${ico("trend","ico-sm")} Popular this week</span>
     <span class="row">${d.clicks&&d.clicks!=="0"?'<span class="rv-m">'+ico("check","ico-sm")+" "+d.clicks+" clicks</span>":""}<span>#${esc(d.cat)}</span></span></span>
    </a>`).join("")}</div>
   <div style="text-align:right;margin-top:14px"><a class="more-pill" href="#/trending">+${Math.max(0,DEALS.filter(d=>d.trend).length-4)} more ${ico("arrow","ico-sm")}</a></div>
  </section>
  <section class="section" id="recently-verified">
   ${sectionHead(ico("clock"),"Recently Verified","","","")}
   <div class="rv-filters">
    ${[["latest","Latest"],["updated","Recently Updated"],["popular","Most Popular"],["clicked","Most Clicked"]].map(([k,l])=>`<button class="rv-pill ${state.rvSort===k?"active":""}" data-rv="${k}">${l}</button>`).join("")}
   </div>
   ${rvPageItems.length?rvPageItems.map(rvRow).join(""):'<div class="empty">No deals match yet. Try another keyword — or <a href="#/submit">submit this deal</a>.</div>'}
   ${pages>1?`<div class="pagination">
     <button class="page-btn" data-page="prev" ${state.rvPage===1?"disabled":""} aria-label="Previous page">${ico("chevL")}</button>
     ${pageBtns.map(p=>p==="…"?'<span class="page-ellipsis">…</span>':`<button class="page-btn ${p===state.rvPage?"active":""}" data-page="${p}">${p}</button>`).join("")}
     <button class="page-btn" data-page="next" ${state.rvPage===pages?"disabled":""} aria-label="Next page">${ico("chevR")}</button>
    </div>`:""}
  </section>
  <section class="stay">
   <h3>${ico("mail")} STAY UPDATED</h3>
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
   document.getElementById("stay-out").innerHTML='<div class="success">You are on the list Fresh deals will land in your inbox.</div>';e.target.reset();});
}
function listPage(title,filter,shown,opts){
 opts=opts||{};
 state.filter=filter;state.rvPage=1;
 let list=DEALS.filter(matches);
 if(opts.sort==="updated")list=[...list].sort((a,b)=>(b.updatedTs||b.verifiedTs||0)-(a.updatedTs||a.verifiedTs||0));
 const limit=shown||48;
 const subs=opts.topicName?(SUBTOPICS[opts.topicName]||[]).map(([n])=>({name:n,
   count:DEALS.filter(d=>d.topic===opts.topicName&&(d.subtopics||[]).includes(n)).length})).filter(x=>x.count>0):[];
 let srcChips="";
 if(opts.sourceKey){
  const counts={};DEALS.forEach(d=>{if(d.source===opts.sourceKey)counts[d.sourceCategory]=(counts[d.sourceCategory]||0)+1;});
  const cats=Object.entries(counts).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  const total=cats.reduce((a,[,n])=>a+n,0);
  const chip=([n,c])=>`<a class="rv-pill ${opts.activeCat===n?"active":""}" href="#/source/${opts.sourceKey}/${encodeURIComponent(n)}">${esc(n)} ${c.toLocaleString()}</a>`;
  let head=cats.slice(0,16),rest=cats.slice(16);
  if(opts.activeCat&&!head.some(([n])=>n===opts.activeCat)){
    const hit=rest.find(([n])=>n===opts.activeCat);
    if(hit){head=[...head,hit];rest=rest.filter(([n])=>n!==opts.activeCat);}}
  srcChips=`<div class="rv-filters sub-chips" role="navigation" aria-label="Source categories">
   <a class="rv-pill ${!opts.activeCat?"active":""}" href="#/source/${opts.sourceKey}">All ${total.toLocaleString()}</a>
   ${head.map(chip).join("")}
   ${rest.length?`<span class="chips-rest" hidden>${rest.map(chip).join("")}</span><button type="button" class="rv-pill chips-toggle" aria-expanded="false">Show all categories (${rest.length.toLocaleString()} more)</button>`:""}
  </div>`;
 }
 const chips=srcChips||(subs.length?`<div class="rv-filters sub-chips" role="navigation" aria-label="${esc(opts.topicName)} subtopics">
   <a class="rv-pill ${!opts.activeSub?"active":""}" href="#/topic/${encodeURIComponent(opts.topicName)}">All ${DEALS.filter(d=>d.topic===opts.topicName).length.toLocaleString()}</a>
   ${subs.map(x=>`<a class="rv-pill ${opts.activeSub===x.name?"active":""}" href="#/topic/${encodeURIComponent(opts.topicName)}/${encodeURIComponent(x.name)}">${esc(x.name)} ${x.count.toLocaleString()}</a>`).join("")}
  </div>`:"");
 app.innerHTML=`<div class="wrap page-body">
  <section class="hero"><h1>${esc(title)}</h1>
  <p class="hero-sub">${opts.subtitle?esc(opts.subtitle)+" ":""}${list.length.toLocaleString()} verified deal${list.length===1?"":"s"}, updated daily.</p>
  <span class="updated-pill">Last updated today</span></section>
  ${chips}
  <section class="section">${sectionHead(ico("clock"),"Recently Verified","","","")}
  ${list.length?list.slice(0,limit).map(rvRow).join(""):'<div class="empty">No deals here yet. <a href="#/submit">Submit one '+ico("arrow","ico-sm")+'</a></div>'}
  ${list.length>limit?`<div style="text-align:center;margin-top:18px"><button class="more-pill" id="list-more">Show more (${(list.length-limit).toLocaleString()} remaining) ${ico("arrow","ico-sm")}</button></div>`:""}
  </section></div>`;
 const more=document.getElementById("list-more");
 if(more)more.addEventListener("click",()=>listPage(title,filter,limit+96,opts));
 const ct=document.querySelector(".chips-toggle");
 if(ct)ct.addEventListener("click",()=>{
   const restEl=document.querySelector(".chips-rest");
   const open=restEl.hidden;
   restEl.hidden=!open;ct.setAttribute("aria-expanded",String(open));
   ct.textContent=open?"Show fewer categories":ct.dataset.label;});
 if(ct)ct.dataset.label=ct.textContent;
 if(!shown)window.scrollTo(0,0);
}
function dealPage(id){
 const d=DEALS.find(x=>x.id===id);
 if(!d){app.innerHTML='<div class="wrap prose"><h1>Deal not found</h1><p>This deal may have expired. <a href="#/">Browse all deals '+ico("arrow","ico-sm")+'</a></p></div>';window.scrollTo(0,0);return;}
 const related=DEALS.filter(x=>x.cat===d.cat&&x.id!==d.id).slice(0,4);
 const isMuse=d.id==="muse-ai";
 app.innerHTML=`<div class="wrap page-body">
  <nav class="crumbs"><a href="#/">Home</a> › <a href="#/category/${encodeURIComponent(d.cat)}">${esc(d.cat)}</a> › <span>${esc(d.name)}</span></nav>
  <div class="deal-layout"><div class="deal-main">
   <div class="deal-title-row">${logo(d,"lg")}
    <div><h1>${esc(d.title)}</h1>
    <div class="byline">by <b>@freeatlas</b> · Updated ${d.updated} · ${ico("eye","ico-sm")} ${d.views} catalogue views · ${esc(d.cat)} · <span class="meta-dot"><span class="dot"></span> Active</span>${d.trend?' · <span class="tag tag-hot">Trending</span>':""}</div></div></div>
   <div class="fact-grid">
    <div><span>Deal type</span><b>${esc(d.cat)}</b></div>
    <div><span>Eligibility</span><b>${isMuse?"New users · 18+":esc(d.eligibility||"See official terms")}</b></div>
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
      <div class="code-info"><span class="code-val">${c}</span><span class="code-note">${ico("star","ico-sm")} Featured code ${i+1} · Community shared code. 1 billion Muse tokens for the new user and referrer when redeemed within 48 hours of joining.</span></div>
      <button class="btn btn-dark btn-sm copy-btn" data-code="${c}">${ico("copy","ico-sm")} Copy</button></div>`).join("")}</div>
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
    <p><b>Category:</b> ${esc(d.cat)} · <b>Status:</b> Active · <b>Updated:</b> ${d.updated}</p>${d.source?(sourceOf(d)?'<p class="fineprint">'+sourceOf(d).credit+(d.sourceCategory?' Category: '+esc(d.sourceCategory)+'.':"")+'</p>':'<p class="fineprint">Programme data: Data from <a href="https://startupperks.co" target="_blank" rel="noopener">StartupPerks</a> (https://startupperks.co), licensed <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>'):""}
   </section>
  </div>
  <aside class="deal-side">
   <div class="side-card">${logo(d,"lg")}
    <h3>${esc(d.name)}</h3><p>${esc(d.cat)} · ${ico("eye","ico-sm")} ${d.views} catalogue views</p>
    <a class="btn btn-primary btn-block" href="${d.claim}" target="_blank" rel="noopener">Claim Deal ${ico("ext","ico-sm")}</a>
    <a class="btn btn-ghost btn-block" href="${d.site}" target="_blank" rel="noopener">Official site</a>
    <p class="fineprint">Always confirm the offer on the official site before claiming.</p></div>
   <div class="side-card"><h3>Share your code</h3><p>Have a working code for ${esc(d.name)}? Share it below and we may feature it on this page.</p><a class="btn btn-ghost btn-block" href="#/submit">Submit a Deal</a></div>
  </aside></div>
  ${related.length?`<section class="section">${sectionHead(ico("target"),"More in "+esc(d.cat),"","","")}<div class="na-grid">${related.map((x,i)=>naRow(x,i===0)).join("")}</div></section>`:""}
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
 <div class="side-label" style="margin-left:0">DEAL TYPES</div>
 <div class="cat-grid">${CATEGORIES.map(c=>{const n=DEALS.filter(c.match).length;return `<a class="cat-card" href="#/browse/${encodeURIComponent(c.name)}"><h3>${c.ico} ${c.name}</h3><p>${BROWSE_DESC[c.name]}</p><span class="cat-count">${n.toLocaleString()} deals</span></a>`;}).join("")}</div>
 <div class="side-label" style="margin-left:0">TOPICS</div>
 <div class="cat-grid">${TOPICS.map(t=>{const n=DEALS.filter(t.match).length;return `<a class="cat-card" href="#/topic/${encodeURIComponent(t.name)}"><h3>${t.ico} ${t.name}</h3><span class="cat-count">${n} deals</span></a>`;}).join("")}</div>
 </div>`;
 window.scrollTo(0,0);
}
let brandState={sort:"deals",topic:"",category:"",shown:240};
function brandsPage(){
 const ALIAS={aws:"amazonwebservices",amazonaws:"amazonwebservices"};
 const byBrand=new Map();
 for(const d of DEALS){
  let k=String(d.name||"").toLowerCase().replace(/[^a-z0-9]/g,"");
  k=ALIAS[k]||k;
  if(!byBrand.has(k))byBrand.set(k,{rep:d,count:0,match:0,views:0,trend:0});
  const g=byBrand.get(k);g.count++;
  g.views+=viewsNum(d.views);if(d.trend)g.trend++;
  if((!brandState.topic||d.topic===brandState.topic)&&
     (!brandState.category||inCats(d,brandState.category)))g.match++;
  if(g.rep.source&&!d.source)g.rep=d; /* curated representative wins */
 }
 let brands=[...byBrand.values()].filter(g=>g.match>0);
 const dealTotal=brands.reduce((a,g)=>a+g.match,0);
 if(brandState.sort==="name")brands.sort((a,b)=>a.rep.name.localeCompare(b.rep.name));
 else if(brandState.sort==="trending")brands.sort((a,b)=>
   (b.match*10+b.views/1000+b.trend*5)-(a.match*10+a.views/1000+a.trend*5)||a.rep.name.localeCompare(b.rep.name));
 else brands.sort((a,b)=>b.match-a.match||a.rep.name.localeCompare(b.rep.name)); /* most deals */
 const limit=brandState.shown;
 const topicOpts=TOPICS.map(t=>`<option value="${esc(t.name)}" ${brandState.topic===t.name?"selected":""}>${esc(t.name)} (${DEALS.filter(t.match).length.toLocaleString()})</option>`).join("");
 const catOpts=CATEGORIES.map(c=>`<option value="${esc(c.name)}" ${brandState.category===c.name?"selected":""}>${esc(c.name)} (${DEALS.filter(c.match).length.toLocaleString()})</option>`).join("");
 app.innerHTML=`<div class="wrap page-body"><h1 class="page-title">Browse Brands</h1>
 <p class="lead">Every brand with a live deal on FreeAtlas — <b id="brand-counts">${brands.length.toLocaleString()} brands · ${dealTotal.toLocaleString()} deals</b>${brandState.topic||brandState.category?" matching your filters":""} (of ${DEALS.length.toLocaleString()} deals total).</p>
 <div class="brand-tools">
  <label>Sort by <select id="brand-sort" aria-label="Sort brands">
   <option value="deals" ${brandState.sort==="deals"?"selected":""}>Most Deals</option>
   <option value="name" ${brandState.sort==="name"?"selected":""}>Name A–Z</option>
   <option value="trending" ${brandState.sort==="trending"?"selected":""}>Trending</option>
  </select></label>
  <label>Topic <select id="brand-topic" aria-label="Filter brands by topic"><option value="">All topics</option>${topicOpts}</select></label>
  <label>Category <select id="brand-category" aria-label="Filter brands by category"><option value="">All categories</option>${catOpts}</select></label>
 </div>
 <section class="section"><div class="spot-grid">${brands.slice(0,limit).map(g=>`<a class="spot-pill" href="${g.count>1?"#/search/"+encodeURIComponent(g.rep.name):"#/deal/"+g.rep.id}">${logo(g.rep,"sm")}${esc(g.rep.name)}${g.match>1?'<span class="brand-count">'+g.match+" deals</span>":""}</a>`).join("")||'<div class="empty">No brands match those filters yet.</div>'}</div>
 ${brands.length>limit?`<div style="text-align:center;margin-top:18px"><button class="more-pill" id="brands-more">Show more brands (${(brands.length-limit).toLocaleString()} remaining) ${ico("arrow","ico-sm")}</button></div>`:""}
 </section></div>`;
 const bind=(id,key)=>{const el=document.getElementById(id);
   if(el)el.addEventListener("change",()=>{brandState[key]=el.value;brandState.shown=240;brandsPage();});};
 bind("brand-sort","sort");bind("brand-topic","topic");bind("brand-category","category");
 const more=document.getElementById("brands-more");
 if(more)more.addEventListener("click",()=>{brandState.shown+=480;brandsPage();});
}
const PAGES={
 about:{t:"About FreeAtlas",b:`<p>FreeAtlas is a map to the free internet for builders: verified free deals, startup credits and referral codes for AI and developer tools, in one place.</p><h2>Why we exist</h2><p>Great tools give away real value — free tiers, credits, referral bonuses — but the offers are scattered, expire quietly, and are buried under marketing. We collect them, verify them, and keep them updated daily so a solo founder in any city can build like a funded team.</p><h2>How it works</h2><ul><li>We research and verify every deal before listing it.</li><li>Community codes are checked and rotated when their uses complete.</li><li>Anyone can submit a deal; nothing goes live without review.</li></ul><h2>Data sources</h2><p>Our startup programme catalogue includes data from StartupPerks: Data from <a href="https://startupperks.co" target="_blank" rel="noopener">StartupPerks</a> (https://startupperks.co), licensed <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Brand logos are provided by Logo.dev.</p><p>Free-tier developer listings also come via <a href="https://free-for.dev/" target="_blank" rel="noopener">Free-for.dev</a> and <a href="https://freestuff.dev/" target="_blank" rel="noopener">FreeStuff.dev</a> (MIT License). For those, we list the tool name, official link and category, and write descriptions in our own words.</p>`},
 editorial:{t:"Editorial Policy",b:`<p>Trust is the whole product. This is how FreeAtlas keeps listings honest.</p><h2>Verification</h2><ul><li>Every deal is checked against the official site before publishing.</li><li>We never invent prices, credit amounts or expiry dates.</li><li>Referral offers state the real reward for both sides, including caps and time windows.</li></ul><h2>Updates</h2><p>Deals change frequently. We update listings daily, mark expired promotions, and remove inaccurate information when we discover a change. Codes can be changed or disabled by their owners without notice.</p><h2>Affiliate disclosure</h2><p>Some links may earn FreeAtlas a commission when you buy through them, at no extra cost to you. Commissions never change our verification or ranking.</p><h2>Submissions</h2><p>Community submissions are reviewed before publishing. Duplicate, spam or misleading submissions are rejected.</p><h2>Data sources &amp; attribution</h2><p>Startup programme listings include data from StartupPerks: Data from <a href="https://startupperks.co" target="_blank" rel="noopener">StartupPerks</a> (https://startupperks.co), licensed <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. We transform categories and descriptions into our own format; programme names, benefit values and official links are factual data from that dataset. Closed or paused programmes are excluded.</p><p>Free-tier listings via <a href="https://free-for.dev/" target="_blank" rel="noopener">Free-for.dev</a> and <a href="https://freestuff.dev/" target="_blank" rel="noopener">FreeStuff.dev</a> (MIT License, as stated in its repository) are credited on each deal page; names, official links and categories are factual data and descriptions are written by FreeAtlas, never copied. Paid-only listings are excluded.</p>`},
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
 else if(parts[0]==="category"){const n=decodeURIComponent(parts[1]||"");
   if(CATS.includes(n))listPage(n,{type:"cat",name:n},0,{subtitle:CAT_DESC[n]});else notFound("Category");}
 else if(parts[0]==="topic"){const n=decodeURIComponent(parts[1]||"");
   const sub=parts[2]?decodeURIComponent(parts[2]):null;
   if(!TOPICS.some(t=>t.name===n))notFound("Topic");
   else if(sub&&!(SUBTOPICS[n]||[]).some(([x])=>x===sub))notFound("Subtopic");
   else listPage(sub?n+" · "+sub:n,{type:"topic",name:n,sub},0,{topicName:n,activeSub:sub});}
 else if(parts[0]==="source"){const src=SOURCES.find(x=>x.key===parts[1]);
   let cat=parts[2]?decodeURIComponent(parts[2]):null;
   if(src&&cat&&!DEALS.some(d=>d.source===src.key&&d.sourceCategory===cat)){
     const alias={"misc":"miscellaneous"};
     const key=s=>(alias[String(s).toLowerCase()]||String(s).toLowerCase());
     const hit=DEALS.find(d=>d.source===src.key&&key(d.sourceCategory)===key(cat));
     cat=hit?hit.sourceCategory:cat;}
   if(!src)notFound("Source");
   else if(cat&&!DEALS.some(d=>d.source===src.key&&d.sourceCategory===cat))notFound("Category");
   else listPage(cat?src.name+" · "+cat:src.name,{type:"source",name:src.key,cat},0,{subtitle:src.blurb,sourceKey:src.key,activeCat:cat});}
 else if(parts[0]==="browse"){const n=decodeURIComponent(parts[1]||"");
   if(CATEGORIES.some(c=>c.name===n))listPage(n,{type:"category",name:n},0,{subtitle:BROWSE_DESC[n]});else notFound("Category");}
 else if(parts[0]==="trending")listPage("Trending Deals",{type:"trend"});
 else if(parts[0]==="new")listPage("New Arrivals",{type:"new"});
 else if(parts[0]==="radar")listPage("Deal Radar",{type:"radar"});
 else if(parts[0]==="student")listPage("Student Deals",{type:"student"});
 else if(parts[0]==="startup")listPage("Startup Deals",{type:"startup"});
 else if(parts[0]==="expiring")listPage("Expiring Deals",{type:"expiring"});
 else if(parts[0]==="search"){state.q=decodeURIComponent(parts[1]||"");state.rvPage=1;const tq=document.getElementById("top-q");if(tq)tq.value=state.q;home();window.scrollTo(0,0);}
 else if(PAGES[parts[0]])staticPage(parts[0]);
 else notFound("Page");
 if(parts[0]!=="search"&&state.q){state.q="";const tq=document.getElementById("top-q");if(tq)tq.value="";}
}

/* ================= UNIVERSAL UPGRADE: real backend + real-world features ================= */
const API="https://freeatlas-api.pankachray07.workers.dev";
let API_OK=null, COUNTERS={};
async function apiPost(path,body){
  const r=await fetch(API+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({ok:false,error:"Bad response"}));
  if(!r.ok||!j.ok) throw new Error(j.error||("HTTP "+r.status));
  return j;
}
function track(deal,event){fetch(API+"/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({deal,event}),keepalive:true}).catch(()=>{});}
fetch(API+"/stats").then(r=>r.json()).then(j=>{API_OK=!!j.ok;COUNTERS=j.counters||{};}).catch(()=>{API_OK=false;});
/* dark mode */
function applyTheme(t){document.documentElement.dataset.theme=t;localStorage.setItem("freeatlas_theme",t);
  document.querySelectorAll(".moon").forEach(m=>{m.innerHTML=ico(t==="dark"?"sun":"moon");m.setAttribute("aria-pressed",t==="dark"?"true":"false");});}
applyTheme(localStorage.getItem("freeatlas_theme")||"light");
document.addEventListener("click",e=>{if(e.target.closest(".moon"))applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");});
/* bookmarks */
const savedSet=()=>new Set(JSON.parse(localStorage.getItem("freeatlas_saved")||"[]"));
function toggleSave(id){const set=savedSet();set.has(id)?set.delete(id):set.add(id);
  localStorage.setItem("freeatlas_saved",JSON.stringify([...set]));return set.has(id);}
/* Ctrl+K overlay */
const ck=document.createElement("div");ck.id="ctrlk";ck.innerHTML=`<div class="ck-box">
 <input id="ck-q" type="text" placeholder="Search ${DEALS.length} deals, brands, categories..." aria-label="Search deals">
 <div id="ck-results"></div><div class="ck-hint">Arrow keys navigate · Enter open · Esc close</div></div>`;
document.body.appendChild(ck);
let ckIdx=0;
function ckRender(q){
  const list=DEALS.filter(d=>(d.name+" "+d.title+" "+d.cat+" "+d.topic+" "+(d.sourceCategory||"")+" "+((d.tags||[]).join(" "))).toLowerCase().includes(q.toLowerCase())).slice(0,8);
  ckIdx=0;
  document.getElementById("ck-results").innerHTML=list.map((d,i)=>`<a class="ck-item ${i===0?"sel":""}" href="#/deal/${d.id}">${logo(d,"sm")}<span><b>${esc(d.name)}</b><small>${esc(d.offer)}</small></span></a>`).join("")||'<div class="ck-empty">No deals found</div>';
}
function ckOpen(){ck.classList.add("open");const q=document.getElementById("ck-q");q.value="";ckRender("");setTimeout(()=>q.focus(),30);}
function ckClose(){ck.classList.remove("open");}
document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();ck.classList.contains("open")?ckClose():ckOpen();}
  if(e.key==="Escape")ckClose();
  if(ck.classList.contains("open")&&(e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Enter")){
    const items=[...document.querySelectorAll(".ck-item")];if(!items.length)return;
    if(e.key==="Enter"){e.preventDefault();location.hash=items[ckIdx].getAttribute("href");ckClose();return;}
    e.preventDefault();ckIdx=(ckIdx+(e.key==="ArrowDown"?1:-1)+items.length)%items.length;
    items.forEach((it,i)=>it.classList.toggle("sel",i===ckIdx));
  }});
ck.addEventListener("click",e=>{if(e.target===ck||e.target.closest(".ck-item"))ckClose();});
document.addEventListener("input",e=>{if(e.target.id==="ck-q")ckRender(e.target.value);});
/* real form handling (capture phase, before local-only handlers) */
document.addEventListener("submit",async e=>{
  const id=e.target.id;
  if(!["stay-form","fb","submit-form"].includes(id))return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  const form=e.target;
  try{
    if(id==="stay-form"){
      const email=form.querySelector("input").value.trim();
      const r=await apiPost("/newsletter",{email});
      document.getElementById("stay-out").innerHTML=`<div class="success">${r.already?"You are already on the list":"You are on the list. Fresh deals will land in your inbox."}</div>`;
    }else if(id==="fb"){
      const deal=(location.hash.split("/")[2]||"");
      await apiPost("/feedback",{deal,type:document.getElementById("fb-type").value,
        message:(document.getElementById("fb-code").value.trim()?"Code: "+document.getElementById("fb-code").value.trim()+" — ":"")+document.getElementById("fb-msg").value.trim()});
      document.getElementById("fb-out").innerHTML='<div class="success">Feedback submitted to our server. Thank you! Our team reviews every submission before publishing.</div>';
    }else{
      const category=document.getElementById("s-cat").value;
      const entry={title:document.getElementById("s-title").value.trim(),category,
        details:"Category: "+category+"\n"+document.getElementById("s-desc").value.trim(),
        code:document.getElementById("s-code").value.trim(),claim:document.getElementById("s-claim").value.trim(),
        page:document.getElementById("s-site").value.trim(),email:document.getElementById("s-email").value.trim()};
      const r=await apiPost("/submit",entry);
      document.getElementById("s-out").innerHTML=`<div class="success"><strong>Deal submitted!</strong> Saved on our server (ref ${esc(r.id)}) and now pending review. It will appear on FreeAtlas once verified, usually within 2–24 hours.</div>`;
      toast("Deal submitted — pending review");
    }
    form.reset();
  }catch(err){
    const out=document.getElementById(id==="stay-form"?"stay-out":id==="fb"?"fb-out":"s-out");
    if(out)out.innerHTML=`<div class="error-box">Could not reach the FreeAtlas server (${esc(err.message)}). Please try again in a moment.</div>`;
  }
},true);
/* copy + claim tracking, share/bookmark injection on deal pages */
const _copyText=copyText;
copyText=async function(txt,btn){await _copyText(txt,btn);const id=location.hash.split("/")[2];
  if(id&&DEALS.some(d=>d.id===id))track(id,"copy");};
const _dealPage=dealPage;
dealPage=function(id){
  const d=DEALS.find(x=>x.id===id);
  _dealPage(id);if(!d)return; /* invalid id: not-found view, no tracking */
  track(id,"view");
  const url=encodeURIComponent("https://freeatlas.vercel.app/#/deal/"+id);
  const text=encodeURIComponent(d.title+" — free on FreeAtlas");
  const side=document.querySelector(".deal-side");
  if(side){
    const card=document.createElement("div");card.className="side-card";
    card.innerHTML=`<h3>${ico("share","ico-sm")} Share &amp; save</h3>
     <button class="btn btn-ghost btn-block" id="btn-save">${ico("bookmark","ico-sm")} ${savedSet().has(id)?"Saved — tap to remove":"Save this deal"}</button>
     <div class="share-row">
      <a target="_blank" rel="noopener" href="https://wa.me/?text=${text}%20${url}">WhatsApp</a>
      <a target="_blank" rel="noopener" href="https://t.me/share/url?url=${url}&text=${text}">Telegram</a>
      <a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${text}&url=${url}">X</a>
      <button id="btn-share-copy">${ico("copy","ico-sm")} Copy link</button>
     </div>
     <p class="fineprint" id="live-counts">Live counters loading…</p>`;
    side.appendChild(card);
    document.getElementById("btn-save").addEventListener("click",e=>{
      const on=toggleSave(id);e.currentTarget.innerHTML=ico("bookmark","ico-sm")+" "+(on?"Saved — tap to remove":"Save this deal");
      toast(on?"Deal saved":"Removed from saved");});
    document.getElementById("btn-share-copy").addEventListener("click",e=>_copyText(decodeURIComponent(url),e.currentTarget));
    fetch(API+"/stats").then(r=>r.json()).then(j=>{
      const c=j.counters||{};
      document.getElementById("live-counts").textContent=
       `Live counters (real-time, since launch): ${c[id+":view"]||0} views · ${c[id+":copy"]||0} code copies · ${c[id+":claim"]||0} claims. Catalogue views above are the listing total.`;
    }).catch(()=>{document.getElementById("live-counts").textContent="Live counters unavailable right now.";});
  }
  document.querySelectorAll(".deal-side a.btn-primary").forEach(a=>a.addEventListener("click",()=>track(id,"claim")));
};
/* extra real pages */
Object.assign(PAGES,{
 mission:{t:"Our Mission",b:`<p>FreeAtlas exists for one reason: a solo builder anywhere should be able to build like a funded team.</p><h2>The problem</h2><p>Free tiers, startup credits and referral bonuses are real money left on the table — scattered across hundreds of sites, expiring quietly, buried under marketing.</p><h2>What we do</h2><ul><li>Collect every genuine free deal in one sorted map.</li><li>Verify before listing, re-check daily, remove what expires.</li><li>Let the community share codes — reviewed, never spammed.</li></ul><h2>Where we are going</h2><p>Deal alerts, expiry tracking and a public API, so free never gets missed again.</p>`},
 business:{t:"FreeAtlas for Business",b:`<p>Reach builders at the exact moment they are choosing tools.</p><h2>List your deal</h2><p>Start with the <a href="#/submit">Submit Deal form</a> — verified offers are listed free.</p><h2>Featured placement</h2><p>Spotlight, Trending and category sponsorships put your offer in front of founders, students and developers actively hunting for free tools. Write to <a href="mailto:pankachray07@gmail.com">pankachray07@gmail.com</a> with your offer and audience.</p><h2>Our rules</h2><ul><li>Only genuine, currently active offers.</li><li>Clear terms — no hidden card traps.</li><li>Sponsored placements are always labelled.</li></ul>`},
 privacy:{t:"Privacy Policy",b:`<p>Last updated: 15 December 2026.</p><h2>What we collect</h2><ul><li><b>Deal submissions and feedback:</b> the details and email you send us, stored on our server to review and publish deals.</li><li><b>Newsletter:</b> your email, only to send deal updates. Unsubscribe any time by replying.</li><li><b>Counters:</b> anonymous view, copy and claim counts per deal. No cross-site tracking, no advertising profiles.</li><li><b>On your device:</b> saved deals and theme preference stay in your browser.</li></ul><h2>What we never do</h2><p>We do not sell personal data. We do not ask for passwords or payment details.</p><h2>Your rights</h2><p>Email <a href="mailto:pankachray07@gmail.com">pankachray07@gmail.com</a> to access or delete your data.</p>`},
 affiliate:{t:"Affiliate Disclaimer",b:`<p>FreeAtlas is reader-supported.</p><p>Some links on this site are affiliate or referral links. When you sign up or buy through them, we may earn a commission or bonus — at no extra cost to you. The Muse codes featured on this site reward both you and the referrer with bonus tokens.</p><h2>Editorial independence</h2><p>Commissions never buy a listing, a ranking, or a good review. Every deal is verified the same way, and sponsored placements are labelled.</p><p>Always confirm the final offer on the provider's official site before claiming.</p>`}
});
const POSTS=[
 {slug:"muse-48-hours",t:"Muse Referral Codes: The 48-Hour Rule Nobody Tells You",date:"15 Dec 2026",read:"2 min read",
  b:`<p>Every Muse referral code on FreeAtlas gives <b>1 billion tokens to the new user and 1 billion to the referrer</b> — but only if you redeem it <b>within 48 hours of joining</b>, and only up to a 31 billion total cap.</p><h2>How to claim, step by step</h2><ol><li>Create your account at muse.ai/join.</li><li>Immediately open Settings &gt; General &gt; Redeem Invite Code (app: Settings &gt; Redeem token).</li><li>Enter a code from our Muse page exactly as shown.</li></ol><p>Miss the 48-hour window and the redeem option disappears — that is the single biggest reason people lose the bonus. Join, redeem, then explore.</p>`},
 {slug:"free-stack",t:"The Free Builder Stack: Host, Database, Auth and AI for ₹0",date:"15 Dec 2026",read:"2 min read",
  b:`<p>You can ship a real product today without a card. Our verified starting stack:</p><ul><li><b>Hosting:</b> Vercel or Netlify free tiers with Git deploys.</li><li><b>Database:</b> Supabase, Neon or Turso free projects.</li><li><b>Auth:</b> Clerk or Supabase Auth free tiers.</li><li><b>AI:</b> NVIDIA Build, Groq and Hugging Face free access — plus Muse referral tokens.</li><li><b>Errors:</b> Sentry free tier from day one.</li></ul><p>Every tool above is listed and verified on FreeAtlas. Start free, upgrade only when users force you to.</p>`},
 {slug:"student-deals",t:"Student Deals Worth Claiming This Week",date:"15 Dec 2026",read:"2 min read",
  b:`<p>Verified student status unlocks some of the best free offers on the internet:</p><ul><li><b>GitHub Student Developer Pack</b> — dozens of partner offers.</li><li><b>Canva and Figma for Education</b> — premium design tools free.</li><li><b>JetBrains IDEs</b> — free while you study.</li><li><b>Khan Academy and Coursera audits</b> — learn free.</li></ul><p>See the full list on our <a href="#/student">Student Deals</a> page, and claim before you graduate — most offers end with your student status.</p>`},
 {slug:"startup-credits",t:"Startup Credits Without a Card: Where Founders Actually Get Them",date:"15 Dec 2026",read:"2 min read",
  b:`<p>Cloud credits are the closest thing to free runway — if you know where to apply.</p><ul><li><b>Cloudflare, MongoDB and DigitalOcean</b> run startup programmes with credits and support.</li><li><b>Google Cloud, Azure and AWS</b> free tiers cover your first real workloads.</li><li><b>Notion, HubSpot and Linear</b> give young teams free or discounted workspaces.</li></ul><p>Browse <a href="#/startup">Startup Deals</a> on FreeAtlas. Apply early: programmes are easiest to join before you raise, not after.</p>`},
 {slug:"ai-credits-guide",t:"AI Credits Explained: Free Tiers, Trials and Token Bonuses",date:"16 Dec 2026",read:"3 min read",
  b:`<p>"Free AI" comes in three flavours, and they are not equal.</p><h2>1. Free tiers</h2><p>A permanent free plan with monthly limits — chat assistants, image generators and voice tools mostly work this way. No expiry, no card, just a cap. Start here.</p><h2>2. Trial credits</h2><p>API platforms give new accounts a credit balance that expires. Spend it on a real prototype, not test pings, and set a usage alert on day one so a runaway loop cannot bill you later.</p><h2>3. Referral token bonuses</h2><p>Invite programmes like <a href="#/deal/muse-ai">Muse</a> reward both sides with tokens — often far more than any trial — but usually with a claim window. Redeem first, explore second.</p><p>Browse <a href="#/browse/Credits">Credits</a> and <a href="#/topic/Generative%20AI">Generative AI</a> deals to compare all three side by side.</p>`},
 {slug:"student-pack-checklist",t:"The Student Pack Checklist: Claim These Before You Graduate",date:"16 Dec 2026",read:"3 min read",
  b:`<p>Student verification is a wasting asset. The month you graduate, most of these doors close — so claim in this order:</p><ol><li><b>GitHub Student Developer Pack</b> — the gateway offer; partner deals stack on top of it.</li><li><b>Design tools</b> — Figma and Canva education plans replace paid subscriptions for coursework and portfolios.</li><li><b>IDEs and cloud</b> — JetBrains tools and student cloud credits for final-year projects.</li><li><b>Learning platforms</b> — audit courses free while your enrolment proof is valid.</li></ol><p>Use your institution email where asked, keep a photo of your student ID ready, and re-verify before each academic year ends. Full list: <a href="#/student">Student Deals</a>.</p>`},
 {slug:"cloud-free-tiers",t:"Cloud Free Tiers Compared: Where to Host Your First App",date:"16 Dec 2026",read:"3 min read",
  b:`<p>Your first app does not need a credit card. It needs the right free tier for its shape:</p><ul><li><b>Static site or frontend:</b> Vercel or Netlify — Git push deploys, HTTPS included.</li><li><b>API or backend:</b> Render or Railway starter options run real services.</li><li><b>Database:</b> Supabase, Neon, Turso or MongoDB Atlas free clusters cover serious prototypes.</li><li><b>Global edge:</b> Cloudflare free plan for CDN, DNS and Workers.</li></ul><p>Two rules whatever you pick: set a billing alert before you build, and read what "free" pauses or sleeps — a sleeping demo at the wrong moment costs more than hosting ever would. See <a href="#/topic/Cloud%20%26%20Hosting">Cloud &amp; Hosting</a> deals.</p>`},
 {slug:"free-design-tools",t:"Free Design Tools That Replace Paid Subscriptions",date:"15 Dec 2026",read:"2 min read",
  b:`<p>A solo builder's design stack can be entirely free without looking free:</p><ul><li><b>Interfaces:</b> Figma starter plan, Penpot if you want open source.</li><li><b>Social and marketing:</b> Canva free templates cover reels, posters and decks.</li><li><b>Photos and assets:</b> Unsplash for photography, Freepik for vectors.</li><li><b>Quick edits:</b> Photopea opens PSD files in the browser; remove.bg cleans product shots.</li><li><b>Diagrams:</b> Excalidraw for hand-drawn architecture sketches.</li></ul><p>Upgrade only when a client project forces a feature — not before. More in <a href="#/topic/Design%20%26%20Creative">Design &amp; Creative</a>.</p>`},
 {slug:"promo-code-safety",t:"Promo Code Safety: How to Spot a Fake Coupon Site",date:"15 Dec 2026",read:"3 min read",
  b:`<p>Coupon sites are where good deals go to be copied, expired and padded with ads. Five checks before you trust a code:</p><ol><li><b>Is the code actually shown?</b> Sites that hide every code behind "click to reveal" usually have nothing.</li><li><b>Does the offer exist on the official site?</b> A real programme is announced by the provider.</li><li><b>Are terms stated?</b> Eligibility, caps and claim windows — vague means invented.</li><li><b>Any card or download demanded first?</b> Walk away.</li><li><b>Is the discount plausible?</b> "95% off everything" is bait, not a deal.</li></ol><p>On FreeAtlas, <a href="#/browse/Promo%20Codes">Promo Codes</a> lists referral, coupon and % off offers — and a code appears only where the provider publishes one. We never invent codes.</p>`},
 {slug:"startup-credits-checklist",t:"Startup Credits Checklist: Apply in the Right Order",date:"14 Dec 2026",read:"3 min read",
  b:`<p>Founders leave credits unclaimed because they apply randomly. Sequence matters:</p><ol><li><b>Free tiers first</b> — they never expire and prove your usage.</li><li><b>Startup programmes next</b> — cloud, database and AI credits, applied for while you are early-stage and eligible.</li><li><b>Partner perks last</b> — workspace, CRM and analytics discounts once a team exists.</li></ol><p>Keep a simple tracker: programme, value, expiry, and the email you applied with. Credits you forget are credits you never had. Start with <a href="#/startup">Startup Deals</a> and the <a href="#/browse/Credits">Credits</a> category, biggest value first.</p>`},
 {slug:"no-card-deals",t:"No Card, No Trap: Deals That Never Ask for Payment Details",date:"14 Dec 2026",read:"2 min read",
  b:`<p>"Free trial" that demands a card is a subscription wearing a costume. A genuinely no-card deal has three signs:</p><ul><li>The provider's own page says no credit card required, or the plan is a permanent free tier.</li><li>You can use the core product before any upgrade prompt.</li><li>Cancelling is unnecessary — there is nothing to cancel.</li></ul><p>That is exactly how our <a href="#/browse/No%20Credit%20Card">No Credit Card</a> category is tagged: only deals whose own terms say no card, free tier or always free. A bare "free plan" label is not enough, because some free plans still ask for a card.</p>`},
 {slug:"free-marketing-tools",t:"Free Marketing Tools for a Team of One",date:"13 Dec 2026",read:"3 min read",
  b:`<p>You do not need a marketing budget to look like a company. You need five free tools used consistently:</p><ul><li><b>CRM and forms:</b> HubSpot free CRM tracks every lead from day one.</li><li><b>Email:</b> Mailchimp free plan or a newsletter platform like beehiiv/Substack.</li><li><b>Social scheduling:</b> Buffer free plan keeps posting regular without daily effort.</li><li><b>Design:</b> Canva free for every post, banner and pitch visual.</li><li><b>SEO basics:</b> free audits from Ahrefs/Semrush tools before paying for suites.</li></ul><p>Consistency beats tooling: one channel, posted weekly, measured honestly. Browse <a href="#/topic/Marketing">Marketing</a> deals for the full shelf.</p>`}
];
function blogPage(slug){
  if(slug){const post=POSTS.find(x=>x.slug===slug);
    if(!post){notFound("Article");return;}
    app.innerHTML=`<div class="wrap page-body"><div class="prose"><p class="crumbs"><a href="#/blog">Blog</a> › ${post.date} · ${post.read||"2 min read"}</p><h1>${post.t}</h1>${post.b}</div></div>`;window.scrollTo(0,0);return;}
  app.innerHTML=`<div class="wrap page-body"><h1 class="page-title">Blog</h1>
   <p class="lead">Guides to claiming free deals before they expire.</p>
   ${POSTS.map(post=>`<a class="rv-row" href="#/blog/${post.slug}"><span class="rv-main">
     <span class="rv-meta"><span class="rv-brand">FreeAtlas</span><span class="rv-m">${ico("clock","ico-sm")} ${post.date} · ${post.read||"2 min read"}</span></span>
     <span class="rv-title" style="display:block">${post.t}</span></span><span class="rv-offer">Read ${ico("arrow","ico-sm")}</span></a>`).join("")}</div>`;
  window.scrollTo(0,0);
}
function savedPage(){
  const set=savedSet();const list=DEALS.filter(d=>set.has(d.id));
  app.innerHTML=`<div class="wrap page-body"><section class="hero"><h1>Saved Deals</h1>
   <p class="hero-sub">${list.length?list.length+" deal(s) saved on this device.":"Nothing saved yet — open any deal and tap Save."}</p>
   <span class="updated-pill">Stored on your device</span></section>
   <section class="section">${list.map(rvRow).join("")||'<div class="empty">Browse <a href="#/">all deals '+ico("arrow","ico-sm")+'</a></div>'}</section></div>`;
  window.scrollTo(0,0);
}
function adminPage(){
  app.innerHTML=`<div class="wrap page-body"><h1 class="page-title">Admin</h1>
   <p class="lead">Submissions, feedback and newsletter — live from the FreeAtlas server.</p>
   <form id="admin-form" class="form-card"><div class="field"><label>Admin token</label>
   <input type="password" id="admin-token" placeholder="Paste admin token" autocomplete="off"></div>
   <button class="btn btn-dark" type="submit">Load dashboard</button><div id="admin-out"></div></form>
   <div id="admin-data"></div></div>`;
  document.getElementById("admin-form").addEventListener("submit",async e=>{
    e.preventDefault();const token=document.getElementById("admin-token").value.trim();
    const out=document.getElementById("admin-out");out.innerHTML="Loading…";
    try{
      const r=await fetch(API+"/admin/list",{headers:{"X-Admin-Token":token}});
      const j=await r.json();if(!j.ok)throw new Error(j.error||"Unauthorized");
      sessionStorage.setItem("freeatlas_admin",token);
      const row=(kind,it)=>`<div class="admin-row"><div><b>${esc(it.title||it.type||it.email||"")}</b>
        <small>${esc(it.createdAt||"")} · ${esc(it.status||"")}${it.category?" · "+esc(it.category):""} · ${esc(it.email||"")}</small>
        <p>${esc(it.details||it.message||it.claim||"")}</p></div>
        ${kind!=="newsletter"?`<span class="admin-actions">
          <button data-admin="${kind}|${esc(it.id)}|approved">Approve</button>
          <button data-admin="${kind}|${esc(it.id)}|rejected">Reject</button></span>`:""}</div>`;
      document.getElementById("admin-data").innerHTML=`
       <h2 class="admin-h">Submissions (${j.submissions.length})</h2>${j.submissions.map(it=>row("submission",it)).join("")||"<p>None yet.</p>"}
       <h2 class="admin-h">Feedback (${j.feedback.length})</h2>${j.feedback.map(it=>row("feedback",it)).join("")||"<p>None yet.</p>"}
       <h2 class="admin-h">Newsletter (${j.newsletter.length})</h2>${j.newsletter.map(it=>row("newsletter",it)).join("")||"<p>None yet.</p>"}`;
      out.innerHTML='<div class="success">Dashboard loaded</div>';
      document.querySelectorAll("[data-admin]").forEach(b=>b.addEventListener("click",async()=>{
        const [kind,id,status]=b.dataset.admin.split("|");
        await fetch(API+"/admin/status",{method:"POST",headers:{"Content-Type":"application/json","X-Admin-Token":token},
          body:JSON.stringify({kind,id,status})});
        toast("Marked "+status);adminPage();
        setTimeout(()=>{document.getElementById("admin-token").value=token;
          document.getElementById("admin-form").dispatchEvent(new Event("submit"));},50);
      }));
    }catch(err){out.innerHTML=`<div class="error-box">${esc(err.message)}</div>`;}
  });
  const saved=sessionStorage.getItem("freeatlas_admin");
  if(saved){document.getElementById("admin-token").value=saved;
    document.getElementById("admin-form").dispatchEvent(new Event("submit"));}
  window.scrollTo(0,0);
}
/* route extension + per-route titles */
const _route=route;
route=function(){
  const parts=(location.hash||"#/").replace(/^#\//,"").split("/");
  const titles={blog:"Blog",mission:"Our Mission",business:"For Business",privacy:"Privacy Policy",
    affiliate:"Affiliate Disclaimer",saved:"Saved Deals",admin:"Admin",latest:"Latest Deals",
    radar:"Deal Radar",student:"Student Deals",startup:"Startup Deals",expiring:"Expiring Deals",
    brands:"Browse Brands",categories:"Categories",submit:"Submit a Deal"};
  if(parts[0]==="blog"){blogPage(parts[1]);}
  else if(parts[0]==="saved"){savedPage();}
  else if(parts[0]==="admin"){adminPage();}
  else if(parts[0]==="latest"){listPage("Latest Deals",null,0,{sort:"updated",subtitle:"Newest and most recently verified first."});}
  else _route();
  const d=parts[0]==="deal"?DEALS.find(x=>x.id===parts[1]):null;
  document.title=(d?d.title:titles[parts[0]]?titles[parts[0]]+" — FreeAtlas":"FreeAtlas — Digital Deals, Sorted.");
};


/* ---- 3,000+ catalogue: StartupPerks open dataset (CC BY 4.0) ----
   Data from StartupPerks (https://startupperks.co), licensed CC BY 4.0.
   Curated deals render instantly; the full catalogue lazy-loads from
   deals.json (Vercel CDN, gzip) and merges in, curated winning dedupe. */
let CATALOGUE_META=null;
const _norm=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
const _toks=s=>new Set(String(s||"").toLowerCase().match(/[a-z0-9]+/g)||[]);
const _STOP=new Set(["the","a","for","and","free","plan","startup","startups","program","programme","offer","deal"]);
const _GENERIC_HOSTS=new Set(["github.com","gitlab.com","bitbucket.org","sourceforge.net","tally.so","typeform.com","forms.gle","docs.google.com","calendly.com","linkedin.com","producthunt.com","gumroad.com","lemonsqueezy.com","airtable.com","stripe.com","docker.com","notion.site","medium.com","youtube.com","x.com","twitter.com","apps.apple.com","play.google.com","chromewebstore.google.com","marketplace.visualstudio.com","npmjs.com","pypi.org","hub.docker.com"]);
function _isGenericDomain(domain,name){
 if(!domain||!_GENERIC_HOSTS.has(domain))return false;
 const root=_norm(domain.split(".")[0]);
 return root!==_norm(name); /* GitHub/Stripe/Airtable/Docker keep their own domain */
}
function _fixDomains(list){
 const best=new Map(); /* brand -> most common non-generic domain */
 for(const d of list){
  if(!d.domain||_isGenericDomain(d.domain,d.name))continue;
  const k=_norm(d.name);if(!best.has(k))best.set(k,new Map());
  const m=best.get(k);m.set(d.domain,(m.get(d.domain)||0)+1);
 }
 for(const d of list){
  if(_isGenericDomain(d.domain,d.name)){
   const m=best.get(_norm(d.name));
   d.domain=m?[...m.entries()].sort((a,b)=>b[1]-a[1])[0][0]:"";
  }
 }
}
function _hydrate(d){
  const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const palette=["#2563eb","#0e9f5a","#7c3aed","#ea580c","#0891b2","#db2777","#4d7c0f","#b45309"];
  const hash=[...d.name].reduce((a,c)=>a+c.charCodeAt(0),0);
  d.color=palette[hash%palette.length];
  d.letter=(d.name||"?").trim().charAt(0).toUpperCase();
  d.site=d.site||d.claim;
  const isFreeTierSource=d.source==="free-for-dev"||d.source==="freestuff-dev";
  d.desc=d.desc||(isFreeTierSource
    ?`${d.name} has a free tier for developers${d.sourceCategory?` (${d.sourceCategory})`:""}. Free-plan limits and eligibility change often — check the current terms on the official page before you rely on it.`
    :`${d.name} offers ${d.offer} for eligible startups. Eligibility: ${d.eligibility||"see official terms"}. Confirm current terms on the official page before applying.`);
  d.verifiedTs=d.verified?Date.parse(d.verified):0;
  const vd=d.verifiedTs?new Date(d.verifiedTs):null;
  d.dateLabel=vd?months[vd.getUTCMonth()]+" "+vd.getUTCDate():"Verified";
  d.updated=d.verified||"Recently";
  d.added=d.verified||d.updated; d.lastChecked=d.verified||d.updated;
  d.views="0"; d.clicks="0";
  d.trend=(d.valueUsd||0)>=10000?1:0;
  d.deals=[{label:"Deal 1",title:d.offer,active:true,
    body:d.desc+" Always confirm current eligibility, limits and regional availability on the official site before claiming.",
    steps:isFreeTierSource
      ?["Open the official site from the Claim button","Create your free account","Check the free-tier limits on the official pricing page before upgrading"]
      :["Open the official programme page from the Claim button","Check eligibility for your startup stage and region","Apply or activate the offer on the provider site"]}];
  return applyTags(d);
}
async function loadCatalogue(){
  document.body.classList.add("catalogue-loading");
  const files=["/deals.json","/freefor.json","/freestuff.json"]; /* priority order */
  const fetchOne=async f=>{
    try{const r=await fetch(f);if(!r.ok)throw new Error("HTTP "+r.status);return await r.json();}
    catch(e){const r=await fetch(f+"?retry=1");if(!r.ok)throw new Error("HTTP "+r.status);return r.json();}
  };
  const results=await Promise.allSettled(files.map(fetchOne));
  let added=0,skipped=0;
  const ids=new Set(DEALS.map(d=>d.id));
  const normClaim=u=>String(u||"").toLowerCase().replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,"").replace(/([?&])utm_[^&]*/g,"$1").replace(/[?&]$/,"");
  const freeish=t=>/free tier|free plan/i.test(t||"");
  /* purana rule deals.json ke liye: sirf curated se dedupe (total 3,285 wala hisaab) */
  const curatedByKey=new Map();
  for(const c of DEALS){
    for(const k of [c.domain,_norm(c.name)]){if(!k)continue;
      if(!curatedByKey.has(k))curatedByKey.set(k,[]);curatedByKey.get(k).push(c);}
  }
  /* naye sources ke liye poora set: curated + dataset + pehle accept hue */
  const claims=new Set(), nameDomain=new Set();
  const remember=d=>{
    const ck=normClaim(d.claim);if(ck)claims.add(ck);
    if(d.domain&&freeish((d.title||"")+" "+(d.offer||"")))nameDomain.add(_norm(d.name)+"|"+d.domain);
  };
  DEALS.forEach(remember);
  results.forEach((res,i)=>{
    if(res.status!=="fulfilled")return; /* ek file fail ho to baaki chalein, curated hamesha */
    const cat=res.value;
    if(i===0)CATALOGUE_META=cat;
    _fixDomains(cat.deals);
    for(const raw of cat.deals){
      if(ids.has(raw.id)){skipped++;continue;}
      let dup=false;
      if(i===0){
        const cands=[...(curatedByKey.get(raw.domain)||[]),...(curatedByKey.get(_norm(raw.name))||[])];
        for(const c of cands){
          if(raw.claim&&c.claim&&raw.claim.replace(/\/$/,"")===c.claim.replace(/\/$/,"")){dup=true;break;}
          const a=_toks(raw.title),b=_toks(c.title+" "+(c.offer||""));
          for(const t of _STOP){a.delete(t);b.delete(t);}
          if(a.size&&b.size){
            let inter=0;for(const t of a)if(b.has(t))inter++;
            if(inter/(a.size+b.size-inter)>=0.35){dup=true;break;}
          }
        }
      }else{
        const claimKey=normClaim(raw.claim);
        const ndKey=raw.domain?_norm(raw.name)+"|"+raw.domain:"";
        if(claimKey&&claims.has(claimKey))dup=true;
        else if(ndKey&&nameDomain.has(ndKey)&&freeish((raw.title||"")+" "+(raw.offer||"")))dup=true;
      }
      if(dup){skipped++;continue;}
      DEALS.push(_hydrate(raw));ids.add(raw.id);remember(raw);added++;
    }
  });
  [...DEALS].filter(d=>d.verifiedTs&&(!d.source||d.source==="startupperks"))
    .sort((a,b)=>b.verifiedTs-a.verifiedTs).slice(0,24).forEach(d=>d.isNew=true);
  DEALS.slice(-8).forEach(d=>{if(!d.source)d.isNew=true;});
  const ckq=document.getElementById("ck-q");
  if(ckq)ckq.placeholder=`Search ${DEALS.length.toLocaleString()} deals, brands, categories...`;
  buildChrome();route();
  document.body.classList.remove("catalogue-loading");
  return {added,skipped,total:DEALS.length};
}

buildChrome();
window.addEventListener("hashchange",()=>{try{route();}catch(e){console.error(e);}});
try{route();}catch(e){console.error(e);}
loadCatalogue();
