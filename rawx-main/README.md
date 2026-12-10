# RAWx — Pages + D1 (zero cost, no R2)

Static storefront on Cloudflare Pages, JSON API in Pages Functions, data in D1.
No R2, no Workers Paid features, no build step, no npm dependencies.

```
rawx-site/
  wrangler.jsonc              Pages config + D1 binding `DB`
  schema.sql                  products + leads tables
  functions/
    api/products.ts           GET all products · POST new product
    api/leads.ts              POST buyer inquiry
  public/
    index.html                storefront
    styles.css                brutalist dark theme
    app.js                    fetch /api/products (fallback to local data) + /api/leads
```

`functions/` must stay at the project root — Pages discovers it there, not inside
the build output directory. `public/` is the build output directory, so
`wrangler.jsonc` and `schema.sql` are never served publicly.

## The two commands

Run these from the project root, after `npx wrangler login`:

```bash
npx wrangler d1 create rawx-db
npx wrangler d1 execute rawx-db --remote --file=./schema.sql
```

The first prints a `database_id`. Paste it into `wrangler.jsonc` in place of
`REPLACE_WITH_DATABASE_ID_FROM_wrangler_d1_create` — the binding will not deploy
until you do.

## Deploy

```bash
npx wrangler pages deploy public --project-name rawx-site
```

Or connect the repo: Pages → Create → connect Git → build command empty,
build output directory `public`.

> The project is named `rawx-site`, not `rawx`, because a Worker named `rawx`
> already exists in this account and Pages will not accept the duplicate name.

## API

| Method | Path | Body | Notes |
|---|---|---|---|
| `GET` | `/api/products` | — | `{ ok, count, products[] }`. Returns `503` with `products: []` if the table is missing — the frontend then shows its local catalogue. |
| `POST` | `/api/products` | `{ sku, title, category?, specs?, image_url? }` | `201` + created row. `422` if `sku`/`title` missing, `409` on duplicate `sku`. |
| `POST` | `/api/leads` | `{ name, contact, inquiry }` | `201` + `{ id }`. `422` with `fields[]` listing what is missing. |

Both handlers are parameterised SQL only — no string interpolation into queries.

## Seed a few rows

```bash
npx wrangler d1 execute rawx-db --remote --command \
  "INSERT INTO products (sku,title,category,specs) VALUES ('RWX-KNT-220','220 GSM Combed Cotton Jersey Tee','Knitwear/Tees','220 GSM · 100% combed cotton');"
```

## Local development

```bash
npx wrangler pages dev public --d1 DB=<database_id>
```

Or add `"preview_database_id": "DB"` to the `d1_databases` entry in
`wrangler.jsonc` to use the local D1 copy without the flag. Local writes go to
`.wrangler/state`, never to production.

## Behaviour notes

- **Empty D1 is not an error.** `GET /api/products` returning zero rows, a 503, or
  a network failure all resolve to the same thing on the client: the six-product
  local catalogue renders and the header badge reads `LOCAL DATA` instead of
  `LIVE · D1`. Nothing is fabricated — the badge tells you which source you are
  looking at.
- **The form is the only write path.** No auth, so `/api/leads` is rate-limit
  friendly by design: field caps (200 / 320 / 5000 chars) keep junk out of D1.
  Add a Turnstile check or a WAF rate limiting rule before promoting the URL.
- **No R2.** `image_url` is a plain TEXT column pointing at any external URL; the
  card renders it as a CSS background and shows `NO IMAGE` when it is null.
