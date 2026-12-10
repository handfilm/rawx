// GET  /api/products  -> list every product (newest first)
// POST /api/products  -> create a product
//
// Binding: D1 database bound as `DB` in wrangler.jsonc.

interface Env {
  DB: D1Database;
}

interface ProductRow {
  id: number;
  sku: string | null;
  title: string | null;
  category: string | null;
  specs: string | null;
  image_url: string | null;
  created_at: string | null;
}

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const { results } = await context.env.DB.prepare(
      `SELECT id, sku, title, category, specs, image_url, created_at
         FROM products
        ORDER BY datetime(created_at) DESC, id DESC`
    ).all<ProductRow>();

    const products = results ?? [];
    return json({ ok: true, count: products.length, products });
  } catch (err) {
    // An uninitialised database (missing table) must not 500 the storefront —
    // the frontend falls back to its local catalogue on any non-ok response.
    return json(
      {
        ok: false,
        error: "DB_UNAVAILABLE",
        message: err instanceof Error ? err.message : String(err),
        products: [],
      },
      503
    );
  }
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  let payload: Record<string, unknown>;
  try {
    payload = await context.request.json();
  } catch {
    return json({ ok: false, error: "INVALID_JSON" }, 400);
  }

  const str = (v: unknown): string | null => {
    if (typeof v !== "string") return null;
    const t = v.trim();
    return t.length ? t : null;
  };

  const sku = str(payload.sku);
  const title = str(payload.title);

  if (!sku) return json({ ok: false, error: "SKU_REQUIRED" }, 422);
  if (!title) return json({ ok: false, error: "TITLE_REQUIRED" }, 422);

  const category = str(payload.category);
  const specs = str(payload.specs);
  const imageUrl = str(payload.image_url);

  try {
    const result = await context.env.DB.prepare(
      `INSERT INTO products (sku, title, category, specs, image_url)
       VALUES (?, ?, ?, ?, ?)`
    )
      .bind(sku, title, category, specs, imageUrl)
      .run();

    const id = result.meta?.last_row_id ?? null;
    const row = id
      ? await context.env.DB.prepare(
          `SELECT id, sku, title, category, specs, image_url, created_at
             FROM products WHERE id = ?`
        )
          .bind(id)
          .first<ProductRow>()
      : null;

    return json({ ok: true, product: row }, 201);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (/UNIQUE/i.test(message)) {
      return json({ ok: false, error: "SKU_EXISTS", message }, 409);
    }
    return json({ ok: false, error: "INSERT_FAILED", message }, 500);
  }
};
