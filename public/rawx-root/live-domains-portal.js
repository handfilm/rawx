(function () {
  if (window.__RAWX_LIVE_EXTERNAL_DOMAINS__) return;
  window.__RAWX_LIVE_EXTERNAL_DOMAINS__ = true;

  // ===========================================================================
  // EXTERNAL LIVE DOMAINS ONLY — SORTED BY PAGE SCALE (BIG FLAGSHIP PAGES FIRST)
  // Edit URLs anytime right here; all play inside native window with ← BACK bar
  // ===========================================================================
  const LIVE_DOMAINS = [
    // 1. FLAGSHIP BIG PLATFORMS (SORTED LARGEST FIRST)
    { group: "FLAGSHIP PLATFORMS", label: "HANDS & HEAD",      tag: "MAIN",   big: true,  url: "https://handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "RAWx MASSIVE HUB",  tag: "CORE",   big: true,  url: "https://rawx.handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "HUB PORTAL",        tag: "HUB",    big: true,  url: "https://hub.handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "LINGERIE ATELIER",  tag: "FLAG",   big: true,  url: "https://lingerie.handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "B2B EXPORT ENGINE", tag: "B2B",    big: true,  url: "https://b2b.handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "ADMIN SAAS OS",     tag: "ADMIN",  big: true,  url: "https://admin.handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "SHOP D2C",          tag: "STORE",  big: false, url: "https://shop.handsandhead.com" },
    { group: "FLAGSHIP PLATFORMS", label: "ARUTEMIKA LEATHER", tag: "EXPORT", big: false, url: "https://arutemika.com" },

    // 2. RAWx PRODUCT WING DOMAINS
    { group: "RAWx PRODUCT WINGS", label: "HARNESS SYSTEMS",   tag: "WING",   big: true,  url: "https://harness.handsandhead.com" },
    { group: "RAWx PRODUCT WINGS", label: "LEATHER MONOLITH",  tag: "HIDE",   big: true,  url: "https://leather.handsandhead.com" },
    { group: "RAWx PRODUCT WINGS", label: "JACKET ATELIER",    tag: "CRAFT",  big: false, url: "https://jacket.handsandhead.com" },
    { group: "RAWx PRODUCT WINGS", label: "HIDE & 316L",       tag: "STEEL",  big: false, url: "https://bracelets.handsandhead.com" },

    // 3. AI CINEMA, STORYBOARD & EDTECH DOMAINS
    { group: "AI & SUITE DOMAINS", label: "STORYBOARD SUITE",  tag: "CINEMA", big: true,  url: "https://storyboard.handsandhead.com" },
    { group: "AI & SUITE DOMAINS", label: "CUE ENGINE",        tag: "AI",     big: false, url: "https://cue.handsandhead.com" },
    { group: "AI & SUITE DOMAINS", label: "GAPCUT NLE",        tag: "EDIT",   big: false, url: "https://gapcut.handsandhead.com" },
    { group: "AI & SUITE DOMAINS", label: "GAPSHOT STUDIO",    tag: "SHOT",   big: false, url: "https://gapshot.handsandhead.com" },
    { group: "AI & SUITE DOMAINS", label: "BLOOM EDTECH",      tag: "HIYA",   big: false, url: "https://hiya.handsandhead.com" },
    { group: "AI & SUITE DOMAINS", label: "HR EXPORT PORTAL",  tag: "GLOBAL", big: false, url: "https://hr.handsandhead.com" },
    { group: "AI & SUITE DOMAINS", label: "BOT GATEWAY",       tag: "AUTO",   big: false, url: "https://bot.handsandhead.com" }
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
      <button type="button" id="rawx-live-trigger" aria-expanded="false" title="External Live Domains (Native Window)">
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
      navWrap.style.position = "fixed";
      navWrap.style.top = "14px";
      navWrap.style.right = "84px";
      navWrap.style.zIndex = "2147483640";
      document.body.appendChild(navWrap);
    }

    const dropdown = document.createElement("div");
    dropdown.id = "rawx-live-dropdown";
    dropdown.setAttribute("data-open", "0");

    const groups = {};
    LIVE_DOMAINS.forEach((d) => {
      if (!groups[d.group]) groups[d.group] = [];
      groups[d.group].push(d);
    });

    dropdown.innerHTML = `
      <div class="rawx-ld-head">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="rawx-ld-title">LIVE EXTERNAL DOMAINS // NATIVE VIEWPORT</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#facc15;">SORTED BY SCALE</span>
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
          <select id="rawx-lns-select" class="rawx-lns-select" aria-label="Switch Live External Domain">
            ${LIVE_DOMAINS.map((d) => `<option value="${d.url}">${d.label} — ${d.url.replace(/^https?:\/\//, "")}</option>`).join("")}
          </select>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" id="rawx-lns-reload" class="rawx-lns-pill" title="Reload Domain">↻</button>
          <a id="rawx-lns-ext" href="https://lingerie.handsandhead.com" target="_blank" rel="noopener" class="rawx-lns-pill" title="Open Direct Tab">↗ DIRECT</a>
          <button type="button" id="rawx-lns-close" class="rawx-lns-pill" title="Close (Esc)">✕</button>
        </div>
      </div>
      <div class="rawx-lns-frame-wrap">
        <iframe id="rawx-lns-iframe" title="Live External Domain Viewport" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    `;
    document.body.appendChild(stage);

    const trigger = document.getElementById("rawx-live-trigger");
    const iframe = document.getElementById("rawx-lns-iframe");
    const select = document.getElementById("rawx-lns-select");
    const extLink = document.getElementById("rawx-lns-ext");

    function setDropdown(open) {
      dropdown.setAttribute("data-open", open ? "1" : "0");
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    }

    function openInNativeWindow(url) {
      setDropdown(false);
      if (select) select.value = url;
      if (extLink) extLink.setAttribute("href", url);
      if (iframe) iframe.src = url;
      stage.setAttribute("data-open", "1");
    }

    function closeNativeWindow() {
      stage.setAttribute("data-open", "0");
      if (iframe) iframe.src = "about:blank";
    }

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = dropdown.getAttribute("data-open") === "1";
      setDropdown(!isOpen);
    });

    document.getElementById("rawx-ld-close").addEventListener("click", () => setDropdown(false));

    dropdown.querySelectorAll("[data-live-url]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetUrl = btn.getAttribute("data-live-url");
        if (targetUrl) openInNativeWindow(targetUrl);
      });
    });

    document.getElementById("rawx-lns-back").addEventListener("click", closeNativeWindow);
    document.getElementById("rawx-lns-close").addEventListener("click", closeNativeWindow);
    document.getElementById("rawx-lns-reload").addEventListener("click", () => {
      if (iframe && select) iframe.src = select.value;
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
