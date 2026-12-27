# iUnicornWeb · V15 integration

Base: Swathi4801207/iUnicornWeb main db42319b166724c1ce5d6e5b4c046efd685878af
Local branches: backup/pre-v15-db42319 and feature/v15-partnerships

The deployed www homepage and assets/js/main.js matched the corresponding Git files byte for byte during this review. The original form has no action, named inputs or submission handler. The address hr@iunicornsolutions.com remains available by mailto. No mailbox, DNS, email sending or receiving tests were performed. V15 stores website leads in the Supabase inbox. It does not send automatic email notifications.

All original tracked files remain intact. The Vercel configuration selects dist for the new site. The root HTML files represent the legacy site. Use python3 preview.py from the repository root for V15. The build copies the existing CEO portrait from assets/images/about-image.jpeg. Run python3 build.py before committing generated changes. The existing contact fields for phone, company and budget use the existing focus field and the timeline uses its own field. No additional database change is needed for these legacy inputs.

Local verification: 27 public pages passed audit.py. The 8 Node test suites passed with 93 popup triggers and two inline forms. Headless Chromium checked all 28 HTML files including admin login at nine widths, five simulated B2B requests and the mocked inbox. See V15-QA-REPORT.md for earlier baseline checks. No real submissions or external deployments.

Before release, verify the existing Vercel project root and output settings, confirm the Supabase project and migration history, and follow V15-DEPLOYMENT.md. Do not merge until the migration and handler compatibility are verified. Leave DNS and mail provider settings unchanged. The database owner UUID in the original V15 migration is an identifier, not an authentication secret. Review repository visibility before publishing backend files.

The accompanying Git bundle contains the feature branch delta against the listed base. In an existing clone with that commit, run git bundle verify /path/to/iUnicorn-V15.bundle then git fetch /path/to/iUnicorn-V15.bundle refs/heads/feature/v15-partnerships:refs/heads/feature/v15-partnerships. This only creates a local branch. A remote push can trigger a hosting preview.
