from pathlib import Path
from content.design import arrange, diagram, story, badge, social
work=[('GullyPlayer','Sports • Web & mobile',5,'From league discovery to match day','A player arriving on the web needs a reason to join. A returning player on mobile wants the next fixture or a score.','The league page leads with registration. The mobile experience separates upcoming and completed games, with dedicated views for teams, points and wickets.',8),('SkillGrid','Education • Web',1,'Comparing courses at a glance','Prospective learners need to compare programmes without opening every course page.','A consistent grid puts course details, duration and learning format in the same position. Learners can read more or start joining directly from each card.',0),('BoxOffice & Digital Wallet','Entertainment & finance • Mobile',6,'Two ways to organise a mobile home screen','Content discovery and financial tasks call for very different navigation.','BoxOffice uses image-led categories after phone sign-in. Digital Wallet puts utility actions and transfer options in a compact grid.',0),('ARDO','Nonprofit • Web',2,'Connecting fieldwork to donations','New visitors need to understand the organisation and see its work before deciding to contribute.','ARDO pairs a gallery of field activities with an introduction and video. A donation action stays visible in the main navigation.',0),('Andhra Pradesh Football Association','Sports • Web',3,'Putting district rankings first','Supporters and officials visit the same website for different reasons.','The page gives prominent space to the leading districts, then introduces the association through a welcome note and event photography.',0),('CYE Technologies','Technology • Web',4,'Introducing a technology business','Prospective customers and job seekers need different routes through a company profile.','The company story, mission and values sit alongside separate paths to services, portfolio, careers and contact information.',0),('Healthcare enquiries','Healthcare • Mobile',7,'From a question to a reply','A busy provider needs a quick way to review an enquiry before responding.','The screens pair enquiry details with a reply composer and a scheduling control for follow-up.',0)]
services=[('Websites & ecommerce','From fast business sites to online shops with checkout, stock management and an admin dashboard.'),('Mobile app development','Android and iOS apps built with React Native, Flutter or native tools, including testing and store submission.'),('Custom software, ERP & CRM','Connect sales, people and operations with role-based portals, HRMS, inventory tools and reporting.'),('AI & automation','Automate document processing, route enquiries and integrate AI assistants into existing workflows.'),('SaaS & cloud engineering','Build subscription products with APIs, databases, automated deployments and cloud monitoring.'),('Strategy, design & marketing','Plan the product, test a clickable prototype, refine your brand and attract users through SEO and digital campaigns.')]
s="""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>iUnicorn Solutions | Web, Mobile & MVP Development in Hyderabad</title>
<meta name="description" content="Hyderabad software development team for websites, mobile apps, ERP, CRM, affordable startup MVPs and ongoing application support. Explore projects and request an estimate.">
<meta property="og:title" content="iUnicorn Solutions | Software development in Hyderabad"><meta property="og:description" content="Explore our work, plan a lean MVP or get help with an existing application."><link rel="icon" href="logo.webp"><link rel="preload" href="hero.webp" as="image"><link rel="stylesheet" href="style.css">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"iUnicorn Solutions Private Limited","url":"https://www.iunicornsolutions.com/","telephone":"+919063516497","email":"hr@iunicornsolutions.com","address":{"@type":"PostalAddress","addressLocality":"Hyderabad","addressRegion":"Telangana","postalCode":"500072","addressCountry":"IN"}}</script></head>
<body id="home"><header><div class="wrap bar"><a href="#home"><img src="logo.webp" alt="iUnicorn Solutions home" width="156" height="55"></a><nav id="links"><a href="#services">Services</a><a href="#portfolio">Our work</a><a href="#mvp">Startup MVPs</a><a href="#support">Support</a><a href="#about">About us</a><a href="/careers.html">Careers</a></nav><a class="btn" href="#contact">Let’s talk</a><button id="menu" aria-label="Navigation menu" aria-expanded="false" aria-controls="links">☰</button></div></header>
<main><section class="hero"><img class="scene" src="hero.webp" fetchpriority="high" alt=""><div class="wrap intro"><div class="tag">Software development company</div>
<h1>We build software<br>that <em>scales.</em></h1><p>From your first MVP to enterprise platforms, we design, build and support web, mobile and AI applications.</p>
<div class="actions"><a class="btn" href="#contact">Start a project</a><a class="btn ghost" href="#portfolio"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="1" y="1" width="7" height="7" rx="1"/><rect x="12" y="1" width="7" height="7" rx="1"/><rect x="1" y="12" width="7" height="7" rx="1"/><rect x="12" y="12" width="7" height="7" rx="1"/></svg>Explore our work</a></div></div></section>
<div class="tech wrap"><small>Our tech stack</small>"""
stack={'react':'React','googlegemini':'Gemini','php':'PHP','nodejs':'Node.js','claude':'Claude','java':'Java','flutter':'Flutter','python':'Python','n8n':'n8n','postgresql':'PostgreSQL','angular':'Angular','tensorflow':'TensorFlow','typescript':'TypeScript','nestjs':'NestJS','supabase':'Supabase','kotlin':'Kotlin','langchain':'LangChain','springboot':'Spring Boot','mysql':'MySQL','laravel':'Laravel','android':'Android','pytorch':'PyTorch','nextdotjs':'Next.js','mongodb':'MongoDB','figma':'Figma','redis':'Redis','docker':'Docker','kubernetes':'Kubernetes','amazonwebservices':'AWS'}
for icon,name in stack.items():
 s+=f'<span><img width="36" height="36" src="{icon}.svg" alt="">{name}</span>'
