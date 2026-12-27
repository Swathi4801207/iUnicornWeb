import fs from 'node:fs'
import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
let count=0,forms=0
for(const [,path] of fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>https:\/\/www\.iunicornsolutions\.com([^<]+)<\/loc>/g)){
 const w=new JSDOM(fs.readFileSync('dist'+(path==='/'?'/index.html':path.includes('.')?path:path+'.html'),'utf8'),{runScripts:'outside-only',url:'https://www.iunicornsolutions.com'+path+'?utm_source=instagram&service=Startup%20MVP'}).window
 w.matchMedia=()=>({matches:false});w.IntersectionObserver=class{observe(){}}
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
 w.eval(fs.readFileSync('dist/config.js','utf8'))
 let payload
 w.fetch=async(url,opts)=>{payload=JSON.parse(opts.body);return Response.json({saved:true},{status:201})}
 w.eval(fs.readFileSync('dist/app.js','utf8'))
 const d=w.document
 async function submit(f){
  for(const [k,v] of Object.entries({client:'Test',email:'test@example.com',brief:'Sample'}))f.elements[k].value=v
  payload=null
  await f.onsubmit({preventDefault(){},submitter:f.querySelector('.send')})
  assert(payload.cta&&payload.section&&payload.submit_label&&payload.initial)
  assert.equal(payload.page,path);assert.match(payload.campaign,/source=instagram/)
  assert.equal(payload.entry,path==='/start.html'?'campaign':payload.form==='inline'?'contact':'enquiry')
  assert(!payload.cta.includes('quoteEnquire'));forms++
 }
 for(const a of d.querySelectorAll('a[href="/#contact"]:not([data-inline])')){
  a.click();assert(d.querySelector('#request').open);await submit(d.querySelector('#request form'))
  if(a.dataset.type)assert.equal(payload.initial,a.dataset.type)
  d.querySelector('#request').onclose();count++
 }
 for(const f of d.querySelectorAll('#leadForm,#contact form'))await submit(f)
 w.close()
}
console.log({modalTriggers:count,submissions:forms})
