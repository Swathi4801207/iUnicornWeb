roles=[
('Digital Marketing Executive','Marketing','Plan campaigns that introduce our web, app and MVP services to founders and business owners.','Build a content calendar, write social posts and test ad copy. Track enquiries from each campaign and compare qualified leads with the sales team.','Share a campaign you worked on and the metric that guided your next change.'),
('Telecaller','Inside sales','Speak with prospective clients, understand their needs and arrange discovery calls.','Follow up on enquiries, record call notes and confirm meetings. Respect contact preferences and hand technical questions to an engineer.','Tell us how you would open a call with a business owner who requested a website quote.'),
('Business Development Executive','Sales','Take a software enquiry from the first conversation through proposal and handover.','Research prospects, lead discovery calls and coordinate demos with engineers. Confirm scope and estimates before sending proposals and keep the sales pipeline current.','Describe a deal you moved forward or a question you ask to qualify a lead.'),
('Graphic Designer','Design','Create campaign visuals, product explainers and client presentations.','Turn a brief into layouts for web and social channels. Work with marketing on revisions and deliver organised source files and web-ready exports.','Include a portfolio link with examples of typography, layout and brand work.'),
('Video Editor','Creative','Edit product walkthroughs, short reels and client stories.','Combine screen recordings, voiceovers and captions into clear stories. Adapt cuts to vertical and landscape formats and check audio and readability before export.','Share a reel or a finished edit and describe your contribution.')]
def render():
 rows=''.join(f'''<article><div><span class="dept">{dept}</span><h3>{title}</h3><p>{intro}</p>
 <details><summary>Role details</summary><p>{scope}</p><p>{sample}</p></details></div>
 <div class="applyBox"><span>Full-time or part-time</span><button class="btn" data-job="{title}" aria-label="Apply for {title}" aria-haspopup="dialog">Apply now ↗</button></div></article>''' for title,dept,intro,scope,sample in roles)
 return f'''<section class="night"><div class="wrap hiring"><div><div class="tag">Careers at iUnicorn</div><h1>Join our team</h1>
 <p>Help businesses find the right software team. Work with our Hyderabad engineers to turn client conversations into projects and show what we build.</p>
 <a class="btn" href="#openings">Explore {len(roles)} roles ↓</a></div><img src="/people.webp" alt="Software team collaborating in a glass-walled office"></div></section>
 <section class="wrap jobs" id="openings"><div class="tag">Sales, marketing &amp; creative</div><h2>Open positions</h2>{rows}</section>
 <dialog id="apply" aria-labelledby="jobTitle"><div class="modalhead"><h2 id="jobTitle">Apply</h2><button class="close" aria-label="Close application">×</button></div>
 <form class="brief" id="candidate" method="post" enctype="multipart/form-data">
 <input type="hidden" name="role"><label>Full name<input required name="name" autocomplete="name" maxlength="90" pattern=".*[^ ]+.*"></label>
 <label>Email address<input required type="email" name="email" autocomplete="email" maxlength="254"></label>
 <label>Phone number<input name="phone" required type="tel" autocomplete="tel" maxlength="24" pattern="[+0-9 ()\\-]{{7,24}}"></label>
 <label>Availability<select required name="schedule"><option value="">Choose hours</option><option>Full-time</option><option>Part-time</option></select></label>
 <label class="wide">Portfolio or LinkedIn (optional)<input type="url" name="portfolio" placeholder="https://" maxlength="400"></label>
 <label class="wide">Experience and work samples<textarea name="note" required maxlength="1200" placeholder="Tell us about your work or a relevant project."></textarea></label>
 <label class="wide" id="attachment" hidden>Résumé · PDF up to 5 MB<input type="file" name="resume" accept=".pdf,application/pdf"></label>
 <label class="wide agree"><input required type="checkbox" name="consent" value="yes"><span>I agree to iUnicorn using my information for recruitment. <a href="/privacy-policy.html" target="_blank" rel="noopener">Privacy policy</a></span></label>
 <small id="jobTip">Attach your résumé manually in the email draft and send it to hr@iunicornsolutions.com.</small>
 <button type="submit" class="btn wide">Open email draft</button></form></dialog><script defer src="/careers.js"></script>'''