urls=["/work/"+slug+".html" for slug in "gullyplayer skillgrid boxoffice-wallet ardo ap-football cye-technologies healthcare".split()]
from content.showcase import portfolio,roadmap
s+='</div>'+portfolio(work,urls)
from content.challenges import render as challenges
s+=challenges()
s+='''<section id="services" class="wrap pad split"><div><div class="tag">Our services</div><h2>What we build</h2><p>Choose a complete product team or bring us in for a specific part of your project.</p><img class="buildShot" src="/service-ui.webp" alt="Interface sketches and digital design components" loading="lazy" decoding="async"></div><div>'''
links=['web','mobile','software','ai','cloud','tech']
for i,(n,d) in enumerate(services):
 s+=f'<details {"open" if not i else ""}><summary>{n}</summary><p>{d}</p><a href="/service_pages/{links[i]}.html">Explore service</a> &nbsp; · &nbsp; <a href="#contact" data-type="{n}">Request an estimate</a></details>'
s+='''</div></section>
<section id="mvp" class="night"><div class="wrap pad split"><div><div class="tag">Affordable MVP development</div><h2>Start small.<br>Test with real users.</h2><p>We keep your initial budget focused on one customer journey. Get a clickable demo, a scoped estimate and a list of features you can defer.</p><a class="btn" data-type="Startup MVP" href="#contact">Plan my MVP</a></div><div class="pilot"><div class="tabs"><button aria-pressed="true">Service business</button><button aria-pressed="false">Product startup</button></div><div><h3>Test online bookings</h3><p>A customer chooses a service and requests a time. Your team confirms it from one shared calendar.</p><b>First release</b><p>Service list, booking form and staff calendar.</p><b>Add later</b><p>Payments, loyalty points and multi-branch scheduling.</p></div><div hidden><h3>Test a subscription product</h3><p>A new user signs up, creates a first report and shares it with a colleague.</p><b>First release</b><p>Sign-in, one report template and a share link.</p><b>Add later</b><p>Subscription billing, custom roles and advanced analytics.</p></div></div></div></section>
<section id="support" class="wrap pad split"><div><div class="tag">Application support</div><h2>Already have software?</h2><p>Bring us an unfinished app, a slow website or a platform that needs a reliable maintenance team.</p><a class="btn dark" data-type="Application support" href="#contact">Request support</a></div><div><h3>Fix a specific issue</h3><p>Share what happened and what you expected. We’ll scope a diagnosis, a fix and a regression test.</p><hr><h3>Maintain or extend your product</h3><p>Start with a code review and a prioritised release plan. Choose ongoing maintenance or a dedicated developer for your team.</p></div></section>
<section id="about" class="soft"><div class="wrap pad split"><div><div class="tag">About iUnicorn</div><h2>Built in Hyderabad.</h2></div><div><p>Led by founder and CEO Hari Krishna Chakrapu, iUnicorn Solutions brings designers, web and mobile developers, and backend engineers together. We build software for clients and develop our own startup ideas.</p><p>Our process starts with your workflow. We agree on scope, demonstrate working features and plan testing, handover and support with you.</p></div></div></section>
<section id="contact" class="wrap pad split"><div><div class="tag">Get in touch</div><h2>Tell us about<br>your project.</h2><p>Share your goals and constraints. We’ll use your brief to discuss scope, timing and cost.</p><a href="tel:+919063516497">+91 90635 16497</a> · <a href="tel:+919553894107">+91 95538 94107</a><p><a href="mailto:hr@iunicornsolutions.com">hr@iunicornsolutions.com</a></p><p>Monday to Saturday, 9:30 am – 6:30 pm IST</p></div>
<form><label>Your name<input required name="client" autocomplete="name" maxlength="80"></label><label>Email address<input required type="email" name="email" autocomplete="email"></label><label>What do you need?<select name="service"><option>New project</option><option>Startup MVP</option><option>Application support</option>'''+''.join('<option>'+n+'</option>' for n,d in services)+'''</select></label><label>Project details<textarea required name="brief" maxlength="1100" placeholder="Your idea, timeline and budget, if known"></textarea></label><div class="actions"><button class="btn">Open email draft</button><button value="chat" class="btn dark">Use WhatsApp</button></div><small>Review your message in your chosen app before sending.</small></form></section></main>
'''
import re
from html import escape
from urllib.parse import quote
out=Path('dist')
(out/'work').mkdir(exist_ok=True)
(out/'service_pages').mkdir(exist_ok=True)
pages=[
('web','Websites & ecommerce',0,'Walk us through your most important conversion, from a search result to an enquiry or a completed order.','A responsive storefront or business site, with content editing, search-friendly pages and the integrations you choose.','Try the checkout or enquiry flow on your own phone. We review the first orders or leads together and check that staff can manage them.'),
('mobile','Mobile apps',1,'Identify the action people repeat most often and the devices, connectivity and permissions it depends on.','A test build for real devices, connected APIs and a release plan for your chosen stores.','Invite a pilot group to test the app. We sort feedback by severity and agree which fixes need to ship before submission.'),
('software','Custom software, ERP & CRM',2,'Bring a real spreadsheet or anonymised order. We trace who creates, approves and reports on each record.','A role-based portal with agreed workflows, import checks and reports for operations, sales or HR.','Department leads check sample records against existing reports. We agree on the migration date, staff training and who handles exceptions.'),
('ai','AI & machine learning',3,'Choose one repetitive task and bring anonymised examples of both routine requests and difficult exceptions.','A working prototype with a review queue, agreed evaluation criteria and an estimate of usage costs.','Your team checks sample outputs against its own decisions. We agree when to ask a human for help and which errors to track after release.'),
('cloud','Cloud & DevOps',4,'Review traffic, deployment steps, monthly spend and how long the business can tolerate an outage.','A deployment pipeline, monitoring alerts, backups and a documented rollback procedure.','Rehearse a release and recovery together. Assign alert owners and review resource use after the first traffic cycle.'),
('tech','Technology strategy',5,'List your business goals, current systems and budget. Identify the assumption most likely to change the plan.','A technical roadmap comparing build options, dependencies and the scope of a first release.','Meet with your decision makers to choose a direction, agree milestones and name an owner for each open question.'),
('ui','UI/UX design',5,'Observe a customer completing a key task and identify where the current journey slows them down.','Clickable prototypes, responsive screens and a reusable component library for developers.','Watch users test the prototype together. Record decisions in the design file and review the implemented screens before release.'),
('brand','Brand identity',5,'Share your audience, positioning and examples of where the brand appears, from app icons to sales decks.','Logo variations, a colour and type system, and templates for the channels you use.','Compare directions in real layouts. Choose one with your stakeholders and give the team an asset library and usage guide.'),
('digital','Digital marketing',5,'Define a qualified lead, agree a campaign budget and identify how your sales team records enquiries.','Landing pages, SEO priorities, campaign creatives and a reporting plan that connects visits to enquiries.','Compare campaign results with sales feedback. Decide together where to change messaging or move budget.'),
('quality','Quality assurance',None,'Rank the customer journeys that carry the highest risk and choose the devices and browsers to cover.','A test plan, reproducible defect reports and regression checks for the critical paths.','Review blocking issues with the release owner, retest fixes and document remaining risks before the launch decision.')]
policies={'privacy-policy':'Privacy Policy','terms':'Terms & Conditions','refund':'Cancellation & Refund Policy'}
foot='''<footer><div class="wrap"><div class="cols"><div><a href="/"><img width="156" height="55" src="/logo.webp" alt="iUnicorn Solutions"></a><p>Software design, development and support from Hyderabad, India.</p><a href="mailto:hr@iunicornsolutions.com">hr@iunicornsolutions.com</a><a href="tel:+919063516497">+91 90635 16497</a></div><div><b>Explore</b><a href="/careers.html">Careers</a><a href="/#portfolio">Case studies</a><a href="/#roadmap">Project roadmap</a><a href="/#process">How we work</a><a href="/#mvp">Startup MVPs</a><a href="/#support">Support</a><a href="/#about">About us</a><a href="/#contact">Start a project</a></div>'''
for title,items in [('Engineering',pages[:5]),('Advisory & creative',pages[5:])]:
 foot+='<div><b>'+title+'</b>'+''.join(f'<a href="/service_pages/{k}.html">{n}</a>' for k,n,*_ in items)+'</div>'
