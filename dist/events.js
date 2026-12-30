;(()=>{
 window.iuEvent=(event,action)=>{
  const payload={event,action,page_path:location.pathname}
  window.dataLayer=window.dataLayer||[]
  window.dataLayer.push(payload)
  if(typeof window.gtag==='function')window.gtag('event',event,{action,page_path:location.pathname})
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a')
  if(a?.protocol==='tel:')window.iuEvent('call_click','phone')
  else if(a?.hostname==='wa.me')window.iuEvent('whatsapp_click','link')
 },true)
})()
