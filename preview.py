from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlsplit
import json
from pathlib import Path
conf=json.loads(Path('vercel.json').read_text())
rules={x['source']:x['destination'] for x in conf['rewrites']}
redirects={x['source']:x['destination'] for x in conf['redirects']}
class Preview(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory='dist',**kwargs)
 def send_head(self):
  u=urlsplit(self.path)
  if u.path in redirects:
   self.send_response(308);self.send_header('Location',redirects[u.path]+('?' + u.query if u.query else ''));self.end_headers();return
  self.path=rules.get(u.path,self.path)
  return super().send_head()
if __name__=='__main__':ThreadingHTTPServer(('127.0.0.1',3000),Preview).serve_forever()
