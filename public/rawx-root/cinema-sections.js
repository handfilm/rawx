(function () {
  if (window.__RAWX_CINEMA_HUB_LOADED__) return;
  window.__RAWX_CINEMA_HUB_LOADED__ = true;

  const REELS = [
    {
      tag: "REEL 01 // HANDFILM ATELIER MOTION",
      title: "KINETIC SILHOUETTES // <em>Zero-Deviation</em>",
      sub: "Direct-from-floor garment motion telemetry calibrated at ±1.2mm tolerance. MOQ 120 pcs · 72H prototype dispatch.",
      video: "/rawx-lingerie-main/assets/videos/rawx-intro.mp4",
      link: "/rawx-motion-lab/",
      cta: "OPEN MOTION LAB →"
    },
    {
      tag: "REEL 02 // ULTRASONIC INTIMATES & BONDING",
      title: "SHADOW & TENSION // <em>1,778 Live Specs</em>",
      sub: "280 GSM micro-modal interlock and seamless ultrasonic edge bonding engineered inside HANDS & HEAD Dhaka.",
      video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(1).mp4",
      link: "/rawx-lingerie-main/",
      cta: "EXPLORE LINGERIE WING →"
    },
    {
      tag: "REEL 03 // 316L STEEL & BRIDLE HIDE",
      title: "HARDWARE ARCHITECTURE // <em>Milled & Burnished</em>",
      sub: "Full-grain vegetable-tanned cowhide fused with surgical 316L stainless steel shackles and solid brass.",
      video: "/rawx-lingerie-main/assets/videos/generated_video%20(28).mp4",
      link: "/harness-main/",
      cta: "INSPECT HARNESS & STEEL →"
    },
    {
      tag: "REEL 04 // RAPID MILL & EXPORT SPRINT",
      title: "1,000 METERS IN 3 DAYS // <em>Direct OEM Floor</em>",
      sub: "High-velocity fabric milling, 7–12 day sampling, and zero-markup global export infrastructure.",
      video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(4).mp4",
      link: "/hub-main/index-b2b.html",
      cta: "LAUNCH B2B TERMINAL →"
    }
  ];

  function createCinemaBand(id, startIndex, compact) {
    let idx = startIndex % REELS.length;
    const section = document.createElement("section");
    section.id = id;
    section.className = "rawx-cine-band" + (compact ? " rawx-cine-band--compact" : "");
    section.setAttribute("aria-label", "RAWx Cinema Video Hub Section");

    section.innerHTML = `
      <div class="rawx-cine-video-wrap">
        <video class="rawx-cine-video" autoplay muted loop playsinline preload="metadata" src="${REELS[idx].video}"></video>
      </div>
      <div class="rawx-cine-lights" aria-hidden="true"></div>
      <div class="rawx-cine-beam" aria-hidden="true"></div>

      <div class="rawx-cine-top">
        <span class="rawx-cine-pill"><span class="rawx-cine-dot"></span><span data-cine-tag>${REELS[idx].tag}</span></span>
        <span>HANDFILM × RAWx VIDEO HUB · 23.8103°N 90.4125°E</span>
      </div>

      <div class="rawx-cine-center">
        <h2 class="rawx-cine-title" data-cine-title>${REELS[idx].title}</h2>
        <p class="rawx-cine-sub" data-cine-sub>${REELS[idx].sub}</p>
      </div>

      <div class="rawx-cine-bottom">
        <div class="rawx-cine-controls">
          <button type="button" class="rawx-cine-btn" data-cine-prev>← PREV REEL</button>
          <button type="button" class="rawx-cine-btn" data-cine-next>NEXT REEL →</button>
          <a href="${REELS[idx].link}" class="rawx-cine-btn rawx-cine-btn--accent" data-cine-cta>${REELS[idx].cta}</a>
        </div>
        <div class="rawx-cine-progress" data-cine-dots>
          ${REELS.map((_, i) => `<span class="rawx-cine-bar ${i === idx ? "is-active" : ""}" data-cine-dot="${i}"></span>`).join("")}
        </div>
      </div>
    `;

    const videoEl = section.querySelector("video");
    const tagEl = section.querySelector("[data-cine-tag]");
    const titleEl = section.querySelector("[data-cine-title]");
    const subEl = section.querySelector("[data-cine-sub]");
    const ctaEl = section.querySelector("[data-cine-cta]");
    const dots = section.querySelectorAll("[data-cine-dot]");

    function render(newIdx) {
      idx = (newIdx + REELS.length) % REELS.length;
      const item = REELS[idx];
      if (videoEl && videoEl.getAttribute("src") !== item.video) {
        videoEl.setAttribute("src", item.video);
        videoEl.play().catch(() => {});
      }
      if (tagEl) tagEl.textContent = item.tag;
      if (titleEl) titleEl.innerHTML = item.title;
      if (subEl) subEl.textContent = item.sub;
      if (ctaEl) {
        ctaEl.setAttribute("href", item.link);
        ctaEl.textContent = item.cta;
      }
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    }

    section.querySelector("[data-cine-prev]").addEventListener("click", () => render(idx - 1));
    section.querySelector("[data-cine-next]").addEventListener("click", () => render(idx + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => render(i)));

    // Auto-advance reel gently every 9 seconds
    setInterval(() => {
      if (!document.hidden) render(idx + 1);
    }, 9000);

    return section;
  }

  function mountCinemaSections() {
    const body = document.body;
    if (!body) return;

    // 1. Top Cinema Slider Band (placed safely right after top header/hero, preserving fixed headers)
    if (!document.getElementById("rawx-cine-band-top")) {
      const topAnchor =
        document.querySelector("#rawx-wing-live-app") ||
        document.querySelector("main") ||
        document.querySelector(".rawx-header");
      const topBand = createCinemaBand("rawx-cine-band-top", 0, true);
      if (topAnchor && topAnchor.parentNode) {
        if (topAnchor.id === "rawx-wing-live-app") {
          topAnchor.parentNode.insertBefore(topBand, topAnchor);
        } else if (topAnchor.classList.contains("rawx-header")) {
          topAnchor.insertAdjacentElement("afterend", topBand);
        } else {
          topAnchor.insertAdjacentElement("beforebegin", topBand);
        }
      }
    }

    // 2. Mid-Page Cinema Band (injected between major content blocks without touching internal grid nodes)
    if (!document.getElementById("rawx-cine-band-mid")) {
      const liveContainer = document.querySelector("#rawx-wing-live-app") || document.querySelector("main") || body;
      const children = Array.from(liveContainer.children).filter(
        (el) => !["SCRIPT", "STYLE", "HEADER", "FOOTER"].includes(el.tagName) && el.offsetHeight > 120
      );
      if (children.length >= 2) {
        const midTarget = children[Math.floor(children.length / 2)];
        const midBand = createCinemaBand("rawx-cine-band-mid", 1, false);
        midTarget.insertAdjacentElement("afterend", midBand);
      }
    }

    // 3. Bottom Pre-Footer Cinema Band
    if (!document.getElementById("rawx-cine-band-bottom")) {
      const footer = document.querySelector("footer");
      const bottomBand = createCinemaBand("rawx-cine-band-bottom", 2, true);
      if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(bottomBand, footer);
      } else {
        body.appendChild(bottomBand);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(mountCinemaSections, 250));
  } else {
    setTimeout(mountCinemaSections, 250);
  }
})();
