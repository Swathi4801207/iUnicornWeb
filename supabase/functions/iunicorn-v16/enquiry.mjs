import {receipt,validEmail} from './notify.mjs'
import {validate,types} from './business.mjs'
export async function handle(req,env,send){
 const origin=req.headers.get('origin')
 if(!['https://www.iunicornsolutions.com','https://iunicornsolutions.com','https://iunicorn-v151-uat.placidjuniper1.chatgpt.site'].includes(origin))return new Response(null,{status:403})
 const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin','Cache-Control':'no-store'}
 const reply=status=>Response.json({saved:status===201},{status,headers})
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
 if(req.method!=='POST')return reply(405)
 if(req.headers.get('content-type')?.split(';')[0]!=='application/json')return reply(415)
 let p={}
 try{
  let size=0,raw='',decoder=new TextDecoder()
  for await(const chunk of req.body){size+=chunk.length;if(size>12000)return reply(413);raw+=decoder.decode(chunk,{stream:true})}
  const data=JSON.parse(raw+decoder.decode())
  for(const [key,max] of Object.entries({id:36,name:80,email:254,service:80,details:1100,focus:150,timeline:50,page:180,form:12,channel:12,context:130})){
   if(typeof data[key]!=='string'||data[key].length>max||data[key].includes('\0'))return reply(400)
   p[key]=data[key].trim()
  }
  for(const [field,max] of Object.entries({entry:16,section:80,cta:120,initial:80,submit_label:60,campaign:160,phone:25,company:120,budget:80})){
   const value=data[field]??''
   if(typeof value!=='string'||value.length>max||value.includes('\0'))return reply(400)
   p[field]=value.trim()
  }
  if(p.entry&&!['contact','enquiry','campaign'].includes(p.entry))return reply(400)
  if((p.phone&&!/^[+0-9 ().-]{7,25}$/.test(p.phone))||!validEmail(p.email)||!p.name||!p.details||!p.service||!/^\S+@[^\s@]+\.[^\s@]+$/.test(p.email)||!/^\/[a-z0-9_./-]*$/i.test(p.page)||
    !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(p.id)||!['inline','modal'].includes(p.form)||!['website','whatsapp','email'].includes(p.channel))return reply(400)
  if(data.kind!==undefined||data.business!==undefined){
   if(typeof data.kind!=='string'||p.form!=='modal'||p.channel!=='website'||!p.cta)return reply(400)
   const b=validate(data.kind,data.business)
   if(!b)return reply(400)
   p.kind=data.kind;p.business=b;p.service=types[p.kind][0]
   p.timeline=b.timeline||'';p.details=b.message||b.services
  }
 }catch{return reply(400)}
 if(!p.entry)p.entry=p.form==='inline'?'contact':'enquiry'
 const key=env('SUPABASE_SERVICE_ROLE_KEY')
 if(!key)return reply(503)
 try{
  const result=await send(env('SUPABASE_URL')+'/rest/v1/rpc/iunicorn_submit_v16',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({payload:p}),signal:AbortSignal.timeout(8000)})
  if(!result.ok)return reply(503)
  if(await result.json()!==true)return reply(429)
  return receipt({...p,kind:p.kind||p.entry},headers,env,send)
 }catch{return reply(503)}
}
