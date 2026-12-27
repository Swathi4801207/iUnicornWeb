from content.design import badge
from html import escape

# Each key matches the case-study slug in build.py.
gallery={
 'gullyplayer':('Follow a cricket league from registration to match day. Players can find fixtures, check scores and see where their team stands.','#0a2548','#097b83'),
 'skillgrid':('Learners can compare course content, duration and learning formats side by side before choosing a programme.','#1b1c57','#6852d4'),
 'boxoffice-wallet':('Two mobile experiences, two priorities. Browse films by category in BoxOffice or find a payment action in Digital Wallet.','#251948','#a43a87'),
 'ardo':('Field photography, video and a clear donation path help supporters understand the work and decide how to contribute.','#08383b','#198667'),
 'ap-football':('Fans can check district rankings at a glance, then explore association news and event photography.','#15224e','#345ba4'),
 'cye-technologies':('Customers can explore services and past work while prospective employees have a separate route to open roles.','#102e46','#18759d'),
 'healthcare':('Providers can read an enquiry, compose a quick reply and schedule a follow-up from their phone.','#0c2947','#147b8d')}
def phone(src,x,y,w,h):
 return f'<span class="handset" style="aspect-ratio:{w}/{h}"><img loading="lazy" alt="" src="/{src}.webp" style="width:{50000/w}%;left:{-100*x/w}%;top:{-100*y/h}%"></span>'
def portfolio(work,urls):
 panels=thumbs=''
 for i,((n,t,a,h,q,r,b),url) in enumerate(zip(work,urls,strict=True)):
  desc,navy,glow=gallery[url.split('/')[-1][:-5]]
  kind='both' if 'Web & mobile' in t else 'mobile' if 'Mobile' in t else 'web'
  if a==6: art=phone(6,22,34,106,238)+phone(6,138,34,106,238)+phone(6,386,34,80,247)
  elif a==7: art=phone(7,17,52,105,210)+phone(7,251,63,108,197)+phone(7,373,63,109,197)
  else:
   art=f'<span class="desktop"><i></i><img loading="lazy" src="/{a}.webp" alt=""></span>'
   if b:art+=phone(b,141,34,107,247)
  name=escape(n)
  panels+=f'''<article class="case" data-kind="{kind}" style="--cover:project-{i};--ink:{navy};--glow:{glow}" aria-label="{name}">
   <a href="{url}"><div class="caseText"><small>{escape(t)} {badge(url)}</small><h3>{name}</h3><p>{desc}</p><span class="caseCta">View case study</span></div>
   <div class="screens {kind}" role="img" aria-label="{name} interface preview">{art}</div></a></article>'''
  thumbs+=f'<button aria-label="Show {name}" aria-pressed="{"true" if not i else "false"}"><img loading="lazy" src="/{a}.webp" alt=""><span>{name}</span></button>'
 return f'''<section id="portfolio" class="soft" aria-labelledby="workTitle" aria-roledescription="carousel"><div class="wrap pad">
 <div class="tag">Portfolio &amp; case studies</div>
 <div class="workTop"><h2 id="workTitle">Selected work</h2>
 <div class="workFilters" role="group" aria-label="Filter projects"><button aria-pressed="true" data-filter="all">All work</button><button aria-pressed="false" data-filter="web">Websites</button><button aria-pressed="false" data-filter="mobile">Mobile apps</button></div></div>
 <div class="deck">{panels}</div>
 <div class="workFoot"><div class="film" role="group" aria-label="Choose a project">{thumbs}</div>
 <div class="workControls"><span class="count"></span><button class="prev" aria-label="Previous project"></button><button class="motion" aria-label="Pause projects">Ⅱ</button><button class="nextCase" aria-label="Next project"></button></div></div></div></section>'''

milestones=[
 ('Discovery','Define the first release','Walk us through a real customer journey. Together we identify the users, scope, budget and acceptance criteria.','Project brief and milestone plan','Confirm priorities and name a decision maker.','M16 11a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM15 15l6 6'),
 ('Design','Try the flow before we build','Our designers map the key screens. Our engineers check integrations and agree on the architecture before development starts.','Clickable prototype and technical plan','Try the prototype and approve the main flow.','M3 4h18v16H3zM3 9h18M10 9v11'),
 ('Development','Review working features','We build in small releases, connect APIs and demonstrate each feature. Your feedback shapes the next round of work.','Test build and progress notes','Review the demo and prioritise changes.','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18'),
 ('Testing','Check the release together','We test key journeys, failure cases and agreed devices. Your team then runs acceptance tests with sample data while we fix and retest issues.','Test report and release candidate','Confirm that the agreed scenarios pass.','M9 5H4v16h16V5h-5M9 3h6v4H9zM8 14l3 3 5-6'),
 ('Launch','Go live with a recovery plan','We prepare production settings, backups and rollback steps. After deployment we verify critical actions and transfer access.','Live product and handover guide','Approve the release window and check access.','M12 16V3M6 9l6-6 6 6M3 14v7h18v-7'),
 ('Support','Improve the next release','We review launch feedback, monitor agreed indicators and triage reported issues. We plan fixes and enhancements within your support agreement.','Issue log and improvement roadmap','Share feedback and choose the next priorities.','M3 13h5l3-9 4 16 3-7h4')]
def roadmap():
 rail=panels=''
 for i,(name,title,body,deliver,role,path) in enumerate(milestones):
  rail+=f'<button aria-pressed="{"true" if not i else "false"}" aria-controls="phase{i}"><span><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="{path}"/></svg></span>{name}</button>'
  panels+=f'<div class="phase" id="phase{i}"><div><h3>{title}</h3><p>{body}</p></div><dl><dt>What you receive</dt><dd>{deliver}</dd><dt>Your role</dt><dd>{role}</dd></dl></div>'
 return f'''<section id="roadmap" aria-labelledby="roadTitle"><div class="wrap pad"><div class="tag">Project roadmap</div><div class="roadHead"><h2 id="roadTitle">From kickoff to ongoing support</h2><button class="motion" aria-label="Pause roadmap">Ⅱ</button></div>
 <div class="pathway" role="group" aria-label="Explore a delivery stage">{rail}</div><div class="phases">{panels}</div></div></section>'''
