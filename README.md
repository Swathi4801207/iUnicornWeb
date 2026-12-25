**Repository integration** — Read INTEGRATION.md first. Use python3 preview.py to serve the V15 site from dist.

# V15 · Start with V15-DEPLOYMENT.md for safe local preview. See V15-QA-REPORT.md for current verification. The V14 guidance below is historical.

**V14 · Start with START-HERE.md for local admin setup. QA-V14.md is the current report. Historical public website notes follow.**

# iUnicorn Solutions • Vercel and Supabase

This archive contains the complete static site, editable Python generator, compiled pages, SEO audit, SQL migration and Edge Function. No credentials are included. Vercel serves only dist. Deploy from the extracted root, where vercel.json lives. V13 connects the hosted preview to the Mumbai Supabase project. The www domain was left unchanged. The migrations and functions are already deployed there. Do not reapply them.

## Preview and build

Use Node 24 and Python 3.11 or newer. Run these from the root.

    python3 -B build.py
    IUNICORN_PROJECT_REF=pfuxfxmbswrmkqfiuyhr node configure.mjs
    python3 audit.py
    python3 -m http.server 3000 --bind 127.0.0.1 --directory dist

The HTML is prebuilt. Rerun build.py after changing build.py, services.py or content. CSS, JS and assets live directly in dist. Check the production hostname in build.py before regenerating. Use a local server for root-relative links. On localhost, public forms use drafts only. Admin connects to the actual database.

## Connect when ready

1. Choose a dedicated Supabase project. Review both migrations in supabase/migrations. In a fresh project run it once through the SQL Editor, or use Supabase CLI migrations after checking migration history. Do not apply the same migration twice. Existing projects require review of roles, API settings and migration history first.
2. Using the Supabase CLI, supply the actual project reference and allowed frontend origins. Include exact HTTPS origins without trailing slashes. Add a stable Vercel preview origin for staging if needed.

       supabase login
       supabase secrets set IUNICORN_ORIGINS=https://www.iunicornsolutions.com,https://iunicornsolutions.com --project-ref YOUR_REF
       supabase functions deploy iunicorn-enquiry --project-ref YOUR_REF --no-verify-jwt

   This is a public visitor form. Its server uses the built-in SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. Verify these exist and the Data API exposes the public schema and RPC to service_role. Never put the service key in Vercel frontend variables or browser code. Public roles have no read or write access to the table or execution rights on the RPC. The function accepts validated POSTs from configured browser origins. Origin checks are not authentication. SQL caps submissions per email and overall. Add bot protection such as Turnstile and upstream rate controls before high-volume campaigns. Review retention, account access and current privacy wording before processing live personal data.

3. Import the root folder into Vercel via Git or CLI. Use Other, no framework preset. vercel.json runs node configure.mjs and publishes dist. Set IUNICORN_PROJECT_REF to the 20-letter project reference in the relevant Vercel environment and redeploy. No other Vercel variable is needed. Leave the variable unset to revert to draft mode. Keep clean URLs off so the .html paths match the sitemap.
4. In staging, test the inline form, estimate modal, MVP, support and WhatsApp using synthetic details. Confirm receipt in Table Editor → public.iunicorn_enquiries. Send enquiry only stores a row. WhatsApp stores the row before opening a draft. No automatic email or CRM notification is included. A failed save keeps form values for retry. Check database receipt before retrying from another device. No sensitive data belongs in free text.
5. Before DNS changes check legacy URLs and redirects, validate the main domain and HTTPS, redirect the apex domain to www and keep previews private. After launch submit https://www.iunicornsolutions.com/sitemap.xml to Search Console and test indexing, mobile performance and rich results. The sitemap lists 23 canonical pages. The private preview is not the public indexing target.

## Local integration test

In a disposable copy install test dependencies with npm install --no-save @electric-sql/pglite jsdom and run node tests/local.mjs. Tests use in-memory PostgreSQL, simulated roles, a browser DOM and a mocked PostgREST transport. They do not use Supabase credentials. They cover inline and modal saving, retries, permissions, invalid requests and throttling. Live Supabase networking, Vercel routing, search rankings and delivery via third-party apps require separate deployment checks.

## Campaign links

Once the public domain and database are live, use /start.html as the ad destination. Example path for Instagram

    /start.html?utm_source=instagram&utm_medium=paid_social&utm_campaign=mvp&service=Startup%20MVP

Use short, non-personal campaign labels. The inline campaign form writes source_page, context (source, medium, campaign, content, up to 20 simple characters each), and optional phone in focus. The service parameter must match the displayed service exactly. Standalone WhatsApp links open a draft and do not submit the form or store a lead. Check all advertised technology capabilities before launch. New brand SVGs are from Simple Icons.

## Portfolio and project roadmap

The homepage anchors are /#portfolio and /#roadmap. Update gallery summaries, colours and roadmap copy in content/showcase.py. For additional projects, extend the work, urls and plans lists in build.py in matching order and add a gallery entry keyed by the new URL slug. Supply the approved WebP preview in dist. The current phone crops are specific to the original screenshots. Use Python 3.11 or newer to rebuild with python3 -B build.py and run python3 audit.py.

## V9 · Careers
Without a project reference the build uses an email draft to hr@iunicornsolutions.com. The candidate attaches the PDF manually. To enable online submissions, use the intended iUnicorn project, apply the migrations in order, and deploy both iunicorn-apply and iunicorn-enquiry with the supplied supabase/config.toml. Set IUNICORN_ORIGINS on the functions to exact comma-separated website origins without trailing slashes. Keep SUPABASE_SERVICE_ROLE_KEY only in the functions environment. Set IUNICORN_PROJECT_REF on Vercel and rebuild with node configure.mjs. Test with a non-sensitive PDF before announcing jobs.

Review Table Editor → job_applications, then Storage → iunicorn-resumes using resume_path. No public links. Delete both records and files when no longer needed. Review unmatched uploads after interrupted writes or server errors before deletion. The upload check covers PDF signature, trailer and size, not malware scanning. The global limit is 20 valid submissions per minute. Add bot protection before campaigns. Review job schedules and copy in content/careers.py before recruiting. Keep titles synchronized with the handler and SQL constraint. Run python -B build.py then python audit.py and node tests/careers.mjs.

## V11 interface
Run python -B build.py and python audit.py from the root. The shared header, workflows, service cards and optional case evidence are in content/design.py. Populate evidence by case slug with approved status, stack and result strings. Keep client approvals outside the published directory. Only dist is served.
For browser regression checks, copy tests/responsive.html temporarily into the local preview root, open that file and wait for the Done result. Remove the test copy before auditing and publishing. The test intentionally submits empty forms to exercise native validation and never supplies contact data.

### V13 campaign and production settings

The preview uses /start?utm_source=instagram&utm_medium=paid_social&utm_campaign=mvp&service=Startup%20MVP. Use /start.html on Vercel with the current routing settings. Set IUNICORN_PROJECT_REF=pfuxfxmbswrmkqfiuyhr before a Vercel build. The default is the Mumbai project. An explicit empty project reference enables draft mode. Only public endpoint URLs belong in config.js. If setting IUNICORN_ORIGINS, include https://iunicorn-solutions-2027.placidjuniper1.chatgpt.site while the preview is in use. Restrict origins after launch. Enquiries and resumes submitted through this preview are real. Exclude QA TEST IGNORE rows from reporting.
