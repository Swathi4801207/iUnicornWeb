;(()=>{
const p=window.pricing,q=s=>document.querySelector(s),url=new URLSearchParams(location.search)
let step=0,usd=false,busy=false,key='',prior='',lead
const a=[null,[],[],null,null,null],groups=[p.types,p.platforms,p.features,p.complexity,p.ready,p.speed]
const questions=['What are you building?','Which platforms do you need?','What should the first release do?','How many roles and screens?','How ready are you?']
const label=(i,j)=>i===4?p.ready[j]:groups[i][j][0]
const money=x=>usd?'$'+Math.round(x/p.usd).toLocaleString('en-US'):'₹'+Math.round(x).toLocaleString('en-IN')
const time=x=>Math.max(1,Math.ceil(x))
function summary(){
 if(a[0]===null){q('#live').innerHTML='<h2>Choose a project</h2><p>Your cost and timeline will appear here as you choose.</p>';q('#dock').textContent='Choose a project to start';return}
 const base=p.types[a[0]],agency=a[0]===4,combo=p.complexity[a[3]??0],speed=p.speed[a[5]??0]
 const items=[base,...a[1].filter(j=>a[0]!==5||j>1).map(j=>p.platforms[j]),...a[2].map(j=>p.features[j])]
 const sum=(k,list=items)=>list.reduce((n,x)=>n+x[k],0)
 const band=x=>[.85,1.15].map(f=>Math.round(x*combo[2]*speed[2]*f/500)*500)
 const [low,high]=band(sum(2,agency?[base]:items)),range=money(low)+' – '+money(high)+(agency?' / mo':'')
 const extras=agency?sum(2)-base[2]:0
 const weeks=(sum(3)+combo[3])*speed[3],timeline=agency?'Monthly capacity':time(weeks*.85)+'–'+time(weeks*1.15)+' weeks'
 const track=agency?'Agency delivery pod':a[4]===2?'Rebuild assessment':a[4]===0?'Clickable prototype sprint':['Core MVP build','Website launch','Mobile pilot','Single-branch rollout','Agency delivery','Integrated web & mobile pilot'][a[0]]
 const tags=[...(low>=300000||a[5]===1?['MVP-Hot']:[]),...(a[2].some(j=>[3,6].includes(j))?['ERP-Workflow']:[]),...(agency?['Agency-WL']:[])]
 const chips=a.flatMap((v,i)=>(Array.isArray(v)?v:v===null?[]:[v]).map(j=>'<button data-edit="'+Math.min(4,i)+'">'+label(i,j)+' ↗</button>')).join('')
 const add=extras?'Separate scope allowance: '+band(extras).map(money).join(' – ')+' once, if outside capacity.':''
 const breakdown=items.map((x,i)=>x[0]+' · '+money(x[2])+(agency&&!i?' / mo':''))
 lead={currency:usd?'USD':'INR',projectType:base[0],estimatedRange:range,rangeINR:[low,high],platforms:a[1].map(j=>label(1,j)),features:a[2].map(j=>label(2,j)),complexity:combo[0],readiness:p.ready[a[4]],speed:speed[0],timeline,track,tags,breakdown,add,stack:base[4]}
 q('#live').innerHTML='<small>Estimated range</small><h2>'+range+'</h2><b>'+timeline+'</b><p>'+track+'</p><div class="chips">'+chips+'</div><p>'+add+'</p><details '+(step===5?'open':'')+'><summary>Cost breakdown</summary>'+breakdown.map(t=>'<div>'+t+'</div>').join('')+'<p>Complexity × '+combo[2]+' · Pace × '+speed[2]+'. Range ±15%, rounded to ₹500. USD illustration at ₹'+p.usd+' per dollar.</p></details>'
 q('#dock').textContent=range+' · '+timeline
}
function tiles(i){
 const multi=i===1||i===2
 return '<div class="tiles">'+groups[i].map((x,j)=>'<button '+(a[0]===5&&i===1&&j<2?'disabled ':'')+'data-group="'+i+'" data-index="'+j+'" aria-pressed="'+(multi?a[i].includes(j):a[i]===j)+'"><i aria-hidden="true">'+(i===0?['◈','▤','▯','▦','◇','⊞'][j]:'✓')+'</i><span>'+label(i,j)+(i===4?'':'<small>'+(i===1&&a[0]===5&&j<2?'Included in bundle':x[1])+'</small>')+'</span></button>').join('')+'</div>'
}
function draw(move=false){
 summary()
 q('#track').value=Math.min(5,step+1)
 q('#counter').textContent=step===5?'Your build plan':'Step '+(step+1)+' of 5'
 if(step<5){q("#kit").hidden=true;q("#response").textContent=""}
 const box=q('#canvas')
 if(step===5)q('#capture h3').textContent=a[0]===4?'Request the rate card & partner kit':'Get the breakdown & suggested stack'
 if(step<5){
 box.innerHTML='<h2 tabindex="-1">'+questions[step]+'</h2>'+(step===1||step===2?'<p>Choose all that apply.'+(step===2?' Skip if none are needed.':' Select at least one.')+'</p>':'')+tiles(step)+(step===4?'<h3>Delivery pace</h3>'+tiles(5):'')+'<div class="stepsNav">'+(step?'<button data-back>← Back</button>':'')+([1,2,4].includes(step)?'<button class="btn" data-next '+((step===1&&!a[1].length)||(step===4&&a.slice(4).includes(null))?'disabled':'')+'>'+(step===4?'See my plan':'Next →')+'</button>':'')+'</div>'
 }else{
 const first=lead.features.slice(0,2).join(' and ')||'one customer task'
 const later=lead.features.slice(2).join(', ')||['advanced reporting','personalisation','multi-region rollout','additional branches','a second workstream','advanced automation'][a[0]]
 box.innerHTML='<h2 tabindex="-1">'+lead.track+'</h2><strong>'+lead.estimatedRange+' · '+lead.timeline+'</strong><ol><li>Build first on '+lead.platforms[0]+': '+first+'.</li><li>Test with one team. Check completion, error recovery and permissions before expanding.</li><li>Defer '+later+' until the pilot works.</li></ol><p>Suggested stack · '+lead.stack+'</p><p>Planning range for the full selection. Removing deferred items changes the price.</p><div class="stepsNav"><button data-back>← Edit</button><button data-print>Print / Save PDF</button></div>'
 }
 q('#capture').hidden=step!==5
 if(move){box.querySelector('h2').focus({preventScroll:true});q('#planner').scrollIntoView({block:'start'})}
}
q('#planner').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if('group'in d){
 const i=+d.group,j=+d.index
 if(i===0&&j!==a[0])a[1]=j===5?[0,1]:[]
 if([1,2].includes(i))a[i]=a[i].includes(j)?a[i].filter(k=>k!==j):[...a[i],j]
 else a[i]=j
 if(i===0||i===3){step++;draw(true)}else{draw();q('[data-group="'+i+'"][data-index="'+j+'"]').focus({preventScroll:true})}
 }else if('back'in d){step--;draw(true)}
 else if('next'in d){step++;draw(true)}
 else if('edit'in d){step=+d.edit;draw(true)}
 else if('print'in d)window.print()
 else if('currency'in d){usd=d.currency==='USD';document.querySelectorAll('[data-currency]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw()}
}
const form=q('#scopeForm'),date=q('#when')
 function syncButton(){const field=form.elements.contact.value.trim();q('#send').textContent=field&&!field.includes('@')?'Continue on WhatsApp':date.required?'Request this call':'Request my breakdown'}
 form.elements.contact.addEventListener('input',syncButton)
date.min=new Date(Date.now()+86400000).toISOString().slice(0,10)
q('#book').onclick=()=>{q('#calendar').hidden=false;date.required=true;date.focus();syncButton()}
form.onsubmit=async e=>{
 e.preventDefault()
 if(busy)return
 const data=Object.fromEntries(new FormData(form)),status=q('#response')
 if(!data.name.trim()||!/^([^\s@]+@[^\s@]+\.[^\s@]+|\+?\d{7,15})$/.test(data.contact.replace(/[ ()-]/g,''))){status.textContent='Enter a name and a valid email or phone number.';return}
 const record={...lead,...data,action:data.date?'Call request':a[0]===4?'Partner kit':'Estimate'}
 if(form.elements.budget.selectedIndex>=5&&!record.tags.includes("MVP-Hot"))record.tags=[...record.tags,"MVP-Hot"]
 const scope={projectType:record.projectType,currency:record.currency,estimatedRange:record.estimatedRange,timeline:record.timeline,tags:record.tags,budget:record.budget,route:'/software-cost-estimator',platforms:record.platforms,features:record.features,complexity:record.complexity,readiness:record.readiness,speed:record.speed,additional:record.add,request:record.action,preferredTime:record.date?record.date+' '+record.slot+' IST':'',note:record.note}
 const details=JSON.stringify(scope)
 const msg=[record.projectType,record.currency+' '+record.estimatedRange,record.add,record.timeline,record.speed,...record.breakdown,record.stack,record.note,'Indicative only. Final pricing depends on requirements. Terms apply.',scope.preferredTime].filter(Boolean).join('\n')
 if(!data.contact.includes('@')){
  const draft=[record.action,data.name,data.contact,data.budget,msg].join('\n')
  window.open('https://wa.me/919063516497?text='+encodeURIComponent(draft),'_blank','noopener,noreferrer')
  status.textContent='Review and send the WhatsApp draft. No request was saved on this site.'
  window.iuEvent?.('whatsapp_click','estimator')
  return
 }
 if(details.length>1100){status.textContent='Please shorten your note.';return}
 const payload={name:data.name.trim(),email:data.contact.trim(),budget:record.budget,service:['Startup MVP','Websites & ecommerce','Mobile apps','Custom software, ERP & CRM','White-label delivery','Web, mobile & custom software'][a[0]],focus:record.track,timeline:record.timeline,details,page:'/software-cost-estimator',form:'inline',channel:'website',context:record.currency+' '+record.estimatedRange+' · '+record.action,entry:'enquiry',section:'estimator',cta:record.action,submit_label:record.action,campaign:record.tags.join(',')||'estimator'}
 const body=JSON.stringify(payload);if(body!==prior){key=crypto.randomUUID();prior=body}
 busy=true;status.textContent='Saving…'
 try{
 const r=await fetch(window.enquiryEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,id:key})})
 if(!r.ok||!(await r.json()).saved)throw Error()
 window.iuEvent?.('generate_lead','estimator')
 status.innerHTML='Request received. '+(record.date?'Time requested, pending confirmation. ':'')+'<a href="mailto:'+encodeURIComponent(data.contact.includes('@')?data.contact:'')+'?subject=Build%20estimate&body='+encodeURIComponent(msg)+'">Open email draft</a> · <a target="_blank" rel="noopener" href="https://wa.me/'+(data.contact.includes('@')?'':data.contact.replace(/\D/g,''))+'?text='+encodeURIComponent(msg)+'">Share on WhatsApp</a>'
 if(record.projectType===p.types[4][0])q('#kit').hidden=false
 }catch{status.textContent='Unable to save. Your estimate remains available to print.'}finally{busy=false}
}
draw()
})()
;(()=>{
const t=new URLSearchParams(location.search).get('type')
if(t&&/^[0-5]$/.test(t))document.querySelector('[data-group="0"][data-index="'+t+'"]').click()
})()
