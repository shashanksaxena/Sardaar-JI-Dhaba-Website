# API server deployment

The Express API is deployed separately from the static Cloudflare Pages site so
it can connect to MongoDB using Node.js TCP/TLS.

## Railway configuration

Connect this repository to a Railway service with the repository root as the
service root. The root `railway.json` configures the API build, start command,
and `/healthz` health check.

Set these variables in the Railway service:

- `PORT`: supplied by Railway.
- `MONGODB_URI`: the MongoDB Atlas connection string.
- `MONGODB_DATABASE`: database name (defaults to `sardaar_ji_dhaba`).
- `ADMIN_USERNAME`: admin login username.
- `ADMIN_PASSWORD_HASH`: scrypt hash in `salt:hash` format.
- `API_PROXY_TOKEN`: a long random secret shared with Cloudflare Pages.
- `FRONTEND_ORIGIN`: `https://sardaarjidhaba.com`.
- `NODE_ENV`: `production`.

Generate a new admin password hash locally with hidden input:

```sh
node artifacts/api-server/generate-admin-password-hash.mjs
```

Set the entered password as `ADMIN_PASSWORD` in your password manager and put
the printed `ADMIN_PASSWORD_HASH` value directly in Railway. Generate the
`API_PROXY_TOKEN` locally with `openssl rand -hex 32`, then enter the same value
directly in Railway and Cloudflare Pages.

Do not commit these values or put them in the repository.

## Cloudflare Pages configuration

After Railway deploys and provides its HTTPS public domain, add these production
variables to the Pages project:

- `API_ORIGIN`: the Railway HTTPS origin, without a path.
- `API_PROXY_TOKEN`: the same secret configured on Railway.

The Pages middleware forwards `/api/*` requests to Railway and authenticates
each forwarded request. If neither Pages variable is configured, the existing
Pages Functions remain active as a fallback.
