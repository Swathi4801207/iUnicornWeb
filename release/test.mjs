import {handle as submit} from '../supabase/functions/iunicorn-v16/enquiry.mjs'
import {handle as apply} from '../supabase/functions/iunicorn-v16/apply.mjs'
import {notify} from '../supabase/functions/iunicorn-v16/notify.mjs'
import {compose,deliver} from '../supabase/functions/iunicorn-v16/smtp.mjs'
import {JSDOM} from 'jsdom'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const origin='https://www.iunicornsolutions.com',read=p=>fs.readFileSync(p,'utf8')
const leads=JSON.parse(read('release/requests.json'));leads.find(x=>x.kind==='meeting').business.date=(new Date(Date.now()+604800000)).toISOString().slice(0,10)
let pending=[],payloads=[]
globalThis.EdgeRuntime={waitUntil:x=>pending.push(x)}
const fake=k=>k.startsWith('SUPABASE_')?'local':''
const send=async(url,opts)=>{
 if(opts.method==='PATCH')return Response.json([])
 if(url.includes('allow_career_upload'))return Response.json(true)
 if(url.includes('/storage/'))return Response.json({})
 const p=JSON.parse(opts.body).payload
 payloads.push(p)
 return Response.json(true)
}
for(const kind of ['contact','request','estimate',...leads.map(x=>x.kind),'apply']){
 const w=new JSDOM(read('dist/forms.html'),{url:origin+'/forms.html?kind='+kind,runScripts:'outside-only',pretendToBeVisual:true}).window
 w.matchMedia=()=>({matches:false,addEventListener(){}})
 w.IntersectionObserver=class{observe(){}}
 w.NativeFD=w.FormData
 w.scrollTo=()=>{}
 if(kind==="apply")w.FormData=class extends FormData{constructor(f){super();for(const [k,v] of new f.ownerDocument.defaultView.NativeFD(f))if(k!=="resume")this.set(k,v);this.set("resume",f.elements.resume.files[0])}}
 const d=w.document
 let result
 w.fetch=async(url,opt)=>{
  assert(url.endsWith('/iunicorn-v16'))
  let body=opt.body
  if(kind==='apply'){
   body=new FormData()
   for(const [k,v] of opt.body)if(k!=='resume')body.set(k,v)
   body.set('resume',new Blob(['%PDF-1.5\n%%EOF'],{type:'application/pdf'}),'cv.pdf')
  }
  result=await (kind==='apply'?apply:submit)(new Request(url,{method:'POST',headers:{...opt.headers,origin},body}),fake,send)
  return result
 }
 for(const s of d.querySelectorAll('script[src]'))w.eval(read('dist'+s.getAttribute('src')))
 const form=d.querySelector('#mount form')
 const inputs={client:'Customer',name:'Customer',email:kind+'@sample.org',brief:'Build a storefront',phone:'+919876543210',note:'Web developer',schedule:'Full-time',...leads.find(x=>x.kind===kind)?.business}
 for(const el of form.elements){
  if(el.name==='resume')Object.defineProperty(el,'files',{value:[new File(['%PDF-1.5\n%%EOF'],'cv.pdf')]})
  else if(el.name==='consent')el.checked=true
  else if(el.name in inputs)el.value=inputs[el.name]
 }
 if(inputs.company)form.querySelector('button').click()
 await form.onsubmit({preventDefault(){},submitter:form.querySelector('[type=submit]')})
 assert.equal(result?.status,201,kind+' '+d.querySelector('[role=status]')?.textContent)
 assert.equal(payloads.at(-1).kind||payloads.at(-1).entry||'apply',({request:'enquiry',estimate:'campaign'})[kind]||kind)
 console.log('PASS',kind,d.title)
 w.close()
}
await Promise.all(pending)
const lead=payloads[0]
let states={customer:'pending',admin:'pending'},count=0
const patch=async(url,opts)=>{
 const q=new URL(url,'https://local.invalid').searchParams,target=q.get('target').slice(3)
 if('eq.'+states[target]!==q.get('state'))return Response.json([])
 states[target]=JSON.parse(opts.body).state;return Response.json([{}])
}
await Promise.all([1,2,3].map(()=>notify({...lead,kind:'contact'},fake,patch,async d=>{count++;return {state:d.target==='admin'?'accepted':'failed'}})))
assert.equal(count,2);assert.deepEqual(states,{admin:'accepted',customer:'failed'})
const d={...lead,target:'customer',kind:'contact',summary:'<script>example</script>'}
for(const kind of ['contact','campaign','enquiry','jobs','partner','white','profile','meeting','pilot']){
 for(const target of ['customer','admin']){
  const {raw}=compose({...d,kind,target})
  assert(raw.includes('Auto-Submitted: auto-generated'))
  const html=Buffer.from(raw.split('Content-Transfer-Encoding: base64\r\n\r\n').at(-1).split('\r\n--')[0],'base64').toString()
  assert(!html.includes('<script>'))
  assert.equal(html.includes('&lt;script&gt;'),target==='admin')
  if(kind==='meeting'&&target==='customer')assert(html.includes('not booked'))
 }
}
const env=k=>({SMTP_HOST:'smtpout.secureserver.net',SMTP_PORT:'465',SMTP_USER:'hr@iunicornsolutions.com',SMTP_PASSWORD:'dummy',ADMIN_NOTIFICATION_EMAIL:'hr@iunicornsolutions.com',SMTP_SECURE:'true',SMTP_FROM_NAME:'iUnicorn'})[k]
for(const [last,expected] of [[250,'accepted'],[451,'failed'],[550,'rejected'],[0,'unknown']]){
 const answers=[220,250,334,334,235,250,250,354,last]
 const result=await deliver(d,env,async()=>({handshake:async()=>{},close(){},write:a=>a.length,read(a){const n=answers.shift();if(!n)return null;const bytes=new TextEncoder().encode(n+' ok\r\n');a.set(bytes);return bytes.length}}))
 assert.equal(result.state,expected)
}
console.log('PASS concurrent claims, independent status, 18 templates and SMTP simulations')
