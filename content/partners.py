from html import escape
from urllib.parse import quote
import json

white='/white-label-development'
tech='/technology-partnership'
routes=[(white,'White-Label Development'),(tech,'Technology Partnership')]
labels=dict(partner='Become a Partner',profile='Request Company Profile',meeting='Schedule a Technical Discussion',pilot='Start a Paid Pilot',white='Discuss White-Label Delivery')
def cta(key,style='btn',model=''):
 return f'<button type="button" class="{style}" data-lead="{key}" data-model="{model}" aria-haspopup="dialog">{labels[key]}</button>'
def actions(w):
 return '<div class="bActions">'+cta('pilot' if w else 'partner')+cta('meeting','btn outline')+'</div>'+cta('profile','bLink')
links=''.join(f'<a href="{k}">{n}</a>' for k,n in routes)
menu='<div class="navGroup"><button aria-expanded="false" aria-controls="partnerMenu">Partnerships</button><div id="partnerMenu" hidden>'+links+cta('partner','bLink')+cta('profile','bLink')+'</div></div>'
footlinks='<div class="wrap bFooter">'+links+cta('partner','bLink')+cta('profile','bLink')+'</div>'
dialog='<dialog id="business" aria-labelledby="businessTitle" aria-describedby="businessIntro"><div class="modalhead"><h2 id="businessTitle"></h2><button class="close" aria-label="Close request">×</button></div><p id="businessIntro"></p><div id="businessBody"></div><p role="status" tabindex="-1"></p></dialog>'
def section(tag,title,body,style=''):
 return f'<section class="bSection {style}"><div class="wrap pad"><div class="tag">{tag}</div><h2>{title}</h2>{body}</div></section>'
def cards(rows):
 return '<div class="bCards">'+''.join(f'<article><small>0{i+1} /</small><h3>{n}</h3><p>{d}</p></article>' for i,(n,d) in enumerate(rows))+'</div>'
home=section('For agencies and IT companies','Your Offshore Technology &amp; Delivery Partner','<p>Extend your delivery capacity with engineers in Hyderabad. Bring us a client brief, a product backlog or a single module.</p>'+cards([
('White-Label Development','Present releases under your brand while we build and test.'),
('Offshore Development','Plan a release with an India-based engineering lead.'),
('Dedicated Development Teams','Add a consistent team to your sprint cycle.'),
('Software Subcontracting','Hand off a defined module with acceptance criteria.')])+f'<div class="bActions"><a class="btn" href="{tech}">Explore Partnership Opportunities</a><a class="btn outline" href="{white}">Explore White-Label Development</a></div>','soft')
def flow(line):
 return '<ol class="bFlow">'+''.join('<li>'+s+'</li>' for s in line.split('|'))+'</ol>'
def chips(line):
 return '<ul class="bChips">'+''.join('<li>'+s+'</li>' for s in line.split('|'))+'</ul>'
models=[
('Fixed-Price Projects','For a defined release, agree deliverables and a fixed fee split across acceptance milestones.'),
('Dedicated Development Teams','For an active backlog, reserve a team by role and agree a monthly capacity fee.'),
('Monthly Retainers','For regular enhancements, reserve a monthly allocation and agree how to handle unused time.'),
('Time and Material','For evolving products, review work logs and pay for approved time and expenses.'),
('Project-Based Subcontracting','For a single module, define interfaces and link payments to integration tests.'),
('White-Label Delivery','For agency work, use your templates and agree a fee for each branded release.'),
('Maintenance and Support','For live systems, choose coverage hours and price the support window and exceptions.'),
('Paid Pilot Projects','For a first engagement, select one testable feature and agree a capped pilot fee.')]
opportunities=[
('Offshore Development','Run parallel sprints with an engineering lead in India.'),
('Software Subcontracting','Assign an API, mobile feature or migration to our team.'),
('White-Label Partnership','Keep your client relationship and brand throughout delivery.'),
('Dedicated Development Teams','Add engineers who join your planning and reviews.'),
('Technology Implementation','Connect your ERP rollout to existing business systems.'),
('Joint Project Delivery','Divide ownership by workstream and share release reviews.'),
('Product Development','Test a SaaS workflow before expanding the roadmap.'),
('Long-Term Maintenance','Plan incident coverage, patches and improvements.'),
('Referral Partnership','Agree introduction terms before sharing client details.')]
questions=[
('Can you work under our brand?','Yes. We can use your templates, delivery channels and review process. You decide who speaks to the client.'),
('Can you sign an NDA?','We can review a mutual NDA before either team shares confidential material.'),
('Can we start with a small paid project?','Yes. Pick one workflow, agree a fee and define what a successful demo must show.'),
('Can you join our existing team?','We can work in your repository and follow your branch, review and release conventions.'),
('Can you take over an existing application?','We first assess the build, dependencies, tests and operational risks, then propose a transition plan.'),
('Can we request dedicated developers?','Share the roles, stack and start window. We’ll confirm availability and proposed capacity before commitment.'),
('How is client information protected?','Agree who needs access, use approved accounts and define retention and access removal at handover. Please omit sensitive data from the form.'),
('Who owns the source code?','The signed agreement sets ownership, transfer conditions and rights to pre-existing components. Third-party licences still apply.'),
('How do you handle change requests?','We estimate cost and schedule impact and ask for approval before changing the agreed scope.'),
('How do you work across time zones?','Choose a daily overlap window, a written update schedule and an escalation contact for urgent decisions.'),
('Is support included after delivery?','Support coverage, any warranty period and ongoing fees are specified in the project agreement.')]
def faq(q):
 data={'@context':'https://schema.org','@type':'FAQPage','mainEntity':[dict({'@type':'Question'},name=n,acceptedAnswer={'@type':'Answer','text':a}) for n,a in q]}
 return '<script type="application/ld+json">'+json.dumps(data)+'</script>'+section('FAQs','Before we work together',''.join(f'<details><summary>{n}</summary><p>{a}</p></details>' for n,a in q))
