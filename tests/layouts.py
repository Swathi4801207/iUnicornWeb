from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit
import os
with sync_playwright() as pw:
 browser=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if os.getenv('CHROMIUM') else {}))
 p=browser.new_page(reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  if not r.request.url.startswith('https://test.invalid/'):return r.abort()
  f=Path('dist')/urlsplit(r.request.url).path.lstrip('/')
  if not f.is_file():return r.abort()
  r.fulfill(path=f)
 p.route('**/*',serve)
 for f in sorted(Path('dist').rglob('*.html')):
  p.goto('https://test.invalid/'+str(f.relative_to('dist')))
  p.evaluate('document.fonts.ready')
  for w in [320,360,375,390,430,768,1024,1280,1440]:
   p.set_viewport_size(dict(width=w,height=844))
   n=p.evaluate('document.documentElement.scrollWidth-innerWidth')
   if n:errors.append((str(f),w,n))
  print(f,errors,flush=True)
 browser.close()
 assert not errors,errors
