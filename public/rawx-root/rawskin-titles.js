(function () {
  if (window.__RAWSKIN_DESIRE_REALITY_ENGINE__) return;
  window.__RAWSKIN_DESIRE_REALITY_ENGINE__ = true;

  if (!document.querySelector('link[href*="rawskin-titles.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/rawx-root/rawskin-titles.css";
    document.head.appendChild(link);
  }

  // Distinct sets by route/page so not everything is pushed into one page
  const PAGE_THEMES = {
    intimates: [
      { tag: "RAWSKIN // DESIRE & BREATH", title: "TOUCH ME WHERE IT <em>ACHES</em>", specs: ["RAW DESIRE", "CURVY HEAT", "ALL AGES"] },
      { tag: "RAWSKIN // AWKWARD GAZE", title: "STILLNESS IN AN <em>AWKWARD ROOM</em>", specs: ["UNSPOKEN LUST", "BROWN SKIN & EYES", "SEXY TENSION"] },
      { tag: "RAWSKIN // THONG & GARTER", title: "PULL IT TIGHT, LET IT <em>SHOW</em>", specs: ["THONG & GARTER", "MIDNIGHT PULSE", "RAWSKIN"] }
    ],
    harness: [
      { tag: "RAWSKIN // LUST & CONTROL", title: "HOLD ME LIKE A <em>FANTASY</em>", specs: ["DARK FANTASY", "HARNESS & STRAP", "BLACK HAIR"] },
      { tag: "RAWSKIN // AWKWARD EDGE", title: "WRONG PLACE, RIGHT <em>HEAT</em>", specs: ["AWKWARD REALITY", "BOLD CURVES", "RAWSKIN"] },
      { tag: "RAWSKIN // RAW FRICTION", title: "SKIN AGAINST <em>TENSION</em>", specs: ["RAW SENSUALITY", "ZERO SHAME", "RAWx"] }
    ],
    active: [
      { tag: "RAWSKIN // SWEAT & HUNGER", title: "HOT, BREATHLESS &amp; <em>WANTED</em>", specs: ["RAW HUNGER", "EXTREME ACTIVE", "CURVY POWER"] },
      { tag: "RAWSKIN // AWKWARD STARE", title: "EYES ON ME IN THE <em>QUIET</em>", specs: ["AWKWARD MOMENT", "SEXY REALITY", "RAWSKIN"] },
      { tag: "RAWSKIN // SECOND SKIN", title: "EVERY CURVE <em>AWAKE</em>", specs: ["ALL ADULT AGES", "DARK EYES & HAIR", "RAWx"] }
    ],
    other: [
      { tag: "RAWSKIN // SECRET FANTASY", title: "WHAT WE NEVER SAY <em>OUT LOUD</em>", specs: ["HIDDEN FANTASY", "SOUTH ASIAN CURVES", "RAWSKIN"] },
      { tag: "RAWSKIN // AWKWARD TENSION", title: "TOO CLOSE FOR A <em>CROWD</em>", specs: ["AWKWARD ROOM", "RAW SEXY EDGE", "ARCH // RAKIB HIMON"] },
      { tag: "RAWSKIN // RAW CRAVING", title: "WANTING WITHOUT <em>PERMISSION</em>", specs: ["PURE DESIRE", "UNAPOLOGETIC", "RAWx"] }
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

  function applyPageAndSection() {
    scheduled = false;
    const key = detectPageKey();
    const items = PAGE_THEMES[key];
    const notes = SECTION_HOVER_NOTES[key];
    const bands = document.querySelectorAll(".rawx-cine-band");

    bands.forEach((band, idx) => {
      const item = items[idx % items.length];
      if (!band.dataset.rawskinDesireSeeded) {
        band.dataset.rawskinDesireSeeded = "1";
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

    // Separate section-level hover lines across non-theater sections/cards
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
      requestAnimationFrame(applyPageAndSection);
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
  setTimeout(schedule, 300);
})();
