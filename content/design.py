from html import escape
import re
from content.challenges import icons
icons.update({
 'phone':'M6 2h12v20H6z M10 18h4 M11 5h2',
 'cloud':'M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-1 9H7z',
 'brand':'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
 'mail':'M2 5h20v14H2z M2 5l10 8L22 5',
 'ui':'M3 4h18v16H3z M3 10h18 M10 10v10',
 'linkedin':'M4 9v11M4 4v.1M10 20V9m0 5c0-6 10-7 10 0v6',
 'instagram':'M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6 M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M17 7h.1',
 'facebook':'M10 22V13H7V9h3V7q0-5 5-5h3v4h-2q-2 0-2 2v1h4l-1 4h-3v9',
 'x':'M3 3h5l13 18h-5z M21 3l-7 8M3 21l7-8'})
def icon(key):
 return f'<svg class="glyph" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24"><path d="{icons[key]}"/></svg>'
# A workflow is an example, never a claim about a live customer.
catalog={
 'web':('web','Turn visits into orders with clear product pages and a shorter checkout.','Storefront','Catalogue|Basket|Checkout','web|doc|check'),
 'mobile':('phone','Give customers a simpler way to book, buy or track on iOS and Android.','Mobile booking','Choose a slot|Confirm|Reminder','clock|phone|chat'),
 'software':('ui','Keep leads, orders and inventory in sync across departments.','CRM to ERP','Sales lead|Order|Stock update','people|doc|chart'),
 'ai':('spark','Extract data from documents and route exceptions to your team.','Document review','Upload|AI extraction|Staff review','doc|spark|people'),
 'cloud':('cloud','Release updates safely and spot performance problems earlier.','Release pipeline','Build|Test|Deploy','code|check|cloud'),
 'tech':('chart','Decide what to build first and how to budget for the next stage.','Investment plan','Audit|Priorities|Roadmap','doc|chart|rocket'),
 'ui':('ui','Test the customer journey before investing in development.','Prototype test','Task|Wireframe|User test','doc|ui|people'),
 'brand':('brand','Give your product a consistent identity across web, mobile and print.','Brand system','Brief|Identity|Guidelines','doc|brand|web'),
 'digital':('ad','Connect campaign spending to qualified sales conversations.','Customer acquisition','Campaign|Enquiry|Sales call','ad|chat|call'),
 'quality':('check','Catch critical defects before your customers do.','Release checks','Test case|Defect|Retest','doc|code|check')}
facts=[
 ('League registration','Match centre','Team standings'),('Course catalogue','Programme comparison','Joining flow'),
 ('Film discovery','Wallet dashboard','Transfer shortcuts'),('Field gallery','Campaign video','Donation link'),
 ('District rankings','Association updates','Event gallery'),('Company profile','Service pages','Careers navigation'),
 ('Enquiry inbox','Reply editor','Appointment scheduling')]
# Populate with approved details only. Key by filename stem.
evidence={}
def badge(url):
 status=evidence.get(url.split('/')[-1][:-5],{}).get('status')
 if status not in ('Completed','Ongoing','Concept'):return ''
 return f'<span class="state {status.lower()}">{status}</span>'
def story(i,url):
 item=evidence.get(url.split('/')[-1][:-5],{})
 extra=''.join(f'<h3>{label}</h3><p>{escape(item[key])}</p>' for key,label in [('stack','Technology'),('result','Measured outcome')] if item.get(key))
 return '<div class="outputs"><h3>Interface highlights</h3><ul>'+''.join(f'<li>{icon("check")}{x}</li>' for x in facts[i])+'</ul>'+extra+'</div>'
def diagram(k):
 _,_,label,nodes,marks=catalog[k]
 return f'<figure class="map {k}"><figcaption>{label} <span>Example workflow</span></figcaption><ol>'+''.join(f'<li>{icon(mark)}{node}</li>' for mark,node in zip(marks.split('|'),nodes.split('|')))+'</ol></figure>'
def navigation(pages):
 services=''.join(f'<a href="/service_pages/{k}.html">{icon(catalog[k][0])}{escape(n)}</a>' for k,n,*_ in pages)
 return f'''<nav id="links" aria-label="Main"><div class="navGroup"><button aria-expanded="false" aria-controls="serviceMenu">Services</button><div id="serviceMenu" hidden><a href="/#services">All services →</a>{services}</div></div>
 <a href="/#portfolio">Our work</a><a href="/#mvp">Startup MVPs</a><a href="/#support">Support</a>
 <div class="navGroup"><button aria-expanded="false" aria-controls="companyMenu">Company</button><div id="companyMenu" hidden><a href="/#about">About us</a><a href="/about.html">Meet our CEO</a><a href="/#roadmap">How we work</a><a href="/careers.html">Careers</a><a href="/#contact" data-inline>Contact details</a></div></div></nav>'''
