/* RAWx storefront
 * - products come from GET /api/products (D1 via Pages Functions)
 * - if D1 is empty, unreachable, or uninitialised, the local catalogue below renders
 * - the inquiry form posts to POST /api/leads
 */
(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Local fallback catalogue. Shape matches the `products` table exactly, so the
  // same renderer handles both sources.
  // ---------------------------------------------------------------------------
  const FALLBACK_PRODUCTS = [
    {
      id: -1,
      sku: "RWX-KNT-220",
      title: "220 GSM Combed Cotton Jersey Tee",
      category: "Knitwear/Tees",
      specs: "220 GSM · 100% combed cotton · single jersey · 24 colours · S-3XL",
      image_url: null,
      created_at: null,
    },
    {
      id: -2,
      sku: "RWX-KNT-300",
      title: "300 GSM Heavyweight Boxy Tee",
      category: "Knitwear/Tees",
      specs: "300 GSM · ring-spun cotton · boxy fit · garment dyed",
      image_url: null,
      created_at: null,
    },
    {
      id: -3,
      sku: "RWX-LTH-500",
      title: "Full-Grain Leather Weekender",
      category: "Leather Bags & SLG",
      specs: "1.8 mm full-grain · hand-stitched · brass hardware · 45 × 28 × 22 cm",
      image_url: null,
      created_at: null,
    },
    {
      id: -4,
      sku: "RWX-LTH-512",
      title: "Vegetable-Tanned Card Holder",
      category: "Leather Bags & SLG",
      specs: "1.2 mm veg-tan · 4 card slots · edge painted · 10 × 7 cm",
      image_url: null,
      created_at: null,
    },
    {
      id: -5,
      sku: "RWX-OTW-118",
      title: "Unlined Cotton Twill Chore Jacket",
      category: "Outerwear",
      specs: "10 oz cotton twill · triple-needle seams · corozo buttons",
      image_url: null,
      created_at: null,
    },
    {
      id: -6,
      sku: "RWX-ACT-044",
      title: "Four-Way Stretch Training Short",
      category: "Activewear",
      specs: "180 GSM · 78% recycled poly · 7\" inseam · laser-cut vents",
      image_url: null,
      created_at: null,
    },
  ];

  const $ = (id) => document.getElementById(id);

  const els = {
    grid: $("grid"),
    empty: $("empty"),
    filters: $("filters"),
    source: $("source"),
    statLines: $("statLines"),
    statCats: $("statCats"),
    statSource: $("statSource"),
    count: $("count"),
    form: $("leadForm"),
    submitBtn: $("submitBtn"),
    formMsg: $("formMsg"),
  };

  const state = {
    products: [],
    source: "loading", // "d1" | "local"
    category: "ALL",
  };

  // ---------------------------------------------------------------------------
  // Data
  // ---------------------------------------------------------------------------
  async function loadProducts() {
    try {
      const res = await fetch("/api/products", {
        headers: { accept: "application/json" },
        cache: "no-store",
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      const rows = Array.isArray(data?.products) ? data.products : [];

      // Empty D1 is not an error — it just means "show the local catalogue".
      if (rows.length > 0) {
        state.products = rows;
        state.source = "d1";
        return;
      }
      throw new Error("EMPTY");
    } catch (err) {
      console.warn("[rawx] falling back to local catalogue:", err.message);
      state.products = FALLBACK_PRODUCTS.slice();
      state.source = "local";
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  function setSourceBadge() {
    const live = state.source === "d1";
    els.source.dataset.source = state.source;
    els.source.textContent = live ? "LIVE · D1" : "LOCAL DATA";
    els.statSource.textContent = live ? "D1" : "LOCAL";
  }

  function categories() {
    const set = new Set();
    for (const p of state.products) {
      if (p.category) set.add(String(p.category).trim());
    }
    return ["ALL", ...Array.from(set).sort()];
  }

  function renderFilters() {
    els.filters.replaceChildren();
    for (const cat of categories()) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.textContent = cat;
      btn.setAttribute("aria-pressed", String(cat === state.category));
      btn.addEventListener("click", () => {
        state.category = cat;
        renderFilters();
        renderGrid();
      });
      els.filters.append(btn);
    }
  }

  function card(product) {
    const el = document.createElement("article");
    el.className = "card";

    const media = document.createElement("div");
    media.className = "card-media";
    if (product.image_url) {
      media.style.backgroundImage = `url("${String(product.image_url).replace(/"/g, "%22")}")`;
      media.setAttribute("role", "img");
      media.setAttribute("aria-label", product.title || product.sku || "product");
    } else {
      media.textContent = "NO IMAGE";
    }

    const body = document.createElement("div");
    body.className = "card-body";

    if (product.category) {
      const cat = document.createElement("span");
      cat.className = "card-cat";
      cat.textContent = product.category;
      body.append(cat);
    }

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = product.title || "Untitled line";
    body.append(title);

    if (product.specs) {
      const specs = document.createElement("p");
      specs.className = "card-specs";
      specs.textContent = product.specs;
      body.append(specs);
    }

    const sku = document.createElement("span");
    sku.className = "card-sku";
    sku.textContent = product.sku ? `SKU ${product.sku}` : "SKU —";
    body.append(sku);

    el.append(media, body);
    return el;
  }

  function renderGrid() {
    const visible =
      state.category === "ALL"
        ? state.products
        : state.products.filter((p) => String(p.category || "").trim() === state.category);

    els.grid.replaceChildren();
    els.grid.setAttribute("aria-busy", "false");

    if (visible.length === 0) {
      els.empty.hidden = false;
      els.count.textContent = "0 LINES";
      return;
    }

    els.empty.hidden = true;
    const frag = document.createDocumentFragment();
    for (const p of visible) frag.append(card(p));
    els.grid.append(frag);

    els.count.textContent = `${visible.length} LINE${visible.length === 1 ? "" : "S"}`;
  }

  function renderStats() {
    els.statLines.textContent = String(state.products.length);
    els.statCats.textContent = String(Math.max(categories().length - 1, 0));
  }

  // ---------------------------------------------------------------------------
  // Inquiry form -> POST /api/leads
  // ---------------------------------------------------------------------------
  function setMsg(text, stateName) {
    els.formMsg.textContent = text;
    if (stateName) els.formMsg.dataset.state = stateName;
    else delete els.formMsg.dataset.state;
  }

  function markInvalid(field, invalid) {
    if (invalid) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  els.form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nameEl = $("name");
    const contactEl = $("contact");
    const inquiryEl = $("inquiry");

    const payload = {
      name: nameEl.value.trim(),
      contact: contactEl.value.trim(),
      inquiry: inquiryEl.value.trim(),
    };

    let bad = false;
    for (const [key, el] of [
      ["name", nameEl],
      ["contact", contactEl],
      ["inquiry", inquiryEl],
    ]) {
      const invalid = payload[key].length === 0;
      markInvalid(el, invalid);
      if (invalid) bad = true;
    }

    if (bad) {
      setMsg("Fill in every field before sending.", "err");
      return;
    }

    els.submitBtn.disabled = true;
    setMsg("Sending…");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      els.form.reset();
      setMsg(`Received. Reference #${data.id ?? "—"}. The desk replies within one business day.`, "ok");
    } catch (err) {
      console.error("[rawx] lead submit failed:", err);
      setMsg("Could not send right now. Email the desk directly and it will be logged manually.", "err");
    } finally {
      els.submitBtn.disabled = false;
    }
  });

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------
  (async function init() {
    await loadProducts();
    setSourceBadge();
    renderStats();
    renderFilters();
    renderGrid();
  })();
})();