foot+='</div><div class="legal"><span>© iUnicorn Solutions Private Limited</span>'+''.join(f'<a href="/{k}.html">{v}</a>' for k,v in policies.items())+'</div></div></footer><script src="/app.js"></script></body></html>'
s=s.replace('href="#','href="/#').replace('href="/#home"','href="/"').replace('src="logo.webp"','src="/logo.webp"').replace('href="logo.webp"','href="/logo.webp"').replace('href="style.css"','href="/style.css"')
choices=['New project','Startup MVP','Application support']+[row[1] for row in pages]
options=''.join(f'<option>{escape(name)}</option>' for name in choices)
s=re.sub('<select name="service">.*?</select>',f'<select name="service">{options}</select>',s)
for original,page in zip(services,links):
 s=s.replace(f'data-type="{original[0]}"',f'data-type="{next(x[1] for x in pages if x[0]==page)}"')
request=re.search('<form>.*?</form>',s).group()
request=request.replace('<label>Project details','''<label class="context"><span></span><input name="focus" maxlength="150"></label><label>Preferred timeline<select name="timeline"><option>Flexible</option><option>As soon as possible</option><option>Within a month</option><option>1–3 months</option><option>3+ months</option></select></label><label class="wide">Project details''').replace('<form>','<form class="brief">')
modal=f'''<dialog id="request" aria-labelledby="request-title"><div class="modalhead"><h2 id="request-title">Start a project</h2><button class="close" aria-label="Close enquiry">×</button></div><p id="source"></p>{request}</dialog>'''
foot=foot.replace('<script src="/app.js">',modal+'<script src="/app.js">')
chat='https://wa.me/919063516497?text='+quote('Hi iUnicorn Solutions! I would like to discuss a software project. Could we schedule a quick call to talk about the scope, timeline and cost?')
waIcon='<img src="/whatsapp.svg" width="24" height="24" alt="">'
foot=foot.replace('</footer>',f'<a class="waFloat" href="{chat}" target="_blank" rel="noopener noreferrer" aria-label="Chat with iUnicorn on WhatsApp" title="Chat on WhatsApp">{waIcon}</a></footer>').replace('16497</a></div>',f'16497</a><a class="waLink" href="{chat}" target="_blank" rel="noopener noreferrer">{waIcon} WhatsApp</a></div>').replace('>Start a project</a></div>', '>Start a project</a><a href="/start.html">Get a project estimate</a></div>')
foot=foot.replace('<b>Explore</b>','<b>Company</b>').replace('> WhatsApp</a></div>', '> WhatsApp</a>'+social()+'</div>').replace('<b>Engineering</b>','<b>Services</b>').replace('<b>Advisory & creative</b>','<b>Design & growth</b>')
head=s.split('<main>')[0].replace('<link rel="preload" href="hero.webp" as="image">','')
def save(path,name,desc,body):
 title=escape(name)+' | iUnicorn Solutions'
 prefix=re.sub('<title>.*?</title>',f'<title>{title}</title>',head)
 prefix=re.sub('((?:name="description"|property="og:description") content=")[^"]*',lambda m:m[1]+escape(desc),prefix)
 prefix=re.sub('og:title" content="[^"]*','og:title" content="'+title,prefix)
 (out/path.lstrip('/')).write_text(prefix+'<main>'+body+'</main>'+foot)
