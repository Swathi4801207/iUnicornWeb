# iUnicorn V16 release candidate

The production website source is the maintained dist directory. The legacy V15 templates at repository root are historical. Vercel must use the repository root, node configure.mjs, output dist. Do not serve the repository root or run the old V15 content generators. No private key or SMTP password belongs in a browser file.

## Deployment state
- Supabase migration 20261227090935_iunicorn_v16 and iunicorn-v16 v2 have been applied to the existing project. The V15 partnership migration was never applied and is superseded. Do not replay migration history or deploy legacy functions. Existing live and UAT handlers are unchanged.
- The private UAT origin, https://www.iunicornsolutions.com and https://iunicornsolutions.com are accepted as browser origins for V16 intake. An unrelated preview domain cannot submit. Keep previews private. Publish only dist after explicit approval. Reject builds if an existing Vercel project override points at another output or project.
- Normal admin login uses the confirmed owner's Supabase email and password. The separate first sign-in and recovery flow needs a working recovery email and an allowed admin redirect. No role assignment happens at first login. The phone is unconfirmed.
- A database save creates one tracking row per intended recipient. The function conditionally claims pending rows and records SMTP acceptance, failure, suppression or uncertainty. Accepted means SMTP handoff. Email reception was confirmed by the owner for the previous private UAT. Verify the new V16 flow separately. The shared V16 budget is 200 eligible messages per rolling day, five per target and email per hour, and a 15-minute duplicate window. Other senders using the same mailbox are outside that budget. A saved enquiry survives a mail failure. Check pending, sending, unknown and failed states manually before any resend. No automatic retries or independent queue sweeper.
- The test release does not include real client records or passwords. The supplied portfolio count is owner-provided. Concepts, suggested stacks, enhanced portraits and illustrative staff images remain labelled.

## Verification
Use Node 24. Run node configure.mjs. Install test-only dependencies in release using npm install --prefix release --ignore-scripts. Run npm test --prefix release. Tests use an isolated PostgreSQL-compatible local database, simulated SMTP and HTTP and a simulated admin session. They make no hosted writes. For the final release, review the Vercel build settings, confirm access to the real owner account and agree on a controlled recipient before testing real intake. Check each category in the admin inbox, verify attachments, verify two recipient outcomes and repeat the exact same request to check deduplication. Test WhatsApp on a device. Review the Supabase leaked-password warning and monitor rate limits.

## Rollback
Keep the existing Vercel deployment available and restore it if required. The legacy functions still use the original RPC. Do not drop tables or new columns. Retain the V16 dashboard for any leads already captured. Do not force-push.
