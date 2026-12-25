const motionOff=matchMedia('(prefers-reduced-motion: reduce)')
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),form=$('#contact form')
function nav(on){$('#links').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on);$('#menu').textContent=on?'×':'☰'}
$('#menu').onclick=()=>nav(!$('#links').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)})
document.addEventListener('click',e=>{if(!e.target.closest('#menu,.navGroup > button'))nav(false)})
all('.tabs button').forEach((b,i)=>b.onclick=()=>{all('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('.pilot>div:not(.tabs)').forEach((p,j)=>p.hidden=i!==j)})
let io=new IntersectionObserver(items=>items.forEach(i=>{if(i.isIntersecting){i.target.classList.add('show');io.unobserve(i.target)}}));all('.split:not(#services)>div,#services>div:last-child,main section h2,.steps,.pinned').forEach(x=>{if(!x.closest('.leadCard')&&(!x.matches('.split>div')||!x.querySelector('h2')))io.observe(x)})
if(form){
 const service=new URLSearchParams(location.search).get('service')
 if([...form.elements.service.options].some(o=>o.value===service))form.elements.service.value=service
 const hero=$('.hero'),pics=[...all('.scene')],dots=[...all('.slidebar [aria-pressed]')],pause=$('#pause'),copy=[$('.intro .tag'),$('h1'),$('.intro p')]
 const slides=[copy.map(x=>x.innerHTML),
 ['AI & automation','Spend less time<br>retyping orders.','Let AI read incoming orders and flag missing details for your staff to check.'],
 ['Technology & cloud','Keep your app<br>running smoothly.','Connect apps, data and cloud services with reliable APIs and automated deployments.'],
 ['Your development team','See progress<br>before launch.','Work directly with designers and engineers who show you progress and stay involved after launch.']]
 let current=0,timer,playing=false,visible=true
 function schedule(){
 clearTimeout(timer)
 pause.textContent=playing?'Ⅱ':'▶'
 pause.setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow')
 hero.classList.toggle('paused',!playing)
 if(playing&&visible&&!document.hidden)timer=setTimeout(()=>show((current+1)%4),7500)
 }
 motionOff.addEventListener?.('change',()=>{if(motionOff.matches){playing=false;schedule()}})
 function show(i,manual=false){
 if(manual)playing=false
 const pic=pics[i]
 if(!pic.src)pic.src=pic.dataset.src
 current=i
 $('.heroDemo').hidden=i!==1&&i!==2
 $('.orderView').hidden=i!==1
 $('.releaseView').hidden=i!==2
 hero.classList.toggle('orderDemo',i===1||i===2)
 pics.forEach((p,j)=>{p.classList.toggle('active',i===j);dots[j].setAttribute('aria-pressed',i===j)})
 copy.forEach((x,j)=>{x.innerHTML=slides[i][j];if(!motionOff.matches)x.animate(j===1?[{clipPath:'inset(0 0 84% 0)',transform:'translateY(6px)'},{clipPath:'inset(0 0 -6% 0)',transform:'none'}]:[{opacity:.55},{opacity:1}],{duration:390,easing:'ease-out'})})
 schedule()
 }
 dots.forEach((b,i)=>b.onclick=()=>show(i,true))
 pause.onclick=()=>{playing=!playing;schedule()}
 $('.slidebar').hidden=false
 let start
 hero.ontouchstart=e=>start=e.touches[0]
 hero.ontouchend=e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(t.clientY-start.clientY)*1.5)show((current+(dx<0?1:3))%4,true)}

 document.addEventListener('visibilitychange',schedule)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(hero)
 schedule()
}

const modal=$('#request'),brief=modal.querySelector('form')
const topics={
 'New project':['Start a project','Business or industry','e.g. Logistics, retail or education','What would you like to build and who will use it?'],
 'Startup MVP':['Plan your MVP','First feature to test','e.g. Booking a home visit','Who are the first users and what do you want to learn from them?'],
 'Application support':['Request support','Platform or stack','e.g. Android, React, Java','What went wrong, when did it start and who is affected? Please omit passwords and personal records.'],
 'Websites & ecommerce':['Plan your website','Site type or existing URL','e.g. Online shop, company site','Which pages, payment methods or catalogue features do you need?'],
 'Mobile apps':['Plan your mobile app','Target devices','Android, iOS or both','What should users be able to do in the app? Do you have an existing backend?'],
 'Custom software, ERP & CRM':['Discuss your software','Departments involved','e.g. Sales, finance and dispatch','Describe a workflow and the systems or spreadsheets it uses today.'],
 'AI & machine learning':['Discuss an AI pilot','Type of input','e.g. Documents, messages or images','Which task should AI help with? Describe the inputs without sharing sensitive data.'],
 'Cloud & DevOps':['Plan your infrastructure','Hosting environment','e.g. AWS, Azure or on-premises','What is your current deployment process and where are you seeing issues?'],
 'Technology strategy':['Plan a strategy session','Current product stage','Idea, prototype or live product','Which technical decision do you need to make?'],
 'UI/UX design':['Discuss product design','Screen or user journey','e.g. Signup or checkout','Where are users struggling? Tell us about any wireframes or research.'],
 'Brand identity':['Plan your brand identity','Brand or product name','Working names are fine','Who is your audience and where will the brand appear?'],
 'Digital marketing':['Plan your campaign','Target market','e.g. Retailers in Hyderabad','What would count as a qualified lead? Which channels have you tried?'],
 'Quality assurance':['Plan a test cycle','Release or platform','e.g. Web checkout, iOS beta','Which flows are critical and what devices need testing?']
}
let clicked={}
let origin='',previous='',drafts=new Map(),restart=false
function remember(){
 if(previous)drafts.set(origin+'|'+previous,[brief.elements.focus.value,brief.elements.brief.value])
}
function choose(type){
 brief.querySelector(".feedback").textContent=""
 brief.querySelector(".feedback").classList.remove("confirmed")
 brief.querySelectorAll('[aria-invalid]').forEach(el=>{el.removeAttribute('aria-invalid');el.setCustomValidity('')})
 brief.querySelectorAll('.fieldHint').forEach(el=>el.textContent='')
 const [title,question,hint,details]=topics[type]
 $('#request-title').textContent=title
 brief.elements.service.value=type
 $('.context span').textContent=question+' (optional)'
 brief.elements.focus.placeholder=hint
 brief.elements.brief.placeholder=details
 const [focus,body]=drafts.get(origin+'|'+type)||['','']
 brief.elements.focus.value=focus
 brief.elements.brief.value=body
 previous=type
}
brief.elements.service.onchange=()=>{remember();choose(brief.elements.service.value)}
document.querySelectorAll('a[href="/#contact"]:not([data-inline])').forEach(link=>{
 link.setAttribute('aria-haspopup','dialog')
 link.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!modal.showModal)return
 e.preventDefault()
 if(brief.elements.client.disabled){modal.showModal();return}
 const project=$('.feature:not(.topic) h1')?.textContent
 const related={'GullyPlayer':'Mobile apps','SkillGrid':'Websites & ecommerce','BoxOffice & Digital Wallet':'Mobile apps','ARDO':'Websites & ecommerce','Andhra Pradesh Football Association':'Websites & ecommerce','CYE Technologies':'Websites & ecommerce','Healthcare enquiries':'Mobile apps'}
 const type=link.dataset.type||$('.topic')?.dataset.service||related[project]||campaignForm?.elements.service.value||(link.closest('.hero')&&$('.scene.active')?.dataset.src==='ai.webp'?'AI & machine learning':'New project')
 origin=link.dataset.issue|| (project?'Inspired by '+project:link.closest('#mvp')?$('.tabs [aria-pressed="true"]').textContent:'')
 const section=link.closest('section,header,footer')
 const locationName=section?.id||(section?.matches('header,footer')?section.tagName.toLowerCase():section?.matches('.hero')?'hero':project?'Case study':$('.topic')?'Service page':'Page enquiry')
 clicked={entry:campaignForm?'campaign':'enquiry',section:locationName.slice(0,80),cta:(link.querySelector(matchMedia('(max-width: 400px)').matches?'.shortLabel':'.longLabel')?.textContent||link.innerText||link.textContent||link.getAttribute('aria-label')||'Project enquiry').replace(/[↗→]/g,'').trim().replace(/\s+/g,' ').slice(0,120),initial:type}
 $('#source').textContent=origin
 choose(type)
 restart=$('#pause')?.getAttribute('aria-label')==='Pause slideshow'
 if(restart)$('#pause').click()
 modal.showModal()
 modal.scrollTop=0
 }
})
modal.querySelector('.close').onclick=()=>modal.close()
modal.onclose=()=>{remember();if(restart)$('#pause').click()}
modal.onclick=e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}}
const campaignForm=$('#leadForm')
const params=new URLSearchParams(location.search)
const utm=['source','medium','campaign','content'].map(k=>{
 const value=(params.get('utm_'+k)||'').replace(/[^a-z0-9_. -]/gi,'').trim().slice(0,20)
 return value?k+'='+value:''
}).filter(Boolean).join(' | ')
if(campaignForm){
 const service=params.get('service')
 if([...campaignForm.elements.service.options].some(o=>o.value===service))campaignForm.elements.service.value=service
}
const endpoint=window.enquiryEndpoint
all('form:not(#candidate)').forEach(f=>{
 const status=f.querySelector('.feedback'),send=f.querySelector('.send'),draft=f.querySelector('.draft')
 let last='',id='',busy=false
 f.elements.email.maxLength=254
 if(endpoint){
  send.hidden=false;draft.hidden=true
  f.querySelector('.notice').innerHTML='Both options save your enquiry with iUnicorn. WhatsApp then opens a draft. <a href="/privacy-policy.html" target="_blank" rel="noopener">Privacy policy</a>'
 }
 f.oninput=()=>{if(!busy){status.textContent='';status.classList.remove('confirmed')}}
 f.onsubmit=async e=>{
  e.preventDefault()
  if(busy)return
  const d=Object.fromEntries(new FormData(f)),chat=e.submitter?.value==='chat'
  const data={name:d.client.trim(),email:d.email.trim(),service:d.service,focus:d.phone?.trim()?'Phone: '+d.phone.trim():d.focus||'',timeline:d.timeline||'',details:d.brief.trim(),page:location.pathname,form:f===brief?'modal':'inline',context:(f===campaignForm?'Ads | '+(utm||'direct'):[utm,f===brief?origin:''].filter(Boolean).join(' | ')).slice(0,130),channel:chat?'whatsapp':'website'}
  if(f===form)data.focus=[data.focus,d.company?.trim()?'Company: '+d.company.trim():'',d.budget?'Budget: '+d.budget:''].filter(Boolean).join(' | ')
  Object.assign(data,f===brief?clicked:{entry:f===campaignForm?'campaign':'contact',section:f===campaignForm?'ads':'contact',cta:f===campaignForm?'Get a project estimate':'Contact Us',initial:f===campaignForm?(params.get('service')||'New project').slice(0,80):'Contact Us'})
  data.submit_label=(e.submitter?.textContent||'Send enquiry').trim().slice(0,60)
  data.campaign=utm
  if(!data.name||!data.details){status.textContent='Please enter your name and project details.';return}
  const msg=encodeURIComponent(['Hello iUnicorn,',data.service,data.context,d.phone?'Phone: '+d.phone:'',d.company?'Company: '+d.company:'',d.budget?'Budget: '+d.budget:'',d.focus?$('.context span').textContent.replace(' (optional)','')+': '+d.focus:'',d.timeline?'Timeline: '+d.timeline:'',data.details,data.name,data.email].filter(Boolean).join('\n'))
  const wa='https://wa.me/919063516497?text='+msg
  if(!endpoint){
   if(chat)window.open(wa,'_blank','noopener')
   else location.href='mailto:hr@iunicornsolutions.com?subject='+encodeURIComponent(d.service)+'&body='+msg
   return
  }
  const serial=JSON.stringify(data)
  if(last!==serial){id=crypto.randomUUID();last=serial}
  busy=true
  const fields=[...f.elements]
  fields.forEach(el=>el.disabled=true)
  status.textContent='Saving your enquiry…'
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,id}),signal:AbortSignal.timeout(14000)})
   if(response.status===429){status.textContent='Too many enquiries. Please wait ten minutes or email hr@iunicornsolutions.com.';return}
   if(!response.ok||(await response.json()).saved!==true)throw Error()
   status.textContent='Thank you. Your enquiry has been received.'
   if(f===brief)drafts.delete(origin+'|'+data.service)
   f.reset()
   if(f===brief)choose(data.service)
   if(f===campaignForm)f.elements.service.value=data.service
   status.textContent="Thank you. Your enquiry has been received. We’ll use the email you provided to follow up."
   status.classList.add("confirmed")
   if(status.scrollIntoView)status.scrollIntoView({block:"nearest"})
   if(chat)location.href=wa
  }catch{status.textContent='We could not confirm receipt. Retry or email hr@iunicornsolutions.com.'}
  finally{busy=false;fields.forEach(el=>el.disabled=false)}
 }
})

