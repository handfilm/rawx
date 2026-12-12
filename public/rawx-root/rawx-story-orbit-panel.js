(function () {
  if (window.__RAWX_STORY_ORBIT_MODULE__) return;
  window.__RAWX_STORY_ORBIT_MODULE__ = true;

  const ALL_STORIES = [
    { num: "01", title: "ALL STORIES HUB",   sub: "16 UNIFIED CHAPTERS",     cat: "STORIES",    url: "/stories-hub.html",      step: 1   },
    { num: "02", title: "SINGLE STORY",      sub: "DUAL-PANE THEATER",       cat: "STORIES",    url: "/single-story.html",     step: 200 },
    { num: "03", title: "ORTHODOX RAW",      sub: "অর্থোডক্স র · ऑर्थोडॉक्स रॉ", cat: "TRILINGUAL", url: "/orthodox-raw.html",     step: 30  },
    { num: "04", title: "CURVES & CRACKS",   sub: "কার্ভস · कर्व्स एंड क्रैक्स", cat: "TRILINGUAL", url: "/activewear-curves.html",step: 137 },
    { num: "05", title: "THONGS & GARTER",   sub: "টেনশন · टेंशन स्ट्रैप",     cat: "TRILINGUAL", url: "/thongs-garter.html",    step: 89  },
    { num: "06", title: "MICRO GLUTES EYES", sub: "RAWx SKIN · 6 ACTS",      cat: "STORIES",    url: "/micro-glutes-eyes.html",step: 241 },
    { num: "07", title: "CURVES & THONGS",   sub: "SOUTH ASIAN CAST",        cat: "STORIES",    url: "/curves-thongs.html",    step: 57  },
    { num: "08", title: "LEATHER BAGS",      sub: "2.4MM HIDE · 316L",       cat: "ATELIER",    url: "/leather-bags.html",     step: 311 },
    { num: "09", title: "SLIDER CINEMA",     sub: "5 KINETIC RAILS",         cat: "CINEMA",     url: "/slider-cinema.html",    step: 17  },
    { num: "10", title: "HIDE & 316L VAULT", sub: "15 HARDWARE STYLES",      cat: "ATELIER",    url: "/hardware-vault.html",   step: 73  },
    { num: "11", title: "QUIET",             sub: "সংযত অবয়ব · STILLNESS",  cat: "TRILINGUAL", url: "/story-quiet.html",      step: 113 },
    { num: "12", title: "REEL STRIP",        sub: "VERTICAL FILMSTRIP",      cat: "CINEMA",     url: "/reel-strip.html",       step: 151 },
    { num: "13", title: "LOOKBOOK SPLIT",    sub: "DUAL EDITORIAL",          cat: "CINEMA",     url: "/lookbook-split.html",   step: 181 },
    { num: "14", title: "BENTO MATRIX",      sub: "MULTI-SPAN GRID",         cat: "CINEMA",     url: "/bento-matrix.html",     step: 211 },
    { num: "15", title: "STORE BUILDER",     sub: "SECTION OS",              cat: "ATELIER",    url: "/store-builder.html",    step: 251 },
    { num: "16", title: "PRESET VAULT",      sub: "SELLABLE JSON",           cat: "ATELIER",    url: "/preset-vault.html",     step: 281 },
    { num: "17", title: "SNAPSHOT VAULT",    sub: "VERSION DIFF",            cat: "ATELIER",    url: "/snapshot-vault.html",   step: 307 },
    { num: "18", title: "MAIN HUB",          sub: "ROOT STAGE",              cat: "ATELIER",    url: "/",                      step: 1   }
  ];

  let videos = [];
  let cursor = 0;
  let activeCat = "ALL";
  let searchQuery = "";
  let selectedStory = ALL_STORIES[0];
  let playbackRate = 1;
  let autoCycleTimer = null;

  // 10-Second Auto-Hide State
  const AUTO_HIDE_MS = 10000;
  let remainingMs = AUTO_HIDE_MS;
  let hideTicker = null;
  let isHoveringPanel = false;

  function pickVid(step) {
    if (!videos.length) return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
    cursor = (cursor + step + 19) % videos.length;
    return videos[cursor];
  }

  function initOrbitStoryModule() {
    if (!document.body) return;

    // Remove any legacy broken triggers/overlays
    ["rawx-g-rot-btn", "rawx-rot-menu-btn", "rawx-g-mega-overlay", "rawx-orbit-story-btn", "rawx-massive-story-panel"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });

    const panel = document.createElement("div");
    panel.id = "rawx-massive-story-panel";
    panel.style.setProperty("display", "none", "important");
    panel.setAttribute("aria-hidden", "true");

    panel.innerHTML = `
      <div class="rawx-autohide-bar"><div class="rawx-autohide-fill" id="rawx-autohide-fill"></div></div>
      <div class="rawx-msp-header">
        <div class="rawx-msp-left">
          <span class="rawx-msp-brand">RAWx</span>
          <div class="rawx-msp-filters">
            <button type="button" class="rawx-msp-pill is-active" data-scat="ALL">ALL (18)</button>
            <button type="button" class="rawx-msp-pill" data-scat="STORIES">STORIES</button>
            <button type="button" class="rawx-msp-pill" data-scat="TRILINGUAL">EN·BN·HI</button>
            <button type="button" class="rawx-msp-pill" data-scat="CINEMA">CINEMA</button>
            <button type="button" class="rawx-msp-pill" data-scat="ATELIER">ATELIER</button>
          </div>
          <input type="search" id="rawx-msp-search" class="rawx-msp-search" placeholder="Filter stories..." aria-label="Filter stories" />
        </div>
        <div class="rawx-msp-controls">
          <button type="button" id="rawx-msp-auto" class="rawx-msp-pill" title="Auto-Cycle Stories">▶ AUTO</button>
          <button type="button" id="rawx-msp-speed" class="rawx-msp-pill" title="Reel Speed">1.0×</button>
          <button type="button" id="rawx-msp-shuf" class="rawx-msp-pill" title="Shuffle 3 Reels">↻</button>
          <button type="button" id="rawx-msp-build" class="rawx-msp-pill" title="Push to Builder">⚡</button>
          <span class="rawx-msp-timer-badge" id="rawx-msp-timer" title="Auto-hides after 10s idle">10S</span>
          <span class="rawx-msp-arch">ARCH // RAKIB HIMON</span>
          <button type="button" id="rawx-msp-close" class="rawx-msp-close" title="Close (Esc)" aria-label="Close">✕</button>
        </div>
      </div>

      <div class="rawx-msp-grid-wrap">
        <aside class="rawx-msp-theater">
          <div class="rawx-msp-reels">
            <div class="rawx-msp-reel-slot is-primary"><video id="rawx-msp-v1" autoplay muted loop playsinline preload="metadata"></video></div>
            <div class="rawx-msp-reel-slot"><video id="rawx-msp-v2" autoplay muted loop playsinline preload="metadata"></video></div>
            <div class="rawx-msp-reel-slot"><video id="rawx-msp-v3" autoplay muted loop playsinline preload="metadata"></video></div>
          </div>
          <div class="rawx-msp-th-top">
            <span class="rawx-msp-th-code" id="rawx-msp-code">01 // STORIES</span>
            <a href="/stories-hub.html" id="rawx-msp-open-link" class="rawx-msp-pill is-active" title="Open Full Story">OPEN ↗</a>
          </div>
          <div class="rawx-msp-th-bot">
            <div class="rawx-msp-th-title" id="rawx-msp-title">ALL STORIES HUB</div>
            <div class="rawx-msp-th-sub" id="rawx-msp-sub">16 UNIFIED CHAPTERS</div>
          </div>
        </aside>

        <div class="rawx-msp-cards" id="rawx-msp-cards"></div>
      </div>
    `;

    const btn = document.createElement("button");
    btn.id = "rawx-orbit-story-btn";
    btn.type = "button";
    btn.title = "Stories Panel (M)";
    btn.setAttribute("aria-label", "Stories Panel");
    btn.innerHTML = `<span class="rawx-orbit-glyph">◈</span>`;

    document.body.appendChild(panel);
    document.body.appendChild(btn);

    function resetAutoHideTimer() {
      remainingMs = AUTO_HIDE_MS;
      const fill = document.getElementById("rawx-autohide-fill");
      const badge = document.getElementById("rawx-msp-timer");
      if (fill) fill.style.width = "100%";
      if (badge) badge.textContent = "10S";
    }

    function stopTimers() {
      if (hideTicker) { clearInterval(hideTicker); hideTicker = null; }
      if (autoCycleTimer) { clearInterval(autoCycleTimer); autoCycleTimer = null; }
      const autoBtn = document.getElementById("rawx-msp-auto");
      if (autoBtn) {
        autoBtn.classList.remove("is-active");
        autoBtn.textContent = "▶ AUTO";
      }
    }

    function startAutoHideCountdown() {
      if (hideTicker) clearInterval(hideTicker);
      resetAutoHideTimer();
      hideTicker = setInterval(() => {
        if (isHoveringPanel || autoCycleTimer) return; // Pause 10s countdown while user hovers or Auto-Play is active
        remainingMs -= 200;
        const pct = Math.max(0, (remainingMs / AUTO_HIDE_MS) * 100);
        const fill = document.getElementById("rawx-autohide-fill");
        const badge = document.getElementById("rawx-msp-timer");
        if (fill) fill.style.width = pct + "%";
        if (badge) badge.textContent = Math.ceil(remainingMs / 1000) + "S";
        if (remainingMs <= 0) {
          closePanel();
        }
      }, 200);
    }

    function selectStory(item) {
      selectedStory = item;
      const code = document.getElementById("rawx-msp-code");
      const title = document.getElementById("rawx-msp-title");
      const sub = document.getElementById("rawx-msp-sub");
      const link = document.getElementById("rawx-msp-open-link");

      if (code) code.textContent = `${item.num} // ${item.cat}`;
      if (title) title.textContent = item.title;
      if (sub) sub.textContent = item.sub;
      if (link) link.setAttribute("href", item.url);

      const steps = [item.step, item.step + 200, item.step + 30];
      ["rawx-msp-v1", "rawx-msp-v2", "rawx-msp-v3"].forEach((vidId, i) => {
        const v = document.getElementById(vidId);
        if (v) {
          v.src = pickVid(steps[i]);
          v.playbackRate = playbackRate;
          v.play().catch(() => {});
        }
      });

      panel.querySelectorAll(".rawx-msp-card").forEach((c) => {
        c.classList.toggle("is-selected", c.getAttribute("data-snum") === item.num);
      });
    }

    function getFilteredStories() {
      return ALL_STORIES.filter((s) => {
        const catMatch = activeCat === "ALL" || s.cat === activeCat;
        const q = searchQuery.trim().toLowerCase();
        const textMatch = !q || s.title.toLowerCase().includes(q) || s.sub.toLowerCase().includes(q) || s.num.includes(q);
        return catMatch && textMatch;
      });
    }

    function renderGrid() {
      const host = document.getElementById("rawx-msp-cards");
      if (!host) return;
      const list = getFilteredStories();

      host.innerHTML = list.map((s) => `
        <a class="rawx-msp-card ${selectedStory && selectedStory.num === s.num ? "is-selected" : ""}" href="${s.url}" data-snum="${s.num}" title="${s.title}">
          <video autoplay muted loop playsinline preload="metadata" src="${pickVid(s.step)}"></video>
          <div class="rawx-msp-card-top"><span>${s.num}</span><span>↗</span></div>
          <div class="rawx-msp-card-bot">
            <div class="rawx-msp-card-title">${s.title}</div>
            <div class="rawx-msp-card-sub">${s.sub}</div>
          </div>
        </a>
      `).join("");

      host.querySelectorAll(".rawx-msp-card").forEach((card) => {
        card.addEventListener("mouseenter", () => {
          resetAutoHideTimer();
          const found = ALL_STORIES.find((x) => x.num === card.getAttribute("data-snum"));
          if (found) selectStory(found);
        });

        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(700px) rotateX(${(-y * 8).toFixed(1)}deg) rotateY(${(x * 10).toFixed(1)}deg) translateY(-3px)`;
        });

        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      });

      if (list[0]) selectStory(list[0]);
    }

    function openPanel() {
      renderGrid();
      panel.style.setProperty("display", "flex", "important");
      panel.setAttribute("aria-hidden", "false");
      btn.classList.add("is-open");
      btn.querySelector(".rawx-orbit-glyph").textContent = "✕";
      startAutoHideCountdown();
    }

    function closePanel() {
      stopTimers();
      panel.style.setProperty("display", "none", "important");
      panel.setAttribute("aria-hidden", "true");
      btn.classList.remove("is-open");
      btn.querySelector(".rawx-orbit-glyph").textContent = "◈";
    }

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = panel.getAttribute("aria-hidden") === "false";
      if (isOpen) closePanel();
      else openPanel();
    });

    document.getElementById("rawx-msp-close").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      closePanel();
    });

    panel.addEventListener("mouseenter", () => {
      isHoveringPanel = true;
      const badge = document.getElementById("rawx-msp-timer");
      if (badge) badge.textContent = "HOLD";
    });

    panel.addEventListener("mouseleave", () => {
      isHoveringPanel = false;
      resetAutoHideTimer();
    });

    panel.addEventListener("mousemove", resetAutoHideTimer);
    panel.addEventListener("click", resetAutoHideTimer);

    panel.querySelectorAll("[data-scat]").forEach((tab) => {
      tab.addEventListener("click", () => {
        panel.querySelectorAll("[data-scat]").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        activeCat = tab.getAttribute("data-scat") || "ALL";
        renderGrid();
        resetAutoHideTimer();
      });
    });

    document.getElementById("rawx-msp-search").addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      renderGrid();
      resetAutoHideTimer();
    });

    document.getElementById("rawx-msp-auto").addEventListener("click", (e) => {
      if (autoCycleTimer) {
        clearInterval(autoCycleTimer);
        autoCycleTimer = null;
        e.currentTarget.classList.remove("is-active");
        e.currentTarget.textContent = "▶ AUTO";
        resetAutoHideTimer();
      } else {
        e.currentTarget.classList.add("is-active");
        e.currentTarget.textContent = "⏸ LIVE";
        autoCycleTimer = setInterval(() => {
          const list = getFilteredStories();
          if (!list.length) return;
          const idx = list.findIndex((x) => x.num === selectedStory.num);
          selectStory(list[(idx + 1) % list.length]);
        }, 3800);
      }
    });

    document.getElementById("rawx-msp-speed").addEventListener("click", (e) => {
      const speeds = [1, 0.5, 1.5];
      playbackRate = speeds[(speeds.indexOf(playbackRate) + 1) % speeds.length];
      e.currentTarget.textContent = playbackRate.toFixed(1) + "×";
      ["rawx-msp-v1", "rawx-msp-v2", "rawx-msp-v3"].forEach((id) => {
        const v = document.getElementById(id);
        if (v) v.playbackRate = playbackRate;
      });
      resetAutoHideTimer();
    });

    document.getElementById("rawx-msp-shuf").addEventListener("click", () => {
      if (selectedStory) selectStory(selectedStory);
      resetAutoHideTimer();
    });

    document.getElementById("rawx-msp-build").addEventListener("click", () => {
      const schema = {
        engine: "RAWx-Section-OS",
        story: selectedStory ? selectedStory.title : "ALL STORIES",
        currency: "USD",
        sections: [
          { id: "msp-1", type: "hero",    title: "RAWx // " + (selectedStory ? selectedStory.title : "STORY"), step: selectedStory ? selectedStory.step : 1 },
          { id: "msp-2", type: "theater", title: (selectedStory ? selectedStory.sub : "CINEMA") + " // REEL",  step: (selectedStory ? selectedStory.step : 1) + 200 }
        ]
      };
      try { localStorage.setItem("rawx_active_schema_v1", JSON.stringify(schema)); } catch (err) {}
      window.location.href = "/store-builder.html";
    });

    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "Escape" && panel.getAttribute("aria-hidden") === "false") {
        closePanel();
      }
      if (e.key === "m" || e.key === "M") {
        if (panel.getAttribute("aria-hidden") === "false") closePanel();
        else openPanel();
      }
    });
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => { if (d && Array.isArray(d.videos)) videos = d.videos; })
    .catch(() => {})
    .finally(() => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initOrbitStoryModule, { once: true });
      } else {
        initOrbitStoryModule();
      }
    });
})();
