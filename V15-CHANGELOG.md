# iUnicorn Solutions · V15
25 December 2026 · Local release candidate

| Area | V14 | V15 |
| --- | --- | --- |
| Public pages | 24 | 26, with white-label and technology partnership pages |
| Acquisition | Project and campaign enquiries | Adds five B2B request types, two-step forms and session attribution |
| Inbox | Project, contact, campaign and careers | Adds Partnership Leads, category views, country and partnership filters, notes, follow-up dates and sales milestones |
| Data | Existing enquiry table and RPC | Same table and RPC with an additive migration and validated business details |
| URLs | HTML pages and admin rewrite | Existing URLs plus two extensionless routes and permanent HTML redirects |

## Buyer experience

The homepage introduces four ways to work together before the portfolio. Shared navigation, footer, contact copy, service pages and case studies link into the new pages. White-label buyers can compare eight commercial arrangements, choose a model and send a brief. Partnership buyers can review nine opportunities and the onboarding process. The company section separates incorporation in 2020 from founder experience. The markets shown are invitations to collaborate.

The five flows cover general partnership, white-label delivery, company profile, technical discussion and paid pilot. They collect consent and show conditional confirmations. There was no profile PDF or booking integration in V14. A person must follow up on profile and meeting requests. Pilot requests do not collect payment. WhatsApp links open drafts independently of the inbox.

## Maintenance

- Edit page copy and layout in content/partners.py and generator hooks in build.py.
- Edit form behaviour in content/partners.js. The shared field definitions and validation live in supabase/functions/iunicorn-enquiry/business.mjs. The build compiles these into dist/partners.js.
- dist/partners.css, dist/app.js, dist/interface.js and dist/admin are maintained directly, like other V14 assets. Keep dist when rebuilding.
- vercel.json, audit.py and preview.py share the route mappings. The generator emits both sitemaps, social metadata, breadcrumbs, service and FAQ structured data.
- The enquiry handler allows only recognised fields. It records the original page and campaign tags for the tab, current page, CTA, section, category and server timestamp. Follow-up dates and notes are internal. The existing owner policy and restricted update grants remain in effect.
- See previews for desktop and mobile screenshots. Admin examples use synthetic data.
