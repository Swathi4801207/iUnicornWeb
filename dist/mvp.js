;(()=>{
 const f=document.querySelector('#ideaCall')
 if(!f)return
 const steps=document.querySelector('.journey4')
 if('IntersectionObserver' in window)new IntersectionObserver(([e],obs)=>{if(e.isIntersecting){steps.classList.add('arrive');obs.disconnect()}}).observe(steps)
 const qs=[...document.querySelectorAll('#inputs select')]
 const scopes=[
 ['Service list, booking request, staff calendar','Payments, reminders, multiple branches'],
 ['Catalogue, basket, checkout, order list','Loyalty, recommendations, advanced reports'],
 ['Lead capture, owner, next action, reminder','Automation, forecasting, integrations'],
 ['One core task, basic admin view, feedback','Additional workflows, dashboards, automation']]
 let estimate='',requestId='',previous=''
 function calc(changed){
  const [a,b,c,d]=qs.map(q=>q.selectedIndex)
  const low=75000+[0,15000,10000,0][a]+[0,30000,60000][b]+[0,15000,35000][c]+[0,15000,35000][d]
  const range=[low,low*1.4].map(n=>'₹'+(Math.round(n*.35/500)*500).toLocaleString('en-IN')).join(' – ')
  document.querySelector('#range').textContent=range
  document.querySelector('#scope').innerHTML=scopes[a].map((s,i)=>'<div><b>'+(i?'Add later':'First release')+'</b>'+s+'</div>').join('')
  if(changed){
   estimate=qs.map(x=>x.value).join(' · ')+' · '+range
   document.querySelector('#selection').textContent='Included estimate: '+estimate
  }
 }
 qs.forEach(q=>q.onchange=()=>calc(true))
 document.querySelector('#discuss').onclick=()=>calc(true)
 calc(false)
 f.addEventListener('invalid',e=>{const det=e.target.closest('details');if(det)det.open=true},true)
 const syncLabel=()=>{f.querySelector('button').textContent=f.elements.email.value.trim()?'Book my MVP call':'Continue on WhatsApp'}
 f.elements.email.addEventListener('input',syncLabel)
 syncLabel()
 f.onsubmit=async e=>{
  e.preventDefault()
  const button=f.querySelector('button'),status=f.querySelector('[role=status]')
  if(button.disabled)return
  const data=Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,v.trim()]))
  if(!data.name||!data.idea||!/^\+?\d{7,15}$/.test(data.phone.replace(/[ ().-]/g,''))){status.textContent='Enter your name, idea and a valid phone number.';return}
  data.estimate=estimate
  data.source=new URL(document.referrer||location.href).origin===location.origin?new URL(document.referrer||location.href).pathname.slice(0,140):"external"
  if(!data.email){
   const message=['Free MVP call request',data.name,data.phone,data.idea,data.budget,estimate].filter(Boolean).join('\n')
   window.iuEvent?.('whatsapp_click','mvp_call')
   window.open('https://wa.me/919063516497?text='+encodeURIComponent(message),'_blank','noopener,noreferrer')
   status.textContent='Send the draft in WhatsApp to complete your request. No enquiry has been saved here.'
   return
  }
  const payload={name:data.name,email:data.email,phone:data.phone,budget:data.budget,
   service:'Startup MVP',focus:'MVP scoping call',timeline:'',details:[data.idea,estimate].filter(Boolean).join('\n').slice(0,1100),
   page:'/mvp-development',form:'inline',channel:'website',context:'Free 30-minute MVP call',entry:'enquiry',
   section:'mvp',cta:'Book my MVP call',submit_label:'Book my MVP call',campaign:data.source}
  const body=JSON.stringify(payload)
  if(body!==previous){requestId=crypto.randomUUID();previous=body}
  button.disabled=true;status.textContent='Saving your request…'
  try{
   const r=await fetch(window.enquiryEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,id:requestId}),signal:AbortSignal.timeout(13000)})
   if(!r.ok||!(await r.json()).saved)throw Error()
   status.textContent='Thanks. Your idea has been received. We’ll contact you to arrange a call.'
   f.reset();button.textContent='Request received'
   window.iuEvent?.('generate_lead','mvp_call')
  }catch{button.disabled=false;status.textContent='We could not confirm receipt. Retry or contact sales by phone or WhatsApp.'}
 }
})()
;(()=>{
 const film=document.querySelector('.mvFilm video')
 if(!film||matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData)return
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.intersectionRatio>=.55)){
   observer.disconnect()
   film.play().catch(()=>{})
  }
 },{threshold:.55})
 film.addEventListener('play',()=>observer.disconnect(),{once:true})
 observer.observe(film)
})()
