import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {handle}=await import(process.cwd()+'/supabase/functions/iunicorn-apply/handler.mjs')
const html=readFileSync('dist/careers.html','utf8')
const roles=Array.from(html.matchAll(/data-job="([^"]+)"/g),m=>m[1])
assert.equal(roles.length,5)
async function test({role=roles[0],pdf='%PDF-1.7\n%%EOF',origin='https://www.iunicornsolutions.com',fail=0,consent='yes',limit=true}={}){
 const data=new FormData(),calls=[]
 for(const [k,v] of Object.entries({role,name:'Test',email:'test@example.com',phone:'+91 9000000000',schedule:'Full-time',note:'Test job',portfolio:'',consent}))data.set(k,v)
 data.set('resume',new Blob([pdf],{type:'application/pdf'}),'test.pdf')
 const res=await handle(new Request('https://example.com',{method:'POST',body:data,headers:{origin}}),k=>({SUPABASE_SERVICE_ROLE_KEY:'dummy',SUPABASE_URL:'https://db.example.com'})[k],async(url,init)=>{
 calls.push(init.method)
 if(url.includes('/rpc/'))return Response.json(limit)
 if(url.endsWith('job_applications')){
 const row=JSON.parse(init.body)
 assert.equal(row.role,role);assert.equal(row.resume_path,row.id+'.pdf')
 if(fail)return new Response(null,{status:fail})
 }
 return new Response(null,{status:201})
 })
 if(fail===400)assert.equal(calls.at(-1),'DELETE')
 if(!limit)assert.equal(calls.length,1)
 return res.status
}
for(const role of roles)assert.equal(await test({role}),201)
for(const [arg,code] of [[{role:'other'},400],[{consent:'no'},400],[{origin:'https://other.example'},403],[{pdf:'bad'},415],[{pdf:'x'.repeat(5242881)},413],[{limit:false},429],[{fail:400},503]])assert.equal(await test(arg),code)
console.log('All roles, consent, origin, PDF, size, throttling, cleanup checks passed')