def whatsapp(text):
 return 'https://wa.me/919063516497?text='+quote('Hi iUnicorn Solutions, '+text)
messages={white:whatsapp('we are looking for a white-label software development partner. We would like to discuss your capabilities and engagement models.'),tech:whatsapp('we are interested in exploring a long-term technology partnership with your company.')}
pilot=whatsapp('we would like to discuss a paid pilot project before establishing a long-term development partnership.')
def render(save,work,urls):
 for route,name in routes:
  w=route==white
  title='White-Label Software Development in India' if w else 'Offshore Technology Delivery Partner in India'
  desc='Offer web, mobile and SaaS development under your agency brand. Start with a paid pilot from our engineering team in Hyderabad, India.' if w else 'Partner with iUnicorn in Hyderabad for offshore software development, project subcontracting and dedicated engineering teams in India.'
  headline='Your technology team<br><em>behind the scenes.</em>' if w else 'Win more projects.<br><em>Deliver with confidence.</em>'
  copy='You manage the client relationship. Our engineers in India build, test and hand over software under your brand.' if w else 'Extend your delivery capacity with a software team in Hyderabad. Start with one module or build a long-term engineering partnership.'
  image,alt=('tech','Layered processor and electronic circuits') if w else ('people','Two colleagues reviewing software on a laptop')
  body=f'<section class="bHero"><img src="/{image}.webp" alt="{alt}" fetchpriority="high"><div class="wrap"><div aria-label="Breadcrumb" role="navigation"><a href="/">Home</a> &nbsp; / &nbsp; {name}</div><h1>{headline}</h1><p>{copy}</p>{actions(w)}</div></section>'
  if w:
   body+=section('White-label development','How delivery under your brand works','<p>Your agency sets the brief and owns client communication. Our team builds in the agreed workspace and sends tested releases to you for approval. You present the work as part of your own service.</p>'+flow('Your client|Your agency|iUnicorn development team|Quality assurance|Delivery under your brand')+cta('white','bLink'))
   body+=section('Who we work with','Where we fit into your business',chips('Software development companies|IT consulting firms|Digital marketing agencies|Creative and design agencies|SaaS companies|Technology startups|ERP implementation partners|Overseas IT vendors'),'soft')
   services='Custom software|Websites|Web applications|Mobile applications|SaaS products|ERP and CRM|E-commerce|AI integration and automation|Backend and APIs|Cloud and DevOps|Application modernization|Maintenance and support|Quality assurance and testing'
   body+=section('White-label services','Choose a workstream','<div class="bServices">'+''.join(f'<a href="/service_pages/{k}.html">{n} ↗</a>' for n,k in zip(services.split('|'),'software web web mobile software software web ai software cloud software software quality'.split()))+'</div>')
   body+=section('Why iUnicorn','Set the ground rules together','<p>We can agree these commitments in the project terms before work begins.</p>'+cards([('Your brand and client','Define confidentiality, NDA terms and which communications stay with your agency.'),('Engineering ownership','Assign a technical coordinator to report progress, resolve blockers and scale team capacity.'),('Visible milestones','Review working software and acceptance tests against the agreed delivery plan.'),('A usable handover','Specify documentation, repository access and post-delivery support in advance.')]),'soft')
   body+=section('Engagement models','How would you like to start?','<div class="bCards">'+''.join(f'<article><h3>{n}</h3><p>{a}</p>'+cta('pilot' if i==7 else 'white','bLink',n)+'</article>' for i,(n,a) in enumerate(models))+'</div>'+f'<a class="bLink" href="{pilot}" target="_blank" rel="noopener">Discuss a paid pilot on WhatsApp ↗</a>')
   body+=section('Development process','From brief to handover',flow('Requirements discussion|NDA and scope|Technical evaluation|Estimate and proposal|Development|Quality assurance|UAT and approval|Deployment and handover|Ongoing support'),'soft')
  else:
   body+=section('Partnership opportunities','What would you like to deliver?','<p>Keep business development and account management with your team. Choose where our engineers take responsibility and how both teams will review the work.</p>'+cards(opportunities)+f'<a class="bLink" href="{white}">Explore white-label delivery →</a>')
   body+=section('How it works','One project, shared responsibilities',flow('You bring the business|We evaluate requirements|Agree commercial terms|Allocate the team|Develop and test|You deliver to your client|Continue support')+'<p>Expand your services without recruiting for every project. Bring us in for technical consultation, add capacity as scope grows and agree confidentiality and ongoing support upfront.</p>','soft')
   body+=section('Industries','Applications we can support',chips('Retail and e-commerce|Healthcare|Education|Enterprise software|Logistics and delivery|Sports and entertainment|Business automation|SaaS platforms'))
   body+=section('International collaboration','Plan around your working day','''<div class="bWorld"><svg viewBox="0 0 320 180" aria-hidden="true" fill="none" stroke="#6596cd"><circle cx="160" cy="90" r="84"/><ellipse cx="160" cy="90" rx="44" ry="84"/><ellipse cx="160" cy="90" rx="84" ry="36"/><path d="M76 90h168M160 6v168"/><ellipse cx="160" cy="90" rx="152" ry="33" transform="rotate(-20 160 90)" stroke="white"/><g fill="#ff6571" stroke="none"><circle cx="81" cy="85" r="6"/><circle cx="230" cy="33" r="6"/><circle cx="199" cy="111" r="6"/></g></svg><div><p>We welcome enquiries from US software companies, UK and UAE agencies, and teams across these markets. Tell us your time zone so we can propose overlapping review hours from Hyderabad.</p>'''+chips('United States|United Kingdom|United Arab Emirates|Saudi Arabia|Canada|Australia|Europe|India')+'</div></div>','night')
   body+=section('Partner onboarding','Test the fit before scaling',flow('Introduction|Capability review|Technical discussion|Confidentiality agreement|Commercial terms|Paid pilot|Delivery partnership|Long-term collaboration')+cta('partner'))
  logos=''.join(f'<span><img src="/{k}.svg" width="25" height="25" loading="lazy" alt="">{n}</span>' for k,n in zip('react angular typescript java springboot nodejs nestjs react flutter android postgresql mysql mongodb amazonwebservices docker supabase'.split(),'React|Angular|TypeScript|Java|Spring Boot|Node.js|NestJS|React Native|Flutter|Android|PostgreSQL|MySQL|MongoDB|AWS|Docker|Supabase'.split('|')))
  body+=section('Company capabilities','Founder-led engineering in Hyderabad','<p>iUnicorn Solutions Private Limited was incorporated in 2020 in Hyderabad, India. Our founder brings 12+ years of software engineering and technical leadership experience. We offer full-stack development and AI integration through flexible project and team agreements, with NDA terms available.</p><div class="bStack">'+logos+'</div><a href="/#services" class="bLink">See all services →</a>','soft')
  body+=section('Selected case studies','See the work','<div class="showcase">'+''.join(f'<a href="{urls[i]}"><img src="/{work[i][2]}.webp" loading="lazy" alt="{work[i][0]} interface"><h3>{work[i][0]} ↗</h3></a>' for i in (0,1,3))+'</div>')
  body+=faq(questions if w else [('What should we share first?','Send your company website, the type of partnership and a short non-confidential brief. We’ll review the fit before asking for technical access.'),('Can we refer a project?','Yes. Agree how introductions, communication and any fees will work before disclosing client information.')]+[questions[i] for i in [1,2,3,7,9,10]])
  body+=section('Next steps','Ready to expand your delivery capabilities?' if w else 'Tell us about your next project',actions(w),'night')
  save(route+'.html',title,desc,body)