def cards(pages):
 out=''
 for k,n,*_ in pages:
  symbol,copy,*_=catalog[k]
  out+=f'<a href="/service_pages/{k}.html">{icon(symbol)}<h3>{escape(n)}</h3><p>{copy}</p><span>Explore service <b aria-hidden="true">↗</b></span></a>'
 return out
def social():
 sites=[('linkedin','LinkedIn','www.linkedin.com/company/iunicorn-solutions/'),('instagram','Instagram','www.instagram.com/iunicornsolutions/'),('facebook','Facebook','www.facebook.com/people/IUnicorn-Solutions/61557643224891/'),('x','X','twitter.com/iUnicornSo29933')]
 return '<div class="networks">'+''.join(f'<a aria-label="{name}" href="https://{url}" target="_blank" rel="noopener noreferrer">{icon(k)}</a>' for k,name,url in sites)+'</div>'
def contacts():
 return '<div class="reach">'+''.join(f'<a href="{url}">{icon(k)}{n}</a>' for k,url,n in [('call','tel:+919063516497','+91 90635 16497'),('call','tel:+919553894107','+91 95538 94107'),('mail','mailto:hr@iunicornsolutions.com','hr@iunicornsolutions.com')])+'</div>'
def arrange(s,pages,work,urls):
 s=re.sub('<nav id="links">.*?</nav>',navigation(pages),s)
 s=s.replace('Let’s talk','<span class="longLabel">Get a quote</span><span class="shortLabel">Enquire</span> ↗').replace('Software development company','Software development · Hyderabad').replace('We build software<br>that <em>scales.</em>','Launch your app.<br>Grow your business.').replace('From your first MVP to enterprise platforms, we design, build and support web, mobile and AI applications.','Test your idea with an MVP or improve the software you already use. Our team handles design, development and ongoing support.').replace('Start a project</a>','Discuss your project</a>')
 s=s.replace('Explore our work','View our work').replace('Test your idea with an MVP or improve the software you already use. Our team handles design, development and ongoing support.','Test an MVP, build a web or mobile app, or get ongoing support for your existing software.')
 s=s.replace('<div class="slidebar"', '''<div class="heroDemo" hidden><div class="orderView"><div class="tag">AI order assistant · Example</div><div class="ticket">“Send 12 blue shirts to our Jubilee Hills store on Friday.”</div>
 <div class="fields"><span>Quantity<b>12 units</b></span><span>Delivery<b>Friday</b></span><span>Store<b>Jubilee Hills</b></span></div><div class="review">Size missing · Review before dispatch</div></div><div class="releaseView" hidden><div class="tag">Release checks · Example</div><div class="releaseRow">Checkout tests <b>Passed</b></div><div class="releaseRow">Database backup <b>Verified</b></div><div class="releaseRow">Rollback plan <b>Ready</b></div></div></div><div class="slidebar"''')
 proof=''.join(f'<a href="{urls[i]}"><img src="/{work[i][2]}.webp" alt="" width="58" height="40"><span>{escape(work[i][0])}<small>{label} ↗</small></span></a>' for i,label in [(0,'Sports platform'),(1,'Education website'),(3,'Nonprofit website')])
 strip=re.search('<div class="tech wrap">.*?(?=<section id="portfolio")',s,re.S)[0]
 s=s.replace(strip,f'<div class="proof wrap"><a href="/#portfolio"><b>{len(work):02}</b> case studies</a>{proof}</div>')
 s=s.replace('<section id="challenges"', '<section id="challenges"')
 start=s.index('<section id="services"')
 end=s.index('</section>',start)+10
 intro=s[start:s.index('</div><div>',start)]
 services=intro.replace('wrap pad split','wrap pad offer').replace('Choose a complete product team or bring us in for a specific part of your project.','Bring us one task or work with a dedicated team from prototype to launch.')+'</div><div class="serviceList">'+cards(pages[:6])+'</div><details class="moreServices"><summary>Design, marketing and quality assurance</summary><div class="serviceList">'+cards(pages[6:])+'</div></details></section>'
 s=s[:start]+services+strip+s[end:]
 s=re.sub('<a href="tel:.*?</a></p>(?=<p>Monday)',contacts(),s)
 # Combine overlapping descriptions without losing the original interactive examples.
 studio=re.search('<section class="studio".*?</section>',s,re.S)[0]
 s=s.replace(studio,'').replace('<section id="roadmap"', '<details class="behind"><summary class="wrap">See an AI booking assistant in action</summary>'+studio+'</details><section id="roadmap"')
 s=s.replace('<section id="process"', '<details class="behind"><summary class="wrap">Client reviews and handover</summary><section id="process"').replace('<section id="about"', '</details><section id="about"')
 s=s.replace('Our process starts with your workflow. We agree on scope, demonstrate working features and plan testing, handover and support with you.','')
 s=s.replace('<p></p>','')
 return s
