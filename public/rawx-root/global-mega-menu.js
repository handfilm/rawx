(function () {
  if (window.__RAWX_SURPRISE_STORY_DIRECTOR__) return;
  window.__RAWX_SURPRISE_STORY_DIRECTOR__ = true;

  const ROUTES = [
    { num: "01", label: "ALL STORIES HUB",   sub: "16 CHAPTERS",            cat: "STORIES", url: "/stories-hub.html",      step: 1   },
    { num: "02", label: "SINGLE STORY",      sub: "FOCUSED THEATER",        cat: "STORIES", url: "/single-story.html",     step: 200 },
    { num: "03", label: "ORTHODOX RAW",      sub: "EN · BN · HI",           cat: "STORIES", url: "/orthodox-raw.html",     step: 30  },
    { num: "04", label: "CURVES & CRACKS",   sub: "ACTIVEWEAR · TRILINGUAL",cat: "STORIES", url: "/activewear-curves.html",step: 137 },
    { num: "05", label: "THONGS & GARTER",   sub: "STORY-IN-STORY",         cat: "STORIES", url: "/thongs-garter.html",    step: 89  },
    { num: "06", label: "MICRO GLUTES EYES", sub: "RAWx SKIN",              cat: "STORIES", url: "/micro-glutes-eyes.html",step: 241 },
    { num: "07", label: "CURVES & THONGS",   sub: "SOUTH ASIAN CAST",       cat: "STORIES", url: "/curves-thongs.html",    step: 57  },
    { num: "08", label: "LEATHER BAGS",      sub: "2.4MM HIDE · 316L",      cat: "ATELIER", url: "/leather-bags.html",     step: 311 },
    { num: "09", label: "SLIDER CINEMA",     sub: "5 KINETIC RAILS",        cat: "CINEMA",  url: "/slider-cinema.html",    step: 17  },
    { num: "10", label: "HIDE & 316L VAULT", sub: "15 HARDWARE STYLES",     cat: "ATELIER", url: "/hardware-vault.html",   step: 73  },
    { num: "11", label: "QUIET",             sub: "INNER STILLNESS",        cat: "STORIES", url: "/story-quiet.html",      step: 113 },
    { num: "12", label: "REEL STRIP",        sub: "VERTICAL THEATER",       cat: "CINEMA",  url: "/reel-strip.html",       step: 151 },
    { num: "13", label: "LOOKBOOK SPLIT",    sub: "DUAL EDITORIAL",         cat: "CINEMA",  url: "/lookbook-split.html",   step: 181 },
    { num: "14", label: "BENTO MATRIX",      sub: "MULTI-SPAN GRID",        cat: "CINEMA",  url: "/bento-matrix.html",     step: 211 },
    { num: "15", label: "STORE BUILDER",     sub: "COMMERCE OS",            cat: "ATELIER", url: "/store-builder.html",    step: 251 },
    { num: "16", label: "PRESET VAULT",      sub: "SELLABLE JSON",          cat: "ATELIER", url: "/preset-vault.html",     step: 281 },
    { num: "17", label: "SNAPSHOT VAULT",    sub: "VERSION DIFF",           cat: "ATELIER", url: "/snapshot-vault.html",   step: 307 },
    { num: "18", label: "MAIN HUB",          sub: "ROOT STAGE",             cat: "ATELIER", url: "/",                      step: 1   }
  ];

  let videos = [];
  let cursor = 0;
  let activeCat = "ALL";
  let selectedItem = ROUTES[0];
  let playbackRate = 1;
  let autoTimer = null;
  let progressTimer = null;
  let progressVal = 0;

  function pickVid(step) {
    if (!videos.length) return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
    cursor = (cursor + step + 19) % videos.length;
    return videos[cursor];
  }

  function mountDirectorPanel() {
    if (!document.body) return;

    const oldOverlay = document.getElementById("rawx-g-mega-overlay");
    if (oldOverlay) oldOverlay.remove();
    const oldBtn = document.getElementById("rawx-g-rot-btn");
    if (oldBtn) oldBtn.remove();

    const overlay = document.createElement("div");
    overlay.id = "rawx-g-mega-overlay";
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML = `
      <div class="rawx-mega-topbar">
        <div class="rawx-mega-brand-grp">
          <span class="rawx-mega-logo">RAWx</span>
          <div class="rawx-mega-tabs">
            <button type="button" class="rawx-mega-pill is-active" data-mcat="ALL">ALL</button>
            <button type="button" class="rawx-mega-pill" data-mcat="STORIES">STORIES</button>
            <button type="button" class="rawx-mega-pill" data-mcat="CINEMA">CINEMA</button>
            <button type="button" class="rawx-mega-pill" data-mcat="ATELIER">ATELIER</button>
          </div>
          <div class="rawx-mega-director-tools">
            <button type="button" id="rawx-dir-autoplay" class="rawx-mega-pill" title="Auto-Story Director">▶ AUTO</button>
            <button type="button" id="rawx-dir-speed" class="rawx-mega-pill" title="Playback Speed">1.0×</button>
            <button type="button" id="rawx-dir-shuf" class="rawx-mega-pill" title="Shuffle 3 Reels">↻</button>
            <button type="button" id="rawx-dir-build" class="rawx-mega-pill" title="Push Story to Builder">⚡</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="rawx-mega-arch">ARCH // RAKIB HIMON</span>
          <button type="button" id="rawx-mega-close-btn" class="rawx-mega-close" title="Close (Esc)" aria-label="Close">✕</button>
        </div>
      </div>

      <div class="rawx-mega-body">
        <aside class="rawx-theater-box">
          <div class="rawx-theater-reels">
            <div class="rawx-theater-slot is-main"><video id="rawx-th-v1" autoplay muted loop playsinline preload="metadata"></video></div>
            <div class="rawx-theater-slot"><video id="rawx-th-v2" autoplay muted loop playsinline preload="metadata"></video></div>
            <div class="rawx-theater-slot"><video id="rawx-th-v3" autoplay muted loop playsinline preload="metadata"></video></div>
          </div>

          <div class="rawx-theater-hud-top">
            <span class="rawx-theater-code" id="rawx-th-code">01 // STORIES</span>
            <a href="/stories-hub.html" id="rawx-th-launch" class="rawx-mega-pill is-active" title="Open Full Stage">↗</a>
          </div>

          <div class="rawx-theater-hud-bot">
            <div class="rawx-theater-title" id="rawx-th-title">ALL STORIES HUB</div>
            <div class="rawx-theater-sub" id="rawx-th-sub">16 CHAPTERS</div>
            <div class="rawx-theater-progress"><div class="rawx-theater-progress-fill" id="rawx-th-prog"></div></div>
          </div>
        </aside>

        <div class="rawx-mega-cards" id="rawx-mega-cards"></div>
      </div>
    `;

    const trigger = document.createElement("button");
    trigger.id = "rawx-g-rot-btn";
    trigger.type = "button";
    trigger.title = "Story Director Panel (M)";
    trigger.setAttribute("aria-label", "Story Director Panel");
    trigger.innerHTML = `<span class="rawx-g-rot-glyph">◈</span>`;

    document.body.appendChild(overlay);
    document.body.appendChild(trigger);

    function syncTheater(item) {
      selectedItem = item;
      const codeEl = document.getElementById("rawx-th-code");
      const titleEl = document.getElementById("rawx-th-title");
      const subEl = document.getElementById("rawx-th-sub");
      const launchEl = document.getElementById("rawx-th-launch");

      if (codeEl) codeEl.textContent = `${item.num} // ${item.cat}`;
      if (titleEl) titleEl.textContent = item.label;
      if (subEl) subEl.textContent = item.sub;
      if (launchEl) launchEl.setAttribute("href", item.url);

      const offsets = [item.step, item.step + 200, item.step + 30];
      ["rawx-th-v1", "rawx-th-v2", "rawx-th-v3"].forEach((vidId, i) => {
        const v = document.getElementById(vidId);
        if (v) {
          v.src = pickVid(offsets[i]);
          v.playbackRate = playbackRate;
          v.play().catch(() => {});
        }
      });

      document.querySelectorAll(".rawx-mega-item").forEach((card) => {
        card.classList.toggle("is-selected", card.getAttribute("data-rnum") === item.num);
      });
    }

    function renderCards() {
      const host = document.getElementById("rawx-mega-cards");
      if (!host) return;
      const list = activeCat === "ALL" ? ROUTES : ROUTES.filter((r) => r.cat === activeCat);

      host.innerHTML = list.map((r) => `
        <a class="rawx-mega-item ${selectedItem && selectedItem.num === r.num ? "is-selected" : ""}" href="${r.url}" data-rnum="${r.num}" title="${r.label}">
          <video autoplay muted loop playsinline preload="metadata" src="${pickVid(r.step)}"></video>
          <div class="rawx-mega-item-top"><span>${r.num}</span><span>↗</span></div>
          <div class="rawx-mega-item-bot">
            <div class="rawx-mega-item-title">${r.label}</div>
            <div class="rawx-mega-item-sub">${r.sub}</div>
          </div>
        </a>
      `).join("");

      host.querySelectorAll(".rawx-mega-item").forEach((card) => {
        card.addEventListener("mouseenter", () => {
          const found = ROUTES.find((x) => x.num === card.getAttribute("data-rnum"));
          if (found) syncTheater(found);
        });

        // 3D magnetic tilt on cursor move
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(700px) rotateX(${(-y * 9).toFixed(1)}deg) rotateY(${(x * 11).toFixed(1)}deg) translateY(-3px)`;
        });

        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      });

      if (list[0]) syncTheater(list[0]);
    }

    function stopAutoDirector() {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
      if (progressTimer) { clearInterval(progressTimer); progressTimer = null; }
      progressVal = 0;
      const fill = document.getElementById("rawx-th-prog");
      if (fill) fill.style.width = "0%";
      const btn = document.getElementById("rawx-dir-autoplay");
      if (btn) {
        btn.classList.remove("is-active");
        btn.textContent = "▶ AUTO";
      }
    }

    function startAutoDirector() {
      stopAutoDirector();
      const btn = document.getElementById("rawx-dir-autoplay");
      if (btn) {
        btn.classList.add("is-active");
        btn.textContent = "⏸ LIVE";
      }
      progressVal = 0;
      progressTimer = setInterval(() => {
        progressVal = Math.min(100, progressVal + 5);
        const fill = document.getElementById("rawx-th-prog");
        if (fill) fill.style.width = progressVal + "%";
      }, 200);

      autoTimer = setInterval(() => {
        progressVal = 0;
        const list = activeCat === "ALL" ? ROUTES : ROUTES.filter((r) => r.cat === activeCat);
        const curIdx = list.findIndex((x) => x.num === selectedItem.num);
        const nextItem = list[(curIdx + 1) % list.length] || ROUTES[0];
        syncTheater(nextItem);
      }, 4200);
    }

    function setOpen(open) {
      if (open) {
        renderCards();
        overlay.classList.add("is-open");
        overlay.setAttribute("aria-hidden", "false");
        trigger.classList.add("is-open");
        trigger.querySelector(".rawx-g-rot-glyph").textContent = "✕";
      } else {
        stopAutoDirector();
        overlay.classList.remove("is-open");
        overlay.setAttribute("aria-hidden", "true");
        trigger.classList.remove("is-open");
        trigger.querySelector(".rawx-g-rot-glyph").textContent = "◈";
      }
    }

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!overlay.classList.contains("is-open"));
    });

    document.getElementById("rawx-mega-close-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(false);
    });

    document.getElementById("rawx-dir-autoplay").addEventListener("click", () => {
      if (autoTimer) stopAutoDirector();
      else startAutoDirector();
    });

    document.getElementById("rawx-dir-speed").addEventListener("click", (e) => {
      const speeds = [1, 0.5, 1.5];
      playbackRate = speeds[(speeds.indexOf(playbackRate) + 1) % speeds.length];
      e.currentTarget.textContent = playbackRate.toFixed(1) + "×";
      ["rawx-th-v1", "rawx-th-v2", "rawx-th-v3"].forEach((id) => {
        const v = document.getElementById(id);
        if (v) v.playbackRate = playbackRate;
      });
    });

    document.getElementById("rawx-dir-shuf").addEventListener("click", () => {
      if (selectedItem) syncTheater(selectedItem);
    });

    document.getElementById("rawx-dir-build").addEventListener("click", () => {
      const schema = {
        engine: "RAWx-Section-OS",
        story: selectedItem ? selectedItem.label : "STORY DIRECTOR",
        currency: "USD",
        sections: [
          { id: "dir-1", type: "hero",    title: "RAWx // " + (selectedItem ? selectedItem.label : "STORY"), step: selectedItem ? selectedItem.step : 1 },
          { id: "dir-2", type: "theater", title: (selectedItem ? selectedItem.sub : "CINEMA") + " // REEL",  step: (selectedItem ? selectedItem.step : 1) + 200 }
        ]
      };
      try { localStorage.setItem("rawx_active_schema_v1", JSON.stringify(schema)); } catch (err) {}
      window.location.href = "/store-builder.html";
    });

    overlay.querySelectorAll("[data-mcat]").forEach((tab) => {
      tab.addEventListener("click", () => {
        overlay.querySelectorAll("[data-mcat]").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        activeCat = tab.getAttribute("data-mcat") || "ALL";
        renderCards();
      });
    });

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key === "m" || e.key === "M") setOpen(!overlay.classList.contains("is-open"));
    });
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => { if (d && Array.isArray(d.videos)) videos = d.videos; })
    .catch(() => {})
    .finally(() => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountDirectorPanel, { once: true });
      } else {
        mountDirectorPanel();
      }
    });
})();
