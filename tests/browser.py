from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
from pathlib import Path
import json,os,sys
base='https://preview.invalid'
out=Path('previews')
out.mkdir(exist_ok=True)
rules={r['source']:r['destination'] for r in json.load(open('vercel.json'))['rewrites']}
assert all(rules[r['destination']]==r['source'] for r in json.load(open('vercel.json'))['redirects'])
widths=[320,360,375,390,430,768,1024,1280,1440]
with sync_playwright() as pw:
 for name in sys.argv[1:] or ['chromium','firefox','webkit']:
  engine=getattr(pw,name)
  browser=engine.launch(**({'executable_path':os.environ['CHROMIUM']} if name=='chromium' and os.getenv('CHROMIUM') else {}))
  print(name,browser.version,flush=True)
  p=browser.new_page(reduced_motion='reduce')
  p.set_default_timeout(4500)
  errors=[];sent=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  def serve(r):
   path=urlsplit(r.request.url).path
   if not r.request.url.startswith(base+'/'):return r.abort()
   if path=='/mock':
    sent.append(r.request.post_data_json)
    return r.fulfill(status=429 if len(sent)==1 else 201,json={'saved':len(sent)>1})
   f=Path('dist')/(rules.get(path,path).strip('/') or 'index.html')
   if not f.is_file():return r.abort()
   r.fulfill(path=f)
  p.route('**/*',serve)
  for slug in ['technology-partnership','white-label-development','']:
   p.goto(base+'/'+slug+'?utm_source=demo')
   p.evaluate('document.fonts.ready')
   assert '919063516497' in p.locator('.waFloat').get_attribute('href')
   for w in widths:
    p.set_viewport_size(dict(width=w,height=900 if w>=768 else 844))
    p.wait_for_timeout(80)
    overflow=p.evaluate('document.documentElement.scrollWidth-innerWidth')
    if overflow:errors.append((slug,w,overflow))
    if w in [390,1440] and name=='chromium':
     p.screenshot(path=out/((slug or 'home')+str(w)+'.png'))
    if w==320:
     p.locator('#menu').click()
     p.locator('[aria-controls="partnerMenu"]').press('Enter')
     assert p.locator('#partnerMenu a').first.is_visible()
     p.locator('#partnerMenu [data-lead=profile]').press('Enter')
     assert p.locator('#business').is_visible()
     p.keyboard.press('Escape')
     p.wait_for_timeout(80)
   print(slug,errors,flush=True)
  p.goto(base+'/white-label-development')
  p.evaluate("window.enquiryEndpoint='/mock'")
  for i,k in enumerate(['pilot','profile','meeting','white','partner']):
   p.set_viewport_size(dict(width=390 if i%2==0 else 1440,height=844))
   trigger=p.locator('main [data-lead='+k+']').first if k!='partner' else p.locator('footer [data-lead=partner]').first
   trigger.click()
   q=p.locator('#business')
   q.locator('.brief').first.locator('button').click()
   assert q.locator('[name=name]').is_visible()
   for field,value in dict(name='Demo Buyer',email='buyer@example.org',company='Example Agency',country='India').items():q.locator('[name='+field+']').fill(value)
   q.locator('.brief').first.locator('button').click()
   assert q.locator('[name=consent]').is_visible()
   assert q.locator('[name=name]').is_hidden()
   q.get_by_text('Back',exact=True).click()
   assert q.locator('[name=name]').input_value()=='Demo Buyer'
   q.locator('.brief').first.locator('button').click()
   assert q.locator('[name=name]').is_hidden()
   assert q.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
   if name=='chromium':
    for width in [390,1440]:
     p.set_viewport_size(dict(width=width,height=844))
     p.screenshot(path=out/(k+'-request'+str(width)+'.png'))
    p.set_viewport_size(dict(width=320,height=600))
    assert q.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
   for x in q.locator('.brief:not([hidden]) input,.brief:not([hidden]) textarea,.brief:not([hidden]) select').all():
    key=x.get_attribute('name')
    if key=='consent':x.check()
    elif x.evaluate('e=>e.tagName')=='SELECT':x.select_option(index=1)
    else:x.fill(dict(phone='+91 90000 00000',website='https://example.org',date='2030-12-31',time='15:30').get(key,'Example scope'))
   q.locator('[type=submit]').click()
   if i==0:
    q.get_by_text('Too many requests',exact=False).wait_for()
    q.locator('[type=submit]').click()
   q.get_by_text('Request received.').wait_for()
   assert sent[-1]['kind']==k and sent[-1]['business']['utm_source']=='demo'
   p.keyboard.press('Escape')
  assert len(sent)==6 and sent[0]['id']==sent[1]['id']
  if name=='chromium' and os.getenv('PAYLOADS'):Path(os.environ['PAYLOADS']).write_text(json.dumps(sent[1:]))
  browser.close()
  assert not errors,errors
  print('Forms, navigation, widths and retry passed',flush=True)
