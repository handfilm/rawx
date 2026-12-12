(function () {
  if (window.__RAWX_LIVE_PORTAL_V18__) return;
  window.__RAWX_LIVE_PORTAL_V18__ = true;

  const LIVE_DOMAINS = [
    { group: "FLAGSHIP DOMAINS", label: "HANDS & HEAD",     tag: "MAIN",   big: true,  url: "https://handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "RAWx MASSIVE HUB", tag: "CORE",   big: true,  url: "https://rawx.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "LINGERIE DOMAIN",  tag: "BIG",    big: true,  url: "https://lingerie.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "HUB DOMAIN",       tag: "BIG",    big: true,  url: "https://hub.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "ADMIN SAAS OS",    tag: "ADMIN",  big: true,  url: "https://admin.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "B2B EXPORT HUB",   tag: "B2B",    big: true,  url: "https://b2b.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "SHOP D2C",         tag: "STORE",  big: false, url: "https://shop.handsandhead.com" },
    { group: "FLAGSHIP DOMAINS", label: "ARUTEMIKA",        tag: "EXPORT", big: false, url: "https://arutemika.com" },

    { group: "RAWx WINGS",       label: "HARNESS",          tag: "WING",   big: true,  url: "https://harness.handsandhead.com" },
    { group: "RAWx WINGS",       label: "LEATHER",          tag: "WING",   big: true,  url: "https://leather.handsandhead.com" },
    { group: "RAWx WINGS",       label: "JACKET",           tag: "WING",   big: true,  url: "https://jacket.handsandhead.com" },
    { group: "RAWx WINGS",       label: "BRACELETS",        tag: "WING",   big: true,  url: "https://bracelets.handsandhead.com" },

    { group: "AI & PLATFORMS",   label: "STORYBOARD",       tag: "CINEMA", big: true,  url: "https://storyboard.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "CUE",              tag: "AI",     big: false, url: "https://cue.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "GAPCUT",           tag: "AI",     big: false, url: "https://gapcut.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "GAPSHOT",          tag: "AI",     big: false, url: "https://gapshot.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "BLOOM EDTECH",     tag: "HIYA",   big: false, url: "https://hiya.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "HR EXPORT",        tag: "GLOBAL", big: false, url: "https://hr.handsandhead.com" },
    { group: "AI & PLATFORMS",   label: "BOT GATEWAY",      tag: "AUTO",   big: false, url: "https://bot.handsandhead.com" }
  ];

  function buildUI() {
    if (!document.body) return;

    Array.from(document.querySelectorAll("#rawx-live-nav-wrap, #rawx-live-dropdown, #rawx-live-native-stage")).forEach((el) => el.remove());

    const navWrap = document.createElement("div");
    navWrap.id = "rawx-live-nav-wrap";
    navWrap.className = "rawx-live-nav-wrap";
    navWrap.innerHTML = `
      <button type="button" id="rawx-live-trigger" aria-expanded="false">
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

    const groups = {};
    LIVE_DOMAINS.forEach((d) => {
      if (!groups[d.group]) groups[d.group] = [];
      groups[d.group].push(d);
    });

    const dropdown = document.createElement("div");
    dropdown.id = "rawx-live-dropdown";
    dropdown.innerHTML = `
      <div class="rawx-ld-head">
        <span class="rawx-ld-title">LIVE EXTERNAL DOMAINS // NATIVE VIEWPORT</span>
        <button type="button" id="rawx-ld-close" class="rawx-lns-pill">✕</button>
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
    document.body.appendChild(dropdown);

    const stage = document.createElement("div");
    stage.id = "rawx-live-native-stage";
    stage.innerHTML = `
      <div class="rawx-lns-bar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" id="rawx-lns-back" class="rawx-lns-back">← BACK</button>
          <select id="rawx-lns-select" class="rawx-lns-select" aria-label="Select Live Domain">
            ${LIVE_DOMAINS.map((d) => `<option value="${d.url}">${d.label} — ${d.url.replace(/^https?:\/\//, "")}</option>`).join("")}
          </select>
          <span id="rawx-lns-status" style="font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:#facc15;">READY</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <a id="rawx-lns-ext" href="https://lingerie.handsandhead.com" target="_blank" rel="noopener" class="rawx-lns-pill">↗ DIRECT</a>
          <button type="button" id="rawx-lns-close" class="rawx-lns-pill">✕</button>
        </div>
      </div>
      <div class="rawx-lns-frame-wrap">
        <iframe id="rawx-lns-iframe" title="Live Domain Native Viewport" referrerpolicy="no-referrer-when-downgrade"></iframe>
        <div id="rawx-lns-card" style="display:none;position:absolute;inset:0;background:#050507;color:#ffffff;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:24px;text-align:center;">
          <div id="rawx-lns-card-title" style="font-family:'Syne',sans-serif;font-weight:900;font-size:1.6rem;color:#facc15;"></div>
          <div id="rawx-lns-card-host" style="font-family:'JetBrains Mono',monospace;font-size:0.78rem;color:#fda4af;"></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <a id="rawx-lns-card-open" href="#" target="_blank" rel="noopener" class="rawx-lns-back">OPEN DIRECT ↗</a>
            <button type="button" id="rawx-lns-card-back" class="rawx-lns-pill">← BACK</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(stage);
  }

  function setDropdown(open) {
    const dd = document.getElementById("rawx-live-dropdown");
    const tr = document.getElementById("rawx-live-trigger");
    if (!dd) return;
    dd.classList.toggle("is-open", open);
    dd.style.setProperty("display", open ? "flex" : "none", "important");
    if (tr) tr.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function openStage(url, label) {
    setDropdown(false);
    const stage = document.getElementById("rawx-live-native-stage");
    const iframe = document.getElementById("rawx-lns-iframe");
    const select = document.getElementById("rawx-lns-select");
    const ext = document.getElementById("rawx-lns-ext");
    const status = document.getElementById("rawx-lns-status");
    const card = document.getElementById("rawx-lns-card");
    const cardTitle = document.getElementById("rawx-lns-card-title");
    const cardHost = document.getElementById("rawx-lns-card-host");
    const cardOpen = document.getElementById("rawx-lns-card-open");

    if (select) select.value = url;
    if (ext) ext.setAttribute("href", url);
    if (cardTitle) cardTitle.textContent = label || "LIVE DOMAIN";
    if (cardHost) cardHost.textContent = url;
    if (cardOpen) cardOpen.setAttribute("href", url);
    if (card) card.style.display = "none";
    if (status) status.textContent = "LOADING // " + url.replace(/^https?:\/\//, "");

    if (stage) {
      stage.classList.add("is-open");
      stage.style.setProperty("display", "flex", "important");
    }

    if (iframe) {
      iframe.src = url;
    }
  }

  function closeStage() {
    const stage = document.getElementById("rawx-live-native-stage");
    const iframe = document.getElementById("rawx-lns-iframe");
    if (stage) {
      stage.classList.remove("is-open");
      stage.style.setProperty("display", "none", "important");
    }
    if (iframe) iframe.src = "about:blank";
  }

  window.addEventListener("click", (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== "function") return;

    if (target.closest("#rawx-live-trigger")) {
      e.preventDefault();
      const dd = document.getElementById("rawx-live-dropdown");
      const open = !(dd && dd.classList.contains("is-open"));
      setDropdown(open);
      return;
    }

    const domainBtn = target.closest("[data-live-url]");
    if (domainBtn) {
      e.preventDefault();
      openStage(domainBtn.getAttribute("data-live-url"), domainBtn.getAttribute("data-live-label"));
      return;
    }

    if (target.closest("#rawx-ld-close")) {
      e.preventDefault();
      setDropdown(false);
      return;
    }

    if (target.closest("#rawx-lns-back, #rawx-lns-close, #rawx-lns-card-back")) {
      e.preventDefault();
      closeStage();
      return;
    }

    const dd = document.getElementById("rawx-live-dropdown");
    const nw = document.getElementById("rawx-live-nav-wrap");
    if (dd && dd.classList.contains("is-open") && !dd.contains(target) && (!nw || !nw.contains(target))) {
      setDropdown(false);
    }
  }, true);

  window.addEventListener("change", (e) => {
    if (e.target && e.target.id === "rawx-lns-select" && e.target.value) {
      openStage(e.target.value, e.target.options[e.target.selectedIndex].text);
    }
  }, true);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDropdown(false);
      closeStage();
    }
  }, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildUI, { once: true });
  } else {
    buildUI();
  }
})();
