'use strict'
const api='https://pfuxfxmbswrmkqfiuyhr.supabase.co', apikey='sb_publishable_6v_vXpWJnlLoNrElfG89Vw_o9c11Ajh'
const $=s=>document.querySelector(s), el=(tag,text)=>{const x=document.createElement(tag);x.textContent=text??'';return x}
const gate=$('#gate'),desk=$('#desk'),login=$('#login'),verify=$('#verify'),change=$('#change'),msg=$('#message'),dialog=$('.recordPage')
const sales='iunicorn_enquiries',jobs='job_applications',types={all:'Dashboard',contact:'Contact Us',enquiry:'Project enquiries',campaign:'Ad campaigns',jobs:'Careers',business:'Partnership Leads',general:'General Enquiry',partner:'Partnership Enquiry',white:'White-Label Enquiry',profile:'Company Profile Request',meeting:'Technical Discussion',pilot:'Paid Pilot Request'}
const stages={sales:['new','contacted','discussion scheduled','qualified','nda pending','proposal sent','negotiation','pilot started','converted','on hold','won','closed'],jobs:['new','reviewed','interview','hired','closed']}
let token='',timer,records=[],folder='all',service='',page=0,selected,version=0
function screen(form,text=''){for(const f of [login,verify,change])f.hidden=f!==form;msg.textContent=text}
function clear(message=''){
 version++;clearTimeout(timer);token='';records=[];selected=null;closeRecord()
 for(const id of ['#metrics','#rows','#folders','#services','#detail','#count','#person','#title','#notice'])$(id).replaceChildren()
 $('#notes').value=$('#follow').value='';$('#country').replaceChildren();$('#partnership').replaceChildren();desk.hidden=true;gate.hidden=false;login.reset();verify.reset();change.reset();$('#search').value='';folder='all';service='';page=0;screen(login,message)
}
async function request(path,method='GET',data,extra={}){
 const auth=token
 const response=await fetch(api+path,{method,cache:'no-store',headers:{apikey,...(auth?{Authorization:'Bearer '+auth}:{}),...(data?{'Content-Type':'application/json'}:{}),...extra},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(20000)})
 if(auth&&auth!==token)throw Error('Session closed.')
 if(response.status===401&&auth){clear('Session expired. Please sign in again.');throw Error('Session expired.')}
 if(!response.ok && response.status!==429 && path.startsWith('/auth/v1/')){
  const problem=await response.json().catch(()=>({}))
  if(problem.error_code==='invalid_credentials')throw Error('Email or password incorrect. If you used the old preview, select Reset password to set your admin password.')
  if(path.includes('/verify'))throw Error('Code expired or invalid. Request a fresh reset email.')
  if(path.includes('/recover'))throw Error('Reset email could not be requested. Please try again later.')
  if(path.endsWith('/user'))throw Error('Password not saved. Choose a different password of at least 12 characters or request a fresh link.')
 }
 if(!response.ok)throw Error(response.status===429?'Please wait before trying again.':'Request failed. Check your details and try again.')
 if(path.includes('/storage/'))return response.blob()
 const raw=await response.text();return raw?JSON.parse(raw):null
}
const post=(path,data)=>request('/auth/v1/'+path,'POST',data)
async function enter(session,reset){
 if(!session?.access_token)throw Error('Invalid sign-in link.')
 token=session.access_token
 try{
  if(await request('/rest/v1/rpc/iunicorn_is_owner','POST',{})!==true)throw Error('This account does not have admin access.')
 }catch(e){token='';throw e}
 clearTimeout(timer);timer=setTimeout(()=>clear('Session expired. Please sign in again.'),Math.min(3600,Number(session.expires_in)||3600)*1000)
 if(reset)return screen(change,'Email verified. Choose your password.')
 await open()
}
async function run(work){
 msg.textContent='Please wait…'
 const controls=gate.querySelectorAll('button');controls.forEach(b=>b.disabled=true)
 try{await work()}catch(e){msg.textContent=e.message}finally{controls.forEach(b=>b.disabled=false)}
}
login.onsubmit=e=>{e.preventDefault();run(async()=>{const data=Object.fromEntries(new FormData(login));login.elements.password.value='';data.email=data.email.trim();await enter(await post('token?grant_type=password',data),false)})}
$('#setup').onclick=()=>{verify.elements.email.value=login.elements.email.value.includes('@')?login.elements.email.value:'';screen(verify)}
$('#back').onclick=()=>screen(login)
$('#send').onclick=()=>{if(!verify.elements.email.reportValidity())return
 run(async()=>{await post('recover?redirect_to='+encodeURIComponent(location.origin+'/admin/'),{email:verify.elements.email.value.trim()});msg.textContent='Open the latest reset link in the browser signed into this private preview. If the email includes a code, enter it here.'})}
