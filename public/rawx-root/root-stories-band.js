(function () {
  if (window.__RAWX_ROOT_STORIES_BAND__) return;
  window.__RAWX_ROOT_STORIES_BAND__ = true;

  const STORIES = [
    { code: "01 // HUB",      title: "ALL STORIES HUB",    sub: "16 CHAPTERS",                     url: "/stories-hub.html",      step: 1   },
    { code: "02 // SINGLE",   title: "SINGLE STORY",       sub: "FOCUSED STAGE",                   url: "/single-story.html",     step: 200 },
    { code: "03 // ORTHODOX", title: "ORTHODOX RAW",       sub: "অর্থোডক্স র · ऑर्थोडॉक्स रॉ",   url: "/orthodox-raw.html",     step: 30  },
    { code: "04 // ACTIVE",   title: "CURVES & CRACKS",    sub: "কার্ভস · कर्व्स एंड क्रैक्स",     url: "/activewear-curves.html",step: 137 },
    { code: "05 // GARTER",   title: "THONGS & GARTER",    sub: "টেনশন · टेंशन स्ट्रैप",           url: "/thongs-garter.html",    step: 89  },
    { code: "06 // PASSION",  title: "MICRO GLUTES EYES",  sub: "RAWx SKIN",                       url: "/micro-glutes-eyes.html",step: 241 },
    { code: "07 // CURVES",   title: "CURVES & THONGS",    sub: "SOUTH ASIAN CAST",                url: "/curves-thongs.html",    step: 57  },
    { code: "08 // HIDE",     title: "LEATHER BAGS",       sub: "2.4MM HIDE · 316L",               url: "/leather-bags.html",     step: 311 },
    { code: "09 // SLIDER",   title: "SLIDER CINEMA",      sub: "5 KINETIC RAILS",                 url: "/slider-cinema.html",    step: 17  },
    { code: "10 // INDEX",    title: "ALL PAGES INDEX",    sub: "FULL DIRECTORY",                  url: "/pages-index.html",      step: 73  }
  ];

  let videos = [];
  let cursor = 0;

  function pickVid(step) {
    if (!videos.length) return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
    cursor = (cursor + step + 19) % videos.length;
    return videos[cursor];
  }

  function injectStoriesBand() {
    if (!document.body || document.getElementById("rawx-root-stories-band")) return;

    const band = document.createElement("section");
    band.id = "rawx-root-stories-band";
    band.className = "rawx-root-stories-band";

    band.innerHTML = `
      <div class="rawx-root-stories-head">
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="rawx-root-stories-brand">RAWx // STORIES</span>
          <button type="button" id="rawx-root-band-shuf" class="rawx-mode-ico" title="Shuffle" aria-label="Shuffle">↻</button>
          <a href="/stories-hub.html" class="rawx-mode-ico" title="All Stories" aria-label="All Stories">◈</a>
        </div>
        <span style="font-family:'JetBrains Mono',monospace;font-size:0.58rem;letter-spacing:0.14em;color:rgba(244,244,245,0.45);">ARCH // RAKIB HIMON</span>
      </div>
      <div class="rawx-root-stories-grid" id="rawx-root-stories-grid"></div>
    `;

    const mainTarget = document.querySelector("main") || document.body;
    mainTarget.appendChild(band);

    function renderTiles() {
      const grid = document.getElementById("rawx-root-stories-grid");
      if (!grid) return;
      grid.innerHTML = STORIES.map((st) => `
        <a class="rawx-root-story-tile" href="${st.url}" data-r-step="${st.step}" title="${st.title}">
          <video autoplay muted loop playsinline preload="metadata" src="${pickVid(st.step)}"></video>
          <div class="rawx-root-tile-top"><span>${st.code}</span><span>↗</span></div>
          <div class="rawx-root-tile-bot">
            <div class="rawx-root-tile-title">${st.title}</div>
            <div class="rawx-root-tile-sub">${st.sub}</div>
          </div>
        </a>
      `).join("");

      grid.querySelectorAll(".rawx-root-story-tile").forEach((tile) => {
        tile.addEventListener("mouseenter", () => {
          const v = tile.querySelector("video");
          const s = Number(tile.getAttribute("data-r-step") || 30);
          if (v && videos.length > 1) {
            v.src = pickVid(s);
            v.play().catch(() => {});
          }
        });
      });
    }

    document.getElementById("rawx-root-band-shuf").addEventListener("click", renderTiles);
    renderTiles();
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (d && Array.isArray(d.videos)) videos = d.videos;
    })
    .catch(() => {})
    .finally(() => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", injectStoriesBand, { once: true });
      } else {
        injectStoriesBand();
      }
    });
})();
