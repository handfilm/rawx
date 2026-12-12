(function () {
  if (window.__RAWX_STORY_CINEMA_UPGRADE__) return;
  window.__RAWX_STORY_CINEMA_UPGRADE__ = true;

  const HERO_MAP = {
    "/curves-thongs.html": {
      kicker: "RAWx // CURVES & THONGS",
      title: "CURVES & THONGS",
      subtle: "Second-skin silhouette engineered with zero deviation.",
      detail: "CAST: ANANYA · ZOYA · MEERA · TARA · NADIA · RHEA // HOVER CARDS FOR LIVE REEL JUMP"
    },
    "/orthodox-raw.html": {
      kicker: "RAWx // TRILINGUAL EDITION",
      title: "ORTHODOX RAW",
      subtle: "অর্থোডক্স র · ऑर्थोडॉक्स रॉ — Unfiltered form and raw tension.",
      detail: "LANG: EN · BN · HI // FULL-BLEED CINEMA & ASYMMETRIC MAGAZINE GRID"
    },
    "/thongs-garter.html": {
      kicker: "RAWx // STORY-IN-STORY",
      title: "THONGS & GARTER",
      subtle: "টেনশন স্ট্র্যাপ · टेंशन स्ट्रैप — Precision tension hardware & razor lines.",
      detail: "5 CONNECTED ACTS // HOVER ANY FRAME TO STEP REELS & INSPECT CUT"
    },
    "/activewear-curves.html": {
      kicker: "RAWx // KINETIC FIT",
      title: "CURVES & CRACKS",
      subtle: "কার্ভস অ্যান্ড ক্র্যাকস · कर्व्स एंड क्रैक्स — High-tension sculptural motion.",
      detail: "280 GSM SECOND-SKIN SEAM // HOVER TO REVEAL MOTION TELEMETRY"
    },
    "/micro-glutes-eyes.html": {
      kicker: "RAWx // PASSION & SKIN",
      title: "MICRO, GLUTES & EYES",
      subtle: "Intimate framing, gaze, and zero-markup RAWx Skin.",
      detail: "6 VISUAL CHAPTERS // DISTANT-STEP REEL SHUFFLER ACTIVE"
    },
    "/leather-bags.html": {
      kicker: "RAWx // ATELIER HIDE",
      title: "FULL-GRAIN MONOLITH",
      subtle: "2.4mm vegetable-tanned hide & 316L surgical steel hardware.",
      detail: "7 SPI SADDLE STITCH · ±1MM TOLERANCE // HOVER BLADES TO EXPAND"
    },
    "/slider-cinema.html": {
      kicker: "RAWx // MOTION ENGINE",
      title: "SLIDER CINEMA",
      subtle: "Five kinetic filmstrip, 3D coverflow & split-wipe curtain stages.",
      detail: "GPU ACCELERATED RAILS // HOVER TO PAUSE & INSPECT FRAMES"
    },
    "/stories-hub.html": {
      kicker: "RAWx // MASTER ARCHIVE",
      title: "ALL STORIES HUB",
      subtle: "Every silhouette, material chapter, and interactive stage in one flow.",
      detail: "16 UNIFIED CHAPTERS // FILTER BY CATEGORY OR PUSH TO BUILDER"
    },
    "/single-story.html": {
      kicker: "RAWx // FOCUSED STAGE",
      title: "SINGLE STORY",
      subtle: "Distraction-free dual-pane cinema theater.",
      detail: "USE ← / → TO STEP STORIES // HOVER PANES FOR LIVE REEL SWAP"
    }
  };

  function cleanupDuplicateBars() {
    // Remove red rotating button and any duplicate bottom bar other than #rawx-num-story-dock
    ["rawx-rot-menu-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });

    const docks = Array.from(document.querySelectorAll(".rawx-num-story-dock"));
    if (docks.length > 1) {
      docks.slice(1).forEach((d) => d.remove());
    }

    document.querySelectorAll("div, nav, aside, button").forEach((el) => {
      if (el.id === "rawx-num-story-dock" || el.id === "rawx-mode-dock" || el.id === "rawx-g-rot-btn") return;
      const cs = window.getComputedStyle(el);
      if (cs.position === "fixed") {
        const b = parseFloat(cs.bottom);
        const r = parseFloat(cs.right);
        if (!isNaN(b) && b < 90 && !isNaN(r) && r < 90) {
          el.remove();
        }
      }
    });
  }

  function injectHeroAndHoverDetails() {
    const path = window.location.pathname || "/";
    const cfg = HERO_MAP[path];
    if (cfg && !document.getElementById("rawx-web-hero")) {
      const firstVid = document.querySelector("video");
      const src = (firstVid && firstVid.getAttribute("src")) || "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";

      const hero = document.createElement("section");
      hero.id = "rawx-web-hero";
      hero.className = "rawx-web-hero";
      hero.innerHTML = `
        <video autoplay muted loop playsinline preload="metadata" src="${src}"></video>
        <div class="rawx-web-hero-top">
          <span class="rawx-web-hero-kicker">${cfg.kicker}</span>
        </div>
        <div class="rawx-web-hero-body">
          <h1 class="rawx-web-hero-title">${cfg.title}</h1>
          <div class="rawx-web-hero-subtle">${cfg.subtle}</div>
          <div class="rawx-web-hero-hover-detail">${cfg.detail}</div>
        </div>
      `;

      const header = document.querySelector("header");
      if (header && header.parentElement) {
        header.parentElement.insertBefore(hero, header.nextSibling);
      } else {
        document.body.insertBefore(hero, document.body.firstChild);
      }
    }

    // Add subtle mouse-over hover details inside every story card
    document.querySelectorAll("article").forEach((card, idx) => {
      if (card.querySelector(".rawx-card-hover-meta")) return;
      const titleText = card.getAttribute("title") || `CHAPTER ${String(idx + 1).padStart(2, "0")}`;
      const bottom = card.querySelector("div:last-child");
      if (bottom) {
        const meta = document.createElement("div");
        meta.className = "rawx-card-hover-meta";
        meta.textContent = `${titleText} // ZERO-DEVIATION · HOVER REEL ACTIVE`;
        bottom.appendChild(meta);
      }
    });
  }

  function runAll() {
    cleanupDuplicateBars();
    injectHeroAndHoverDetails();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      runAll();
      setTimeout(runAll, 400);
      setTimeout(cleanupDuplicateBars, 1200);
    }, { once: true });
  } else {
    runAll();
    setTimeout(runAll, 400);
    setTimeout(cleanupDuplicateBars, 1200);
  }
})();

