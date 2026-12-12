(function () {
  if (window.__RAWX_LIVE_EXTERNAL_DOMAINS_V2__) return;
  window.__RAWX_LIVE_EXTERNAL_DOMAINS_V2__ = true;

  // ===========================================================================
  // EXACT LIVE ROUTES & DOMAINS (EDIT ANYTIME IN ONE PLACE)
  // ===========================================================================
  const LIVE_DOMAINS = [
    // FLAGSHIP PLATFORMS
    { group: "FLAGSHIP PLATFORMS", label: "HANDS & HEAD",     tag: "MAIN",   big: true,  url: "https://handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "RAWx MASSIVE HUB", tag: "CORE",   big: true,  url: "https://rawx.handsandhead.com/" },
    { group: "FLAGSHIP PLATFORMS", label: "LINGERIE REPO",    tag: "LIVE",   big: true,  url: "https://rawx.handsandhead.com/rawx-lingerie-main/" },
    { group: "FLAGSHIP PLATFORMS", label: "ALL STORIES HUB",  tag: "HUB",    big: true,  url: "https://rawx.handsandhead.com/stories-hub.html" },
    { group: "FLAGSHIP PLATFORMS", label: "ADMIN SAAS OS",    tag: "ADMIN",  big: true,  url: "https://admin.handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "B2B EXPORT HUB",   tag: "B2B",    big: false, url: "https://b2b.handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "SHOP D2C",         tag: "STORE",  big: false, url: "https://shop.handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "ARUTEMIKA LEATHER",tag: "EXPORT", big: false, url: "https://arutemika.com" },

    // RAWx WINGS & STAGES
    { group: "RAWx PRODUCT WINGS", label: "HARNESS & 316L",   tag: "WING",   big: true,  url: "https://rawx.handsandhead.com/hardware-vault.html" },
    { group: "RAWx PRODUCT WINGS", label: "LEATHER MONOLITH", tag: "HIDE",   big: true,  url: "https://rawx.handsandhead.com/leather-bags.html" },
    { group: "RAWx PRODUCT WINGS", label: "SLIDER CINEMA",    tag: "MOTION", big: false, url: "https://rawx.handsandhead.com/slider-cinema.html" },
    { group: "RAWx PRODUCT WINGS", label: "SINGLE STORY",     tag: "STAGE",  big: false, url: "https://rawx.handsandhead.com/single-story.html" },

    // AI, STORYBOARD & PLATFORMS
    { group: "AI & SUITE DOMAINS", label: "STORYBOARD SUITE", tag: "CINEMA", big: true,  url: "https://storyboard.handsandhead.com" },
    { group: "AI & SUITE DOMAINS", label: "STORE BUILDER OS", tag: "CMS",    big: true,  url: "https://rawx.handsandhead.com/store-builder.html" },
    { group: "AI & SUITE DOMAINS", label: "BLOOM EDTECH",     tag: "HIYA",   big: false, url: "https://hiya.handsandhead.com" },
    { group: "AI & SUITE DOMAINS", label: "HR EXPORT PORTAL", tag: "GLOBAL", big: false, url: "https://hr.handsandhead.com" },
    { group: "AI & SUITE DOMAINS", label: "BOT GATEWAY",      tag: "AUTO",   big: false, url: "https://bot.handsandhead.com" }
  ];

  function mountLivePortal() {
    if (!document.body) return;

    ["rawx-live-nav-wrap", "rawx-live-dropdown", "rawx-live-native-stage"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });

    const header = document.querySelector("header") || document.querySelector("nav");
    const navWrap = document.createElement("div");
    navWrap.id = "rawx-live-nav-wrap";
    navWrap.className = "rawx-live-nav-wrap";
    navWrap.innerHTML = `
      <button type="button" id="rawx-live-trigger" aria-expanded="false" title="Live Domains & Repos (Native Window)">
        <span class="rawx-live-dot"></span>
        <span>LIVE</span>
        <span>▾</span>
      </button>
    `;

    if (header) {
      const archBtn = Array.from(header.querySelectorAll("button, a")).find((el) =>
        /architect/i.test((el.textContent || "").trim())
      );
      if (archBtn && archBtn.parentElement) {
        archBtn.parentElement.appendChild(navWrap);
      } else {
        header.appendChild(navWrap);
      }
    } else {
      navWrap.style.cssText = "position:fixed;top:14px;right:84px;z-index:2147483640;";
      document.body.appendChild(navWrap);
    }

    const groups = {};
    LIVE_DOMAINS.forEach((d) => {
      if (!groups[d.group]) groups[d.group] = [];
      groups[d.group].push(d);
    });

    const dropdown = document.createElement("div");
    dropdown.id = "rawx-live-dropdown";
    dropdown.setAttribute("data-open", "0");
    dropdown.innerHTML = `
      <div class="rawx-ld-head">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="rawx-ld-title">LIVE DOMAINS // NATIVE VIEWPORT</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#facc15;">FAST NATIVE STAGE</span>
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
              <button type="button" class="rawx-ld-item ${item.big ? "is-big" : ""}" data-live-url="${item.url}">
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
    document.body.appendChild(dropdown);

    const stage = document.createElement("div");
    stage.id = "rawx-live-native-stage";
    stage.setAttribute("data-open", "0");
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
          <a id="rawx-lns-ext" href="https://rawx.handsandhead.com/" target="_blank" rel="noopener" class="rawx-lns-pill" title="Open Direct Tab">↗ DIRECT</a>
          <button type="button" id="rawx-lns-close" class="rawx-lns-pill" title="Close (Esc)">✕</button>
        </div>
      </div>
      <div class="rawx-lns-frame-wrap" style="position:relative;">
        <iframe id="rawx-lns-iframe" title="Live Domain Native Viewport" referrerpolicy="no-referrer-when-downgrade"></iframe>
        <div id="rawx-lns-fallback" style="display:none;position:absolute;inset:0;background:#050507;color:#f4f4f5;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:24px;text-align:center;">
          <div style="font-family:'Syne',sans-serif;font-weight:900;font-size:1.5rem;color:#facc15;">EXTERNAL FRAME BLOCKED OR OFFLINE</div>
          <div id="rawx-lns-fb-url" style="font-family:'JetBrains Mono',monospace;font-size:0.78rem;color:#fda4af;"></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <a id="rawx-lns-fb-open" href="#" target="_blank" rel="noopener" class="rawx-lns-back">OPEN DIRECT ↗</a>
            <button type="button" id="rawx-lns-fb-back" class="rawx-lns-pill">← BACK</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(stage);

    const trigger = document.getElementById("rawx-live-trigger");
    const iframe = document.getElementById("rawx-lns-iframe");
    const select = document.getElementById("rawx-lns-select");
    const extLink = document.getElementById("rawx-lns-ext");
    const statusEl = document.getElementById("rawx-lns-status");
    const fallback = document.getElementById("rawx-lns-fallback");
    const fbUrl = document.getElementById("rawx-lns-fb-url");
    const fbOpen = document.getElementById("rawx-lns-fb-open");
    let loadWatchdog = null;

    function setDropdown(open) {
      dropdown.setAttribute("data-open", open ? "1" : "0");
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    }

    function showFallback(url) {
      if (fallback) fallback.style.display = "flex";
      if (fbUrl) fbUrl.textContent = url;
      if (fbOpen) fbOpen.setAttribute("href", url);
      if (statusEl) statusEl.textContent = "FRAME BLOCKED — USE DIRECT";
    }

    function openInNativeWindow(url) {
      setDropdown(false);
      if (loadWatchdog) clearTimeout(loadWatchdog);
      if (fallback) fallback.style.display = "none";
      if (select) select.value = url;
      if (extLink) extLink.setAttribute("href", url);
      if (statusEl) statusEl.textContent = "LOADING...";
      stage.setAttribute("data-open", "1");

      if (iframe) {
        iframe.src = url;
        loadWatchdog = setTimeout(() => {
          try {
            // If same-origin and blank/errored, show quick fallback
            if (iframe.contentDocument && iframe.contentDocument.body && iframe.contentDocument.body.innerHTML.trim() === "") {
              showFallback(url);
            } else if (statusEl) {
              statusEl.textContent = "LIVE";
            }
          } catch (err) {
            // Cross-origin frame loaded or restricted; mark ready
            if (statusEl) statusEl.textContent = "EXTERNAL STAGE";
          }
        }, 4500);
      }
    }

    function closeNativeWindow() {
      if (loadWatchdog) clearTimeout(loadWatchdog);
      stage.setAttribute("data-open", "0");
      if (fallback) fallback.style.display = "none";
      if (iframe) iframe.src = "about:blank";
    }

    if (iframe) {
      iframe.addEventListener("load", () => {
        if (loadWatchdog) clearTimeout(loadWatchdog);
        if (statusEl && iframe.src && iframe.src !== "about:blank") {
          statusEl.textContent = "LIVE";
        }
      });
    }

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDropdown(dropdown.getAttribute("data-open") !== "1");
    });

    document.getElementById("rawx-ld-close").addEventListener("click", () => setDropdown(false));

    dropdown.querySelectorAll("[data-live-url]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetUrl = btn.getAttribute("data-live-url");
        if (targetUrl) openInNativeWindow(targetUrl);
      });
    });

    document.getElementById("rawx-lns-back").addEventListener("click", closeNativeWindow);
    document.getElementById("rawx-lns-fb-back").addEventListener("click", closeNativeWindow);
    document.getElementById("rawx-lns-close").addEventListener("click", closeNativeWindow);
    document.getElementById("rawx-lns-reload").addEventListener("click", () => {
      if (select) openInNativeWindow(select.value);
    });
    select.addEventListener("change", () => openInNativeWindow(select.value));

    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target) && !navWrap.contains(e.target)) {
        setDropdown(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setDropdown(false);
        if (stage.getAttribute("data-open") === "1") closeNativeWindow();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountLivePortal, { once: true });
  } else {
    mountLivePortal();
  }
})();
