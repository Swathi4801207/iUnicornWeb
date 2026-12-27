from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading,os
os.chdir(Path(__file__).resolve().parents[1]/'dist')
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 for w in [320,390,1366]:
  p=b.new_page(viewport={'width':w,'height':800},reduced_motion='reduce')
  for f in sorted(Path('.').rglob('*.html')):
   if str(f) in ['index.html','admin/index.html']:continue
   p.goto(base+str(f)+('?kind=contact' if f.name=='forms.html' else ''))
   p.evaluate('Promise.all([...document.querySelectorAll("main img")].map(i=>{i.loading="eager";return i.decode().catch(()=>{})}))')
   r=p.evaluate('''()=>[document.documentElement.scrollWidth-document.documentElement.clientWidth,Array.from(document.querySelectorAll('main img')).filter(i=>!i.naturalWidth).length,document.querySelectorAll('main h1').length]''')
   assert r[0]<=0 and r[1:]==[0,1],(w,f,r)
   if f.parent.name=='work':assert p.evaluate('''()=>{const c=document.querySelector('.scenario figcaption'),i=document.querySelector('.storyIntro img');return document.querySelector('.storyNext').getBoundingClientRect().top>c.getBoundingClientRect().bottom&&c.getBoundingClientRect().bottom<=document.querySelector('.scenario li').getBoundingClientRect().top&&Math.abs(i.clientHeight-i.clientWidth*i.naturalHeight/i.naturalWidth)<2}''')
  print('Done',w,flush=True)