verify.onsubmit=e=>{e.preventDefault();run(async()=>enter(await post('verify',{email:verify.elements.email.value.trim(),token:verify.elements.code.value.trim(),type:'recovery'}),true))}
change.onsubmit=e=>{e.preventDefault();run(async()=>{await request('/auth/v1/user','PUT',{password:change.elements.password.value});change.reset();await open()})}
$('#cancel').onclick=$('#logout').onclick=()=>{post('logout?scope=local',{}).catch(()=>{});clear()}
window.addEventListener('pagehide',()=>clear())
const params=new URLSearchParams(location.hash.slice(1))
if(location.hash){history.replaceState(null,'',location.pathname);if(params.has('access_token'))run(()=>enter(Object.fromEntries(params),true));else screen(verify,'Request a fresh sign-in link.')}
if(!location.hash && !params.has('access_token') && new URLSearchParams(location.search).has('reset'))$('#setup').click()
async function open(){gate.hidden=true;desk.hidden=false;screen(login);select('all');await refresh()
 const id=new URLSearchParams(location.search).get('record')
 const row=id&&records.find(r=>(r.request_id||r.id)===id)
 if(row){history.replaceState(null,'',location.pathname);show(row)}}
async function list(table){
 const out=[]
 for(let start=0;;start+=500){
  const chunk=await request('/rest/v1/'+table+'?select=*&order=created_at.desc,'+(table===jobs?'id':'request_id')+'.desc&limit=500&offset='+start)
  out.push(...chunk);if(chunk.length<500)return out
 }
}
async function refresh(){
 const v=++version;$('#refresh').disabled=true;$('#notice').textContent='Loading inbox…'
 try{
  const [leads,apps]=await Promise.all([list(sales),list(jobs)])
  if(v!==version)return
  records=leads.concat(apps.map(x=>({...x,enquiry_type:'jobs'}))).sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at))
  $('#notice').textContent='';render()
 }catch(e){if(v===version)$('#notice').textContent='Could not refresh. Displayed records may be out of date.'}
 finally{$('#refresh').disabled=false}
}
function select(key,svc=''){
 window.scrollTo({top:0,left:0,behavior:'instant'})
 $('#country').value=$('#partnership').value='';folder=key;service=svc;page=0;$('#search').value=''
 $('#filter').replaceChildren(new Option('All statuses',''),...(key==='jobs'?stages.jobs:stages.sales).map(s=>new Option(s,s)))
 render()
}
function nav(node,label,count,active,action){
 const b=el('button',label);b.append(el('span',count));b.classList.toggle('current',active);b.onclick=action;node.append(b)
}
const when=x=>new Date(x.created_at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})
function render(){
 const data=records.filter(r=>!(/^iu12qa|^iu14qa/.test(r.email)&&r.email.endsWith('@example.com')))
 const leads=data.filter(r=>r.enquiry_type!=='jobs')
 const subset=k=>k==='all'?leads:k==='business'?leads.filter(r=>r.business):k==='jobs'?data.filter(r=>r.enquiry_type==='jobs'):leads.filter(r=>k===(r.lead_kind||'general')||(!r.business&&k===r.enquiry_type))
 for(const [id,label] of [['country','All countries'],['partnership','All partnership types']]){
  const input=$('#'+id),old=input.value
  input.hidden=folder==='jobs'
  const values=[...new Set(leads.map(r=>r.business?.[id]).filter(Boolean))].sort()
  input.replaceChildren(new Option(label,''),...values.map(v=>new Option(v,v)))
  if(values.includes(old))input.value=old
 }
 $('#title').textContent=service||types[folder]
 for(const id of ['#folders','#services','#rows','#metrics'])$(id).replaceChildren()
 for(const [k,label] of Object.entries(types))nav($('#folders'),label,subset(k).length,folder===k&&!service,()=>select(k))
 for(const name of [...new Set(leads.map(r=>r.service))].sort())nav($('#services'),name,leads.filter(r=>r.service===name).length,service===name,()=>select('all',name))
 const base=subset(folder).filter(r=>!service||r.service===service)
 const term=$('#search').value.trim().toLowerCase()
 const matched=base.filter(r=>JSON.stringify(r).toLowerCase().includes(term)&&['country','partnership'].every(k=>!$('#'+k).value||r.business?.[k]===$('#'+k).value))
 for(const s of ['',...(folder==='jobs'?['new','interview','hired']:['new','contacted','won'])]){
  const b=el('button',s?s[0].toUpperCase()+s.slice(1):'Total')
  b.append(el('b',matched.filter(r=>!s||r.status===s).length));b.onclick=()=>{$('#filter').value=s;page=0;render()};$('#metrics').append(b)
 }
 const visible=matched.filter(r=>!$('#filter').value||r.status===$('#filter').value)
 page=Math.min(page,Math.max(0,Math.ceil(visible.length/12)-1))
 for(const r of visible.slice(page*12,page*12+12)){
  const row=el('button');row.className='row'
  for(const [a,b] of [[r.name,r.email],[r.role||r.service,types[r.business?r.lead_kind:r.enquiry_type]]]){const cell=el('span',a);cell.append(el('em',b));row.append(cell)}
  const badge=el('i',r.status);badge.dataset.stage=r.status;row.append(badge,el('em',when(r)));row.onclick=()=>show(r);$('#rows').append(row)
 }
 if(!visible.length)$('#rows').append(el('p',records.length?'No matching records. Check your filters.':'No records to show.'))
 $('#count').textContent=visible.length?1+page*12+'–'+Math.min(visible.length,page*12+12)+' of '+visible.length:'0 records'
 $('#prev').disabled=!page;$('#next').disabled=(page+1)*12>=visible.length
}
function closeRecord(){dialog.hidden=true;desk.hidden=!token}
function show(r){
 selected=r;$('#person').textContent=r.name;$('#kind').textContent=types[r.business?r.lead_kind:r.enquiry_type];$('#note').textContent=''
 const dl=el('dl');$('#detail').replaceChildren(dl)
 for(const [label,value] of Object.entries({'Received (IST)':when(r),Email:r.email,Phone:r.phone,Company:r.company,Budget:r.budget,Service:r.service,Message:r.details||r.note,Role:r.role,Availability:r.schedule,Portfolio:r.portfolio,'Phone or focus':r.focus,Timeline:r.timeline,'Source page':r.source_page,Section:r.source_section,'Clicked button':r.cta_label,'Original request':r.requested_service,'Form type':r.form_type,'Submit button':r.submit_label,Channel:r.channel,Campaign:r.campaign,Context:r.context,...r.business})){
  if(!value)continue
  const d=el('dd',value)
  if(label==='Email'){const a=el('a',value);a.href='mailto:'+encodeURIComponent(value);d.replaceChildren(a)}
  dl.append(el('dt',label),d)
 }
 const info=el('p','Checking email status…')
 $('#detail').append(info)
 request('/rest/v1/iu16_mail?select=target,state&submission=eq.'+(r.request_id||r.id)).then(rows=>{
  info.textContent=rows.length?rows.map(x=>(x.target==='customer'?'Customer':'Admin')+' email · '+x.state).join(' / '):'No email tracking for this record.'
 }).catch(()=>info.textContent='Email status unavailable.')
 if(r.resume_path){
  const b=el('button','Download résumé · PDF')
  b.onclick=async()=>{try{const file=await request('/storage/v1/object/authenticated/iunicorn-resumes/'+encodeURIComponent(r.resume_path));const a=el('a');a.href=URL.createObjectURL(file);a.download='resume.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}catch{$('#note').textContent='Download unavailable.'}}
  $('#detail').append(b)
 }
 $('#tracking').hidden=!!r.role
 $('#follow').value=r.follow_up||'';$('#notes').value=r.internal_notes||''
 $('#stage').replaceChildren(...(r.role?stages.jobs:stages.sales).map(s=>new Option(s,s)));$('#stage').value=r.status;desk.hidden=true;dialog.hidden=false;window.scrollTo(0,0);$('#close').focus()
}
$('#save').onclick=async()=>{
 const r=selected,status=$('#stage').value;$('#save').disabled=true
 try{
  const path=r.role?jobs+'?id=eq.'+r.id:sales+'?request_id=eq.'+r.request_id
  const patch=r.role?{status}:{status,follow_up:$('#follow').value||null,internal_notes:$('#notes').value.trim()||null}
  const rows=await request('/rest/v1/'+path+'&status=eq.'+encodeURIComponent(r.status),'PATCH',patch,{Prefer:'return=representation'})
  if(rows.length!==1)throw Error()
  Object.assign(r,patch);closeRecord();render()
 }catch{$('#note').textContent='Could not update. Refresh and try again.'}finally{$('#save').disabled=false}
}
$('#close').onclick=()=>closeRecord()
$('#refresh').onclick=refresh
$('#prev').onclick=()=>{page--;render()};$('#next').onclick=()=>{page++;render()}
for(const id of ['#country','#partnership','#filter','#search'])$(id).oninput=()=>{page=0;render()}