if($('.studio')){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const tech=$('.tech'),panel=$('.labDemo'),steps=[...all('.stages button')]
 const scrolling=$('.tech .motion'),playing=$('.labDemo .motion')
 function control(button,active,label){
  button.hidden=false
  button.textContent=active?'Ⅱ':'▶'
  button.setAttribute('aria-label',(active?'Pause ':'Play ')+label)
 }
 scrolling.onclick=()=>control(scrolling,!tech.classList.toggle('still'),'technology logos')
 control(scrolling,true,'technology logos')
 let stage=0,running=!reduce.matches,inView=false,timer
 function update(){
  clearTimeout(timer)
  panel.classList.toggle('running',running&&inView)
  control(playing,running,'booking demo')
  steps.forEach((button,i)=>button.setAttribute('aria-pressed',i===stage))
  for(const selector of ['.sample','.captions p'])all(selector).forEach((el,i)=>el.hidden=i!==stage)
  if(running&&inView&&!document.hidden)timer=setTimeout(()=>{stage=(stage+1)%steps.length;update()},6500)
 }
 playing.onclick=()=>{running=!running;update()}
 steps.forEach((button,i)=>button.onclick=()=>{stage=i;running=false;update()})
 document.addEventListener('visibilitychange',update)
 reduce.addEventListener?.('change',()=>{if(reduce.matches){running=false;update()}})
 new IntersectionObserver(([e])=>{inView=e.isIntersecting;update()},{threshold:0.2}).observe(panel)
 update()
}

