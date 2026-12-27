(()=>{
 const key=location.pathname.replace(/index\.html$/,'')||'/'
 const here=window.sourcePath||(routes[key]?key:routes[key+'.html']?key+'.html':'/')
 const q=new URLSearchParams(location.search)
 const b2b=['white','partner','profile','meeting','pilot']
 if(b2b.includes(q.get('form'))&&!window.formKind){
  q.set('kind',q.get('form'));q.set('from',here);q.delete('form')
  location.replace('/forms.html?'+q);return
 }
 const group=here.startsWith('/service_pages/')?['Services','/#services','serviceMenu']:here.startsWith('/work/')?['Our work','/#portfolio']:['/technology-partnership.html','/white-label-development.html'].includes(here)?['Partnerships','/#why-choose','partnerMenu']:['/careers.html','/about.html'].includes(here)?['Company','/#about','companyMenu']:null
 const trail=document.querySelector('.trail')
 if(trail){
  const crumbs=[['Home','/']]
  if(group)crumbs.push(group)
  if(!group&&here==='/'&&b2b.includes(window.formKind))crumbs.push(['Partnerships','/#why-choose'])
  if(here!=='/')crumbs.push([routes[here],here])
  if(window.formKind){
   if(here==='/'&&q.get('section')&&document.querySelector('#mount')){
    const labels={challenges:'Business challenges',about:'About us',roadmap:'Project roadmap',services:'Services',portfolio:'Our work',support:'Support',mvp:'Startup MVPs','why-choose':'Partnerships',contact:'Get in touch'}
    if(Object.hasOwn(labels,q.get('section'))&&!(q.get('section')==='why-choose'&&b2b.includes(window.formKind)))crumbs.push([labels[q.get('section')],'/#'+q.get('section')])
   }
   crumbs.push([document.querySelector('h1').textContent])
  }
  crumbs.forEach(([title,url],i)=>{
   const last=i===crumbs.length-1,a=document.createElement(last?'span':'a')
   a.textContent=title
   if(last)a.setAttribute('aria-current','page');else a.href=url
   trail.append(a)
  })
 }
 const nav=document.querySelector('#links')
 if(trail){
  const anchor=[...nav.querySelectorAll('a')].find(a=>[here,here.replace(/\.html$/,''),group?.[1]].includes(a.getAttribute('href'))&&a.getAttribute('href')!==group?.[1])|| (here.startsWith('/work/')&&nav.querySelector('a[href="/#portfolio"]'))
  if(anchor)anchor.setAttribute('aria-current',window.formKind?'location':'page')
  const menu=group?.[2]||(b2b.includes(window.formKind)?'partnerMenu':null)
  if(menu)nav.querySelector('[aria-controls="'+menu+'"]')?.classList.add('chosen')
  const originLink=here==='/'&&[...nav.querySelectorAll('a')].find(a=>a.getAttribute('href')==='/#'+q.get('section'))
  if(originLink){originLink.setAttribute('aria-current','location');originLink.closest('.navGroup')?.querySelector('button').classList.add('chosen')}
  if(!menu&&!anchor&&!originLink&&window.formKind)document.querySelector('header .btn')?.setAttribute('aria-current','page')
 }
 function url(el){
  const kind=el.dataset.page||el.dataset.lead||(el.dataset.job?'apply':'request')
  const p=new URLSearchParams({kind,from:here})
  for(const [k,v] of q)if(k.startsWith('utm_'))p.set(k,v)
  const section=el.closest('header,footer,section')
  const name=section?.id||section?.tagName.toLowerCase()||'website'
  p.set('section',name)
  if(el.dataset.job)p.set('role',el.dataset.job)
  if(el.dataset.model)p.set('model',el.dataset.model)
  if(kind==='request'){
   const project=document.querySelector('.study h1')?.textContent
   const service=el.dataset.type||document.querySelector('.topic')?.dataset.service||(project?(document.querySelector('.storyActions [data-type]')?.dataset.type||'New project'):el.closest('.hero')&&document.querySelector('.scene.active')?.dataset.src==='ai.webp'?'AI & machine learning':q.get('service'))
   const context=el.dataset.issue||(project?'Inspired by '+project:el.closest('#mvp')?document.querySelector('.tabs [aria-pressed=true]')?.textContent:'')
   if(context)p.set('context',context)
   if(service)p.set('service',service)
   p.set('cta',(el.innerText||el.textContent).trim().slice(0,120))
  }else if(q.get('service'))p.set('service',q.get('service'))
  return '/forms.html?'+p
 }
 for(const el of document.querySelectorAll('a[href="/#contact"]:not([data-inline]),[data-job],[data-lead],[data-page]')){
  if(el.tagName==='A'){el.href=url(el);el.addEventListener('click',()=>el.href=url(el))}
  else el.onclick=()=>location.assign(url(el))
 }
})()
