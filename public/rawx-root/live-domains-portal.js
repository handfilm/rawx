(function () {
  if (window.__RAWX_LIVE_DOMAINS_PORTAL__) return;
  window.__RAWX_LIVE_DOMAINS_PORTAL__ = true;

  // ===========================================================================
  // SINGLE EDITABLE REPO & DOMAIN DIRECTORY (EDIT HERE ANYTIME ON DEMAND)
  // ===========================================================================
  const LIVE_DOMAINS = [
    // GROUP 1: CORE HANDS & HEAD ECOSYSTEM
    { group: "CORE ECOSYSTEM", label: "HANDS & HEAD",     tag: "ROOT",    url: "https://handsandhead.com" },
    { group: "CORE ECOSYSTEM", label: "ADMIN OS",         tag: "SAAS",    url: "https://admin.handsandhead.com" },
    { group: "CORE ECOSYSTEM", label: "B2B EXPORT HUB",   tag: "B2B",     url: "https://b2b.handsandhead.com" },
    { group: "CORE ECOSYSTEM", label: "SHOP D2C",         tag: "STORE",   url: "https://shop.handsandhead.com" },
    { group: "CORE ECOSYSTEM", label: "ARUTEMIKA LEATHER",tag: "EXPORT",  url: "https://arutemika.com" },
    { group: "CORE ECOSYSTEM", label: "BOT GATEWAY",      tag: "AUTO",    url: "https://bot.handsandhead.com" },

    // GROUP 2: RAWx WINGS & INDIVIDUAL REPOS
    { group: "RAWx REPOS",     label: "RAWx MASSIVE HUB", tag: "APP",     url: "https://rawx.handsandhead.com" },
    { group: "RAWx REPOS",     label: "LINGERIE ATELIER", tag: "REPO",    url: "https://rawx.handsandhead.com/rawx-lingerie-main/" },
    { group: "RAWx REPOS",     label: "ALL STORIES HUB",  tag: "STORY",   url: "https://rawx.handsandhead.com/stories-hub.html" },
    { group: "RAWx REPOS",     label: "HARNESS & 316L",   tag: "WING",    url: "https://rawx.handsandhead.com/hardware-vault.html" },
    { group: "RAWx REPOS",     label: "LEATHER BAGS",     tag: "HIDE",    url: "https://rawx.handsandhead.com/leather-bags.html" },
    { group: "RAWx REPOS",     label: "SLIDER CINEMA",    tag: "MOTION",  url: "https://rawx.handsandhead.com/slider-cinema.html" },

    // GROUP 3: HANDFILM, STORYBOARD & EDTECH PORTALS
    { group: "AI & PLATFORMS", label: "STORYBOARD SUITE", tag: "CINEMA",  url: "https://storyboard.handsandhead.com" },
    { group: "AI & PLATFORMS", label: "BLOOM EDTECH",     tag: "EDTECH",  url: "https://hiya.handsandhead.com" },
    { group: "AI & PLATFORMS", label: "HR EXPORT PORTAL", tag: "GLOBAL",  url: "https://hr.handsandhead.com" },
    { group: "AI & PLATFORMS", label: "STORE BUILDER OS", tag: "CMS",     url: "https://rawx.handsandhead.com/store-builder.html" },
    { group: "AI & PLATFORMS", label: "PAGES DIRECTORY",  tag: "INDEX",   url: "https://rawx.handsandhead.com/pages-index.html" }
  ];

  function mountLivePortal() {
    if (!document.body) return;

    // Clean any previous instances
    ["rawx-live-nav-wrap", "rawx-live-dropdown", "rawx-live-native-stage"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });

    // 1. Insert LIVE ▾ Button into Top Header Bar
    const header = document.querySelector("header") || document.querySelector("nav");
    const navWrap = document.createElement("div");
    navWrap.id = "rawx-live-nav-wrap";
    navWrap.className = "rawx-live-nav-wrap";
    navWrap.innerHTML = `
      <button type="button" id="rawx-live-trigger" aria-expanded="false" title="Live Domains & Individual Repos">
        <span class="rawx-live-dot"></span>
        <span>LIVE</span>
        <span>▾</span>
      </button>
    `;

    if (header) {
      // Place right next to ARCHITECT / ECO SYSTEM / WINGS pill group if present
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

    // 2. Build Massive LIVE Dropdown Panel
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
          <span class="rawx-ld-title">RAWx // LIVE DOMAINS &amp; REPOS</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:#facc15;">NATIVE WINDOW + BACK</span>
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
              <button type="button" class="rawx-ld-item" data-live-url="${item.url}" data-live-label="${item.label}">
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

    // 3. Build In-App Native Window Stage with Prominent ← BACK Button
    const stage = document.createElement("div");
    stage.id = "rawx-live-native-stage";
    stage.setAttribute("data-open", "0");
    stage.innerHTML = `
      <div class="rawx-lns-bar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" id="rawx-lns-back" class="rawx-lns-back" title="Return to RAWx Stage">← BACK</button>
          <select id="rawx-lns-select" class="rawx-lns-select" aria-label="Switch Live Domain">
            ${LIVE_DOMAINS.map((d) => `<option value="${d.url}">${d.label} (${d.url.replace(/^https?:\/\//, "")})</option>`).join("")}
          </select>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" id="rawx-lns-reload" class="rawx-lns-pill" title="Reload Domain">↻</button>
          <a id="rawx-lns-ext" href="https://handsandhead.com" target="_blank" rel="noopener" class="rawx-lns-pill" title="Open Direct Tab if X-Frame Blocked">↗ DIRECT</a>
          <button type="button" id="rawx-lns-close" class="rawx-lns-pill" title="Close (Esc)">✕</button>
        </div>
      </div>
      <div class="rawx-lns-frame-wrap">
        <iframe id="rawx-lns-iframe" title="Live Domain Native Viewport" referrerpolicy="no-referrer-when-downgrade"></iframe>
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
