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
 for w in [390,1366]:
  p=b.new_page(viewport={'width':w,'height':680},reduced_motion='reduce')
  def check():
   p.wait_for_function("history.scrollRestoration==='manual' && scrollY===0",timeout=2500)
  for f in sorted(Path('.').rglob('*.html')):
   url=base+str(f)+('?kind=contact' if f.name=='forms.html' else '')
   p.goto(url);check()
   p.evaluate("window.scrollTo({top:540,behavior:'instant'})")
   p.reload();check()
  p.goto(base+'#portfolio')
  p.wait_for_function('scrollY>100')
  p.reload();check()
  p.evaluate('scrollTo(0,900)')
  p.goto(base+'work/claimlens-ai.html');check()
  p.go_back();check()
  print('PASS',w,len(list(Path('.').rglob('*.html'))),'pages, reload, section, back',flush=True)
 b.close()