def steps(data):
 return '<div class="steps">'+''.join(f'<div><h3>{a}</h3><p>{b}</p></div>' for a,b in data)+'</div>'
process=steps([('Agree on a first release','We map one customer journey with you, then confirm scope, cost, milestones and who signs off.'),('Review working software','A named contact shares demos and tracks decisions. You can see the effect of a change on cost and timing before approving it.'),('Launch and stay in touch','We test together, hand over access and documentation, and agree how to report issues and plan updates.')])
s=s.replace('<section id="support"',roadmap()+'<section id="support"')
handoffs=Path('content/delivery.svg').read_text()
s=s.replace('<section id="about"',f'<section id="process" class="soft"><div class="wrap pad"><div class="pinned"><div class="tag">How we work</div><h2>Your role from kickoff to launch</h2>{handoffs}</div>{process}</div></section><section id="about"').replace('id="about" class="soft"','id="about"').replace('id="contact" class="wrap pad split"','id="contact" class="wrap pad split contact"')
controls='<div class="slidebar" hidden>'+''.join(f'<button aria-label="Show {n}" aria-pressed="{"true" if not i else "false"}"></button>' for i,n in enumerate(['software development','AI automation','technology','our team']))+'<button id="pause" aria-label="Pause slideshow">Ⅱ</button></div>'
s=s.replace('class="hero"','class="hero" aria-roledescription="carousel" aria-label="iUnicorn capabilities"').replace('Explore our work</a></div>', 'Explore our work</a></div>'+controls).replace('<img class="scene"', '<img class="scene active"').replace('<div class="wrap intro">',''.join(f'<img class="scene" data-src="{x}.webp" alt="">' for x in ['ai','tech','people'])+'<div class="wrap intro">')
start=s.index('</small>',s.index('class="tech wrap"'))+8
end=s.index('</div>',start)
logos=s[start:end]
track='<div class="belt">'+logos+'</div>'+('<div class="belt" aria-hidden="true">'+logos+'</div>')*1
s=s[:start]+'<div class="runway"><div class="track">'+track+'</div></div><button class="motion" aria-label="Pause technology logos" hidden>Ⅱ</button>'+s[end:]
s=s.replace('<section id="mvp"',Path('content/studio.html').read_text()+'<section id="mvp"')
s=arrange(s,pages,work,urls)
s=re.sub('<section id="about".*?</section>',Path('content/team.html').read_text(),s,flags=re.S)
head=s.split('<main>')[0].replace('<link rel="preload" href="hero.webp" as="image">','')
(out/'index.html').write_text(s+foot)
plans=[
('Map the season with the organiser, from registration deadlines to publishing the final score.','Have a scorer enter a sample match while a captain checks the standings on a phone. Agree who can correct published results.'),
('Ask admissions staff what learners compare first and how they describe different study formats.','Review three contrasting courses with a prospective learner. Give the content team a checklist for updating dates and fees.'),
('Separate browsing from transactions. Sketch the shortest route to finding a film and the safest way to confirm a transfer.','Review each prototype separately. Ask the content owner to check discovery and the payments team to walk through a failed transfer.'),
('Select field stories with the programme lead and confirm which images can be shared publicly.','Review the gallery on a phone with the outreach team. Walk through the donation link and agree who keeps campaign details current.'),
('Identify the source of district rankings and agree how officials publish changes during a tournament.','Ask an official to check a sample rankings update and a supporter to find it. Agree on a correction process for disputed entries.'),
('Interview the sales and hiring teams about the questions visitors ask before getting in touch.','Review the service and careers journeys with their respective owners and assign a contact for future content changes.'),
('Map a sample enquiry with the provider, from first review to a scheduled follow-up.','Use fictional records to rehearse a reply and a missed appointment. Confirm who can view and reassign each enquiry.')]
for i,(n,t,a,h,q,r,b) in enumerate(work):
 plan,review=plans[i]
 nxt=(i+1)%len(work)
 extra='<img loading="lazy" src="/8.webp" alt="GullyPlayer mobile match screens">' if b else ''
 save(urls[i],n+' case study',q,f'''<section class="soft"><div class="wrap pad grid feature"><div><a class="tag" href="/#portfolio">All case studies</a><h1>{n}</h1><p>{t}</p>{badge(urls[i])}</div><img class="caseCover" style="--cover:project-{i}" src="/{a}.webp" alt="{n} interface"></div></section>
 <section class="wrap pad split"><div><div class="tag">The challenge</div><h2>{h}</h2><p>{q}</p></div><div><h3>Design approach</h3><p>{r}</p>{story(i,urls[i])}{extra}</div></section>
 <section class="night"><div class="wrap pad split"><div><div class="tag">Planning a similar project</div><h2>How we’d work with you</h2><a class="btn" href="/#contact">Discuss a similar project</a></div><div><h3>Discovery</h3><p>{plan}</p><h3>Client review & handover</h3><p>{review}</p></div></div></section><div class="wrap next"><a href="/#portfolio">All projects</a><a href="{urls[nxt]}">Next case study · {work[nxt][0]}</a></div>''')
