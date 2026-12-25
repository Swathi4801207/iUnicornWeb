from pathlib import Path
from html.parser import HTMLParser
import json, xml.etree.ElementTree as ET,re
from urllib.parse import urljoin,urlsplit
class Tags(HTMLParser):
 def __init__(self,body):
  super().__init__()
  self.tags=[]
  self.feed(body)
 def handle_starttag(self,tag,attrs): self.tags.append((tag,dict(attrs)))
root=Path('dist')
base='https://www.iunicornsolutions.com/'
entries=[i.text for i in ET.parse(root/'sitemap.xml').iterfind('.//{*}loc')]
assert len(set(entries))==len(entries)==len([x for x in root.rglob('*.html') if 'admin' not in x.parts])
assert base+'sitemap.xml' in (root/'robots.txt').read_text()
titles=set();descs=set();buttons=0
routes={r['source']:r['destination'] for r in json.loads(Path('vercel.json').read_text())['rewrites']}
for url in entries:
 assert url.startswith(base)
 path=url[len(base):] or 'index.html'
 html=(root/routes.get('/'+path,path).lstrip('/')).read_text()
 tags=Tags(html).tags
 assert [a['href'] for t,a in tags if a.get('rel')=='canonical']==[url]
 assert [a['content'] for t,a in tags if a.get('property')=='og:url']==[url]
 assert sum(t=='h1' for t,a in tags)==1
 assert html.count('<title>')==1
 assert '<a href="/sitemap.html">Sitemap</a>' in html
 titles.add(re.search('<title>(.*?)</title>',html)[1])
 descriptions=[a['content'] for t,a in tags if a.get('name')=='description']
 assert len(descriptions)==1 and descriptions[0]
 descs.update(descriptions)
 for obj in re.findall('<script type="application/ld\\+json">(.*?)</script>',html):json.loads(obj)
 for t,a in tags:
  if t=='img':assert 'alt' in a
  if a.get('href')=='/#contact': buttons+=1
  ref=a.get('src') or a.get('href') or (a.get('property')=='og:image' and a.get('content'))
  if not ref:continue
  target=urljoin(url,ref)
  if not target.startswith(base):continue
  u=urlsplit(target)
  file=root/(routes.get(u.path,u.path).lstrip('/') or 'index.html')
  assert file.is_file(),(url,target)
  if u.fragment:assert 'id="'+u.fragment+'"' in file.read_text(),target
assert len(titles)==len(descs)==len(entries)
print('Verified',len(entries),'pages, titles, descriptions, H1s, canonicals, structured data syntax, social images, internal links and',buttons,'enquiry links')
for path in root.rglob('*.html'):
 if 'admin' in path.parts: continue
 body=path.read_text()
 elements=Tags(body).tags
 assert any(t=='html' and a.get('lang')=='en' for t,a in elements)
 assert not re.search('noindex',body,re.I)
 assert body.index('src="/config.js"')<body.index('src="/app.js"')
 assert all(a.get('width') and a.get('height') for t,a in elements if t=='img')
 assert all(body.count('property="og:'+k+'"')==1 for k in ['image','image:alt','description','type','site_name','title','url'])
 assert 'name="twitter:image"' in body
 assert len([t for t,a in elements if a.get('type')=='application/ld+json'])>=2
print('Image dimensions, sharing metadata, language, index directives and form script order passed')
admin=(root/'admin/index.html').read_text()
assert 'noindex' in admin and not any('/admin' in e for e in entries)
assert all((root/'admin'/name).is_file() for name in ('admin.css','admin.js'))
print('Admin excluded from sitemap and marked noindex')
