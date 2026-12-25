(()=>{
 const header=document.querySelector('header'),nav=header.querySelector('nav')
 const groups=[...nav.querySelectorAll('.navGroup > button')]
 const close=(except)=>groups.forEach(b=>{
  if(b!==except){b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true}
 })
 groups.forEach(b=>b.onclick=()=>{
  close(b)
  b.nextElementSibling.hidden=!b.nextElementSibling.hidden
  b.setAttribute('aria-expanded',String(!b.nextElementSibling.hidden))
 })
 document.addEventListener('click',e=>{if(!e.target.closest('.navGroup > button'))close()})
 document.addEventListener('focusin',e=>{if(!nav.contains(e.target))close()})
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  const current=groups.find(b=>!b.nextElementSibling.hidden)
  if(current){e.stopImmediatePropagation();close();current.focus()}
  else if(nav.classList.contains('open'))document.querySelector('#menu').focus()
 },true)
 const anchors=[...nav.querySelectorAll('a')]
 function highlight(route){
  for(const b of groups)b.classList.remove('chosen')
  for(const a of anchors){
   const match=a.getAttribute('href')===route
   if(match){
    a.setAttribute('aria-current',route.includes('#')?'location':'page')
    a.closest('.navGroup')?.querySelector('button').classList.add('chosen')
   }else a.removeAttribute('aria-current')
  }
 }
 const path=location.pathname.replace(/\.html$/,'')
 if(document.querySelector('.hero')){
  const sections=[...document.querySelectorAll('main section[id],main .hero,main .studio')]
  const alias={challenges:'services',process:'roadmap',studio:'mvp'}
  let scheduled=false
  function update(){
   scheduled=false
   const s=sections.filter(el=>el.offsetHeight&&el.getBoundingClientRect().top<=135).pop()
   const name=s?.id||(s?.classList.contains('studio')?'studio':'')
   highlight('/#'+(alias[name]||name))
  }
  addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true})
  addEventListener('resize',update);update()
  const reveal=()=>{if(location.hash==='#process')document.querySelector('#process').parentElement.open=true}
  reveal();addEventListener('hashchange',reveal)
 }else highlight(anchors.some(a=>a.getAttribute('href')===path)?path:path.startsWith('/work/')?'/#portfolio':path+'.html')
 if(path==='/start')header.querySelector('.btn').setAttribute('aria-current','page')
 document.querySelectorAll('form').forEach((form,i)=>{
  const fields=[...form.querySelectorAll('input:not([type=hidden]),textarea,select')]
  for(const el of fields){
   const label=el.closest('label')
   if(!label)continue
   const msg=document.createElement('span')
   msg.className='fieldHint';msg.id='hint-'+i+'-'+el.name
   msg.setAttribute('aria-live','polite')
   label.append(msg)
   el.setAttribute('aria-describedby',msg.id)
   const clear=()=>{msg.textContent='';el.removeAttribute('aria-invalid')}
   el.addEventListener('invalid',e=>{
    e.preventDefault()
    const box=el.closest('details')
    if(box)box.open=true
    el.setAttribute('aria-invalid','true')
    msg.textContent=el.validity.valueMissing?({client:'Enter your name.',name:'Enter your name.',email:'Enter your email address.',brief:'Describe your project in a sentence.',consent:'Confirm consent to apply.',resume:'Select a PDF résumé.',schedule:'Choose your availability.',note:'Tell us about your experience.'}[el.name]||'Complete this field.'):el.validationMessage
    if(form.querySelector(':invalid')===el)el.focus()
   })
   el.addEventListener('input',clear)
   form.addEventListener('reset',clear)
  }
  form.addEventListener('input',e=>{
   if(['client','name','brief','note'].includes(e.target.name))e.target.setCustomValidity(e.target.value&&!e.target.value.trim()?'Enter more than spaces.':'')
  })
  form.addEventListener('reset',()=>fields.forEach(el=>el.setCustomValidity('')))
 })
})()

;(()=>{
 const area=document.querySelector('.crew')
 if(!area)return
 const controls=[...area.querySelectorAll('.crewButtons button')]
 const notes=area.querySelectorAll('.crewNotes>div'),stage=area.querySelector('.teamStage'),link=area.querySelector('.crewCopy .btn')
 const roles=['Product design','Engineering','Digital marketing','Technical support']
 const services=['UI/UX design','Websites & ecommerce','Digital marketing','Application support']
 let current=0,angle=0
 function select(i){
  let diff=i-current
  if(Math.abs(diff)>2)diff-=Math.sign(diff)*4
  angle-=diff*90
  stage.style.setProperty('--spin',angle+'deg')
  stage.querySelectorAll('.face').forEach((face,k)=>face.classList.toggle('front',k===i))
  stage.querySelector('.stageFoot span').textContent='0'+(i+1)+' / 04'
  stage.querySelector('.stageFoot span:last-child').textContent=roles[i]
  controls.forEach((b,k)=>{b.setAttribute('aria-pressed',String(i===k));notes[k].hidden=i!==k})
  link.dataset.type=services[i]
  link.dataset.issue='Online store · '+controls[i].textContent
  current=i
 }
 controls.forEach((b,i)=>b.onclick=()=>select(i))
 area.querySelector('.crewButtons').onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault();select((current+(e.key==='ArrowLeft'?3:1))%4);controls[current].focus()
 }
 let start
 stage.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
 stage.addEventListener('touchend',e=>{
  if(!start)return
  const t=e.changedTouches[0],delta=t.clientX-start.clientX
  if(Math.abs(delta)>40&&Math.abs(delta)>1.5*Math.abs(t.clientY-start.clientY))select((current+(delta>0?3:1))%4)
  start=null
 },{passive:true})
})()

// Keep a single, responsive still. Only fetch the visual a visitor requests.
;(()=>{
 const shot=document.querySelector('.buildShot')
 if(!shot)return
 const frame=document.createElement('div'),caption=document.createElement('span')
 frame.className='serviceStill'
 shot.replaceWith(frame);frame.append(shot,caption)
 const initial=shot.src,alt=shot.alt
 const screens=matchMedia('(min-width:881px)'),motion=matchMedia('(prefers-reduced-motion:no-preference)')
 const photos={web:'service-web',mobile:'service-mobile',software:'service-software',ai:'ai',cloud:'service-cloud',tech:'tech',quality:'service-quality',brand:'service-brand',digital:'service-digital',ui:'service-ui'}
 let pending=0
 function preview(card){
  if(!screens.matches)return
  const key=card.pathname.split('/').pop().split('.')[0],name=card.querySelector('h3').textContent
  const id=++pending,img=new Image()
  img.onload=()=>{
   if(id!==pending||!screens.matches)return
   shot.src=img.src;shot.alt='';caption.textContent=name
   shot.style.objectPosition=['ai','tech'].includes(key)?'right center':'center'
   if(motion.matches&&shot.animate)shot.animate([{opacity:.65,transform:'scale(1.04) rotate(.6deg)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'})
  }
  img.src='/'+photos[key]+'.webp'
 }
 function reset(){pending++;shot.src=initial;shot.alt=alt;shot.style.objectPosition='';caption.textContent=''}
 const list=document.querySelector('.serviceList')
 list.querySelectorAll('a').forEach(card=>{
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')preview(card)})
  card.addEventListener('focus',()=>preview(card))
 })
 list.addEventListener('pointerleave',reset)
 list.addEventListener('focusout',e=>{if(!list.contains(e.relatedTarget))reset()})
 screens.addEventListener?.('change',reset)
})()
