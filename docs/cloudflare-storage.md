# Cloudflare data storage

The Pages Functions use D1 (`DB`) for admin sessions, blog posts, inquiries, and analytics, and R2 (`BLOG_ASSETS`) for blog image uploads. Browser requests continue to use the existing same-origin `/api/...` endpoints.

## Database setup

The production D1 database is `sardaar-ji-dhaba-data`. Apply any pending schema changes with:

```sh
pnpm exec wrangler d1 migrations apply sardaar-ji-dhaba-data --remote
```

## Importing existing MongoDB data

The migration reads `MONGODB_URI` and optionally `MONGODB_DATABASE` from the process environment. Keep the connection string in a local, untracked environment file; the script does not print it. Run the D1 import using the API server's existing local environment file:

```sh
node --env-file=artifacts/api-server/.env scripts/migrate-mongodb-to-cloudflare.mjs --data-only
```

The import is safe to rerun: blog posts are upserted by ID, and imported inquiries and events are matched by their MongoDB IDs. Admin sessions are intentionally not copied because they are short-lived; admins must sign in again after cutover.

Once R2 has been enabled for the Cloudflare account and the configured bucket has been created, rerun without `--data-only` to copy the existing blog images as well:

```sh
pnpm exec wrangler r2 bucket create sardaar-ji-dhaba-blog-assets
node --env-file=artifacts/api-server/.env scripts/migrate-mongodb-to-cloudflare.mjs
```

R2 usage may be billable if the account exceeds Cloudflare's free allowances. Check current account pricing and usage before enabling it.
