export const types={
 partner:['Partnership Enquiry','phone website partnership services model message'],
 white:['White-Label Enquiry','phone website partnership services model message'],
 profile:['Company Profile Request','services'],
 meeting:['Technical Discussion','phone timezone date time topic message'],
 pilot:['Paid Pilot Request','project technologies timeline budget message nda']
}
export const fields={
 name:['Full name',80],company:['Company name',120],email:['Business email',254],country:['Country',80],
 phone:['Phone / WhatsApp with country code',25],website:['Company website',240],
 partnership:['Partnership type',['Offshore development','Software subcontracting','White-label','Dedicated team','Implementation','Joint delivery','Product development','Maintenance','Referral']],
 services:['Required services',220],model:['Preferred engagement model',['Fixed-Price Projects','Dedicated Development Teams','Monthly Retainers','Time and Material','Project-Based Subcontracting','White-Label Delivery','Maintenance and Support','Paid Pilot Projects','Open to advice']],
 message:['Message',1100],timezone:['Time zone',80],date:['Preferred date',10],time:['Preferred time',5],topic:['Discussion topic',150],
 project:['Project type',100],technologies:['Required technologies',220],timeline:['Expected timeline',50],budget:['Estimated budget with currency',100],nda:['NDA required?',['Yes','No','To discuss']]
}
export function validate(kind,b){
 if(!Object.hasOwn(types,kind)||!b||b.consent!==true)return null
 const result={consent:true}
 for(const key of ['company','country',...types[kind][1].split(' ')]){
  const limit=fields[key][1],v=b[key]
  if(typeof v!=='string'||!v.trim()||v.includes('\0')||(Array.isArray(limit)?!limit.includes(v):v.length>limit))return null
  result[key]=v.trim()
 }
 if(result.phone&&!/^\+[1-9]\d{6,14}$/.test(result.phone.replace(/[ ().-]/g,'')))return null
 if(result.website){
  const u=new URL(result.website)
  if(!['https:','http:'].includes(u.protocol)||!u.hostname.includes('.')||u.username||u.password)return null
 }
 if(kind==='meeting'){
  if(!/^\d{4}-\d\d-\d\d$/.test(result.date)||new Date(result.date).toISOString().slice(0,10)!==result.date||!/^([01]\d|2[0-3]):[0-5]\d$/.test(result.time))return null
  const local=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:result.timezone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts().map(p=>[p.type,p.value]))
  if(result.date+'T'+result.time <= local.year+'-'+local.month+'-'+local.day+'T'+local.hour+':'+local.minute)return null
 }
 for(const k of ['landing','utm_source','utm_medium','utm_campaign','utm_term','utm_content']){
  const value=b[k]??''
  if(typeof value!=='string'||value.length>180||value.includes('\0'))return null
  if(value)result[k]=value
 }
 if(!/^\/[a-z0-9_./-]*$/i.test(result.landing))return null
 return result
}
