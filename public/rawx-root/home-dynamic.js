(function () {
  if (window.__RAWX_HOME_DYNAMIC_V1__) return;
  window.__RAWX_HOME_DYNAMIC_V1__ = true;

  if (!document.querySelector('link[href*="home-dynamic.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/rawx-root/home-dynamic.css";
    document.head.appendChild(link);
  }

  let pool = { images: [], videos: [] };

  function isHomePage() {
    const p = (window.location.pathname || "/").toLowerCase();
    return p === "/" || p === "/index.html" || p.endsWith("/index.html") || p.includes("home");
  }

  function pick(arr, fallback) {
    if (!Array.isArray(arr) || arr.length === 0) return fallback;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Shuffle media across all non-slide cards without touching existing slides/sliders
  function shuffleOtherCards() {
    const cards = document.querySelectorAll("article, .card, .product-card, figure, .box, .panel");
    let count = 0;

    for (let i = 0; i < cards.length && count < 140; i++) {
      const card = cards[i];
      if (
        card.closest(".rawx-cine-band, .rawx-vault-1770, .rawx-home-extra-band, .swiper, .carousel, .slider")
      ) {
        continue;
      }

      if (card.offsetHeight > 70 && card.offsetWidth > 70) {
        if (!card.dataset.rawxCardDynamic) {
          card.dataset.rawxCardDynamic = "1";
        }

        const imgs = card.querySelectorAll("img");
        imgs.forEach((img) => {
          if (pool.images.length > 0 && !img.dataset.rawxHomeShuffled) {
            img.dataset.rawxHomeShuffled = "1";
            img.loading = "lazy";
            img.decoding = "async";
            img.src = pick(pool.images, img.src);
          }
        });

        const vids = card.querySelectorAll("video");
        vids.forEach((vid) => {
          if (pool.videos.length > 0 && !vid.dataset.rawxHomeVidShuffled) {
            vid.dataset.rawxHomeVidShuffled = "1";
            vid.muted = true;
            vid.loop = true;
            vid.playsInline = true;
            vid.preload = "metadata";
            vid.src = pick(pool.videos, vid.src);
            vid.play().catch(() => {});
          }
        });

        count++;
      }
    }
  }

  // Add extra dynamic sections on home while keeping existing slides intact
  function addMoreHomeSections() {
    if (!isHomePage() || !document.body) return;

    const EXTRA_SECTIONS = [
      {
        id: "rawx-home-band-a",
        tag: "RAWSKIN // CURVE & HEAT",
        title: "BROWN SKIN. WILD <em>PULSE</em>",
        afterSelector: "#rawx-cine-band-top"
      },
      {
        id: "rawx-home-band-b",
        tag: "RAWSKIN // STRAP & MOTION",
        title: "EYES, HAIR &amp; <em>TENSION</em>",
        afterSelector: "#rawx-cine-band-mid"
      },
      {
        id: "rawx-home-band-c",
        tag: "RAWSKIN // ALL AGES BOLD",
        title: "RAW DESIRE. ZERO <em>PAUSE</em>",
        afterSelector: "#rawx-cine-band-bottom"
      }
    ];

    EXTRA_SECTIONS.forEach((cfg, idx) => {
      if (document.getElementById(cfg.id)) return;

      const sec = document.createElement("section");
      sec.id = cfg.id;
      sec.className = "rawx-home-extra-band";

      const bgVid = pool.videos.length > 0 ? pool.videos[idx % pool.videos.length] : "";
      const miniVid = pool.videos.length > 0 ? pool.videos[(idx + 1) % pool.videos.length] : "";
      const miniImg1 = pool.images.length > 0 ? pool.images[(idx * 7 + 1) % pool.images.length] : "";
      const miniImg2 = pool.images.length > 0 ? pool.images[(idx * 13 + 3) % pool.images.length] : "";

      sec.innerHTML = `
        ${bgVid ? `<video class="rawx-home-extra-vid" autoplay muted loop playsinline preload="metadata" src="${bgVid}"></video>` : ""}
        <div class="rawx-home-extra-scan" aria-hidden="true"></div>
        <div class="rawx-home-extra-top">
          <span>${cfg.tag}</span>
          <span class="rawx-home-extra-arch">RAWx · ARCH // RAKIB HIMON</span>
        </div>
        <h2 class="rawx-home-extra-title">${cfg.title}</h2>
        <div class="rawx-home-extra-strip">
          ${miniVid ? `<div class="rawx-home-mini-card"><video autoplay muted loop playsinline preload="metadata" src="${miniVid}"></video></div>` : ""}
          ${miniImg1 ? `<div class="rawx-home-mini-card"><img loading="lazy" decoding="async" src="${miniImg1}" alt="RAWskin frame"></div>` : ""}
          ${miniImg2 ? `<div class="rawx-home-mini-card"><img loading="lazy" decoding="async" src="${miniImg2}" alt="RAWskin frame"></div>` : ""}
        </div>
      `;

      const anchor = cfg.afterSelector ? document.querySelector(cfg.afterSelector) : null;
      if (anchor && anchor.parentNode) {
        anchor.insertAdjacentElement("afterend", sec);
      } else {
        const footer = document.querySelector("footer");
        if (footer && footer.parentNode) footer.parentNode.insertBefore(sec, footer);
        else document.body.appendChild(sec);
      }
    });
  }

  function runAll() {
    shuffleOtherCards();
    addMoreHomeSections();
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data) pool = data;
    })
    .catch(() => {})
    .finally(() => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(runAll, 220), { once: true });
      } else {
        setTimeout(runAll, 220);
      }
      setTimeout(runAll, 1100);
    });
})();
