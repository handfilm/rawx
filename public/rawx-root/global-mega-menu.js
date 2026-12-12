(function () {
  if (window.__RAWX_GLOBAL_MEGA_MENU__) return;
  window.__RAWX_GLOBAL_MEGA_MENU__ = true;

  const ECOSYSTEM_ROUTES = [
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

  function mountGlobalMegaMenu() {
    if (!document.body) return;
    // Skip if page already mounts its own native trigger
    if (document.getElementById("rawx-rot-menu-btn") || document.getElementById("rawx-g-rot-btn")) return;

    const currentPath = window.location.pathname || "/";

    const overlay = document.createElement("div");
    overlay.id = "rawx-g-mega-overlay";
    overlay.className = "rawx-g-mega-overlay";
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML = `
      <div class="rawx-g-mega-top">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="rawx-g-mega-brand">RAWx</span>
          <button type="button" id="rawx-g-close" class="rawx-mode-ico" title="Close" aria-label="Close">✕</button>
        </div>
        <span class="rawx-g-mega-arch">ARCH // RAKIB HIMON</span>
      </div>
      <div class="rawx-g-mega-grid">
        ${ECOSYSTEM_ROUTES.map((r, i) => `
          <a class="rawx-g-mega-card ${currentPath === r.url ? "is-current" : ""}" href="${r.url}" title="${r.label}">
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
    trigger.className = "rawx-g-rot-btn";
    trigger.title = "Massive Menu (M)";
    trigger.setAttribute("aria-label", "Massive Menu");
    trigger.innerHTML = `<span class="rawx-g-rot-glyph">↻</span>`;

    document.body.appendChild(overlay);
    document.body.appendChild(trigger);

    function toggleMenu() {
      const open = overlay.classList.toggle("is-open");
      overlay.setAttribute("aria-hidden", open ? "false" : "true");
    }

    trigger.addEventListener("click", toggleMenu);
    const closeBtn = document.getElementById("rawx-g-close");
    if (closeBtn) closeBtn.addEventListener("click", toggleMenu);

    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "m" || e.key === "M") toggleMenu();
      if (e.key === "Escape" && overlay.classList.contains("is-open")) toggleMenu();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountGlobalMegaMenu, { once: true });
  } else {
    mountGlobalMegaMenu();
  }
})();
