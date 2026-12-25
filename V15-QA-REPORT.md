# V15 · Verification report
25 December 2026 · Local and simulated checks

## Results

| Check | Evidence |
| --- | --- |
| Build and audit | 26 public pages with unique titles and descriptions, one H1 each, canonical and sharing metadata, structured data syntax, image dimensions, links and fragments. Admin excluded from sitemap. |
| Regression | 90 project popup triggers and two inline forms exercised with mocked submissions. Careers, challenges, studio, admin, permissions and legacy submission tests passed. |
| Layout | Headless Chromium 143 checked 26 public pages and the admin login at nine widths. No document overflow or page exceptions detected. |
| Three browser engines | Chromium 143, Firefox 153 and WebKit 26.5 checked home and both new pages at 320, 360, 375, 390, 430, 768, 1024, 1280 and 1440 CSS pixels. |
| Navigation and forms | Keyboard opening, Escape, required fields, step visibility, back navigation, modal scrolling, all five submissions and a mocked rate-limit retry with the same request ID passed. Checked WhatsApp number and reviewed contextual draft links. |
| Visual review | Desktop and mobile screenshots reviewed. A mobile rule initially kept step one visible. Fixed and retested with an explicit assertion. The previews folder includes 19 screenshots. |
| Handler and SQL | Synthetic browser payloads passed through the actual handler and RPC in disposable PGlite PostgreSQL. Five records persisted. Repeated IDs stayed idempotent and a sixth distinct request was throttled. Invalid consent, blank company, phone, URL, NDA choice, time zone and past date were rejected. |
| Permissions | Local roles tested owner, unconfirmed and unrelated identities, notes and follow-up edits, prohibited field updates, invalid status and private résumé access. |
| Admin | Mocked authentication, denial, filters, category counts, search, lead details, status, notes, date updates and sign-out passed. Chromium captured synthetic inbox previews. |
| Packaging | Clean extraction, rebuild, audit and loopback route checks included in release verification. |

## Reproduction

Use the build steps in V15-DEPLOYMENT.md. In a disposable test environment install jsdom 26 and @electric-sql/pglite 0.3 for Node. Install Python Playwright and its Chromium, Firefox and WebKit engines with their system dependencies. CHROMIUM may point to a compatible executable.

```sh
npm install --no-save jsdom@26 @electric-sql/pglite@0.3
for f in tests/*.mjs; do node "$f" || exit 1; done
python3 tests/browser.py
python3 tests/layouts.py
python3 tests/inbox.py
```

Browser tests intercept requests and use local assets. The integration fixture in tests/requests.json contains synthetic examples. No real leads or emails were sent.

## Remaining verification

Live Supabase schema and authentication, Edge runtime deployment, Vercel routing and caching, real owner sign-in and downloads, external WhatsApp delivery, indexing, physical devices, branded Chrome, Safari and assistive technology testing remain unverified. Keyboard checks cover selected workflows only. No external accessibility certification or production performance claim is made.
