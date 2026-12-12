(function () {
  if (window.__RAWX_SEPARATED_MENU_AND_STORY_CATALOG__) return;
  window.__RAWX_SEPARATED_MENU_AND_STORY_CATALOG__ = true;

  // 1. MAIN MENU PAGES ONLY (WINGS · ECO SYSTEM · ARCHITECT — NO STORIES)
  const MAIN_MENU_SECTIONS = [
    {
      pillar: "WINGS",
      code: "01 // ATELIER WINGS",
      items: [
        { num: "W1", title: "LINGERIE ATELIER",     sub: "INTIMATE ARCHITECTURE",     url: "/rawx-lingerie-main/", step: 1   },
        { num: "W2", title: "HARNESS SYSTEMS",      sub: "316L HARDWARE STRAPS",      url: "/hardware-vault.html",   step: 73  },
        { num: "W3", title: "LEATHER BAGS WING",    sub: "2.4MM FULL-GRAIN HIDE",     url: "/leather-bags.html",     step: 311 },
        { num: "W4", title: "HIDE & 316L BRACELETS",sub: "15 MODULAR STYLES",         url: "/hardware-vault.html",   step: 137 },
        { num: "W5", title: "CLEAN STAGE",          sub: "MINIMAL WING SHOWCASE",     url: "/rawx-clean.html",       step: 89  }
      ]
    },
    {
      pillar: "ECO SYSTEM",
      code: "02 // PLATFORM PORTALS",
      items: [
        { num: "E1", title: "HANDS & HEAD HOME",    sub: "CORPORATE ROOT HUB",        url: "/",                      step: 1   },
        { num: "E2", title: "STORE & SECTION OS",   sub: "LIVE CUSTOMIZER BUILDER",   url: "/store-builder.html",    step: 251 },
        { num: "E3", title: "PRESET VAULT",         sub: "SELLABLE JSON PACKS",       url: "/preset-vault.html",     step: 281 },
        { num: "E4", title: "SNAPSHOT VAULT",       sub: "VERSION DIFF & RESTORE",    url: "/snapshot-vault.html",   step: 307 },
        { num: "E5", title: "PAGES DIRECTORY",      sub: "ALL 125+ SYSTEM ROUTES",    url: "/pages-index.html",      step: 19  }
      ]
    },
    {
      pillar: "ARCHITECT",
      code: "03 // RAKIB HIMON",
      items: [
        { num: "A1", title: "ARCHITECT MONOGRAPH",  sub: "25+ YRS RMG & LEATHER",     url: "/",                      step: 30  },
        { num: "A2", title: "THEME MATRIX",         sub: "MULTI-THEME ENGINE",        url: "/theme-matrix.html",     step: 113 },
        { num: "A3", title: "BENTO MATRIX",         sub: "ARCHITECTURAL GRID",        url: "/bento-matrix.html",     step: 211 },
        { num: "A4", title: "LOOKBOOK SPLIT",       sub: "EDITORIAL MONOGRAPH",       url: "/lookbook-split.html",   step: 181 },
        { num: "A5", title: "REEL STRIP",           sub: "VERTICAL FILM ENGINE",      url: "/reel-strip.html",       step: 151 }
      ]
    }
  ];

  // 2. SUPER-CATALOGED STORIES ONLY (FOR BOTTOM RED ROUND BUTTON & NUMBER SLIDER)
  const STORY_CATALOG = [
    { num: "01", title: "ALL STORIES HUB",   sub: "16 UNIFIED CHAPTERS",      cat: "MASTER ARCHIVE",     url: "/stories-hub.html",      step: 1   },
    { num: "02", title: "SINGLE STORY",      sub: "DUAL-PANE THEATER",        cat: "MASTER ARCHIVE",     url: "/single-story.html",     step: 200 },
    { num: "03", title: "ORTHODOX RAW",      sub: "অর্থোডক্স র · ऑर्थोडॉक्स रॉ", cat: "TRILINGUAL EDITION", url: "/orthodox-raw.html",     step: 57  },
    { num: "04", title: "CURVES & CRACKS",   sub: "কার্ভস · कर्व्स एंड क्रैक्स", cat: "TRILINGUAL EDITION", url: "/activewear-curves.html",step: 137 },
    { num: "05", title: "THONGS & GARTER",   sub: "টেনশন · टेंशन स्ट्रैप",     cat: "TRILINGUAL EDITION", url: "/thongs-garter.html",    step: 89  },
    { num: "06", title: "QUIET",             sub: "সংযত অবয়ব · STILLNESS",   cat: "TRILINGUAL EDITION", url: "/story-quiet.html",      step: 151 },
    { num: "07", title: "MICRO GLUTES EYES", sub: "RAWx SKIN · 6 ACTS",       cat: "SKIN & SILHOUETTE",  url: "/micro-glutes-eyes.html",step: 241 },
    { num: "08", title: "CURVES & THONGS",   sub: "SOUTH ASIAN CAST",         cat: "SKIN & SILHOUETTE",  url: "/curves-thongs.html",    step: 113 },
    { num: "09", title: "SLIDER CINEMA",     sub: "5 KINETIC RAILS",          cat: "MOTION & CINEMA",    url: "/slider-cinema.html",    step: 17  },
    { num: "10", title: "REEL STRIP",        sub: "VERTICAL FILMSTRIP",       cat: "MOTION & CINEMA",    url: "/reel-strip.html",       step: 181 },
    { num: "11", title: "LOOKBOOK SPLIT",    sub: "DUAL EDITORIAL",           cat: "MOTION & CINEMA",    url: "/lookbook-split.html",   step: 211 },
    { num: "12", title: "BENTO MATRIX",      sub: "MULTI-SPAN GRID",          cat: "MOTION & CINEMA",    url: "/bento-matrix.html",     step: 251 },
    { num: "13", title: "LEATHER MONOLITH",  sub: "2.4MM HIDE STORY",         cat: "ATELIER STORIES",    url: "/leather-bags.html",     step: 311 },
    { num: "14", title: "HIDE & 316L STORY", sub: "15 HARDWARE ACTS",         cat: "ATELIER STORIES",    url: "/hardware-vault.html",   step: 73  }
  ];

  let videos = [];
  let cursor = 0;
  let activeSbCat = "ALL";
  let selectedStory = STORY_CATALOG[0];
  let sbRate = 1;
  let sbAutoTimer = null;

  function pickVid(step) {
    if (!videos.length) return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
    cursor = (cursor + step + 19) % videos.length;
    return videos[cursor];
  }

  function mountAll() {
    if (!document.body) return;

    ["rawx-left-mega-drawer", "rawx-pro-sb-btn", "rawx-pro-sb-modal", "rawx-num-story-dock"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });

    const path = window.location.pathname || "/";

    // =========================================================================
    // A. LEFT MAIN MENU DRAWER (WINGS · ECO SYSTEM · ARCHITECT — NO STORIES)
    // =========================================================================
    const drawer = document.createElement("aside");
    drawer.id = "rawx-left-mega-drawer";
    drawer.setAttribute("data-open", "0");
    drawer.innerHTML = `
      <div class="rawx-lmd-bar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="rawx-lmd-brand">RAWx // NAVIGATION</span>
          <button type="button" id="rawx-lmd-shuf" class="rawx-lmd-pill" title="Shuffle Wing Reels">↻</button>
        </div>
        <button type="button" id="rawx-lmd-close" class="rawx-lmd-close" title="Close Menu">✕</button>
      </div>
      <div class="rawx-lmd-columns" id="rawx-lmd-columns"></div>
    `;
    document.body.appendChild(drawer);

    function renderMainMenu() {
      const cols = document.getElementById("rawx-lmd-columns");
      if (!cols) return;
      cols.innerHTML = MAIN_MENU_SECTIONS.map((sec) => `
        <div class="rawx-lmd-col">
          <div class="rawx-lmd-col-head"><span>${sec.pillar}</span><span>${sec.code}</span></div>
          ${sec.items.map((item) => `
            <a class="rawx-lmd-card" href="${item.url}" data-mstep="${item.step}" title="${item.title}">
              <video autoplay muted loop playsinline preload="metadata" src="${pickVid(item.step)}"></video>
              <div class="rawx-lmd-top"><span>${item.num}</span><span>↗</span></div>
              <div class="rawx-lmd-bot">
                <div class="rawx-lmd-name">${item.title}</div>
                <div class="rawx-lmd-sub">${item.sub}</div>
              </div>
            </a>
          `).join("")}
        </div>
      `).join("");

      cols.querySelectorAll(".rawx-lmd-card").forEach((card) => {
        card.addEventListener("mouseenter", () => {
          const v = card.querySelector("video");
          const s = Number(card.getAttribute("data-mstep") || 30);
          if (v && videos.length > 1) {
            v.src = pickVid(s);
            v.play().catch(() => {});
          }
        });
      });
    }

    function findTopLeftMenuBtn() {
      const btns = Array.from(document.querySelectorAll("header button, #menu-toggle"));
      return btns.find((b) => !b.closest("#rawx-left-mega-drawer") && /menu|close/i.test((b.textContent || "").trim()));
    }

    function setLeftDrawer(open) {
      const topBtn = findTopLeftMenuBtn();
      if (open) {
        renderMainMenu();
        drawer.setAttribute("data-open", "1");
        if (topBtn && !/close/i.test(topBtn.textContent || "")) topBtn.textContent = "✕ CLOSE";
      } else {
        drawer.setAttribute("data-open", "0");
        if (topBtn && /close/i.test(topBtn.textContent || "")) topBtn.textContent = "≡ MENU";
      }
    }

    document.getElementById("rawx-lmd-shuf").addEventListener("click", renderMainMenu);
    document.getElementById("rawx-lmd-close").addEventListener("click", () => setLeftDrawer(false));

    const topBtn = findTopLeftMenuBtn();
    if (topBtn) {
      topBtn.addEventListener("click", () => {
        setTimeout(() => {
          const isCloseLabel = /close/i.test((topBtn.textContent || "").trim());
          const currentlyOpen = drawer.getAttribute("data-open") === "1";
          if (isCloseLabel !== currentlyOpen) setLeftDrawer(isCloseLabel);
        }, 20);
      });
      const mo = new MutationObserver(() => {
        const isCloseLabel = /close/i.test((topBtn.textContent || "").trim());
        const currentlyOpen = drawer.getAttribute("data-open") === "1";
        if (isCloseLabel && !currentlyOpen) setLeftDrawer(true);
        if (!isCloseLabel && currentlyOpen) setLeftDrawer(false);
      });
      mo.observe(topBtn, { childList: true, characterData: true, subtree: true });
      if (/close/i.test((topBtn.textContent || "").trim())) setLeftDrawer(true);
    }

    // =========================================================================
    // B. FIXED BOTTOM STORY NUMBER SLIDER (WITH ‹ AND › ARROWS)
    // =========================================================================
    const dock = document.createElement("nav");
    dock.id = "rawx-num-story-dock";
    dock.setAttribute("aria-label", "Story Number Slider");
    dock.innerHTML = `
      <button type="button" class="rawx-slider-arrow" id="rawx-sl-prev" title="Scroll Stories Left" aria-label="Scroll Left">‹</button>
      <div class="rawx-slider-track" id="rawx-slider-track">
        ${STORY_CATALOG.map((s) => `
          <a href="${s.url}" class="rawx-num-pill ${path === s.url ? "is-active" : ""}" title="${s.num} · ${s.title}" aria-label="${s.title}">${s.num}</a>
        `).join("")}
      </div>
      <button type="button" class="rawx-slider-arrow" id="rawx-sl-next" title="Scroll Stories Right" aria-label="Scroll Right">›</button>
    `;
    document.body.appendChild(dock);

    const track = document.getElementById("rawx-slider-track");
    const activePill = track ? track.querySelector(".is-active") : null;
    if (activePill && track) {
      track.scrollLeft = Math.max(0, activePill.offsetLeft - track.clientWidth / 2 + 14);
    }
    document.getElementById("rawx-sl-prev").addEventListener("click", () => {
      if (track) track.scrollBy({ left: -160, behavior: "smooth" });
    });
    document.getElementById("rawx-sl-next").addEventListener("click", () => {
      if (track) track.scrollBy({ left: 160, behavior: "smooth" });
    });

    // =========================================================================
    // C. SUPER-CATALOGED STORY PANEL (OPENED BY BOTTOM-RIGHT RED ROUND BUTTON)
    // =========================================================================
    const sbModal = document.createElement("div");
    sbModal.id = "rawx-pro-sb-modal";
    sbModal.setAttribute("data-open", "0");
    sbModal.innerHTML = `
      <div class="rawx-lmd-bar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="rawx-lmd-brand">RAWx // STORY CATALOG</span>
          <button type="button" class="rawx-lmd-pill is-active" data-sbcat="ALL">ALL (${STORY_CATALOG.length})</button>
          <button type="button" class="rawx-lmd-pill" data-sbcat="TRILINGUAL EDITION">EN · BN · HI</button>
          <button type="button" class="rawx-lmd-pill" data-sbcat="SKIN & SILHOUETTE">SKIN &amp; CURVES</button>
          <button type="button" class="rawx-lmd-pill" data-sbcat="MOTION & CINEMA">CINEMA</button>
          <button type="button" class="rawx-lmd-pill" data-sbcat="ATELIER STORIES">ATELIER</button>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <button type="button" id="rawx-sb-auto" class="rawx-lmd-pill">▶ AUTO</button>
          <button type="button" id="rawx-sb-speed" class="rawx-lmd-pill">1.0×</button>
          <button type="button" id="rawx-sb-shuf" class="rawx-lmd-pill" title="Shuffle Reels">↻</button>
          <button type="button" id="rawx-sb-push" class="rawx-lmd-pill" title="Push Story to Builder">⚡</button>
          <button type="button" id="rawx-sb-close" class="rawx-lmd-close" title="Close (Esc)">✕</button>
        </div>
      </div>

      <div class="rawx-sb-split">
        <div class="rawx-lmd-hero-vid" style="min-height:360px;">
          <div style="position:absolute;inset:0;display:grid;grid-template-columns:1.6fr 0.8fr;grid-template-rows:1fr 1fr;gap:3px;background:#050507;">
            <div style="grid-row:1 / span 2;overflow:hidden;"><video id="rawx-sb-v1" autoplay muted loop playsinline preload="metadata" style="position:static;width:100%;height:100%;object-fit:cover;opacity:0.92;"></video></div>
            <div style="overflow:hidden;"><video id="rawx-sb-v2" autoplay muted loop playsinline preload="metadata" style="position:static;width:100%;height:100%;object-fit:cover;opacity:0.86;"></video></div>
            <div style="overflow:hidden;"><video id="rawx-sb-v3" autoplay muted loop playsinline preload="metadata" style="position:static;width:100%;height:100%;object-fit:cover;opacity:0.86;"></video></div>
          </div>
          <div style="position:relative;z-index:3;display:flex;justify-content:space-between;align-items:center;">
            <span style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;font-weight:800;color:#facc15;" id="rawx-sb-code">01 // MASTER ARCHIVE</span>
            <a href="/stories-hub.html" id="rawx-sb-launch" class="rawx-lmd-pill is-active">OPEN STORY ↗</a>
          </div>
          <div style="position:relative;z-index:3;">
            <div style="font-family:'Syne',sans-serif;font-weight:900;font-size:clamp(1.6rem,2.8vw,2.4rem);line-height:0.98;color:#ffffff;" id="rawx-sb-title">ALL STORIES HUB</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:#fda4af;margin-top:4px;" id="rawx-sb-sub">16 UNIFIED CHAPTERS</div>
          </div>
        </div>

        <div class="rawx-sb-catalog-groups" id="rawx-sb-catalog-groups"></div>
      </div>
    `;

    const sbBtn = document.createElement("button");
    sbBtn.id = "rawx-pro-sb-btn";
    sbBtn.type = "button";
    sbBtn.title = "Stories Catalog (M)";
    sbBtn.setAttribute("aria-label", "Stories Catalog");
    sbBtn.innerHTML = `<span class="rawx-sb-ico">◈</span>`;

    document.body.appendChild(sbModal);
    document.body.appendChild(sbBtn);

    function syncStoryTheater(item) {
      selectedStory = item;
      const code = document.getElementById("rawx-sb-code");
      const title = document.getElementById("rawx-sb-title");
      const sub = document.getElementById("rawx-sb-sub");
      const launch = document.getElementById("rawx-sb-launch");
      if (code) code.textContent = `${item.num} // ${item.cat}`;
      if (title) title.textContent = item.title;
      if (sub) sub.textContent = item.sub;
      if (launch) launch.setAttribute("href", item.url);

      [item.step, item.step + 200, item.step + 30].forEach((st, idx) => {
        const v = document.getElementById(`rawx-sb-v${idx + 1}`);
        if (v) {
          v.src = pickVid(st);
          v.playbackRate = sbRate;
          v.play().catch(() => {});
        }
      });
    }

    function renderStoryCatalog() {
      const host = document.getElementById("rawx-sb-catalog-groups");
      if (!host) return;

      const filtered = activeSbCat === "ALL"
        ? STORY_CATALOG
        : STORY_CATALOG.filter((x) => x.cat === activeSbCat);

      // Group stories by catalog category
      const groups = {};
      filtered.forEach((s) => {
        if (!groups[s.cat]) groups[s.cat] = [];
        groups[s.cat].push(s);
      });

      host.innerHTML = Object.keys(groups).map((catName) => `
        <div class="rawx-sb-cat-section">
          <div class="rawx-sb-cat-title">
            <span>${catName}</span>
            <span>${groups[catName].length} STORIES</span>
          </div>
          <div class="rawx-sb-cat-grid">
            ${groups[catName].map((s) => `
              <a class="rawx-lmd-card" href="${s.url}" data-sbnum="${s.num}" title="${s.title}">
                <video autoplay muted loop playsinline preload="metadata" src="${pickVid(s.step)}"></video>
                <div class="rawx-lmd-top"><span>${s.num}</span><span>↗</span></div>
                <div class="rawx-lmd-bot">
                  <div class="rawx-lmd-name">${s.title}</div>
                  <div class="rawx-lmd-sub">${s.sub}</div>
                </div>
              </a>
            `).join("")}
          </div>
        </div>
      `).join("");

      host.querySelectorAll(".rawx-lmd-card").forEach((card) => {
        card.addEventListener("mouseenter", () => {
          const found = STORY_CATALOG.find((x) => x.num === card.getAttribute("data-sbnum"));
          if (found) syncStoryTheater(found);
        });
      });

      if (filtered[0]) syncStoryTheater(filtered[0]);
    }

    function setStoryPanel(open) {
      if (open) {
        setLeftDrawer(false);
        renderStoryCatalog();
        sbModal.setAttribute("data-open", "1");
        sbBtn.querySelector(".rawx-sb-ico").textContent = "✕";
      } else {
        if (sbAutoTimer) { clearInterval(sbAutoTimer); sbAutoTimer = null; }
        const autoBtn = document.getElementById("rawx-sb-auto");
        if (autoBtn) { autoBtn.classList.remove("is-active"); autoBtn.textContent = "▶ AUTO"; }
        sbModal.setAttribute("data-open", "0");
        sbBtn.querySelector(".rawx-sb-ico").textContent = "◈";
      }
    }

    sbBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setStoryPanel(sbModal.getAttribute("data-open") !== "1");
    });

    document.getElementById("rawx-sb-close").addEventListener("click", () => setStoryPanel(false));

    sbModal.querySelectorAll("[data-sbcat]").forEach((tab) => {
      tab.addEventListener("click", () => {
        sbModal.querySelectorAll("[data-sbcat]").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        activeSbCat = tab.getAttribute("data-sbcat") || "ALL";
        renderStoryCatalog();
      });
    });

    document.getElementById("rawx-sb-auto").addEventListener("click", (e) => {
      if (sbAutoTimer) {
        clearInterval(sbAutoTimer);
        sbAutoTimer = null;
        e.currentTarget.classList.remove("is-active");
        e.currentTarget.textContent = "▶ AUTO";
      } else {
        e.currentTarget.classList.add("is-active");
        e.currentTarget.textContent = "⏸ LIVE";
        sbAutoTimer = setInterval(() => {
          const list = activeSbCat === "ALL" ? STORY_CATALOG : STORY_CATALOG.filter((x) => x.cat === activeSbCat);
          const idx = list.findIndex((x) => x.num === selectedStory.num);
          syncStoryTheater(list[(idx + 1) % list.length]);
        }, 3600);
      }
    });

    document.getElementById("rawx-sb-speed").addEventListener("click", (e) => {
      const rates = [1, 0.5, 1.5];
      sbRate = rates[(rates.indexOf(sbRate) + 1) % rates.length];
      e.currentTarget.textContent = sbRate.toFixed(1) + "×";
      [1, 2, 3].forEach((n) => {
        const v = document.getElementById(`rawx-sb-v${n}`);
        if (v) v.playbackRate = sbRate;
      });
    });

    document.getElementById("rawx-sb-shuf").addEventListener("click", () => syncStoryTheater(selectedStory));

    document.getElementById("rawx-sb-push").addEventListener("click", () => {
      const schema = {
        engine: "RAWx-Section-OS",
        story: selectedStory.title,
        currency: "USD",
        sections: [
          { id: "sb-1", type: "hero",    title: "RAWx // " + selectedStory.title, step: selectedStory.step },
          { id: "sb-2", type: "theater", title: selectedStory.sub + " // REEL",    step: selectedStory.step + 200 }
        ]
      };
      try { localStorage.setItem("rawx_active_schema_v1", JSON.stringify(schema)); } catch (err) {}
      window.location.href = "/store-builder.html";
    });

    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "Escape") {
        setLeftDrawer(false);
        setStoryPanel(false);
      }
      if (e.key === "m" || e.key === "M") {
        setStoryPanel(sbModal.getAttribute("data-open") !== "1");
      }
    });
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => { if (d && Array.isArray(d.videos)) videos = d.videos; })
    .catch(() => {})
    .finally(() => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountAll, { once: true });
      } else {
        mountAll();
      }
    });
})();
