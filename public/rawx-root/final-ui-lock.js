(function () {
  if (window.__RAWX_FINAL_UI_LOCK__) return;
  window.__RAWX_FINAL_UI_LOCK__ = true;

  const ALL_STORY_NUMBERS = [
    { num: "01", title: "ALL STORIES HUB",   url: "/stories-hub.html" },
    { num: "02", title: "SINGLE STORY",      url: "/single-story.html" },
    { num: "03", title: "ORTHODOX RAW",      url: "/orthodox-raw.html" },
    { num: "04", title: "CURVES & CRACKS",   url: "/activewear-curves.html" },
    { num: "05", title: "THONGS & GARTER",   url: "/thongs-garter.html" },
    { num: "06", title: "MICRO GLUTES EYES", url: "/micro-glutes-eyes.html" },
    { num: "07", title: "CURVES & THONGS",   url: "/curves-thongs.html" },
    { num: "08", title: "LEATHER BAGS",      url: "/leather-bags.html" },
    { num: "09", title: "SLIDER CINEMA",     url: "/slider-cinema.html" },
    { num: "10", title: "HIDE & 316L VAULT", url: "/hardware-vault.html" },
    { num: "11", title: "QUIET",             url: "/story-quiet.html" },
    { num: "12", title: "REEL STRIP",        url: "/reel-strip.html" },
    { num: "13", title: "LOOKBOOK SPLIT",    url: "/lookbook-split.html" },
    { num: "14", title: "BENTO MATRIX",      url: "/bento-matrix.html" }
  ];

  function closeFullscreenPanel() {
    const overlay = document.getElementById("rawx-g-mega-overlay");
    const btn = document.getElementById("rawx-g-rot-btn");
    if (overlay) {
      overlay.classList.remove("is-open");
      overlay.style.setProperty("display", "none", "important");
      overlay.setAttribute("aria-hidden", "true");
    }
    if (btn) {
      btn.classList.remove("is-open");
      const glyph = btn.querySelector(".rawx-g-rot-glyph");
      if (glyph) glyph.textContent = "◈";
    }
  }

  function purgeStuckPopupsAndDuplicateBars() {
    // 1. Dismiss stuck 72H PROTOTYPE COMMISSION / inline dialog overlays on load
    document.querySelectorAll("div, section, aside, dialog").forEach((el) => {
      if (
        el.id === "rawx-g-mega-overlay" ||
        el.id === "rawx-num-story-dock" ||
        el.id === "rawx-mode-dock" ||
        el.id === "rawx-g-rot-btn"
      ) return;

      const txt = (el.textContent || "");
      const cs = window.getComputedStyle(el);

      if (
        /72H\s+PROTOTYPE\s+COMMISSION/i.test(txt) &&
        (cs.position === "fixed" || cs.position === "absolute") &&
        el.offsetWidth < window.innerWidth * 0.85
      ) {
        el.setAttribute("data-rawx-killed-modal", "1");
        el.style.setProperty("display", "none", "important");
      }

      // Remove legacy bottom red 01 02 03 bar
      if (cs.position === "fixed") {
        const b = parseFloat(cs.bottom);
        if (!isNaN(b) && b < 100 && /\b01\b/.test(txt) && /\b02\b/.test(txt) && el.id !== "rawx-num-story-dock") {
          el.remove();
        }
      }
    });

    // 2. Replace/ensure ONE single bottom numbered story dock with all 14 stories
    const existingDocks = Array.from(document.querySelectorAll("#rawx-num-story-dock, .rawx-num-story-dock"));
    existingDocks.forEach((d) => d.remove());

    if (document.body) {
      const path = window.location.pathname || "/";
      const dock = document.createElement("nav");
      dock.id = "rawx-num-story-dock";
      dock.className = "rawx-num-story-dock";
      dock.setAttribute("aria-label", "All Stories");
      dock.innerHTML = ALL_STORY_NUMBERS.map((s) => `
        <a href="${s.url}" class="rawx-num-pill ${path === s.url ? "is-active" : ""}" title="${s.num} · ${s.title}" aria-label="${s.title}">${s.num}</a>
      `).join("");
      document.body.appendChild(dock);
    }
  }

  // Global capture-phase click listener so ANY cross button (✕ / ×) always closes its panel/modal
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!target) return;

    const closeHit = target.closest("#rawx-mega-close-btn, .rawx-mega-close, [aria-label='Close'], [title*='Close']");
    const isCrossGlyph = /^(✕|×|✖|X)$/i.test((target.textContent || "").trim());

    if (closeHit || isCrossGlyph) {
      const mega = target.closest("#rawx-g-mega-overlay");
      if (mega || closeHit && (closeHit.id === "rawx-mega-close-btn" || closeHit.classList.contains("rawx-mega-close"))) {
        e.preventDefault();
        e.stopPropagation();
        closeFullscreenPanel();
        return;
      }

      const parentDialog = target.closest("dialog, [role='dialog'], [class*='modal'], [id*='modal'], [class*='popup'], [id*='popup']");
      if (parentDialog && parentDialog.id !== "rawx-g-mega-overlay") {
        e.preventDefault();
        e.stopPropagation();
        parentDialog.style.setProperty("display", "none", "important");
      }
    }
  }, true);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeFullscreenPanel();
  }, true);

  function boot() {
    purgeStuckPopupsAndDuplicateBars();
    setTimeout(purgeStuckPopupsAndDuplicateBars, 350);
    setTimeout(purgeStuckPopupsAndDuplicateBars, 1200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
