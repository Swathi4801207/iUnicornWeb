const sender='hr@iunicornsolutions.com', encoder=new TextEncoder()
const b64=s=>btoa(String.fromCharCode(...encoder.encode(s)))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const replies={
 contact:['Contact request','Thank you for contacting iUnicorn Solutions. Our team will review your message and respond to the email address you provided.'],
 campaign:['Project estimate','We received your estimate request. We will review the scope, timing and budget before proposing next steps. This is not a quotation.'],
 enquiry:['Project enquiry','We received your project brief. Our team will review the requirements and follow up with any questions about scope or delivery.'],
 jobs:['Job application','Your application and résumé have been received. Our recruitment team will review your experience against the role and contact you if shortlisted.'],
 partner:['Technology partnership','We received your partnership enquiry. We will review your preferred engagement model and the services your team needs before suggesting a next step.'],
 white:['White-label development','We received your white-label brief. We will review delivery scope and confidentiality needs. Please hold back sensitive client material until terms are agreed.'],
 profile:['Company profile request','We received your request for our company profile. Our team will follow up with information relevant to your selected services.'],
 meeting:['Technical discussion request','We received your preferred date, time and time zone. Your meeting is not booked yet. Our team will confirm availability separately.'],
 pilot:['Paid pilot request','We received your pilot brief. We will review the proposed deliverable, timeline and NDA preference before discussing scope and fees. No payment has been taken.']
}
const services=['Startup MVP','Application support','Websites & ecommerce','Mobile apps','Custom software, ERP & CRM','AI & machine learning','Cloud & DevOps','Technology strategy','UI/UX design','Brand identity','Digital marketing','Quality assurance']
const roles=['Digital Marketing Executive','Telecaller','Business Development Executive','Graphic Designer','Video Editor']
export function compose(d){
 const admin=d.target==='admin',ref=d.id.slice(0,8)
 const [label,copy]=replies[d.kind]
 const item=roles.includes(d.role)?d.role:services.includes(d.service)?d.service:''
 const title=label+(item?' – '+item:'')
 const subject='[iUnicorn] '+(admin?'New ':'Received: ')+title+' #'+ref
 const paragraphs=admin?[title,'From: '+d.name+' <'+d.email+'>',d.company?'Company: '+d.company:'',d.summary,'Open the private admin inbox to view details and manage follow-up.']:[copy,item?'Area: '+item:'','You can reply to this email with additional details. Please keep the reference in the subject.']
 const lines=paragraphs.filter(Boolean)
 const url=(d.preview?'https://iunicorn-v151-uat.placidjuniper1.chatgpt.site':'https://www.iunicornsolutions.com')+'/admin/?section='+(d.kind==='enquiry'?'all':d.kind)+'&record='+d.id
 const html='<div style="font:16px/1.6 Arial;color:#102849;max-width:580px;margin:auto"><div style="background:#102849;color:white;padding:18px 24px">iUnicorn Solutions</div><div style="padding:24px;border:1px solid #d8e4f1"><h2>'+esc(title)+'</h2>'+lines.map(l=>'<p>'+esc(l)+'</p>').join('')+(admin?'<p><a href="'+esc(url)+'">Review record</a></p>':'')+'<hr><small>Reference '+ref+' · iUnicorn Solutions Private Limited, Hyderabad</small></div></div>'
 const boundary='iu'+d.id,recipient=admin?sender:d.email
 const part=(type,body)=>['--'+boundary,'Content-Type: text/'+type+'; charset=UTF-8','Content-Transfer-Encoding: base64','',b64(body).match(/.{1,76}/g).join('\r\n')]
 return {recipient,raw:['From: iUnicorn Solutions <'+sender+'>','To: '+recipient,'Reply-To: '+(admin?d.email:sender),'Auto-Submitted: auto-generated','X-Auto-Response-Suppress: All','Date: '+new Date().toUTCString(),'Message-ID: <'+d.id+'.'+d.target+'@iunicornsolutions.com>','Subject: '+subject.match(/.{1,36}/gu).map(x=>'=?UTF-8?B?'+b64(x)+'?=').join('\r\n '),'MIME-Version: 1.0','Content-Type: multipart/alternative; boundary="'+boundary+'"','',...part('plain',[title,...lines,admin?url:'','Reference '+ref+' | iUnicorn Solutions'].join('\r\n\r\n')),...part('html',html),'--'+boundary+'--','.'].join('\r\n')}
}
export async function deliver(d,env,connect){
 const host='smtpout.secureserver.net'
 if(!env('SMTP_PASSWORD')||!env('SMTP_FROM_NAME')||Object.entries({SMTP_HOST:host,SMTP_PORT:'465',SMTP_SECURE:'true',SMTP_USER:sender,ADMIN_NOTIFICATION_EMAIL:sender}).some(([k,v])=>(env(k)||'').trim().toLowerCase()!==v))return {state:'configuration'}
 const {recipient,raw}=compose(d)
 let socket,buf='',stage='tls',code=0
 const close=()=>{try{socket?.close()}catch{}}
 const timer=setTimeout(close,11000)
 try{
  socket=await connect({hostname:host,port:465});await socket.handshake()
  async function step(name,cmd,expected){
   stage=name;code=0
   if(cmd){let data=encoder.encode(cmd+'\r\n');while(data.length)data=data.subarray(await socket.write(data))}
   for(let i=0;i<50;i++){
    while(!buf.includes('\r\n')){
     const a=new Uint8Array(2048),n=await socket.read(a)
     if(!n||buf.length>16384)throw Error()
     buf+=new TextDecoder().decode(a.subarray(0,n))
    }
    const end=buf.indexOf('\r\n'),line=buf.slice(0,end);buf=buf.slice(end+2)
    if(line[3]==='-')continue
    code=Number(line.slice(0,3));if(code!==expected)throw Error()
    return
   }
   throw Error()
  }
  await step('greeting','',220)
  await step('hello','EHLO www.iunicornsolutions.com',250)
  await step('login','AUTH LOGIN',334)
  await step('username',b64(sender),334)
  await step('auth',b64(env('SMTP_PASSWORD')),235)
  await step('sender','MAIL FROM:<'+sender+'>',250)
  await step('recipient','RCPT TO:<'+recipient+'>',250)
  await step('data','DATA',354)
  await step('acceptance',raw,250)
  return {state:'accepted',code}
 }catch{return {state:stage==='acceptance'&&!code?'unknown':code>=500?'rejected':'failed',stage,code}}
 finally{clearTimeout(timer);close()}
}
