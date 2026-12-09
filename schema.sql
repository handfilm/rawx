-- RAWx — D1 schema
-- Apply with:
--   npx wrangler d1 execute rawx-db --remote --file=./schema.sql
-- Idempotent: safe to re-run.

CREATE TABLE IF NOT EXISTS products (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  sku        TEXT UNIQUE,
  title      TEXT,
  category   TEXT,
  specs      TEXT,
  image_url  TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS leads (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT,
  contact    TEXT,
  inquiry    TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products (category);
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
