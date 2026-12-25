window.enquiryEndpoint="https://pfuxfxmbswrmkqfiuyhr.supabase.co/functions/v1/iunicorn-enquiry";
window.careersEndpoint="https://pfuxfxmbswrmkqfiuyhr.supabase.co/functions/v1/iunicorn-apply";

if (['localhost','127.0.0.1','[::1]'].includes(location.hostname)) {
 window.enquiryEndpoint=window.careersEndpoint=''
 document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.notice,#jobTip').forEach(n=>n.prepend('Local preview · drafts only. '))
 })
}
