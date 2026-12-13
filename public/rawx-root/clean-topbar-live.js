(function () {
  if (window.__RAWX_CLEAN_TOPBAR_LIVE__) return;
  window.__RAWX_CLEAN_TOPBAR_LIVE__ = true;

  const LIVE_TARGETS = [
    { label: "HANDS & HEAD", tag: "MAIN", url: "https://handsandhead.com" },
    { label: "RAWx", tag: "CORE", url: "https://rawx.handsandhead.com" },
    { label: "LINGERIE", tag: "WING", url: "https://lingerie.handsandhead.com" },
    { label: "HUB", tag: "HUB", url: "https://hub.handsandhead.com" },
    { label: "ADMIN OS", tag: "ADMIN", url: "https://admin.handsandhead.com" },
    { label: "B2B EXPORT", tag: "B2B", url: "https://b2b.handsandhead.com" },
    { label: "SHOP", tag: "STORE", url: "https://shop.handsandhead.com" },
    { label: "ARUTEMIKA", tag: "EXPORT", url: "https://arutemika.com" },
    { label: "STORYBOARD", tag: "CINEMA", url: "https://storyboard.handsandhead.com" },
    { label: "HARNESS", tag: "WING", url: "https://harness.handsandhead.com" },
    { label: "LEATHER", tag: "WING", url: "https://leather.handsandhead.com" },
    { label: "JACKET", tag: "WING", url: "https://jacket.handsandhead.com" },
    { label: "BRACELETS", tag: "WING", url: "https://bracelets.handsandhead.com" },
    { label: "BLOOM EDTECH", tag: "HIYA", url: "https://hiya.handsandhead.com" },
    { label: "HR EXPORT", tag: "GLOBAL", url: "https://hr.handsandhead.com" },
    { label: "BOT GATEWAY", tag: "AUTO", url: "https://bot.handsandhead.com" }
  ];

  function ensureNodes() {
    if (!document.body) return;

    if (!document.getElementById("rawx-clean-dropdown-layer")) {
      const dd = document.createElement("div");
      dd.id = "rawx-clean-dropdown-layer";
      document.body.appendChild(dd);
    }

    if (!document.getElementById("rawx-clean-live-modal")) {
      const modal = document.createElement("div");
      modal.id = "rawx-clean-live-modal";
      modal.innerHTML = `
        <div class="rawx-clm-bar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" id="rawx-clm-back" class="rawx-clm-btn">← BACK</button>
            <span id="rawx-clm-title" style="font-family:'JetBrains Mono',monospace;font-size:0.74rem;color:#facc15;font-weight:800;"></span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <a id="rawx-clm-tab" href="#" target="_blank" rel="noopener" class="rawx-clm-link">OPEN IN TAB ↗</a>
            <button type="button" id="rawx-clm-close" class="rawx-clm-link">✕</button>
          </div>
        </div>
        <div class="rawx-clm-body">
          <iframe id="rawx-clm-frame" title="Live Domain Preview" referrerpolicy="no-referrer-when-downgrade"></iframe>
          <div id="rawx-clm-fallback">
            <div id="rawx-clm-fb-name" style="font-family:'Syne',sans-serif;font-weight:900;font-size:1.5rem;color:#facc15;"></div>
            <div id="rawx-clm-fb-url" style="font-family:'JetBrains Mono',monospace;font-size:0.78rem;color:#fda4af;"></div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <a id="rawx-clm-fb-open" href="#" target="_blank" rel="noopener" class="rawx-clm-btn">LAUNCH DOMAIN ↗</a>
              <button type="button" id="rawx-clm-fb-back" class="rawx-clm-link">← BACK</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
  }

  function openLiveModal(url, label) {
    ensureNodes();
    const dd = document.getElementById("rawx-clean-dropdown-layer");
    if (dd) dd.classList.remove("is-open");

    const modal = document.getElementById("rawx-clean-live-modal");
    const frame = document.getElementById("rawx-clm-frame");
    const fb = document.getElementById("rawx-clm-fallback");
    const title = document.getElementById("rawx-clm-title");
    const tabLink = document.getElementById("rawx-clm-tab");
    const fbName = document.getElementById("rawx-clm-fb-name");
    const fbUrl = document.getElementById("rawx-clm-fb-url");
    const fbOpen = document.getElementById("rawx-clm-fb-open");

    if (title) title.textContent = (label || "LIVE") + " // " + url.replace(/^https?:\/\//, "");
    if (tabLink) tabLink.href = url;
    if (fbName) fbName.textContent = label || "LIVE DOMAIN";
    if (fbUrl) fbUrl.textContent = url;
    if (fbOpen) fbOpen.href = url;
    if (fb) fb.style.display = "none";

    if (modal) modal.classList.add("is-open");
    if (frame) {
      frame.src = url;
      setTimeout(() => {
        try {
          const doc = frame.contentDocument;
          if (!doc || !doc.body || doc.body.innerHTML.trim() === "") {
            if (fb) fb.style.display = "flex";
          }
        } catch (e) {
          // Cross-origin frame loaded or blocked by header; keep direct launch ready if blank
        }
      }, 2200);
    }
  }

  function closeLiveModal() {
    const modal = document.getElementById("rawx-clean-live-modal");
    const frame = document.getElementById("rawx-clm-frame");
    if (modal) modal.classList.remove("is-open");
    if (frame) frame.src = "about:blank";
  }

  function toggleLiveDropdown(anchorEl) {
    ensureNodes();
    const dd = document.getElementById("rawx-clean-dropdown-layer");
    if (!dd) return;
    const willOpen = !dd.classList.contains("is-open");
    if (!willOpen) {
      dd.classList.remove("is-open");
      return;
    }
    dd.innerHTML = LIVE_TARGETS.map((t) => `
      <button type="button" class="rawx-cdd-item" data-clean-live-url="${t.url}" data-clean-live-label="${t.label}">
        <span>${t.label} <span style="opacity:0.65;">(${t.url.replace(/^https?:\/\//, "")})</span></span>
        <span>${t.tag}</span>
      </button>
    `).join("");
    if (anchorEl && anchorEl.getBoundingClientRect) {
      const r = anchorEl.getBoundingClientRect();
      dd.style.top = Math.round(r.bottom + 8) + "px";
      dd.style.left = Math.max(12, Math.min(window.innerWidth - 360, Math.round(r.left))) + "px";
    }
    dd.classList.add("is-open");
  }

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== "function") return;

    const liveTrigger = target.closest("#rawx-live-trigger");
    if (liveTrigger) {
      e.preventDefault();
      e.stopPropagation();
      toggleLiveDropdown(liveTrigger);
      return;
    }

    const itemBtn = target.closest("[data-clean-live-url]");
    if (itemBtn) {
      e.preventDefault();
      e.stopPropagation();
      openLiveModal(itemBtn.getAttribute("data-clean-live-url"), itemBtn.getAttribute("data-clean-live-label"));
      return;
    }

    if (target.closest("#rawx-clm-back, #rawx-clm-close, #rawx-clm-fb-back")) {
      e.preventDefault();
      e.stopPropagation();
      closeLiveModal();
      return;
    }

    const dd = document.getElementById("rawx-clean-dropdown-layer");
    if (dd && dd.classList.contains("is-open") && !dd.contains(target)) {
      dd.classList.remove("is-open");
    }
  }, true);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const dd = document.getElementById("rawx-clean-dropdown-layer");
      if (dd) dd.classList.remove("is-open");
      closeLiveModal();
    }
  }, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureNodes, { once: true });
  } else {
    ensureNodes();
  }
})();
