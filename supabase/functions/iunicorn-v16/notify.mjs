import {deliver} from './smtp.mjs'
export const validEmail=s=>typeof s==='string'&&/^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/i.test(s)&&!/[\r\n]/.test(s)
export async function notify(row,env,send,transport=deliver){
 const key=env('SUPABASE_SERVICE_ROLE_KEY')
 const base=env('SUPABASE_URL')+'/rest/v1/iu16_mail?submission=eq.'+row.id
 const patch=(target,expected,state)=>send(base+'&target=eq.'+target+'&state=eq.'+expected,{
  method:'PATCH',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'},
  body:JSON.stringify({state}),signal:AbortSignal.timeout(5000)})
 await Promise.allSettled(['admin','customer'].map(async target=>{
  const claim=await patch(target,'pending','sending')
  if(!claim.ok||(await claim.json()).length!==1)return
  let state='unknown'
  try{
   const result=await transport({...row,target,email:row.email.toLowerCase(),company:row.business?.company||row.company,
    summary:(row.details||row.note||'').slice(0,450)},env,o=>Deno.connectTls(o))
   state=result.state
  }finally{
   const saved=await patch(target,'sending',state)
   if(!saved.ok)console.error('Notification status update failed',row.id,target)
  }
 }))
}
export function receipt(row,headers,env,send){
 const task=notify({...row,preview:headers['Access-Control-Allow-Origin']==='https://iunicorn-v151-uat.placidjuniper1.chatgpt.site'},env,send)
 if(globalThis.EdgeRuntime?.waitUntil)globalThis.EdgeRuntime.waitUntil(task)
 return Response.json({saved:true,storedKind:row.business?row.kind:'general',id:row.id},{status:201,headers})
}
