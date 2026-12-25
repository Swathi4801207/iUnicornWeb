import {PGlite} from '@electric-sql/pglite'
import {JSDOM} from 'jsdom'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const {handle}=await import(process.cwd()+'/supabase/functions/iunicorn-enquiry/handler.mjs')
const db=new PGlite()
await db.exec('create role anon;create role authenticated;create role service_role bypassrls;'+fs.readFileSync('supabase/migrations/20261220000100_enquiries.sql','utf8'))
await db.exec(fs.readFileSync('supabase/migrations/20261222000100_inbox.sql','utf8'))
for(const role of ['anon','authenticated']){
 await db.exec('set role '+role)
 for(const q of ['select * from public.iunicorn_enquiries',"select public.iunicorn_submit('{}')"])await assert.rejects(db.query(q),/permission denied/)
 await db.exec('reset role')
}
await db.exec('set role service_role')
let origin='https://www.iunicornsolutions.com'
const relay=async(url,opts)=>Response.json((await db.query('select public.iunicorn_submit($1::jsonb) as ok',[JSON.parse(opts.body).payload])).rows[0].ok)
const post=(body,o=origin)=>handle(new Request('https://test.example',{method:'POST',headers:{origin:o,'Content-Type':'application/json'},body}),v=>v==='IUNICORN_ORIGINS'?origin:'mock',relay)
assert.equal((await post('{}')).status,400)
assert.equal((await post('{}','https://invalid.example')).status,403)
let sent
for(const page of ['index.html','service_pages/mobile.html','start.html']){
 const w=new JSDOM(fs.readFileSync('dist/'+page,'utf8'),{runScripts:'outside-only',url:origin+'/'+page+'?utm_source=instagram&utm_campaign=mvp'}).window
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
 w.matchMedia=()=>({matches:true});w.IntersectionObserver=class{observe(){}}
 w.enquiryEndpoint='https://test.example'
 w.fetch=async(u,opts)=>{sent=opts.body;return post(sent)}
 w.eval(fs.readFileSync('dist/app.js','utf8'))
 let f=w.document.querySelector('form')
 if(page==='service_pages/mobile.html')w.document.querySelector('.topic a.btn').click()
 for(const [k,v] of Object.entries({client:'Test',email:'test@example.org',brief:'test enquiry'}))f.elements[k].value=v
 if(page==='index.html')for(const [k,v] of Object.entries({phone:'+91 9000000000',company:'Example Co',budget:'Above ₹5L',timeline:'Flexible'}))f.elements[k].value=v
 if(page==='start.html')f.elements.phone.value='+91 9000000000'
 await f.onsubmit({preventDefault(){}})
 console.log(f.querySelector('.feedback').textContent)
 assert.match(f.querySelector('.feedback').textContent,/received/)
 if(page==='index.html'){
  assert.equal(JSON.parse(sent).focus,'Phone: +91 9000000000 | Company: Example Co | Budget: Above ₹5L')
  assert.equal(JSON.parse(sent).timeline,'Flexible')
 }
 if(page==='service_pages/mobile.html')assert.equal(JSON.parse(sent).service,'Mobile apps')
 if(page==='start.html'){assert.match(JSON.parse(sent).context,/instagram/);assert.match(JSON.parse(sent).focus,/9000000000/)}
 assert.equal((await post(sent)).status,201)
 w.close()
}
assert.deepEqual((await db.query('select enquiry_type from public.iunicorn_enquiries order by created_at')).rows.map(x=>x.enquiry_type),['contact','enquiry','campaign'])
console.log((await db.query('select service,form_type from public.iunicorn_enquiries')).rows)
for(let i=0;i<4;i++)assert.equal((await post(JSON.stringify({...JSON.parse(sent),id:crypto.randomUUID()}))).status,i>=2?429:201)
console.log('OK');await db.close()