from services import stories
for k,n,i,p,d,r in pages:
 lead,one,two,h1,h2,alt,labels=stories[k]
 art={'tech':'people','ai':'ai'}.get(k,'service-'+k)
 tags=''.join(f'<li>{x}</li>' for x in labels.split('|'))
 save(f'service_pages/{k}.html',n,lead,f'''<section class="soft"><div class="wrap pad grid feature topic layout-{i%3 if i is not None else 1}" data-service="{n}"><div><a class="tag" href="/#services">Our services</a><h1>{n}</h1><p>{lead}</p><a class="btn" href="/#contact">Request an estimate</a></div><div class="serviceVisual"><img src="/{art}.webp" alt="{alt}">{diagram(k)}</div></div></section>
 <div class="wrap pad deep"><aside><div class="tag">What we cover</div><ul>{tags}</ul><a href="/#portfolio"><u>Browse case studies</u></a></aside><div><h2>{h1}</h2><p>{one}</p><h2>{h2}</h2><p>{two}</p></div></div>
 <section class="night"><div class="wrap pad split"><div><div class="tag">Project planning</div><h2>Working with you</h2><p>{p}</p><a href="/#contact" class="btn">Discuss your project</a></div><div><h3>What we can deliver</h3><p>{d}</p><h3>Your review</h3><p>{r}</p></div></div></section>''')
