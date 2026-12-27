import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const read=p=>fs.readFileSync('dist/admin/'+p,'utf8')
const w=new JSDOM(read('index.html'),{url:'https://www.iunicornsolutions.com/admin/',runScripts:'outside-only'}).window
const d=w.document,$=x=>d.querySelector(x),now=new Date().toISOString(),record={request_id:crypto.randomUUID(),created_at:now,name:'Founder',email:'controlled@example.org',enquiry_type:'enquiry',lead_kind:'partner',business:{country:'India',company:'Agency'},service:'Partnership',status:'new'}
let owner=false
w.scrollTo=()=>{}
w.fetch=async(url,options)=>{
 const path=new URL(url).pathname
 if(path.endsWith('/token'))return Response.json({access_token:'local',expires_in:60})
 if(path.endsWith('/iunicorn_is_owner'))return Response.json(owner)
 if(path.endsWith('/iunicorn_enquiries'))return Response.json([record])
 if(path.endsWith('/job_applications'))return Response.json([{...record,id:crypto.randomUUID(),business:null,role:'Telecaller'}])
 if(path.endsWith('/iu16_mail'))return Response.json([{target:'customer',state:'accepted'}])
 if(path.endsWith('/logout'))return Response.json({})
 throw Error('Unexpected request')
}
w.eval(read('admin.js'))
const login=async()=>{$('#login').elements.email.value='controlled@example.org';$('#login').elements.password.value='local-only';$('#login').onsubmit({preventDefault(){}});await new Promise(done=>setTimeout(done,35))}
await login()
assert($('#desk').hidden)
owner=true
await login()
assert(!$('#desk').hidden)
assert.equal($('#rows').children.length,1)
$('#rows button').click()
await new Promise(done=>setTimeout(done,15))
assert.match($('#detail').textContent,/Agency/)
assert.match($('#detail').textContent,/accepted/)
$('#close').click()
const jobs=[...d.querySelectorAll('#folders button')].find(b=>b.textContent.startsWith('Careers'))
jobs.click()
assert.match($('#rows').textContent,/Telecaller/)
$('#logout').click()
assert.equal($('#rows').children.length,0)
assert($('#desk').hidden)
w.close()
console.log('PASS admin mock authentication, owner check, sales, detail, email tracking, jobs and logout')
