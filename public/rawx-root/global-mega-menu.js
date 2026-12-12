(function () {
  if (window.__RAWX_DYNAMIC_ORBIT_MENU__) return;
  window.__RAWX_DYNAMIC_ORBIT_MENU__ = true;

  const ROUTES = [
    { num: "01", label: "ALL STORIES HUB",   sub: "16 CHAPTERS",           cat: "STORIES", url: "/stories-hub.html",      step: 1   },
    { num: "02", label: "SINGLE STORY",      sub: "FOCUSED THEATER",       cat: "STORIES", url: "/single-story.html",     step: 200 },
    { num: "03", label: "ORTHODOX RAW",      sub: "EN · BN · HI",          cat: "STORIES", url: "/orthodox-raw.html",     step: 30  },
    { num: "04", label: "CURVES & CRACKS",   sub: "ACTIVEWEAR · TRILINGUAL",cat: "STORIES", url: "/activewear-curves.html",step: 137 },
    { num: "05", label: "THONGS & GARTER",   sub: "STORY-IN-STORY",        cat: "STORIES", url: "/thongs-garter.html",    step: 89  },
    { num: "06", label: "MICRO GLUTES EYES", sub: "RAWx SKIN",             cat: "STORIES", url: "/micro-glutes-eyes.html",step: 241 },
    { num: "07", label: "CURVES & THONGS",   sub: "SOUTH ASIAN CAST",      cat: "STORIES", url: "/curves-thongs.html",    step: 57  },
    { num: "08", label: "LEATHER BAGS",      sub: "2.4MM HIDE · 316L",     cat: "ATELIER", url: "/leather-bags.html",     step: 311 },
    { num: "09", label: "SLIDER CINEMA",     sub: "5 KINETIC RAILS",       cat: "CINEMA",  url: "/slider-cinema.html",    step: 17  },
    { num: "10", label: "HIDE & 316L VAULT", sub: "15 HARDWARE STYLES",    cat: "ATELIER", url: "/hardware-vault.html",   step: 73  },
    { num: "11", label: "QUIET",             sub: "INNER STILLNESS",       cat: "STORIES", url: "/story-quiet.html",      step: 113 },
    { num: "12", label: "REEL STRIP",        sub: "VERTICAL THEATER",      cat: "CINEMA",  url: "/reel-strip.html",       step: 151 },
    { num: "13", label: "LOOKBOOK SPLIT",    sub: "DUAL EDITORIAL",        cat: "CINEMA",  url: "/lookbook-split.html",   step: 181 },
    { num: "14", label: "BENTO MATRIX",      sub: "MULTI-SPAN GRID",       cat: "CINEMA",  url: "/bento-matrix.html",     step: 211 },
    { num: "15", label: "STORE BUILDER",     sub: "COMMERCE OS",           cat: "ATELIER", url: "/store-builder.html",    step: 251 },
    { num: "16", label: "PRESET VAULT",      sub: "SELLABLE JSON",         cat: "ATELIER", url: "/preset-vault.html",     step: 281 },
    { num: "17", label: "SNAPSHOT VAULT",    sub: "VERSION DIFF",          cat: "ATELIER", url: "/snapshot-vault.html",   step: 307 },
    { num: "18", label: "MAIN HUB",          sub: "ROOT STAGE",            cat: "ATELIER", url: "/",                      step: 1   }
  ];

  let videos = [];
  let cursor = 0;
  let activeCat = "ALL";

  function pickVid(step) {
    if (!videos.length) return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
    cursor = (cursor + step + 19) % videos.length;
    return videos[cursor];
  }

  function mountOrbitPanel() {
    if (!document.body) return;

    // Clean any old instances first
    const oldOverlay = document.getElementById("rawx-g-mega-overlay");
    if (oldOverlay) oldOverlay.remove();
    const oldBtn = document.getElementById("rawx-g-rot-btn");
    if (oldBtn) oldBtn.remove();

    const path = window.location.pathname || "/";

    const overlay = document.createElement("div");
    overlay.id = "rawx-g-mega-overlay";
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML = `
      <div class="rawx-mega-topbar">
        <div class="rawx-mega-brand-grp">
          <span class="rawx-mega-logo">RAWx</span>
          <div class="rawx-mega-tabs">
            <button type="button" class="rawx-mega-tab is-active" data-mcat="ALL">ALL</button>
            <button type="button" class="rawx-mega-tab" data-mcat="STORIES">STORIES</button>
            <button type="button" class="rawx-mega-tab" data-mcat="CINEMA">CINEMA</button>
            <button type="button" class="rawx-mega-tab" data-mcat="ATELIER">ATELIER</button>
          </div>
          <span class="rawx-mega-arch">ARCH // RAKIB HIMON</span>
        </div>
        <button type="button" id="rawx-mega-close-btn" class="rawx-mega-close" title="Close (Esc)" aria-label="Close">✕</button>
      </div>

      <div class="rawx-mega-body">
        <aside class="rawx-mega-preview" id="rawx-mega-preview">
          <video id="rawx-mega-prev-vid" autoplay muted loop playsinline preload="metadata" src="/rawx-lingerie-main/assets/videos/rawx-intro.mp4"></video>
          <div class="rawx-mega-prev-top">
            <span class="rawx-mega-prev-code" id="rawx-mega-prev-code">01 // LIVE STAGE</span>
          </div>
          <div class="rawx-mega-prev-bot">
            <div class="rawx-mega-prev-title" id="rawx-mega-prev-title">ALL STORIES HUB</div>
            <div class="rawx-mega-prev-sub" id="rawx-mega-prev-sub">16 CHAPTERS</div>
          </div>
        </aside>

        <div class="rawx-mega-cards" id="rawx-mega-cards"></div>
      </div>
    `;

    const trigger = document.createElement("button");
    trigger.id = "rawx-g-rot-btn";
    trigger.type = "button";
    trigger.title = "Massive Menu (M)";
    trigger.setAttribute("aria-label", "Massive Menu");
    trigger.innerHTML = `<span class="rawx-g-rot-glyph">◈</span>`;

    document.body.appendChild(overlay);
    document.body.appendChild(trigger);

    function updatePreview(item) {
      const vid = document.getElementById("rawx-mega-prev-vid");
      const code = document.getElementById("rawx-mega-prev-code");
      const title = document.getElementById("rawx-mega-prev-title");
      const sub = document.getElementById("rawx-mega-prev-sub");
      if (code) code.textContent = `${item.num} // ${item.cat}`;
      if (title) title.textContent = item.label;
      if (sub) sub.textContent = item.sub;
      if (vid && videos.length > 0) {
        vid.src = pickVid(item.step);
        vid.play().catch(() => {});
      }
    }

    function renderCards() {
      const host = document.getElementById("rawx-mega-cards");
      if (!host) return;
      const list = activeCat === "ALL" ? ROUTES : ROUTES.filter((r) => r.cat === activeCat);
      host.innerHTML = list.map((r) => `
        <a class="rawx-mega-item ${path === r.url ? "is-current" : ""}" href="${r.url}" data-rnum="${r.num}" title="${r.label}">
          <div class="rawx-mega-item-top"><span>${r.num}</span><span>↗</span></div>
          <div class="rawx-mega-item-title">${r.label}</div>
          <div class="rawx-mega-item-sub">${r.sub}</div>
        </a>
      `).join("");

      host.querySelectorAll(".rawx-mega-item").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          const found = ROUTES.find((x) => x.num === el.getAttribute("data-rnum"));
          if (found) updatePreview(found);
        });
      });

      if (list[0]) updatePreview(list[0]);
    }

    function setOpen(open) {
      if (open) {
        renderCards();
        overlay.classList.add("is-open");
        overlay.setAttribute("aria-hidden", "false");
        trigger.classList.add("is-open");
        trigger.querySelector(".rawx-g-rot-glyph").textContent = "✕";
      } else {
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
        document.addEventListener("DOMContentLoaded", mountOrbitPanel, { once: true });
      } else {
        mountOrbitPanel();
      }
    });
})();