// Keep floating chat away from forms, controls and the duplicate footer contact.
const floating=$('.waFloat')
if(floating){
 const blockers=all('main form,main .btn,.waLink,main .motion,main summary,main .stages,main .tabs,main .workFoot,main .pathway,main .caseCta,main .workFilters,main button,main .serviceList a,main .reach,main .proof,main .next,main select,main .grid a,main .issues,main .film,main .crew,main .pinned,main .behind summary,main .deep,main .policy,main .map,main .outputs,main .directory,main .heroDemo,footer')
 let queued=false
 function place(){
  queued=false
  const r=floating.getBoundingClientRect()
  const overlap=[...blockers].some(el=>{
   const b=el.getBoundingClientRect()
   return b.width&&b.bottom>r.top-8&&b.top<r.bottom+8&&b.right>r.left-8
  })
  floating.classList.toggle('away',overlap)
 }
 function refresh(){if(!queued){queued=true;requestAnimationFrame(place)}}
 if(window.requestAnimationFrame){
  for(const ev of ['scroll','resize','load','pageshow'])window.addEventListener(ev,refresh,{passive:true})
  document.addEventListener('click',refresh)
  if(window.ResizeObserver)new ResizeObserver(refresh).observe(document.body)
  refresh()
 }
}

// One active item per gallery. Manual navigation stops automatic playback.
function sequence(root,boxSelector,choiceSelector,delay,label){
 const box=root.querySelector(boxSelector),panels=[...box.children],choices=[...root.querySelectorAll(choiceSelector)]
 const toggle=root.querySelector('.motion'),counter=root.querySelector('.count'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let group=panels.map((_,i)=>i),index=0,timer,visible=false,auto=false,hover=false
 function schedule(){
  clearTimeout(timer)
  toggle.textContent=auto?'Ⅱ':'▶'
  toggle.setAttribute('aria-label',(auto?'Pause ':'Play ')+label)
  if(visible&&!document.hidden&&auto&&!hover&&group.length>1)timer=setTimeout(()=>move(1,false),delay)
 }
 function render(){
  const selected=group[index]
  panels.forEach((panel,i)=>{
   const active=i===selected
   panel.classList.toggle('active',active);panel.inert=!active
   panel.setAttribute('aria-hidden',String(!active))
   choices[i].setAttribute('aria-pressed',String(active))
   choices[i].classList.toggle('passed',i<selected)
   choices[i].hidden=!group.includes(i)
  })
  if(counter){
   counter.textContent=(index+1)+' / '+group.length
   const item=choices[selected],strip=item.parentNode
   if(item.offsetLeft!==undefined&&strip.scrollTo){
    const delta=item.getBoundingClientRect().left-strip.getBoundingClientRect().left
    if(delta<0||delta+item.offsetWidth>strip.clientWidth)strip.scrollTo({left:strip.scrollLeft+delta-(strip.clientWidth-item.offsetWidth)/2,behavior:reduce.matches?'instant':'smooth'})
   }
  }else root.style.setProperty('--progress',index/(group.length-1))
  schedule()
 }
 function move(by,manual=true){
  if(manual)auto=false
  box.style.setProperty('--travel',by<0?'-42px':'42px')
  index=(index+by+group.length)%group.length;render()
 }
 choices.forEach((b,i)=>b.onclick=()=>move(group.indexOf(i)-index))
 toggle.onclick=()=>{auto=!auto;schedule()}
 root.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
  root.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  group=panels.flatMap((el,i)=>b.dataset.filter==='all'||el.dataset.kind==='both'||el.dataset.kind===b.dataset.filter?[i]:[])
  index=0;auto=false;render()
 })
 if(counter){
  root.querySelector('.prev').onclick=()=>move(-1)
  root.querySelector('.nextCase').onclick=()=>move(1)
  box.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;schedule()}}
  box.onpointerleave=()=>{hover=false;schedule()}
  let start,skipUntil=0
  box.addEventListener('touchstart',e=>{start=e.touches[0];clearTimeout(timer)},{passive:true})
  box.addEventListener('touchend',e=>{
   const t=e.changedTouches[0],dx=t.clientX-start.clientX
   if(Math.abs(dx)>44&&Math.abs(dx)>1.4*Math.abs(t.clientY-start.clientY)){skipUntil=Date.now()+400;move(dx<0?1:-1)}
   else schedule()
  },{passive:true})
  box.addEventListener('touchcancel',schedule)
  box.onclick=e=>{if(Date.now()<skipUntil)e.preventDefault()}
 }
 root.addEventListener('focusin',e=>{if(e.target!==toggle&&e.target.matches(':focus-visible')){auto=false;schedule()}})
 root.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  move(e.key==='ArrowRight'?1:-1)
  if(choices.includes(e.target))choices[group[index]].focus({preventScroll:true})
  if(box.contains(e.target))panels[group[index]].querySelector('a')?.focus({preventScroll:true})
 })
 document.addEventListener('visibilitychange',schedule)
 reduce.addEventListener?.('change',()=>{if(reduce.matches){auto=false;schedule()}})
 box.classList.add('ready');render()
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.25}).observe(box)
}
if($('#portfolio')){
 sequence($('#portfolio'),'.deck','.film button',7200,'projects')
 sequence($('#roadmap'),'.phases','.pathway button',9500,'roadmap')
}