for k,n in policies.items():
 body=(Path('content')/(k+'.html')).read_text()
 save(k+'.html',n,re.sub('<[^>]*>','',body.split('</p>')[0]).strip(),f'<section class="night"><div class="wrap pad"><a class="tag" href="/">iUnicorn Solutions</a><h1>{n}</h1></div></section><section class="wrap pad policy">{body}</section>')

# Generate the human and crawler navigation from the same published routes.
import json
from html import unescape
base='https://www.iunicornsolutions.com'
leadForm=re.search('<form>.*?</form>',s).group().replace('<form>','<form id="leadForm">').replace('Your name','Full name').replace('Project details<textarea','Project details<textarea').replace('Your idea, timeline and budget, if known','What should your first release do? Include a timeline or budget if known.')
leadForm=leadForm.replace('<label>Project details','<label>Phone or WhatsApp (optional)<input name="phone" type="tel" autocomplete="tel" maxlength="25" pattern="[+0-9 \\(\\)\\-]{7,25}" placeholder="Include country code"></label><label>Project details')
showcase=''.join(f'<a href="{urls[j]}"><img src="/{work[j][2]}.webp" width="1000" height="664" alt="{work[j][0]} interface" loading="lazy"><h3>{work[j][0]}</h3><p>{work[j][3]}</p><u>View case study</u></a>' for j in [0,1,6])
save('start.html','Get a software project estimate','Tell our Hyderabad software team about your website, mobile app, startup MVP or AI workflow. Get a plan covering scope, budget and delivery.',f'''<section class="night launch"><div class="wrap pad"><div class="pitch"><div class="tag">iUnicorn Solutions · Hyderabad</div><h1>What would you<br>like to <em>build?</em></h1><p>Tell us about your idea or the software you already use. We’ll help you choose a first release and estimate the cost and timeline.</p><ul><li>Websites and online stores</li><li>Mobile apps and startup MVPs</li><li>AI agents, ERP and CRM systems</li></ul><a class="waLink" target="_blank" rel="noopener noreferrer" href="{chat}">{waIcon} Chat on WhatsApp</a></div><div class="leadCard"><h2>Get a project estimate</h2>{leadForm}<a href="/privacy-policy.html"><u>Privacy policy</u></a></div></div></section>
<section class="wrap pad"><div class="tag">Our work</div><h2>Explore similar projects</h2><div class="showcase">{showcase}</div></section>''')
from content.careers import render as careers
save('careers.html','Careers in sales, marketing and design','Explore full-time and part-time roles in digital marketing, telecalling, business development, graphic design and video editing at iUnicorn Solutions.',careers())
from content import legacy
legacy.about(save)
from content import partners as b
b.render(save,work,urls)
business=dict(b.routes)
groups=[('Partnerships',b.routes),
 ('Company',[('/','Home'),('/about.html','Meet our CEO'),('/careers.html','Careers'),('/start.html','Get a project estimate'),('/#services','Services'),('/#mvp','Startup MVPs'),('/#support','Application support'),('/#roadmap','Project roadmap'),('/#process','How we work'),('/#about','About us'),('/#contact','Contact us')]),
 ('Services',[(f'/service_pages/{k}.html',n) for k,n,*_ in pages]),
 ('Case studies',[(url,item[0]) for url,item in zip(urls,work)]),
 ('Policies',[(f'/{k}.html',n) for k,n in policies.items()])]
