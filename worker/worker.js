const ALLOWED = ["https://freeatlas.vercel.app"];
function cors(req){
  const o = req.headers.get("Origin")||"";
  const ok = ALLOWED.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
  return {"Access-Control-Allow-Origin": ok?o:ALLOWED[0],"Access-Control-Allow-Methods":"GET,POST,DELETE,OPTIONS","Access-Control-Allow-Headers":"Content-Type,X-Admin-Token","Vary":"Origin"};
}
function json(req,obj,status=200){return new Response(JSON.stringify(obj),{status,headers:{"Content-Type":"application/json",...cors(req)}});}
const clean=(v,n)=>String(v??"").trim().slice(0,n);
const isEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
async function rateLimit(env,req,bucket){
  const ip=req.headers.get("CF-Connecting-IP")||"unknown";
  const key=`rl:${bucket}:${ip}:${Math.floor(Date.now()/60000)}`;
  const cur=parseInt(await env.DB.get(key)||"0",10);
  if(cur>=20) return false;
  await env.DB.put(key,String(cur+1),{expirationTtl:120});
  return true;
}
async function saveItem(env,prefix,data){
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
  const item={id,createdAt:new Date().toISOString(),status:"pending",...data};
  await env.DB.put(`${prefix}:${id}`,JSON.stringify(item));
  return item;
}
async function listPrefix(env,prefix){
  const out=[]; let cursor;
  do{
    const page=await env.DB.list({prefix:prefix+":",cursor,limit:100});
    for(const k of page.keys){const v=await env.DB.get(k.name); if(v){try{out.push(JSON.parse(v));}catch{}}}
    cursor=page.list_complete?undefined:page.cursor;
  }while(cursor);
  return out.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
}

export default {
  async fetch(req,env){
    const url=new URL(req.url); const path=url.pathname;
    if(req.method==="OPTIONS") return new Response(null,{status:204,headers:cors(req)});
    try{
      if(path==="/health"&&req.method==="GET") return json(req,{ok:true,service:"freeatlas-api",time:new Date().toISOString()});
      if(path==="/stats"&&req.method==="GET"){
        const list=await env.DB.list({prefix:"count:",limit:1000}); const counters={};
        for(const k of list.keys) counters[k.name.slice(6)]=parseInt(await env.DB.get(k.name)||"0",10);
        const counts={};
        for(const p of ["submission","feedback","newsletter"]) counts[p]=(await env.DB.list({prefix:p+":",limit:1000})).keys.length;
        return json(req,{ok:true,counters,counts});
      }
      if(req.method==="POST"&&["/submit","/feedback","/newsletter","/track"].includes(path)){
        if(!(await rateLimit(env,req,path.slice(1)))) return json(req,{ok:false,error:"Too many requests, try again in a minute."},429);
        let b; try{b=await req.json();}catch{return json(req,{ok:false,error:"Invalid JSON"},400);}
        if(path==="/submit"){
          const title=clean(b.title,160),claim=clean(b.claim,500),email=clean(b.email,160);
          if(title.length<3||!/^https?:\/\//.test(claim)||!isEmail(email)) return json(req,{ok:false,error:"Title, a valid claim link and a valid email are required."},400);
          const item=await saveItem(env,"submission",{title,category:clean(b.category,60),details:clean(b.details,2000),claim,page:clean(b.page,500),email,code:clean(b.code,60)});
          return json(req,{ok:true,id:item.id,status:item.status});
        }
        if(path==="/feedback"){
          const type=clean(b.type,40),message=clean(b.message,2000),deal=clean(b.deal,80);
          if(!type||message.length<2) return json(req,{ok:false,error:"Feedback type and message are required."},400);
          const item=await saveItem(env,"feedback",{type,message,deal,email:clean(b.email,160)});
          return json(req,{ok:true,id:item.id,status:item.status});
        }
        if(path==="/newsletter"){
          const email=clean(b.email,160).toLowerCase();
          if(!isEmail(email)) return json(req,{ok:false,error:"Valid email required."},400);
          const key="newsletter:"+email;
          if(await env.DB.get(key)) return json(req,{ok:true,already:true});
          const item={id:email,createdAt:new Date().toISOString(),status:"subscribed",email};
          await env.DB.put(key,JSON.stringify(item));
          return json(req,{ok:true,id:email,status:"subscribed"});
        }
        if(path==="/track"){
          const deal=clean(b.deal,80).replace(/[^a-z0-9-]/gi,""),event=clean(b.event,20);
          if(!deal||!["view","click","copy","claim"].includes(event)) return json(req,{ok:false,error:"Bad track payload"},400);
          const key=`count:${deal}:${event}`;
          const next=parseInt(await env.DB.get(key)||"0",10)+1;
          await env.DB.put(key,String(next));
          return json(req,{ok:true,deal,event,count:next});
        }
      }

      if(path.startsWith("/admin/")){
        if(!env.ADMIN_TOKEN||req.headers.get("X-Admin-Token")!==env.ADMIN_TOKEN) return json(req,{ok:false,error:"Unauthorized"},401);
        if(path==="/admin/list"&&req.method==="GET"){
          return json(req,{ok:true,submissions:await listPrefix(env,"submission"),feedback:await listPrefix(env,"feedback"),newsletter:await listPrefix(env,"newsletter")});
        }
        if(path==="/admin/status"&&req.method==="POST"){
          const b=await req.json(); const prefix=clean(b.kind,20),id=clean(b.id,200),status=clean(b.status,20);
          if(!["submission","feedback"].includes(prefix)||!["pending","approved","rejected"].includes(status)) return json(req,{ok:false,error:"Bad status payload"},400);
          const raw=await env.DB.get(`${prefix}:${id}`); if(!raw) return json(req,{ok:false,error:"Not found"},404);
          const item=JSON.parse(raw); item.status=status; item.updatedAt=new Date().toISOString();
          await env.DB.put(`${prefix}:${id}`,JSON.stringify(item));
          return json(req,{ok:true,item});
        }
        if(path==="/admin/item"&&req.method==="DELETE"){
          const prefix=clean(url.searchParams.get("kind"),20),id=clean(url.searchParams.get("id"),200);
          if(!["submission","feedback","newsletter"].includes(prefix)||!id) return json(req,{ok:false,error:"Bad delete payload"},400);
          await env.DB.delete(`${prefix}:${id}`);
          return json(req,{ok:true,deleted:true});
        }
      }
      return json(req,{ok:false,error:"Not found"},404);
    }catch(e){return json(req,{ok:false,error:"Server error"},500);}
  }
};