// One measurement and one update per frame, only while a mouse is over a preview.
if($('.deck')){
 const finePointer=matchMedia('(hover:hover) and (pointer:fine)')
 all('.case .screens').forEach(el=>{
  let frame=0,x,y
  const clear=()=>{
   if(frame)cancelAnimationFrame(frame)
   frame=0
   el.classList.remove('tracking')
   for(const k of ['--rx','--ry','--lightX','--lightY'])el.style.removeProperty(k)
  }
  const draw=()=>{
   frame=0
   const rect=el.getBoundingClientRect()
   if(!rect.width||!rect.height)return
   const dx=Math.max(-.5,Math.min(.5,(x-rect.left)/rect.width-.5))
   const dy=Math.max(-.5,Math.min(.5,(y-rect.top)/rect.height-.5))
   el.classList.add('tracking')
   el.style.setProperty('--rx',(-dy*6).toFixed(2)+'deg')
   el.style.setProperty('--ry',(dx*8).toFixed(2)+'deg')
   el.style.setProperty('--lightX',50+dx*100+'%')
   el.style.setProperty('--lightY',50+dy*100+'%')
  }
  el.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||!finePointer.matches||motionOff.matches)return
   x=e.clientX;y=e.clientY
   if(!frame)frame=requestAnimationFrame(draw)
  },{passive:true})
  for(const type of ['pointerleave','pointercancel'])el.addEventListener(type,clear)
  motionOff.addEventListener?.('change',clear)
  finePointer.addEventListener?.('change',clear)
  window.addEventListener('pagehide',clear)
 })
}

// A compact picker replaces the question list on narrow screens.
{
 const root=document.querySelector('#challenges')
 if(root){
  const picker=root.querySelector('select'),buttons=root.querySelectorAll('button'),answers=root.querySelectorAll('.answer')
  function selectPlan(index){
   picker.selectedIndex=index
   buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
   answers.forEach((answer,i)=>answer.hidden=i!==index)
  }
  buttons.forEach((button,i)=>button.onclick=()=>selectPlan(i))
  picker.onchange=()=>selectPlan(picker.selectedIndex)
  selectPlan(picker.selectedIndex)
  root.classList.add('interactive')
 }
}
