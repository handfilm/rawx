// POST /api/leads -> record a buyer inquiry
//
// Binding: D1 database bound as `DB` in wrangler.jsonc.

interface Env {
  DB: D1Database;
}

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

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

  const name = str(payload.name);
  const contact = str(payload.contact);
  const inquiry = str(payload.inquiry);

  const errors: string[] = [];
  if (!name) errors.push("name");
  if (!contact) errors.push("contact");
  if (!inquiry) errors.push("inquiry");
  if (errors.length) {
    return json({ ok: false, error: "MISSING_FIELDS", fields: errors }, 422);
  }

  // Cheap sanity limits so a scripted client cannot park megabytes in D1.
  if (name!.length > 200 || contact!.length > 320 || inquiry!.length > 5000) {
    return json({ ok: false, error: "FIELD_TOO_LONG" }, 422);
  }

  try {
    const result = await context.env.DB.prepare(
      `INSERT INTO leads (name, contact, inquiry) VALUES (?, ?, ?)`
    )
      .bind(name, contact, inquiry)
      .run();

    return json(
      { ok: true, id: result.meta?.last_row_id ?? null },
      201
    );
  } catch (err) {
    return json(
      {
        ok: false,
        error: "INSERT_FAILED",
        message: err instanceof Error ? err.message : String(err),
      },
      500
    );
  }
};
