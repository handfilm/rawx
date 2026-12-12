(function () {
  if (window.__RAWX_CLEAN_NAV_SYSTEM__) return;
  window.__RAWX_CLEAN_NAV_SYSTEM__ = true;

  const STORY_NUMBERS = [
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
    { num: "12", title: "REEL STRIP",        url: "/reel-strip.html" }
  ];

  const ALL_ROUTES = [
    { label: "MAIN HUB",          url: "/" },
    { label: "ALL STORIES HUB",   url: "/stories-hub.html" },
    { label: "SINGLE STORY",      url: "/single-story.html" },
    { label: "SLIDER CINEMA",     url: "/slider-cinema.html" },
    { label: "LEATHER BAGS",      url: "/leather-bags.html" },
    { label: "ACTIVEWEAR CURVES", url: "/activewear-curves.html" },
    { label: "THONGS & GARTER",   url: "/thongs-garter.html" },
    { label: "ORTHODOX RAW",      url: "/orthodox-raw.html" },
    { label: "MICRO GLUTES EYES", url: "/micro-glutes-eyes.html" },
    { label: "CURVES & THONGS",   url: "/curves-thongs.html" },
    { label: "HIDE & 316L VAULT", url: "/hardware-vault.html" },
    { label: "CLEAN STAGE",       url: "/rawx-clean.html" },
    { label: "REEL STRIP",        url: "/reel-strip.html" },
    { label: "LOOKBOOK SPLIT",    url: "/lookbook-split.html" },
    { label: "BENTO MATRIX",      url: "/bento-matrix.html" },
    { label: "THEME MATRIX",      url: "/theme-matrix.html" },
    { label: "STORE BUILDER",     url: "/store-builder.html" },
    { label: "PRESET VAULT",      url: "/preset-vault.html" },
    { label: "SNAPSHOT VAULT",    url: "/snapshot-vault.html" },
    { label: "PAGES INDEX",       url: "/pages-index.html" }
  ];

  function removeLegacyClutter() {
    document.querySelectorAll("div, nav, aside").forEach((el) => {
      if (el.id === "rawx-num-story-dock" || el.id === "rawx-mode-dock" || el.id === "rawx-g-rot-btn") return;
      const cs = window.getComputedStyle(el);
      if (cs.position === "fixed") {
        const bottom = parseFloat(cs.bottom);
        const txt = (el.textContent || "").trim();
        if (!isNaN(bottom) && bottom < 95 && /\b01\b/.test(txt) && /\b02\b/.test(txt)) {
          el.remove();
        }
      }
    });
  }

  function mountCleanUI() {
    if (!document.body) return;
    removeLegacyClutter();

    const path = window.location.pathname || "/";

    // 1. Mount Bottom Numbered Story Dock (01 - 12)
    if (!document.getElementById("rawx-num-story-dock")) {
      const dock = document.createElement("nav");
      dock.id = "rawx-num-story-dock";
      dock.className = "rawx-num-story-dock";
      dock.setAttribute("aria-label", "Stories");
      dock.innerHTML = STORY_NUMBERS.map((s) => `
        <a href="${s.url}" class="rawx-num-pill ${path === s.url ? "is-active" : ""}" title="${s.num} · ${s.title}" aria-label="${s.title}">${s.num}</a>
      `).join("");
      document.body.appendChild(dock);
    }

    // 2. Mount Solid Closeable Mega Menu + Rotating Trigger
    const existingOverlay = document.getElementById("rawx-g-mega-overlay");
    if (existingOverlay) existingOverlay.remove();
    const existingBtn = document.getElementById("rawx-g-rot-btn");
    if (existingBtn) existingBtn.remove();

    const overlay = document.createElement("div");
    overlay.id = "rawx-g-mega-overlay";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `
      <div class="rawx-g-mega-top">
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="rawx-g-mega-brand">RAWx</span>
          <span class="rawx-g-mega-arch">ARCH // RAKIB HIMON</span>
        </div>
        <button type="button" id="rawx-g-close-x" class="rawx-g-close-btn" title="Close (Esc)" aria-label="Close">✕</button>
      </div>
      <div class="rawx-g-mega-grid">
        ${ALL_ROUTES.map((r, i) => `
          <a class="rawx-g-mega-card ${path === r.url ? "is-current" : ""}" href="${r.url}" title="${r.label}">
            <div class="rawx-g-mega-num"><span>${String(i + 1).padStart(2, "0")}</span><span>↗</span></div>
            <div class="rawx-g-mega-label">${r.label}</div>
            <div class="rawx-g-mega-url">${r.url}</div>
          </a>
        `).join("")}
      </div>
    `;

    const trigger = document.createElement("button");
    trigger.id = "rawx-g-rot-btn";
    trigger.type = "button";
    trigger.title = "Menu (M)";
    trigger.setAttribute("aria-label", "Menu");
    trigger.innerHTML = `<span class="rawx-g-rot-glyph">↻</span>`;

    document.body.appendChild(overlay);
    document.body.appendChild(trigger);

    function setOpen(state) {
      if (state) {
        overlay.classList.add("is-open");
        overlay.setAttribute("aria-hidden", "false");
        trigger.querySelector(".rawx-g-rot-glyph").textContent = "✕";
      } else {
        overlay.classList.remove("is-open");
        overlay.setAttribute("aria-hidden", "true");
        trigger.querySelector(".rawx-g-rot-glyph").textContent = "↻";
      }
    }

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!overlay.classList.contains("is-open"));
    });

    document.getElementById("rawx-g-close-x").addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(false);
    });

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key === "m" || e.key === "M") setOpen(!overlay.classList.contains("is-open"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      mountCleanUI();
      setTimeout(removeLegacyClutter, 500);
    }, { once: true });
  } else {
    mountCleanUI();
    setTimeout(removeLegacyClutter, 500);
  }
})();
