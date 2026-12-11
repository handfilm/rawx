(function () {
  if (window.__RAWSKIN_TITLE_ENGINE_HARDCORE__) return;
  window.__RAWSKIN_TITLE_ENGINE_HARDCORE__ = true;

  if (!document.querySelector('link[href*="rawskin-titles.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/rawx-root/rawskin-titles.css";
    document.head.appendChild(link);
  }

  const PAGE_SETS = {
    lingerie: [
      { tag: "RAWSKIN // TABOO LINGERIE", title: "BARE SKIN. ZERO <em>MERCY</em>", specs: ["EXTREME LINGERIE", "BROWN CURVES", "ALL ADULT AGES"] },
      { tag: "RAWSKIN // HIGH-CUT THONG", title: "THONG &amp; <em>FRICTION</em>", specs: ["RAW EDGE CUT", "KOHL & MIDNIGHT", "SECOND SKIN"] },
      { tag: "RAWSKIN // THIGH GARTER", title: "GARTER &amp; <em>SURRENDER</em>", specs: ["STRAP TENSION", "CURVY LEGS", "RAWSKIN"] },
      { tag: "RAWSKIN // VELVET HEAT", title: "MIDNIGHT <em>TEMPTATION</em>", specs: ["DARK HAIR & EYES", "UNAPOLOGETIC", "RAWx"] }
    ],
    harness: [
      { tag: "RAWSKIN // BOUND STRAPS", title: "RESTRAINT &amp; <em>DESIRE</em>", specs: ["BODY HARNESS", "316L & HIDE", "TABOO EDGE"] },
      { tag: "RAWSKIN // RAW COMMAND", title: "CURVES THAT <em>COMMAND</em>", specs: ["TORSO & HIP FIT", "DARK EYES & HAIR", "MOQ 120 · 72H"] },
      { tag: "RAWSKIN // SKIN & STEEL", title: "FORBIDDEN <em>SILHOUETTE</em>", specs: ["STRUCTURAL LOCK", "CURVY PROPORTION", "RAWSKIN"] }
    ],
    active: [
      { tag: "RAWSKIN // SWEAT & CURVE", title: "SWEAT &amp; <em>VOLTAGE</em>", specs: ["EXTREME ACTIVE", "SECOND-SKIN FIT", "HIGH RECOVERY"] },
      { tag: "RAWSKIN // MELANIN PULSE", title: "MELANIN &amp; <em>FRICTION</em>", specs: ["CURVY ATHLETIC", "ALL AGES BOLD", "RAWSKIN"] },
      { tag: "RAWSKIN // NO FILTER", title: "UNAPOLOGETIC <em>FLESH</em>", specs: ["RAW MOTION", "DHAKA ATELIER", "72H SAMPLE"] }
    ],
    default: [
      { tag: "RAWSKIN // TABOO BREAK", title: "UNAPOLOGETIC <em>FLESH</em>", specs: ["SOUTH ASIAN CURVES", "EYES & BLACK HAIR", "ALL AGES BOLD"] },
      { tag: "RAWSKIN // MIDNIGHT HEAT", title: "RESTRAINT &amp; <em>DESIRE</em>", specs: ["LINGERIE · THONG · HARNESS", "GARTER & ACTIVE", "RAWSKIN"] },
      { tag: "RAWSKIN // RAW COMMAND", title: "CURVES THAT <em>COMMAND</em>", specs: ["BROWN SKIN · RAW TENSION", "ZERO APOLOGY", "ARCH // RAKIB HIMON"] },
      { tag: "RAWSKIN // EDGE & PULSE", title: "FORBIDDEN <em>SILHOUETTE</em>", specs: ["HIGH-VELOCITY CRAFT", "CURVY POWER", "RAWx"] }
    ]
  };

  function resolvePageSet() {
    const p = (window.location.pathname + " " + window.location.search).toLowerCase();
    if (p.includes("lingerie") || p.includes("thong") || p.includes("garter") || p.includes("intimate")) return PAGE_SETS.lingerie;
    if (p.includes("harness") || p.includes("leather") || p.includes("jacket") || p.includes("hide")) return PAGE_SETS.harness;
    if (p.includes("active") || p.includes("gym") || p.includes("motion") || p.includes("sport")) return PAGE_SETS.active;
    return PAGE_SETS.default;
  }

  const HOVER_LINES = [
    "Curvy South Asian skin, eyes & dark hair · Bold across every age · ARCH // RAKIB HIMON",
    "Extreme lingerie, thong, harness, garter & activewear · Taboo tension · RAWx",
    "Midnight heat, raw curves & zero apology · Engineered by Rakib Himon",
    "Tactile desire & precision cut · Built for South Asian curves · RAWx"
  ];

  let scheduled = false;

  function applyHardcore() {
    scheduled = false;
    const set = resolvePageSet();
    const bands = document.querySelectorAll(".rawx-cine-band");

    bands.forEach((band, bIdx) => {
      const item = set[bIdx % set.length];
      if (!band.dataset.rawskinHardSeeded) {
        band.dataset.rawskinHardSeeded = "1";
        const titleEl = band.querySelector("[data-cine-title]");
        const tagEl = band.querySelector("[data-cine-tag]");
        const specsEl = band.querySelector("[data-cine-specs]");
        if (titleEl) titleEl.innerHTML = item.title;
        if (tagEl) tagEl.textContent = item.tag;
        if (specsEl) {
          specsEl.innerHTML = item.specs
            .map((s) => `<span class="rawx-cine-spec-chip">${s}</span>`)
            .join("");
        }
      }
      if (!band.dataset.rawskinDetail) {
        band.dataset.rawskinDetail = HOVER_LINES[bIdx % HOVER_LINES.length];
      }
    });

    // Target additional section blocks & cards across pages for broader hover reveal
    const targets = document.querySelectorAll("section:not(.rawx-cine-band), article, .card, .product-card, figure");
    let count = 0;
    for (let i = 0; i < targets.length && count < 90; i++) {
      const el = targets[i];
      if (el.closest(".rawx-cine-band") || el.dataset.rawskinDetail) continue;
      if (el.offsetHeight > 80 && el.offsetWidth > 80) {
        el.dataset.rawskinDetail = "RAWskin // " + HOVER_LINES[count % HOVER_LINES.length];
        count++;
      }
    }
  }

  function scheduleUpdate() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(applyHardcore);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleUpdate, { once: true });
  } else {
    scheduleUpdate();
  }

  if (document.body) {
    const mo = new MutationObserver(scheduleUpdate);
    mo.observe(document.body, { childList: true, subtree: true });
  }
  setTimeout(scheduleUpdate, 350);
})();
