(function () {
  if (window.__RAWX_LEFT_MENU_AND_PRO_SB__) return;
  window.__RAWX_LEFT_MENU_AND_PRO_SB__ = true;

  const PANELS = [
    { num: "01", title: "MAIN HUB",          sub: "ZERO-DEVIATION ROOT",     cat: "PANELS",  url: "/",                      step: 1   },
    { num: "02", title: "ALL STORIES HUB",   sub: "16 UNIFIED CHAPTERS",     cat: "STORIES", url: "/stories-hub.html",      step: 30  },
    { num: "03", title: "SINGLE STORY",      sub: "DUAL-PANE THEATER",       cat: "STORIES", url: "/single-story.html",     step: 200 },
    { num: "04", title: "ORTHODOX RAW",      sub: "অর্থোডক্স র · ऑर्थोडॉक्स रॉ", cat: "STORIES", url: "/orthodox-raw.html",     step: 57  },
    { num: "05", title: "CURVES & CRACKS",   sub: "ACTIVEWEAR · TRILINGUAL", cat: "STORIES", url: "/activewear-curves.html",step: 137 },
    { num: "06", title: "THONGS & GARTER",   sub: "টেনশন স্ট্র্যাপ · HARDWARE",cat: "STORIES", url: "/thongs-garter.html",    step: 89  },
    { num: "07", title: "MICRO GLUTES EYES", sub: "RAWx SKIN · 6 ACTS",      cat: "STORIES", url: "/micro-glutes-eyes.html",step: 241 },
    { num: "08", title: "CURVES & THONGS",   sub: "SOUTH ASIAN CAST",        cat: "STORIES", url: "/curves-thongs.html",    step: 113 },
    { num: "09", title: "LEATHER BAGS",      sub: "2.4MM HIDE · 316L STEEL", cat: "WINGS",   url: "/leather-bags.html",     step: 311 },
    { num: "10", title: "SLIDER CINEMA",     sub: "5 KINETIC RAILS",         cat: "CINEMA",  url: "/slider-cinema.html",    step: 17  },
    { num: "11", title: "HIDE & 316L VAULT", sub: "15 HARDWARE STYLES",      cat: "WINGS",   url: "/hardware-vault.html",   step: 73  },
    { num: "12", title: "QUIET",             sub: "সংযত অবয়ব · STILLNESS",  cat: "STORIES", url: "/story-quiet.html",      step: 151 },
    { num: "13", title: "REEL STRIP",        sub: "VERTICAL FILMSTRIP",      cat: "CINEMA",  url: "/reel-strip.html",       step: 181 },
    { num: "14", title: "LOOKBOOK SPLIT",    sub: "DUAL EDITORIAL",          cat: "CINEMA",  url: "/lookbook-split.html",   step: 211 },
    { num: "15", title: "BENTO MATRIX",      sub: "MULTI-SPAN GRID",         cat: "CINEMA",  url: "/bento-matrix.html",     step: 251 },
    { num: "16", title: "STORE BUILDER",     sub: "SECTION & CMS OS",        cat: "PANELS",  url: "/store-builder.html",    step: 281 },
    { num: "17", title: "PRESET VAULT",      sub: "SELLABLE JSON PACKS",     cat: "PANELS",  url: "/preset-vault.html",     step: 307 },
    { num: "18", title: "SNAPSHOT VAULT",    sub: "VERSION DIFF & RESTORE",  cat: "PANELS",  url: "/snapshot-vault.html",   step: 19  }
  ];

  let videos = [];
  let cursor = 0;
  let activeSbCat = "ALL";
  let selectedSb = PANELS[1];
  let sbRate = 1;
  let sbAutoTimer = null;

  function pickVid(step) {
    if (!videos.length) return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
    cursor = (cursor + step + 19) % videos.length;
    return videos[cursor];
  }

  function buildLeftDrawerAndProStoryboard() {
    if (!document.body) return;

    // Clean any old conflicting overlays
    ["rawx-left-mega-drawer", "rawx-pro-sb-btn", "rawx-pro-sb-modal", "rawx-orbit-story-btn", "rawx-massive-story-panel"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });

    // 1. Build Left Mega Drawer with Dynamic Video Playback
    const drawer = document.createElement("aside");
    drawer.id = "rawx-left-mega-drawer";
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML = `
      <div class="rawx-lmd-head">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="rawx-lmd-title">RAWx // ALL PANELS &amp; WINGS</span>
          <button type="button" id="rawx-lmd-shuf" class="rawx-sb-pill" title="Shuffle Reels">↻</button>
        </div>
        <button type="button" id="rawx-lmd-close" class="rawx-sb-close" title="Close Menu">✕</button>
      </div>
      <div class="rawx-lmd-grid" id="rawx-lmd-grid"></div>
    `;
    document.body.appendChild(drawer);

    function renderLeftDrawer() {
      const grid = document.getElementById("rawx-lmd-grid");
      if (!grid) return;
      grid.innerHTML = PANELS.map((p) => `
        <a class="rawx-lmd-card" href="${p.url}" data-pstep="${p.step}" title="${p.title}">
          <video autoplay muted loop playsinline preload="metadata" src="${pickVid(p.step)}"></video>
          <div class="rawx-lmd-top"><span>${p.num} // ${p.cat}</span><span>↗</span></div>
          <div class="rawx-lmd-bot">
            <div class="rawx-lmd-name">${p.title}</div>
            <div class="rawx-lmd-sub">${p.sub}</div>
          </div>
        </a>
      `).join("");

      grid.querySelectorAll(".rawx-lmd-card").forEach((card) => {
        card.addEventListener("mouseenter", () => {
          const v = card.querySelector("video");
          const s = Number(card.getAttribute("data-pstep") || 30);
          if (v && videos.length > 1) {
            v.src = pickVid(s);
            v.play().catch(() => {});
          }
        });
      });
    }

    function setLeftDrawer(open) {
      if (open) {
        renderLeftDrawer();
        drawer.classList.add("is-open");
        drawer.style.setProperty("display", "flex", "important");
        drawer.setAttribute("aria-hidden", "false");
      } else {
        drawer.classList.remove("is-open");
        drawer.style.setProperty("display", "none", "important");
        drawer.setAttribute("aria-hidden", "true");
        // Sync top-left MENU button text back to = MENU if needed
        document.querySelectorAll("header button").forEach((b) => {
          if (/close/i.test((b.textContent || "").trim())) {
            b.textContent = "≡ MENU";
          }
        });
      }
    }

    document.getElementById("rawx-lmd-close").addEventListener("click", () => setLeftDrawer(false));
    document.getElementById("rawx-lmd-shuf").addEventListener("click", renderLeftDrawer);

    // Intercept top-left = MENU / CLOSE button clicks reliably
    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest("header button, #menu-toggle, [aria-label*='Menu']");
      if (!btn) return;
      const label = (btn.textContent || "").trim();
      if (/menu|close/i.test(label) && !btn.closest("#rawx-left-mega-drawer") && !btn.closest("#rawx-pro-sb-modal")) {
        const willOpen = drawer.getAttribute("aria-hidden") !== "false";
        setLeftDrawer(willOpen);
        btn.textContent = willOpen ? "✕ CLOSE" : "≡ MENU";
      }
    }, true);

    // 2. Build Pro Red Round Storyboard Button & Fullscreen Theater
    const sbModal = document.createElement("div");
    sbModal.id = "rawx-pro-sb-modal";
    sbModal.setAttribute("aria-hidden", "true");
    sbModal.innerHTML = `
      <div class="rawx-sb-topbar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="rawx-lmd-title">RAWx // PRO STORYBOARD</span>
          <button type="button" class="rawx-sb-pill is-active" data-sbcat="ALL">ALL (18)</button>
          <button type="button" class="rawx-sb-pill" data-sbcat="STORIES">STORIES</button>
          <button type="button" class="rawx-sb-pill" data-sbcat="CINEMA">CINEMA</button>
          <button type="button" class="rawx-sb-pill" data-sbcat="WINGS">WINGS</button>
          <button type="button" class="rawx-sb-pill" data-sbcat="PANELS">PANELS</button>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <button type="button" id="rawx-sb-auto" class="rawx-sb-pill">▶ AUTO</button>
          <button type="button" id="rawx-sb-speed" class="rawx-sb-pill">1.0×</button>
          <button type="button" id="rawx-sb-shuf" class="rawx-sb-pill" title="Shuffle">↻</button>
          <button type="button" id="rawx-sb-push" class="rawx-sb-pill" title="Send to Builder">⚡</button>
          <button type="button" id="rawx-sb-close" class="rawx-sb-close" title="Close (Esc)">✕</button>
        </div>
      </div>

      <div class="rawx-sb-stage">
        <div class="rawx-sb-monitor">
          <div class="rawx-sb-monitor-grid">
            <div class="rawx-sb-mon-cell is-hero"><video id="rawx-sb-v1" autoplay muted loop playsinline preload="metadata"></video></div>
            <div class="rawx-sb-mon-cell"><video id="rawx-sb-v2" autoplay muted loop playsinline preload="metadata"></video></div>
            <div class="rawx-sb-mon-cell"><video id="rawx-sb-v3" autoplay muted loop playsinline preload="metadata"></video></div>
          </div>
          <div class="rawx-sb-mon-top">
            <span style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;font-weight:800;color:#facc15;" id="rawx-sb-code">02 // STORIES</span>
            <a href="/stories-hub.html" id="rawx-sb-launch" class="rawx-sb-pill is-active">OPEN STAGE ↗</a>
          </div>
          <div class="rawx-sb-mon-bot">
            <div class="rawx-sb-mon-title" id="rawx-sb-title">ALL STORIES HUB</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:#fda4af;margin-top:4px;" id="rawx-sb-sub">16 UNIFIED CHAPTERS</div>
          </div>
        </div>

        <div class="rawx-sb-frames" id="rawx-sb-frames"></div>
      </div>
    `;

    const sbBtn = document.createElement("button");
    sbBtn.id = "rawx-pro-sb-btn";
    sbBtn.type = "button";
    sbBtn.title = "Pro Storyboard (M)";
    sbBtn.setAttribute("aria-label", "Pro Storyboard");
    sbBtn.innerHTML = `<span class="rawx-sb-ico">◈</span>`;

    document.body.appendChild(sbModal);
    document.body.appendChild(sbBtn);

    function syncStoryboard(item) {
      selectedSb = item;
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

      sbModal.querySelectorAll(".rawx-sb-frame").forEach((el) => {
        el.classList.toggle("is-active", el.getAttribute("data-sbnum") === item.num);
      });
    }

    function renderFrames() {
      const host = document.getElementById("rawx-sb-frames");
      if (!host) return;
      const list = activeSbCat === "ALL" ? PANELS : PANELS.filter((x) => x.cat === activeSbCat);
      host.innerHTML = list.map((p) => `
        <a class="rawx-sb-frame ${selectedSb.num === p.num ? "is-active" : ""}" href="${p.url}" data-sbnum="${p.num}" title="${p.title}">
          <video autoplay muted loop playsinline preload="metadata" src="${pickVid(p.step)}"></video>
          <div class="rawx-sb-frame-top" style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.64rem;font-weight:800;color:#facc15;">
            <span>${p.num}</span><span>↗</span>
          </div>
          <div class="rawx-sb-frame-bot">
            <div style="font-family:'Syne',sans-serif;font-weight:900;font-size:1.02rem;line-height:1.06;">${p.title}</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.58rem;color:#fda4af;margin-top:2px;">${p.sub}</div>
          </div>
        </a>
      `).join("");

      host.querySelectorAll(".rawx-sb-frame").forEach((f) => {
        f.addEventListener("mouseenter", () => {
          const found = PANELS.find((x) => x.num === f.getAttribute("data-sbnum"));
          if (found) syncStoryboard(found);
        });
      });

      if (list[0]) syncStoryboard(list[0]);
    }

    function setStoryboard(open) {
      if (open) {
        setLeftDrawer(false);
        renderFrames();
        sbModal.classList.add("is-open");
        sbModal.style.setProperty("display", "flex", "important");
        sbModal.setAttribute("aria-hidden", "false");
        sbBtn.querySelector(".rawx-sb-ico").textContent = "✕";
      } else {
        if (sbAutoTimer) { clearInterval(sbAutoTimer); sbAutoTimer = null; }
        const autoBtn = document.getElementById("rawx-sb-auto");
        if (autoBtn) { autoBtn.classList.remove("is-active"); autoBtn.textContent = "▶ AUTO"; }
        sbModal.classList.remove("is-open");
        sbModal.style.setProperty("display", "none", "important");
        sbModal.setAttribute("aria-hidden", "true");
        sbBtn.querySelector(".rawx-sb-ico").textContent = "◈";
      }
    }

    sbBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setStoryboard(sbModal.getAttribute("aria-hidden") !== "false");
    });

    document.getElementById("rawx-sb-close").addEventListener("click", () => setStoryboard(false));

    sbModal.querySelectorAll("[data-sbcat]").forEach((tab) => {
      tab.addEventListener("click", () => {
        sbModal.querySelectorAll("[data-sbcat]").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        activeSbCat = tab.getAttribute("data-sbcat") || "ALL";
        renderFrames();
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
          const list = activeSbCat === "ALL" ? PANELS : PANELS.filter((x) => x.cat === activeSbCat);
          const idx = list.findIndex((x) => x.num === selectedSb.num);
          syncStoryboard(list[(idx + 1) % list.length]);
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

    document.getElementById("rawx-sb-shuf").addEventListener("click", () => syncStoryboard(selectedSb));

    document.getElementById("rawx-sb-push").addEventListener("click", () => {
      const schema = {
        engine: "RAWx-Section-OS",
        story: selectedSb.title,
        currency: "USD",
        sections: [
          { id: "sb-1", type: "hero",    title: "RAWx // " + selectedSb.title, step: selectedSb.step },
          { id: "sb-2", type: "theater", title: selectedSb.sub + " // REEL",    step: selectedSb.step + 200 }
        ]
      };
      try { localStorage.setItem("rawx_active_schema_v1", JSON.stringify(schema)); } catch (err) {}
      window.location.href = "/store-builder.html";
    });

    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "Escape") {
        setLeftDrawer(false);
        setStoryboard(false);
      }
      if (e.key === "m" || e.key === "M") {
        setStoryboard(sbModal.getAttribute("aria-hidden") !== "false");
      }
    });
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => { if (d && Array.isArray(d.videos)) videos = d.videos; })
    .catch(() => {})
    .finally(() => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", buildLeftDrawerAndProStoryboard, { once: true });
      } else {
        buildLeftDrawerAndProStoryboard();
      }
    });
})();
