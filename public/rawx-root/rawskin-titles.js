(function () {
  if (window.__RAWSKIN_TITLE_ENGINE__) return;
  window.__RAWSKIN_TITLE_ENGINE__ = true;

  // Ensure stylesheet is loaded cleanly without touching existing DOM layout
  if (!document.querySelector('link[href*="rawskin-titles.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/rawx-root/rawskin-titles.css?v=" + Date.now();
    document.head.appendChild(link);
  }

  const RAWSKIN_TRIGGERS = [
    {
      tag: "RAWSKIN // MELANIN & VOLTAGE",
      title: "MELANIN &amp; <em>VOLTAGE</em>",
      specs: ["BROWN · EYES · BLACK HAIR", "CURVY FIT · ALL AGES", "MOQ 120 · 72H"]
    },
    {
      tag: "RAWSKIN // CURVE UNLEASHED",
      title: "CURVE <em>UNLEASHED</em>",
      specs: ["EXTREME LINGERIE &amp; THONG", "SOUTH ASIAN CURVES", "RAWSKIN TACTILE"]
    },
    {
      tag: "RAWSKIN // BONE & STRAP",
      title: "HARNESS &amp; <em>GARTER</em>",
      specs: ["STRUCTURAL TENSION", "316L &amp; ELASTIC", "ZERO APOLOGY"]
    },
    {
      tag: "RAWSKIN // SWEAT & SCULPT",
      title: "RAWSKIN <em>ACTIVE</em>",
      specs: ["SECOND-SKIN SCULPT", "HIGH-RECOVERY KNIT", "DHAKA ATELIER"]
    }
  ];

  const HOVER_SUBTLETIES = [
    "South Asian brown glow · Expressive eyes & dark hair · Curvy silhouettes of every age",
    "Extreme lingerie, thong, harness, garter & activewear · Architected by Rakib Himon",
    "RAWskin second-skin tension · Engineered for curves without compromise",
    "Raw South Asian sensuality · Precision grading · RAWx x Rakib Himon"
  ];

  function upgradeTheaterTitles() {
    const bands = Array.from(document.querySelectorAll(".rawx-cine-band"));
    bands.forEach((band, bIdx) => {
      const titleEl = band.querySelector("[data-cine-title]");
      const tagEl = band.querySelector("[data-cine-tag]");
      const specsEl = band.querySelector("[data-cine-specs]");
      const trigger = RAWSKIN_TRIGGERS[bIdx % RAWSKIN_TRIGGERS.length];

      if (titleEl && !band.dataset.rawskinSeeded) {
        band.dataset.rawskinSeeded = "1";
        titleEl.innerHTML = trigger.title;
        if (tagEl) tagEl.textContent = trigger.tag;
        if (specsEl) {
          specsEl.innerHTML = trigger.specs
            .map((s) => `<span class="rawx-cine-spec-chip">${s}</span>`)
            .join("");
        }
      }

      if (!band.dataset.rawskinDetail) {
        band.dataset.rawskinDetail =
          HOVER_SUBTLETIES[bIdx % HOVER_SUBTLETIES.length] + " · ARCH // RAKIB HIMON";
      }
    });

    // Attach subtle hover detail to existing visual/product cards without changing UI structure
    const cards = Array.from(document.querySelectorAll("article, .card, .product-card, figure"));
    cards.forEach((card, i) => {
      if (card.closest(".rawx-cine-band")) return;
      if (!card.dataset.rawskinDetail && card.offsetHeight > 90 && card.offsetWidth > 90) {
        card.dataset.rawskinDetail =
          "RAWskin // " + HOVER_SUBTLETIES[i % HOVER_SUBTLETIES.length];
      }
    });
  }

  function runPass() {
    upgradeTheaterTitles();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(runPass, 200));
  } else {
    setTimeout(runPass, 200);
  }

  const mo = new MutationObserver(() => runPass());
  if (document.body) {
    mo.observe(document.body, { childList: true, subtree: true });
  }
  setTimeout(runPass, 900);
})();
