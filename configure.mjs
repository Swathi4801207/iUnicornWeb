import {writeFileSync} from 'node:fs'
const ref=(process.env.IUNICORN_PROJECT_REF??'pfuxfxmbswrmkqfiuyhr').trim()
if(ref&&!/^[a-z]{20}$/.test(ref))throw Error('Use a 20-letter Supabase project ref, never a key')
const endpoint=ref?'https://'+ref+'.supabase.co/functions/v1/iunicorn-enquiry':''
writeFileSync('dist/config.js','window.enquiryEndpoint='+JSON.stringify(endpoint)+';\n')
console.log(endpoint?'Enquiry storage enabled':'Draft mode. No Supabase endpoint configured.')
import {appendFileSync} from 'node:fs'
appendFileSync('dist/config.js','window.careersEndpoint='+JSON.stringify(endpoint.replace('iunicorn-enquiry','iunicorn-apply'))+';\n')
if(ref && ref!=='pfuxfxmbswrmkqfiuyhr')throw Error('Update the pinned admin project and migration before switching backends')
appendFileSync('dist/config.js',`
if (['localhost','127.0.0.1','[::1]'].includes(location.hostname)) {
 window.enquiryEndpoint=window.careersEndpoint=''
 document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.notice,#jobTip').forEach(n=>n.prepend('Local preview · drafts only. '))
 })
}
`)
