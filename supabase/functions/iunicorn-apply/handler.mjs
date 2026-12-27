const roles=['Digital Marketing Executive','Telecaller','Business Development Executive','Graphic Designer','Video Editor']
export async function handle(req,env,send){
 const origin=req.headers.get('origin')
 const origins=(env('IUNICORN_ORIGINS')||'https://www.iunicornsolutions.com,https://iunicornsolutions.com,https://iunicorn-solutions-2027.placidjuniper1.chatgpt.site').split(',').map(x=>x.trim())
 if(!origin||!origins.includes(origin))return new Response(null,{status:403})
 const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type','Vary':'Origin','Cache-Control':'no-store'}
 const reply=status=>Response.json({saved:status===201},{status,headers})
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
 if(req.method!=='POST')return reply(405)
 const type=req.headers.get('content-type')||''
 if(!/^multipart\/form-data;/i.test(type))return reply(415)
 const row={id:crypto.randomUUID()}
 let file
 try{
  let size=0
  const chunks=[]
  for await(const chunk of req.body){
   size+=chunk.length
   if(size>5242880+20000)return reply(413)
   chunks.push(chunk)
  }
  const data=await new Response(new Blob(chunks),{headers:{'Content-Type':type}}).formData()
  for(const [key,max] of Object.entries({role:60,name:90,email:254,phone:24,schedule:16,portfolio:400,note:1200})){
   const val=data.get(key)
   if(typeof val!=='string'||val.length>max||val.includes('\0')||(!val.trim()&&key!=='portfolio'))return reply(400)
   row[key]=val.trim()
  }
  if(!roles.includes(row.role)||!['Full-time','Part-time'].includes(row.schedule)||data.get('consent')!=='yes'||
     !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)||!/^[+0-9 ()-]+$/.test(row.phone)||!/^\d{7,15}$/.test(row.phone.replace(/\D/g,''))||
     (row.portfolio&&!['https:','http:'].includes(new URL(row.portfolio).protocol)))return reply(400)
  row.consent=true
  file=data.get('resume')
  if(!file?.size||file.size>5242880)return reply(413)
  if(!/\.pdf$/i.test(file.name)||await file.slice(0,5).text()!=='%PDF-'||!(await file.slice(-1024).text()).includes('%%EOF'))return reply(415)
 }catch{return reply(400)}
 const url=env('SUPABASE_URL'),key=env('SUPABASE_SERVICE_ROLE_KEY')
 if(!url||!key)return reply(503)
 const auth={apikey:key,Authorization:'Bearer '+key}
 const json={...auth,'Content-Type':'application/json'}
 row.resume_path=row.id+'.pdf'
 const bucket=url+'/storage/v1/object/iunicorn-resumes'
 try{
  const limit=await send(url+'/rest/v1/rpc/allow_career_upload',{method:'POST',headers:json,body:'{}'})
  if(!limit.ok)return reply(503)
  if(await limit.json()!==true)return reply(429)
  const upload=await send(bucket+'/'+row.resume_path,{method:'POST',headers:{...auth,'Content-Type':'application/pdf'},body:file})
  if(!upload.ok)return reply(503)
  const saved=await send(url+'/rest/v1/job_applications',{method:'POST',headers:{...json,Prefer:'return=minimal'},body:JSON.stringify(row)})
  if(saved.ok)return reply(201)
  // Only compensate a definite rejection. An interrupted request may have committed.
  if(saved.status>=400&&saved.status<500){
   const cleanup=await send(bucket,{method:'DELETE',headers:json,body:JSON.stringify({prefixes:[row.resume_path]})})
   if(!cleanup.ok)console.error('Review unlinked upload',row.id)
  }else console.error('Check application state',row.id)
 }catch{console.error('Check application state',row.id)}
 return reply(503)
}
