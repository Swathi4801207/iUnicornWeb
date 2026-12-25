const box=document.querySelector('#business'), body=box.querySelector('#businessBody'), status=box.querySelector('[role=status]')
const texts={
 partner:['Tell us how our teams could work together.','We’ll review your partnership enquiry and follow up by email.'],
 white:['Share a non-confidential brief for delivery under your brand.','We’ll follow up about your white-label requirements.'],
 profile:['Choose the services you want to learn about.','Our team will follow up by email with company information.'],
 meeting:['Suggest a time for a technical review. We’ll confirm availability by email.','Your preferred time is pending confirmation. No meeting has been booked.'],
 pilot:['Describe one deliverable and how you’ll assess it. No payment is taken here.','We’ll review the pilot and contact you about scope and terms.']
}
const params=new URLSearchParams(location.search)
let tracking={landing:location.pathname}
for(const key of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content']){
 const value=params.get(key)
 if(value)tracking[key]=value.replace(/[^a-z0-9_. -]/gi,'').slice(0,160)
}
try{
 const prior=sessionStorage.getItem('iu-attribution')
 if(prior&&Object.keys(tracking).length===1)tracking=JSON.parse(prior)
 else sessionStorage.setItem('iu-attribution',JSON.stringify(tracking))
}catch{}
let busy=false,last='',id
box.querySelector('.close').onclick=()=>box.close()
box.oncancel=e=>{if(busy)e.preventDefault()}
function field(k,kind){
 const [label,max]=fields[k]
 const title=({profile:{services:'Interested services'},meeting:{email:'Email',message:'Requirements'},pilot:{message:'Project description'}})[kind]?.[k]||label
 const type=({phone:'tel',email:'email',date:'date',time:'time',website:'url'})[k]||'text'
 const options=k==='timezone'?[...new Set(['UTC',Intl.DateTimeFormat().resolvedOptions().timeZone,...(Intl.supportedValuesOf?.('timeZone')||[])])]:max
 const autocomplete=({name:'name',email:'email',company:'organization',phone:'tel',website:'url',country:'country-name'})[k]||'off'
 const content=Array.isArray(options)?'<select required name="'+k+'"><option value="">Choose…</option>'+options.map(v=>'<option>'+v+'</option>').join('')+'</select>':
 k==='message'?'<textarea required name="message" maxlength="1100"></textarea>':
 '<input required type="'+type+'" name="'+k+'" autocomplete="'+autocomplete+'" maxlength="'+max+'" '+(k==='website'?'placeholder="https://example.com"':k==='phone'?'placeholder="+91 90000 00000"':'')+'>'
 return '<label class="'+(['message','services','email','technologies'].includes(k)?'wide':'')+'">'+title+content+'</label>'
}
document.querySelectorAll('[data-lead]').forEach(trigger=>trigger.onclick=()=>{
 if(busy)return
 const kind=trigger.dataset.lead,title=trigger.textContent.trim()
 box.querySelector('h2').textContent=title
 box.querySelector('#businessIntro').textContent=texts[kind][0]
 status.textContent=''
 const contact=['name','company','email','country']
 const more=types[kind][1].split(' ')
 body.innerHTML='<form><div class="brief">'+contact.map(k=>field(k,kind)).join('')+'<div class="actions"><button type="button" class="btn">Continue · 1 of 2</button></div></div><div class="brief" hidden>'+more.map(k=>field(k,kind)).join('')+'<label class="wide"><input type="checkbox" required name="consent">I agree to iUnicorn using my details to respond to this request. <a href="/privacy-policy.html" target="_blank" rel="noopener">Privacy policy</a></label><div class="actions"><button type="button">Back</button><button class="btn" type="submit">Send request</button></div></div></form>'
 const f=body.firstElementChild,[one,two]=f.children,e=f.elements
 if(e.timezone)e.timezone.value=Intl.DateTimeFormat().resolvedOptions().timeZone
 if(kind==='white')e.partnership.value='White-label'
 if(trigger.dataset.model&&e.model)e.model.value=trigger.dataset.model
 function step(next){
  one.hidden=next;two.hidden=!next;status.textContent=''
  for(const i of f.querySelectorAll('input,select,textarea'))i.disabled=i.closest('.brief').hidden
  ;(next?two:one).querySelector('input,select').focus({preventScroll:true})
  box.scrollTop=0
 }
 box.showModal();step(false)
 one.querySelector('button').onclick=()=>{if(f.reportValidity())step(true)}
 two.querySelector('button').onclick=()=>step(false)
 f.oninput=ev=>ev.target.setCustomValidity('')
 f.onsubmit=async ev=>{
  ev.preventDefault()
  if(busy)return
  if(!one.hidden){one.querySelector('button').click();return}
  const get=k=>e.namedItem(k).value.trim()
  const b={...tracking,consent:e.consent.checked}
  for(const k of ['company','country',...more])b[k]=get(k)
  function warn(k,msg){const input=e.namedItem(k);input.setCustomValidity(msg);input.reportValidity()}
  if(!get('name')||!/^\S+@[^\s@]+\.[^\s@]+$/.test(get('email'))||!b.company||!b.country){step(false);status.textContent='Enter your name, company, country and a valid email.';return}
  for(const k of more)if(!b[k])return warn(k,'Enter a value.')
  if(b.phone&&!/^\+[1-9]\d{6,14}$/.test(b.phone.replace(/[ ().-]/g,'')))return warn('phone','Include + and the country code, with 7–15 digits.')
  let valid
  try{valid=validate(kind,b)}catch{}
  if(!valid){
   status.textContent=kind==='meeting'?'Choose a future date and time in the selected time zone.':'Check your company URL (https://example.com) and required fields.'
   status.focus();return
  }
  const data={kind,business:b,name:get('name'),email:get('email'),service:types[kind][0],details:b.message||b.services,focus:'',timeline:b.timeline||'',page:location.pathname,form:'modal',channel:'website',context:title,section:trigger.closest('header')?'Header':trigger.closest('footer')?'Footer':trigger.closest('section')?.querySelector('h2,h1')?.textContent.slice(0,80)||'Partnerships',cta:title,initial:types[kind][0],submit_label:'Send request',campaign:b.utm_campaign||''}
  if(!window.enquiryEndpoint){status.textContent='Local preview only. Nothing was sent.';status.focus();return}
  const key=JSON.stringify(data)
  if(key!==last){id=crypto.randomUUID();last=key}
  busy=true;status.textContent='Sending…'
  for(const el of box.querySelectorAll('button,input,textarea,select'))el.disabled=true
  try{
   const r=await fetch(window.enquiryEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,id}),signal:AbortSignal.timeout(14000)})
   if(r.status===429){status.textContent='Too many requests. Please wait ten minutes and retry.';return}
   if(r.status!==201||!(await r.json()).saved)throw Error()
   body.replaceChildren();box.querySelector('#businessIntro').textContent='Request received.'
   status.textContent=texts[kind][1];box.scrollTop=0
  }catch{status.textContent='We couldn’t confirm receipt. Please retry with the same details.'}
  finally{
   busy=false
   for(const el of box.querySelectorAll('button,input,textarea,select'))el.disabled=!!el.closest('.brief[hidden]')
   status.focus()
  }
 }
})
