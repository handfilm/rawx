(function () {
  if (window.__RAWSKIN_HOVER_HEAT_ENGINE__) return;
  window.__RAWSKIN_HOVER_HEAT_ENGINE__ = true;

  if (!document.querySelector('link[href*="rawskin-titles.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/rawx-root/rawskin-titles.css";
    document.head.appendChild(link);
  }

  const PAGE_THEMES = {
    intimates: [
      { tag: "RAWSKIN // HUNGER & SILK", title: "DON'T LOOK AWAY, PULL ME <em>CLOSER</em>", specs: ["RAW CRAVING", "CURVY SILHOUETTE", "ALL AGES"] },
      { tag: "RAWSKIN // QUIET AWKWARDNESS", title: "A CROWD AROUND US, HEAT <em>INSIDE</em>", specs: ["AWKWARD ROOM", "BROWN SKIN & KOHL", "SEXY EDGE"] },
      { tag: "RAWSKIN // THONG & GARTER", title: "LOW CUT, HIGH <em>TEMPTATION</em>", specs: ["EXTREME LINGERIE", "THONG & GARTER", "RAWSKIN"] }
    ],
    harness: [
      { tag: "RAWSKIN // DARK FANTASY", title: "STRAP ME INTO YOUR <em>FANTASY</em>", specs: ["DARK FANTASY", "HARNESS & STRAP", "BLACK HAIR"] },
      { tag: "RAWSKIN // AWKWARD PRESSURE", title: "TOO BOLD FOR THIS <em>SETTING</em>", specs: ["AWKWARD REALITY", "UNAPOLOGETIC", "RAWSKIN"] },
      { tag: "RAWSKIN // RAW FRICTION", title: "SKIN HELD UNDER <em>TENSION</em>", specs: ["RAW SENSUALITY", "CURVY POWER", "RAWx"] }
    ],
    active: [
      { tag: "RAWSKIN // SWEAT & DESIRE", title: "DAMP SKIN, WILD <em>HUNGER</em>", specs: ["RAW DESIRE", "EXTREME ACTIVE", "ALL AGES"] },
      { tag: "RAWSKIN // AWKWARD MOMENT", title: "EVERY STARE TURNS <em>ELECTRIC</em>", specs: ["AWKWARD MOMENT", "SEXY REALITY", "RAWSKIN"] },
      { tag: "RAWSKIN // CURVY PULSE", title: "MOVING LIKE I OWN THE <em>ROOM</em>", specs: ["SOUTH ASIAN CURVES", "EYES & BLACK HAIR", "RAWx"] }
    ],
    other: [
      { tag: "RAWSKIN // UNSPOKEN LUST", title: "THE FANTASY BEHIND MY <em>EYES</em>", specs: ["HIDDEN LUST", "CURVY SOUTH ASIAN", "RAWSKIN"] },
      { tag: "RAWSKIN // AWKWARD TENSION", title: "SILENCE BEFORE THE <em>TOUCH</em>", specs: ["AWKWARD TENSION", "RAW SEXY EDGE", "ARCH // RAKIB HIMON"] },
      { tag: "RAWSKIN // RAW WILL", title: "WANTING WHAT I <em>CHOOSE</em>", specs: ["PURE DESIRE", "ALL ADULT AGES", "RAWx"] }
    ]
  };

  const SECTION_HOVER_NOTES = {
    intimates: [
      "Her craving beneath quiet eyes · Awkward pause turned into raw heat · RAWx",
      "Thong, garter & bare skin tension · Bold across every adult age · ARCH // RAKIB HIMON",
      "Unfiltered desire in a tense room · Dark hair & brown curves · RAWskin"
    ],
    harness: [
      "Fantasy of being claimed & in command · Strap tension against warm skin · RAWskin",
      "Awkward setting, unmistakable heat · South Asian curvy presence · ARCH // RAKIB HIMON",
      "Raw lust & sharp restraint · Built for unapologetic curves · RAWx"
    ],
    active: [
      "Heavy breath, warm skin & bold movement · Awkward glances turned magnetic · RAWskin",
      "Curvy body heat in motion · Extreme activewear & raw confidence · ARCH // RAKIB HIMON",
      "Desire that doesn't wait for permission · All ages of woman · RAWx"
    ],
    other: [
      "Quiet fantasy behind expressive eyes · Awkward tension made sexy · RAWskin",
      "Raw female desire & real-world friction · South Asian brown beauty · ARCH // RAKIB HIMON",
      "Unapologetic skin, black hair & night heat · RAWx"
    ]
  };

  function detectPageKey() {
    const p = (window.location.pathname + " " + window.location.search).toLowerCase();
    if (p.includes("lingerie") || p.includes("thong") || p.includes("garter") || p.includes("intimate")) return "intimates";
    if (p.includes("harness") || p.includes("leather") || p.includes("jacket") || p.includes("hide")) return "harness";
    if (p.includes("active") || p.includes("gym") || p.includes("motion") || p.includes("sport")) return "active";
    return "other";
  }

  let scheduled = false;

  function applyPhase() {
    scheduled = false;
    const key = detectPageKey();
    const items = PAGE_THEMES[key];
    const notes = SECTION_HOVER_NOTES[key];
    const bands = document.querySelectorAll(".rawx-cine-band");

    bands.forEach((band, idx) => {
      const item = items[idx % items.length];
      if (band.dataset.rawskinPhase !== "v23") {
        band.dataset.rawskinPhase = "v23";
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
        band.dataset.rawskinDetail = notes[idx % notes.length];
      }
    });

    const extraSections = document.querySelectorAll("section:not(.rawx-cine-band), article, .card, .product-card, figure");
    let n = 0;
    for (let i = 0; i < extraSections.length && n < 100; i++) {
      const el = extraSections[i];
      if (el.closest(".rawx-cine-band") || el.dataset.rawskinDetail) continue;
      if (el.offsetHeight > 75 && el.offsetWidth > 75) {
        el.dataset.rawskinDetail = "RAWskin // " + notes[n % notes.length];
        n++;
      }
    }
  }

  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(applyPhase);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schedule, { once: true });
  } else {
    schedule();
  }

  if (document.body) {
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
  }
  setTimeout(schedule, 250);
})();
