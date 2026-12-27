import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
const w=new JSDOM(read('dist/admin/index.html','utf8'),{runScripts:'outside-only',url:'http://localhost:3000/admin/'}).window
w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
w.HTMLDialogElement.prototype.close=function(){this.open=false}
w.AbortSignal=AbortSignal
const tick=()=>new Promise(r=>setTimeout(r,25)),q=s=>w.document.querySelector(s)
const records=['contact','campaign','enquiry'].map((enquiry_type,i)=>({request_id:'lead'+i,name:'Example '+i,email:'sample@example.com',service:'CRM',status:'new',created_at:new Date().toISOString(),details:'<img onerror=alert(1)>',enquiry_type}))
let owner=false,updates=0
w.fetch=async(url,opts)=>{
 if(url.includes('/auth/'))return Response.json({access_token:'mock'})
 if(url.includes('/rpc/'))return Response.json(owner)
 assert(owner);assert.equal(opts.headers.Authorization,'Bearer mock')
 if(opts.method==='PATCH'){updates++;if(updates===1)assert.equal(JSON.parse(opts.body).status,'won');else assert.deepEqual(JSON.parse(opts.body),{status:'pilot started',internal_notes:'Private',follow_up:'2030-12-01'});return Response.json([{}])}
 return Response.json(url.includes('job_applications')?[{id:'j',name:'Candidate',email:'job@example.org',role:'Telecaller',status:'new',created_at:new Date().toISOString()}]:records)
}
w.eval(read('dist/admin/admin.js','utf8'))
const submit=async()=>{q('#login').onsubmit({preventDefault(){}});await tick()}
await submit();assert(q('#desk').hidden)
owner=true;await submit();assert(!q('#desk').hidden)
assert.equal(q('#rows').children.length,3)
q('#folders button:nth-child(2)').click()
assert.equal(q('#rows').children.length,1)
q('#rows button').click()
assert(q('dialog').open);assert(!q('#detail img'))
q('#stage').value='won';q('#save').click();await tick();assert.equal(updates,1);assert.equal(q('#rows i').textContent,'won')
q('#folders button:nth-child(5)').click();assert(q('#rows').textContent.includes('Telecaller'))
q('#services button').click();assert.equal(q('#rows').children.length,3)
q('#search').value='Example 2';q('#search').oninput();assert.equal(q('#rows').children.length,1)
for(const item of JSON.parse(read('tests/requests.json'))){
 records.push({...records[2],request_id:item.id,lead_kind:item.kind,business:item.business,service:item.service})
}
q('#refresh').click();await tick()
const choose=title=>[...w.document.querySelectorAll('#folders button')].find(b=>b.textContent.startsWith(title)).click()
choose('Partnership Leads');assert.equal(q('#rows').children.length,5)
q('#country').value='India';q('#partnership').value='Offshore development';q('#partnership').oninput()
assert.equal(q('#rows').children.length,2)
choose('Paid Pilot Request')
assert.equal(q('#rows').children.length,1);q('#rows button').click()
assert(q('#detail').textContent.includes('Example Agency'))
q('#stage').value='pilot started';q('#notes').value='Private';q('#follow').value='2030-12-01'
q('#save').click();await tick();assert.equal(q('#rows i').textContent,'pilot started')
q('#logout').click();assert.equal(q('#notes').value,'');assert(q('#desk').hidden);assert(!q('#rows').children.length)
w.close();console.log('Admin UI passed with simulated auth and records')