directory=''.join('<div><h2>'+label+'</h2>'+''.join(f'<a href="{href}">{escape(n)}</a>' for href,n in items)+'</div>' for label,items in groups)
save('sitemap.html','Sitemap','Find iUnicorn software services, project case studies, startup MVP development, support options and company policies.',f'<section class="wrap pad"><div class="tag">iUnicorn Solutions</div><h1>Sitemap</h1><div class="directory">{directory}</div><a href="/sitemap.xml"><u>XML sitemap</u></a></section>')
routes=[href for _,items in groups for href,n in items if '#' not in href]+['/sitemap.html']
descriptions={'/':'Hyderabad software developers for websites, mobile apps, AI, ERP and affordable startup MVPs. Browse projects or request an estimate from iUnicorn Solutions.',
'/privacy-policy.html':'Learn what personal information iUnicorn Solutions collects through enquiries, how it is used and how to contact us about privacy.',
'/refund.html':'Review iUnicorn Solutions cancellation notice periods, partial refund eligibility, completed service exclusions and refund processing times.',
'/terms.html':'Read the terms for using the iUnicorn Solutions website and engaging our software services, including payments and intellectual property.'}
for route in routes:
 path=out/(route.lstrip('/') or 'index.html')
 if route in business:path=path.with_suffix('.html')
 doc=path.read_text()
 title=unescape(re.search('<title>(.*?)</title>',doc)[1])
 desc=descriptions.get(route,unescape(re.search('name="description" content="([^"]*)"',doc)[1]))
 url=base+route
 img=re.search(r'<img [^>]*?src="/([^"]+.webp)" alt="([^"]+)"',doc.split('<main>')[1].split('</main>')[0])
 photo=base+'/'+(img[1] if img else 'hero.webp')
 label=title.split(' | ')[0]
 info={'@context':'https://schema.org','@type':'WebPage','name':title,'description':desc,'url':url,'inLanguage':'en','image':photo,'publisher':{'@type':'Organization','name':'iUnicorn Solutions Private Limited','url':base+'/','logo':base+'/logo.webp'}}
 if route in business or route.startswith('/service_pages/'):
  info['mainEntity']={'@type':'Service','name':label,'serviceType':label,'provider':info['publisher'],'description':desc}
 if route.startswith('/work/'):
  info['mainEntity']={'@type':'CreativeWork','name':label,'description':desc,'image':photo}
 if route!='/':
  info['breadcrumb']={'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':i,'name':x,'item':base+y} for i,(x,y) in enumerate([('Home','/'),(label,route)],1)]}
 doc=re.sub(r'<meta (?:property="og:[^"]+"|name="description") [^>]+>','',doc)
 meta=f'<link rel="canonical" href="{url}"><meta name="description" content="{escape(desc)}"><meta name="twitter:card" content="summary_large_image">'
 for k,v in [('title',title),('description',desc),('image',photo),('url',url),('type','website'),('site_name','iUnicorn Solutions')]:
  meta+=f'<meta property="og:{k}" content="{escape(v)}">'
 meta+=f'<meta property="og:image:alt" content="{escape(img[2] if img else title)}"><meta name="twitter:image" content="{escape(photo)}">'
 doc=doc.replace('</head>',meta+'<script type="application/ld+json">'+json.dumps(info,ensure_ascii=False)+'</script></head>')
 doc=doc.replace('</span><a href="/privacy-policy.html">','</span><a href="/sitemap.html">Sitemap</a><a href="/privacy-policy.html">')
 doc=doc.replace('<script src="/app.js">','<script src="/config.js"></script><script src="/app.js">')
 doc=doc.replace('<button class="btn">Open email draft</button>','<button class="btn send" hidden>Send enquiry</button><button class="btn draft" value="draft">Open email draft</button>').replace('<small>Review your message','<small class="notice">Review your message').replace('</form>','<div role="status" class="wide feedback"></div></form>')
 doc=doc.replace('<label class="context">','<details class="extras wide"><summary>More project details (optional)</summary><label class="context">').replace('3+ months</option></select></label>','3+ months</option></select></label></details>')
 doc=doc.replace('<label>Preferred timeline','<label>Preferred timeline (optional)').replace('<label>What do you need?', '<label>Service (optional)').replace('Email address<input required','Email address *<input required').replace('Your name<input required','Your name *<input required').replace('Full name<input required','Full name *<input required').replace('Project details<textarea required','Project details *<textarea required')
 doc=doc.replace('<form class="brief">','<form class="brief">').replace('<div class="actions"><button class="btn send"', '<div class="actions"><button class="btn send"')
 doc=doc.replace('<script src="/app.js"></script>', '<script src="/app.js"></script><script src="/interface.js"></script>')
 doc=doc.replace('</head>', '<link rel="stylesheet" href="/interface.css"></head>')
 if route=='/privacy-policy.html':
  doc=doc.replace('<strong>Job applications.', '<strong>Project enquiries.</strong> When you submit a form, we store your contact and project details, referring page and campaign labels in Supabase to respond and understand which campaigns generated enquiries. The form’s WhatsApp option saves the enquiry before opening a draft. Direct chat links open WhatsApp without saving a form.</p><p><strong>Job applications.')
 sizes={'4.webp': (1000, 491), 'service-ui.webp': (1152, 768), 'service-brand.webp': (1152, 768), 'service-cloud.webp': (1152, 768), 'ai.webp': (1750, 729), '3.webp': (1000, 664), '8.webp': (1000, 664), 'hero.webp': (1942, 809), '2.webp': (1000, 664), '5.webp': (1000, 664), 'service-mobile.webp': (1152, 768), 'service-digital.webp': (1152, 768), '7.webp': (1000, 664), '1.webp': (1000, 664), 'service-quality.webp': (1152, 768), 'service-web.webp': (1152, 768), 'people.webp': (1750, 729), 'tech.webp': (1750, 729), '6.webp': (1000, 664), 'service-software.webp': (1152, 768), 'logo.webp': (490, 175)}
 def size_img(m):
  tag=m[0]
  file=re.search(r'(?:data-)?src="/?([^"]+)"',tag)
  if not file or file[1] not in sizes or ' width="' in tag or ' height="' in tag:return tag
  w,h=sizes[file[1]]
  return tag[:-1]+f' width="{w}" height="{h}">'
 doc=re.sub(r'<img [^>]+>',size_img,doc)
 if route=="/":doc=doc.replace("<head>",'<head><script src="/auth-return.js"></script>')
 doc=doc.replace('<a href="/#support">Support</a>','<a href="/#support">Support</a>'+b.menu,1)
 doc=doc.replace('<footer>','<footer>'+b.footlinks).replace('</head>','<link rel="stylesheet" href="/partners.css"></head>').replace('</body>',b.dialog+'<script src="/partners.js"></script></body>')
 if route=='/':
  doc=doc.replace('<section id="portfolio"',b.home+'<section id="portfolio"').replace('Share your goals and constraints.', 'Looking for a <a href="/technology-partnership">delivery partner</a>? Share your goals and constraints.')
 if route.startswith(('/work/','/service_pages/')):
  doc=doc.replace('</main>','<aside class="wrap bFooter">Delivering for a client? '+b.links+'</aside></main>')
 if route in business:doc=doc.replace(chat,b.messages[route])
 if route=='/privacy-policy.html':doc=doc.replace('<strong>Project enquiries.', '<strong>Partnership requests.</strong> We store business contact details, project preferences, consent, originating page, campaign tags and any requested meeting time for evaluation and follow-up. Please exclude confidential client data.</p><p><strong>Project enquiries.')
 if route=='/':doc=legacy.homepage(doc)
 path.write_text(doc)
(out/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n')
(out/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{base}{r}</loc></url>\n' for r in routes)+'</urlset>\n')

schema=Path('supabase/functions/iunicorn-enquiry/business.mjs').read_text()
(out/'partners.js').write_text('(()=>{\n'+schema.replace('export ','')+Path('content/partners.js').read_text()+'\n})()')
