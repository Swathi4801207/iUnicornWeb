;(()=>{const stacks={"replydesk-ai": "React \u00b7 PostgreSQL \u00b7 pgvector \u00b7 LLM API", "rotortrace-ai": "Python \u00b7 PyTorch \u00b7 Web Audio", "matchfolio": "React \u00b7 TypeScript \u00b7 PDF renderer", "stockflow-erp": "React \u00b7 NestJS \u00b7 PostgreSQL", "mytool": "React \u00b7 NestJS \u00b7 PostgreSQL", "chitsmart": "Angular \u00b7 Spring Boot \u00b7 PostgreSQL", "claimlens-ai": "TypeScript \u00b7 Embeddings \u00b7 pgvector", "draftdelta-ai": "OpenCV \u00b7 OCR \u00b7 PostgreSQL", "tabbrief-ai": "Chrome Extension API \u00b7 TypeScript \u00b7 LLM API", "box-office": "React Native \u00b7 Redis \u00b7 PostgreSQL", "field-crm": "React Native \u00b7 SQLite \u00b7 NestJS \u00b7 PostgreSQL", "people-desk": "Angular \u00b7 Spring Boot \u00b7 PostgreSQL", "digital-wallet": "Flutter \u00b7 Spring Boot \u00b7 PostgreSQL", "invite-studio": "React \u00b7 Canvas API \u00b7 Image generation API"}
const project={
 neodym:'Service enquiry|briefs|Consultant queue',ardo:'Registration|requests|Volunteer routing',infinitas:'Consulting form|enquiries|Specialist handoff',s3ts:'Service page|contacts|Callback list','ghana-eipl':'Project gallery|projects|Project details',eboom:'Size selection|variants|Bag validation','box-office':'Seat selection|holds|Booking confirmation','draftdelta-ai':'Version upload|revisions|Change review','rotortrace-ai':'Sensor readings|observations|Maintenance alert',mytool:'Attendance|timesheets|Manager review','digital-wallet':'Payment request|ledger|Balance update',chitsmart:'Member instalment|receipts|Group reconciliation','claimlens-ai':'Claim upload|documents|Evidence review','invite-studio':'Design choice|templates|Preview generation',matchfolio:'Profile editor|profiles|PDF export','field-crm':'Visit check-in|visits|Next action','people-desk':'Leave request|approvals|Team calendar','stockflow-erp':'Stock movement|stock_events|Reorder alert','tabbrief-ai':'Selected tabs|sources|Summary review','replydesk-ai':'Support ticket|messages|Reply approval'}
const cards=document.querySelectorAll('.case>a')
if(cards.length){
 const panel=document.createElement('dialog')
 panel.className='inspector';panel.setAttribute('aria-labelledby','caseName');document.body.append(panel)
 cards.forEach(el=>{
  el.querySelector('.caseCta').textContent='Inspect project →'
  el.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey)return
   const key=el.pathname.split('/').pop().replace('.html','')
   if(!project[key])return
   e.preventDefault()
   const [input,table,out]=project[key].split('|'),client=el.parentElement.dataset.kind==='client'
   const weeks=['stockflow-erp','field-crm','chitsmart','mytool','people-desk','digital-wallet'].includes(key)?'8–12':client&&key!=='eboom'?'3–5':'5–8'
   panel.innerHTML='<button autofocus>Close ×</button><small>'+(client?'Client project':'Product concept')+'</small><h2 id="caseName">'+el.querySelector('h3').textContent+'</h2><p>Planning example for a similar build. Actual delivery details may differ.</p><h3>Suggested stack</h3><p>'+(stacks[key]||'Next.js · Node.js · PostgreSQL')+'</p><h3>API & database flow</h3><ol><li>'+input+'</li><li>API · /api/'+table+'</li><li>Database · '+table+'</li><li>'+out+'</li></ol><h3>Estimated MVP · '+weeks+' weeks</h3><a class="btn" href="'+el.pathname+'">Read full project →</a><a href="/software-cost-estimator">Estimate your scope →</a>'
   panel.querySelector('button').onclick=()=>panel.close()
   panel.showModal()
  })
 })
}
const flows=['Ad|Landing page|Enquiry|CRM','Idea|Prototype|User test|MVP','WhatsApp|Webhook|CRM|Owner','CSV|Validation|Approval|Ledger','Request|Queue|Worker|Metrics','Orders|Segments|Offer|Repeat sale']
document.querySelectorAll('#challenges .answer').forEach((a,i)=>{
 const labels=flows[i].split('|')
 a.querySelector('h3').insertAdjacentHTML('afterend','<svg class="nodes" role="img" aria-label="'+labels.join(' to ')+'" viewBox="0 0 340 56">'+labels.map((t,j)=>'<g style="animation-delay:'+j*.14+'s" transform="translate('+(j*87)+' 0)">'+(j?'<path d="M-10 28H0l-4 -3m4 3l-4 3" stroke="#cb3943" fill="none"/>':'')+'<rect y="8" width="77" height="40" rx="8" fill="#173d70"/><text x="38" y="32" text-anchor="middle" fill="white" font-size="10">'+t+'</text></g>').join('')+'</svg>')
})
if(!document.querySelector('#planner')&&!/forms|admin|terms|privacy|refund|careers/.test(location.pathname)&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 document.body.insertAdjacentHTML('beforeend','<div class="scrollLine"></div><div class="salesBar" hidden><a href="/software-cost-estimator">Estimate your MVP</a><a href="/software-cost-estimator?type=4">Agency rates</a></div>')
 const bar=document.querySelector('.salesBar'),line=document.querySelector('.scrollLine')
 let pending=false
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{
 const total=document.documentElement.scrollHeight-innerHeight
 line.style.transform='scaleX('+scrollY/Math.max(1,total)+')'
 bar.hidden=scrollY<innerHeight||scrollY>total-350||[...document.forms].some(f=>f.getBoundingClientRect().top<innerHeight&&f.getBoundingClientRect().bottom>0)
 pending=false})}},{passive:true})
}
})()
