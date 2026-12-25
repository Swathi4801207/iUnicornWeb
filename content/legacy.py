"""Compatibility with the original iUnicornWeb URLs and contact fields."""
from pathlib import Path
from shutil import copyfile

def about(save):
 copyfile('assets/images/about-image.jpeg','dist/founder.jpeg')
 save('about.html','About our founder and engineering team','Meet Hari Krishna Chakrapu, founder and CEO of iUnicorn Solutions Private Limited, and explore our Hyderabad software team’s work.',"""
 <section class="soft" id="about"><div class="wrap pad grid feature">
 <div><a href="/" class="tag">iUnicorn Solutions</a><h1>Meet our CEO</h1>
 <h2>Hari Krishna Chakrapu</h2>
 <p>Based in Hyderabad, India, iUnicorn Solutions Private Limited was incorporated in 2020. Founder and CEO Hari Krishna Chakrapu brings over 12 years of experience in software engineering and technical leadership.</p>
 <p>Our team works with founders and agencies on web applications, mobile products, business software and AI integrations.</p>
 <a href="/#contact" class="btn">Discuss a project</a></div>
 <img src="/founder.jpeg" width="1024" height="1536" style="max-height:520px;width:auto;max-width:100%;object-fit:contain;justify-self:center" alt="Hari Krishna Chakrapu, founder and CEO"></div></section>
 <section class="wrap pad"><h2>Get to know our team</h2><div class="bActions"><a href="/#about">Our team →</a><a href="/#portfolio">Case studies →</a><a href="/technology-partnership">Technology partnerships →</a><a href="mailto:hr@iunicornsolutions.com">hr@iunicornsolutions.com</a></div></section>""")

def homepage(doc):
 extra="""<details class="extras wide"><summary>Phone, company, budget and timeline (optional)</summary>
 <label>Phone number<input type="tel" autocomplete="tel" name="phone" maxlength="25"></label>
 <label>Company name<input name="company" autocomplete="organization" maxlength="72"></label>
 <label>Budget range<select name="budget"><option value="">Select budget range</option><option>Below ₹50K</option><option>₹50K - ₹1L</option><option>₹1L - ₹5L</option><option>Above ₹5L</option></select></label>
 <label>Desired timeline<select name="timeline"><option value="">Select a timeline</option><option>1 Month</option><option>1 - 3 Months</option><option>3 - 6 Months</option><option>Flexible</option></select></label></details>"""
 return doc.replace('<label>Project details *',extra+'<label>Project details *',1).replace('<div class="crewCopy">','<div class="crewCopy" id="team"><a class="bLink" href="/about.html">Meet our CEO →</a>',1).replace('<div class="tech wrap">','<div class="tech wrap" id="tech-stack">',1).replace('<section class="bSection soft">','<section class="bSection soft" id="why-choose">',1).replace('<section id="portfolio"', '<div id="industry"></div><section id="portfolio"',1)
