(()=>{
 const q=new URLSearchParams(location.search),g=id=>document.getElementById(id)
 const options={
 request:['Start a project','Tell us what you want to build, who will use it and any timing constraints.'],
 estimate:['Get a project estimate','Describe your goals and timeline so our team can estimate the scope.'],
 contact:['Contact us','Share your requirements and the best way to reach you.'],
 partner:['Become a Partner','Tell us about your company and the kind of delivery support you need.'],
 white:['White-Label Enquiry','Describe the work your agency would like us to deliver under your brand.'],
 profile:['Request Company Profile','Select your areas of interest for a relevant capability overview.'],
 meeting:['Schedule a Technical Discussion','Suggest a convenient time. Your appointment will need confirmation.'],
 pilot:['Start a Paid Pilot','Define a small first milestone. No payment is taken here.'],
 apply:['Apply for a role','Share your experience, availability and your résumé.']
 }
 const k=window.formKind=Object.hasOwn(options,q.get('kind'))?q.get('kind'):'request'
 const source=q.get('from')
 window.sourcePath=Object.hasOwn(routes,source)?source:({apply:'/careers.html',estimate:'/start.html',white:'/white-label-development.html',pilot:'/white-label-development.html',partner:'/technology-partnership.html',profile:'/technology-partnership.html',meeting:'/technology-partnership.html'}[k]||'/')
 const type=g('t-'+k)?k:'business'
 window.jobRole=roles.includes(q.get('role'))?q.get('role'):roles[0]
 g('mount').append(g('t-'+type).content.cloneNode(true))
 g('category').textContent=type==='business'?'Partnerships':k==='apply'?'Careers':'Project enquiries'
 g('description').textContent=options[k][1]
 g('backLink').href=sourcePath+(k==='apply'?'#openings':k==='contact'?'#contact':'')
 g('backLink').textContent='← Back to '+routes[sourcePath]
 window.setHeading=t=>{
  document.title=t+' | iUnicorn Solutions'
  g('pageTitle').textContent=t
  const current=document.querySelector('.trail [aria-current]')
  if(current)current.textContent=t
 }
 setHeading(k==='apply'?'Apply for '+jobRole:options[k][0])
})()
