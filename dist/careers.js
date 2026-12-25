(()=>{
 const dialog=document.querySelector('#apply'),form=document.querySelector('#candidate')
 const send=form.querySelector('button'),status=form.querySelector('.feedback'),endpoint=window.careersEndpoint
 const resume=form.elements.resume, tip=document.querySelector('#jobTip')
 if(endpoint){
  document.querySelector('#attachment').hidden=false
  resume.required=true
  tip.textContent='Your résumé will be shared privately with our recruitment team.'
  send.textContent='Submit application'
 }
 let busy=false
 document.querySelectorAll('[data-job]').forEach(btn=>btn.onclick=()=>{
  if(busy)return
  send.hidden=false
  const job=btn.dataset.job
  if(form.elements.role.value!==job)form.reset()
  form.elements.role.value=job
  document.querySelector('#jobTitle').textContent=job
  status.textContent=''
  dialog.showModal()
  dialog.scrollTop=0
 })
 dialog.querySelector('.close').onclick=()=>dialog.close()
 dialog.onclose=()=>{if(!busy){form.reset();status.textContent=''}}
 form.onsubmit=async e=>{
  e.preventDefault()
  if(busy)return
  const data=new FormData(form),v=Object.fromEntries(data)
  if(!v.name.trim()||!v.note.trim()||!/^\S+@[^@\s]+\.\S+$/.test(v.email)||!/^\d{7,15}$/.test(v.phone.replace(/\D/g,''))||(v.portfolio&&!/^https?:\/\//i.test(v.portfolio))){
   status.textContent='Check your name, email, phone number, website link and experience.';return
  }
  if(!endpoint){
   const body=[v.name,v.phone,v.email,v.schedule,v.portfolio,v.note,'I agree to the use of my information for recruitment.'].join('\n')
   status.textContent='Attach your résumé and send the draft. If your email app did not open, email hr@iunicornsolutions.com directly.'
   location.href='mailto:hr@iunicornsolutions.com?subject='+encodeURIComponent('Application for '+v.role)+'&body='+encodeURIComponent(body)
   return
  }
  if(!v.resume.size||v.resume.size>5242880||!v.resume.name.toLowerCase().endsWith('.pdf')||await v.resume.slice(0,5).text()!=='%PDF-'){
   status.textContent='Choose a PDF résumé up to 5 MB.';return
  }
  if(busy||!dialog.open)return
  busy=true;send.disabled=true;status.textContent='Sending application…'
  try{
   const response=await fetch(endpoint,{method:'POST',body:data,signal:AbortSignal.timeout(35000)})
   if(response.status===429){status.textContent='Too many attempts. Please try again later.';return}
   if(!response.ok||!(await response.json()).saved)throw Error()
   form.reset()
   status.textContent='Thank you, '+v.name+'. We received your application for '+v.role+'.'
   send.hidden=true
  }catch{status.textContent='We could not confirm receipt. Try again or send your résumé to hr@iunicornsolutions.com.'}
  finally{busy=false;send.disabled=false;if(!dialog.open)form.reset()}
 }
})()
