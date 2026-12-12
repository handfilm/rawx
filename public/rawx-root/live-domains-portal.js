(function () {
  window.__RAWX_LIVE_PORTAL_FAST__ = true;

  // EXACT EXTERNAL DOMAINS — SORTED BY PAGE SCALE (BIG FLAGSHIP DOMAINS FIRST)
  // Edit URLs anytime in one place; opens inside native stage with instant BACK button
  const LIVE_DOMAINS = [
    // 1. BIG FLAGSHIP DOMAINS (SORTED LARGEST FIRST)
    { group: "FLAGSHIP DOMAINS", label: "HANDS & HEAD",     tag: "MAIN",   big: true,  url: "https://handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "RAWx MASSIVE HUB", tag: "CORE",   big: true,  url: "https://rawx.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "LINGERIE DOMAIN",  tag: "BIG",    big: true,  url: "https://lingerie.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "HUB DOMAIN",       tag: "BIG",    big: true,  url: "https://hub.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "ADMIN SAAS OS",    tag: "ADMIN",  big: true,  url: "https://admin.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "B2B EXPORT HUB",   tag: "B2B",    big: true,  url: "https://b2b.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "SHOP D2C",         tag: "STORE",  big: false, url: "https://shop.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "ARUTEMIKA",        tag: "EXPORT", big: false, url: "https://arutemika.com" },

    // 2. RAWx WINGS DOMAINS
    { group: "RAWx WINGS",       label: "HARNESS",          tag: "WING",   big: true,  url: "https://harness.handsandhead.com" },
    { group: "RAWx WINGS",       label: "LEATHER",          tag: "WING",   big: true,  url: "https://leather.handsandhead.com" },
    { group: "RAWx WINGS",       label: "JACKET",           tag: "WING",   big: true,  url: "https://jacket.handsandhead.com" },
    { group: "RAWx WINGS",       label: "BRACELETS",        tag: "WING",   big: true,  url: "https://bracelets.handsandhead.com" },

    // 3. AI, STORYBOARD & PLATFORM DOMAINS
    { group: "AI & PLATFORMS",   label: "STORYBOARD",       tag: "CINEMA", big: true,  url: "https://storyboard.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "CUE",              tag: "AI",     big: false, url: "https://cue.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "GAPCUT",           tag: "AI",     big: false, url: "https://gapcut.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "GAPSHOT",          tag: "AI",     big: false, url: "https://gapshot.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "BLOOM EDTECH",     tag: "HIYA",   big: false, url: "https://hiya.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "HR EXPORT",        tag: "GLOBAL", big: false, url: "https://hr.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "BOT GATEWAY",      tag: "AUTO",   big: false, url: "https://bot.handsandhead.com" }
  ];

  function mountPortal() {
    if (!document.body) return;

    Array.from(document.querySelectorAll("#rawx-live-nav-wrap")).slice(1).forEach((n) => n.remove());
    Array.from(document.querySelectorAll("#rawx-live-dropdown")).slice(1).forEach((n) => n.remove());
    Array.from(document.querySelectorAll("#rawx-live-native-stage")).slice(1).forEach((n) => n.remove());

    let navWrap = document.getElementById("rawx-live-nav-wrap");
    if (!navWrap) {
      navWrap = document.createElement("div");
      navWrap.id = "rawx-live-nav-wrap";
      navWrap.className = "rawx-live-nav-wrap";
      navWrap.innerHTML = `
        <button type="button" id="rawx-live-trigger" aria-expanded="false" title="Live External Domains">
          <span class="rawx-live-dot"></span>
          <span>LIVE</span>
          <span>▾</span>
        </button>
      `;
      const header = document.querySelector("header") || document.querySelector("nav");
      const archBtn = header
        ? Array.from(header.querySelectorAll("button, a")).find((el) => /architect/i.test((el.textContent || "").trim()))
        : null;
      if (archBtn && archBtn.parentElement) archBtn.parentElement.appendChild(navWrap);
      else if (header) header.appendChild(navWrap);
      else {
        navWrap.style.cssText = "position:fixed;top:14px;right:84px;z-index:2147483640;";
        document.body.appendChild(navWrap);
      }
    }

    const groups = {};
    LIVE_DOMAINS.forEach((d) => {
      if (!groups[d.group]) groups[d.group] = [];
      groups[d.group].push(d);
    });

    let dropdown = document.getElementById("rawx-live-dropdown");
    if (!dropdown) {
      dropdown = document.createElement("div");
      dropdown.id = "rawx-live-dropdown";
      document.body.appendChild(dropdown);
    }

    dropdown.innerHTML = `
      <div class="rawx-ld-head">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="rawx-ld-title">LIVE EXTERNAL DOMAINS // NATIVE VIEWPORT</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#facc15;">SORTED BY PAGE SCALE</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.58rem;color:rgba(244,244,245,0.45);">ARCH // RAKIB HIMON</span>
          <button type="button" id="rawx-ld-close" class="rawx-lns-pill" title="Close">✕</button>
        </div>
      </div>
      <div class="rawx-ld-groups">
        ${Object.keys(groups).map((gName) => `
          <div class="rawx-ld-col">
            <div class="rawx-ld-col-head"><span>${gName}</span><span>${groups[gName].length}</span></div>
            ${groups[gName].map((item) => `
              <button type="button" class="rawx-ld-item ${item.big ? "is-big" : ""}" data-live-url="${item.url}" data-live-label="${item.label}">
                <div class="rawx-ld-item-top">
                  <span>${item.label}</span>
                  <span class="rawx-ld-badge">${item.tag}</span>
                </div>
                <div class="rawx-ld-url">${item.url.replace(/^https?:\/\//, "")}</div>
              </button>
            `).join("")}
          </div>
        `).join("")}
      </div>
    `;

    let stage = document.getElementById("rawx-live-native-stage");
    if (!stage) {
      stage = document.createElement("div");
      stage.id = "rawx-live-native-stage";
      document.body.appendChild(stage);
    }

    stage.innerHTML = `
      <div class="rawx-lns-bar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" id="rawx-lns-back" class="rawx-lns-back" title="Back to RAWx">← BACK</button>
          <select id="rawx-lns-select" class="rawx-lns-select" aria-label="Switch Live Domain">
            ${LIVE_DOMAINS.map((d) => `<option value="${d.url}">${d.label} — ${d.url.replace(/^https?:\/\//, "")}</option>`).join("")}
          </select>
          <span id="rawx-lns-status" style="font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:#facc15;">READY</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" id="rawx-lns-reload" class="rawx-lns-pill" title="Reload">↻</button>
          <a id="rawx-lns-ext" href="https://lingerie.handsandhead.com" target="_blank" rel="noopener" class="rawx-lns-pill" title="Open in New Tab">↗ TAB</a>
          <button type="button" id="rawx-lns-close" class="rawx-lns-pill" title="Close (Esc)">✕</button>
        </div>
      </div>
      <div class="rawx-lns-frame-wrap">
        <iframe id="rawx-lns-iframe" title="Live Domain Native Viewport" allow="autoplay; fullscreen; clipboard-read; clipboard-write" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    `;
  }

  function setDropdownOpen(open) {
    const dd = document.getElementById("rawx-live-dropdown");
    const tr = document.getElementById("rawx-live-trigger");
    if (!dd) return;
    if (open) {
      dd.classList.add("is-open");
      dd.style.setProperty("display", "flex", "important");
      if (tr) tr.setAttribute("aria-expanded", "true");
    } else {
      dd.classList.remove("is-open");
      dd.style.setProperty("display", "none", "important");
      if (tr) tr.setAttribute("aria-expanded", "false");
    }
  }

  function openNativeStage(url) {
    setDropdownOpen(false);
    const stage = document.getElementById("rawx-live-native-stage");
    const iframe = document.getElementById("rawx-lns-iframe");
    const select = document.getElementById("rawx-lns-select");
    const extLink = document.getElementById("rawx-lns-ext");
    const statusEl = document.getElementById("rawx-lns-status");

    if (select) select.value = url;
    if (extLink) extLink.setAttribute("href", url);
    if (statusEl) statusEl.textContent = "OPENING " + url.replace(/^https?:\/\//, "");

    if (stage) {
      stage.classList.add("is-open");
      stage.style.setProperty("display", "flex", "important");
    }

    if (iframe) {
      iframe.onload = () => {
        if (statusEl) statusEl.textContent = "LIVE // " + url.replace(/^https?:\/\//, "");
      };
      iframe.src = url;
    }
  }

  function closeNativeStage() {
    const stage = document.getElementById("rawx-live-native-stage");
    const iframe = document.getElementById("rawx-lns-iframe");
    if (stage) {
      stage.classList.remove("is-open");
      stage.style.setProperty("display", "none", "important");
    }
    if (iframe) {
      iframe.onload = null;
      iframe.src = "about:blank";
    }
  }

  // Capture-phase click handling so nothing can block or swallow clicks
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== "function") return;

    if (target.closest("#rawx-live-trigger")) {
      e.preventDefault();
      e.stopPropagation();
      const dd = document.getElementById("rawx-live-dropdown");
      const open = !(dd && dd.classList.contains("is-open"));
      setDropdownOpen(open);
      return;
    }

    const itemBtn = target.closest("[data-live-url]");
    if (itemBtn) {
      e.preventDefault();
      e.stopPropagation();
      const u = itemBtn.getAttribute("data-live-url");
      if (u) openNativeStage(u);
      return;
    }

    if (target.closest("#rawx-ld-close")) {
      e.preventDefault();
      e.stopPropagation();
      setDropdownOpen(false);
      return;
    }

    if (target.closest("#rawx-lns-back, #rawx-lns-close")) {
      e.preventDefault();
      e.stopPropagation();
      closeNativeStage();
      return;
    }

    if (target.closest("#rawx-lns-reload")) {
      e.preventDefault();
      e.stopPropagation();
      const sel = document.getElementById("rawx-lns-select");
      if (sel && sel.value) openNativeStage(sel.value);
      return;
    }

    const dd = document.getElementById("rawx-live-dropdown");
    const nw = document.getElementById("rawx-live-nav-wrap");
    if (dd && dd.classList.contains("is-open") && !dd.contains(target) && (!nw || !nw.contains(target))) {
      setDropdownOpen(false);
    }
  }, true);

  document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "rawx-lns-select" && e.target.value) {
      openNativeStage(e.target.value);
    }
  }, true);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDropdownOpen(false);
      closeNativeStage();
    }
  }, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountPortal, { once: true });
  } else {
    mountPortal();
  }
})();
