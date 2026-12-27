# V15 · Local preview and release order

No infrastructure changes have been made. Use the existing project only. The following release steps are for a separately authorised deployment.

## Local preview

Extract the archive. In its root, with Python 3.11+ and Node 24, run

```sh
python3 build.py
node configure.mjs
python3 audit.py
python3 preview.py
```

Open [home](http://127.0.0.1:3000/), [white-label delivery](http://127.0.0.1:3000/white-label-development) or [partnerships](http://127.0.0.1:3000/technology-partnership). Stop with Ctrl+C. The preview server understands both extensionless paths. Keep dist, which contains maintained assets. The public configuration disables submissions on localhost and 127.0.0.1. The admin sign-in page still points to the existing project. Use tests/inbox.py for a simulated inbox. Avoid sign-in, email links and sending WhatsApp drafts during offline review.

## Release checklist

1. Confirm the existing Supabase project and Vercel account. Save the previous website and function bundles, take a backup and compare migration history with the five V14 migrations through 20261222000300. Investigate drift before proceeding. Do not reset or replay history.
2. Apply only supabase/migrations/20261225000100_partnerships.sql once using the existing migration workflow. Confirm lead_kind, business, follow_up and internal_notes exist. Verify owner_edit, the owner helper, RLS, column grants and the service-role-only iunicorn_submit RPC. The migration retains legacy enquiry_type and existing rows.
3. Deploy only iunicorn-enquiry from the root with the existing Supabase CLI link, using `supabase functions deploy iunicorn-enquiry`. Include business.mjs and handler.mjs. Keep the existing function settings in supabase/config.toml. Check the exact permitted website origins in IUNICORN_ORIGINS. Keep service-role credentials exclusively in the function environment. Do not change the careers function.
4. Verify handler and database compatibility before enabling the new UI. An older handler can accept an enquiry while ignoring its business fields. Check the five categories, existing forms and owner isolation in an authorised isolated environment.
5. Rebuild locally and include the regenerated dist in the release. Use the extracted root as the Vercel project root, framework Other, build command `node configure.mjs`, output dist. Retain the pinned V14 public project reference and publishable key. The build command configures endpoints only. Use a private preview first and keep real submissions disabled during visual checks.
6. Check both clean paths, HTML redirects with campaign query strings, existing HTML pages, sitemap, admin access and mobile forms. Verify the stored business details and owner-only edits using approved test data before production approval. Review the founder claims, contact routing and privacy copy. Promote only with approval.

## Rollback

Restore the previous frontend first. Retain the compatible V15 handler and additive columns so captured requests remain available. Preserve a V15 inbox for follow-up on new records. A V14 inbox cannot display the new fields. Avoid dropping data or rolling back the backend while V15 clients remain active.
