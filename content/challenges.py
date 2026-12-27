from html import escape

# Client question, service, team, first step, plan, success measure, visual sequence, CTA
plans = [
 ('We pay for ads but get few enquiries','Digital marketing','Digital marketing + web development',
  'Find where prospects drop off',
  'We trace one campaign from the ad to the first sales call. You get a map of missed enquiries and a revised landing page to test against the original.',
  'Cost per qualified enquiry', [('ad','Ad click'),('web','Landing page'),('chat','Enquiry'),('call','Sales call')], 'Review my campaign'),
 ('I have an idea and a tight budget','Startup MVP','Product design + engineering',
  'Test the idea before funding a full build',
  'We turn one customer task into a clickable prototype. After watching potential users try it, we split your MVP into essentials, later features and a cost estimate.',
  'Users who complete the task without help', [('idea','Idea'),('web','Prototype'),('people','User test'),('rocket','MVP')], 'Scope my MVP'),
 ('Our leads slip through the cracks','Custom software, ERP & CRM','Sales operations + CRM engineering',
  'Give every enquiry an owner',
  'We follow a lead from your website or WhatsApp into the sales team. We set up a shared pipeline with an owner, a next action and a reminder for each lead.',
  'Time to first response', [('chat','New lead'),('people','Owner'),('clock','Reminder'),('call','Follow-up')], 'Plan my sales workflow'),
 ('Manual work is slowing us down','AI & machine learning','Automation + AI engineering',
  'Pilot one repetitive task',
  'We use sample orders to test how an AI assistant extracts details and flags uncertain entries for staff review. You get a working pilot and a comparison with manual entry.',
  'Minutes per order and corrections needed', [('doc','Order'),('spark','AI extraction'),('people','Review'),('check','Approval')], 'Explore an AI pilot'),
 ('Our app struggles as traffic grows','Application support','Engineering + QA + cloud support',
  'Reproduce the failure under load',
  'We recreate a slow customer journey in a test environment, isolate the bottleneck and retest the fix. You get a performance comparison and a release plan with rollback steps.',
  'Response time and errors under the same load', [('people','Traffic'),('pulse','Load test'),('code','Fix'),('check','Retest')], 'Discuss app support'),
 ('Sales have stopped growing','Technology strategy','Product analytics + growth marketing',
  'Find a reason for customers to return',
  'We compare first-time and repeat customers, then choose one point where people stop returning. We design a product change or a follow-up campaign and compare it with a control group.',
  'Repeat purchase rate over the same period', [('chart','Sales'),('people','Segments'),('spark','Experiment'),('repeat','Retention')], 'Plan a growth review')
]
icons={
 'ad':'M3 9h5l12-5v16L8 15H3z M8 9v6l2 6H6l-2-6',
 'web':'M2 4h20v16H2z M2 9h20 M6 6.5h.1 M9 6.5h.1 M6 13h6 M6 16h10',
 'chat':'M3 4h18v13H9l-6 4z M7 9h10 M7 13h6',
 'call':'M4 3h5l2 5-3 3q1 3 5 5l3-3 5 2v5q-1 3-8 0Q5 16 3 8q-1-4 1-5z',
 'idea':'M9 17C9 14 5 14 5 9a7 7 0 1 1 14 0c0 5-4 5-4 8z M10 21h4 M12 17v-6l3-3 M12 11 9 8',
 'people':'M2 20v-2a6 5 0 0 1 12 0v2 M4 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0 M16 4a4 4 0 0 1 0 7 M17 14q5 0 5 6',
 'rocket':'M7 13Q10 3 21 3q0 10-10 14z M9 9H5l-3 5 5-1 M15 15v4l-5 3 1-5 M6 18l-3 3 M15 9h.2',
 'clock':'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0 M12 6v6l4 2',
 'doc':'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h5',
 'spark':'M10 3q1 9 9 10-8 1-9 9-1-8-9-9 8-1 9-10z M19 1v7 M16 4.5h6',
 'check':'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0 M7 12l3 3 7-7',
 'pulse':'M1 12h6l3-9 4 18 3-9h6',
 'code':'M7 6l-6 6 6 6 M17 6l6 6-6 6 M14 3l-4 18',
 'chart':'M3 3v18h18 M7 16v-4 M12 16V8 M17 16V5',
 'repeat':'M5 7h15l-4-4 M20 7v4 M19 17H4l4 4 M4 17v-4'
}
def render():
 options=[]
 panels=[]
 for i,(problem,service,team,title,copy,metric,steps,action) in enumerate(plans):
  options.append(f'<option value="{i}">{problem}</option>')
  flow=''.join(f'<li><span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="{icons[key]}"/></svg></span>{label}</li>' for key,label in steps)
  panels.append(f'''<article class="answer"><div class="selectedIssue">{problem}</div><h3>{title}</h3>
   <ol aria-label="Example workflow">{flow}</ol><p>{copy}</p>
   <dl><div><dt>Your team</dt><dd>{team}</dd></div><div><dt>What we measure</dt><dd>{metric}</dd></div></dl>
   <a class="btn" href="#contact" data-type="{escape(service)}" data-issue="{escape(problem)}">{action} <span aria-hidden="true">↗</span></a></article>''')
 buttons=''.join(f'<button type="button" aria-pressed="{str(i==0).lower()}"><span>0{i+1}</span>{r[0]}</button>' for i,r in enumerate(plans))
 return f'''<section id="challenges" aria-labelledby="stuck"><div class="wrap pad">
 <div class="tag">From first launch to repeat sales</div><h2 id="stuck">Where is your business stuck?</h2>
 <div class="paths"><div class="issues"><p>Choose a challenge to see how we’d tackle it.</p>
 <select aria-label="Business challenge">{''.join(options)}</select>
 <div role="group" aria-label="Business challenges">{buttons}</div></div>
 <div class="answers" aria-live="polite" aria-atomic="true">{''.join(panels)}</div></div></div></section>'''
