from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit
import os,json
rows=[dict(request_id=r['id'],name='Demo Buyer',email='buyer@example.org',service=r['service'],lead_kind=r['kind'],business=r['business'],enquiry_type='enquiry',status='new',created_at='2026-12-25T09:30:00Z',source_page=r['page'],cta_label=r['cta']) for r in json.load(open('tests/requests.json'))]
def route(r):
 path=urlsplit(r.request.url).path
 if r.request.url.startswith('https://test.invalid/'):
  return r.fulfill(path=Path('dist')/path.lstrip('/'))
 if r.request.method=='OPTIONS':return r.fulfill(status=204,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization,apikey,content-type,prefer','Access-Control-Allow-Methods':'GET,POST,PATCH'})
 data={'access_token':'mock'} if '/auth/' in path else True if '/rpc/' in path else rows if 'iunicorn_enquiries' in path else []
 r.fulfill(json=data,headers={'Access-Control-Allow-Origin':'*'})
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if os.getenv('CHROMIUM') else {}))
 p=b.new_page(viewport={'width':1440,'height':960})
 p.set_default_timeout(4000)
 p.route('**/*',route)
 p.goto('https://test.invalid/admin/index.html')
 p.fill('#login input[type=email]','demo@example.org')
 p.fill('#login input[type=password]','test-only')
 p.click('#login button:first-of-type')
 p.locator('#folders button').filter(has_text='Partnership Leads').click()
 p.locator('#rows button').first.wait_for()
 assert p.locator('#rows button').count()==5
 p.screenshot(path='previews/inbox-simulated.png')
 p.locator('#rows button').first.click()
 for w in [390,1440]:
  p.set_viewport_size(dict(width=w,height=844))
  assert p.locator('dialog').evaluate('d=>d.scrollWidth<=d.clientWidth')
  p.screenshot(path='previews/lead-simulated'+str(w)+'.png')
 b.close()
