(function () {
  if (window.__RAWX_CINEMA_HUB_V2__) return;
  window.__RAWX_CINEMA_HUB_V2__ = true;

  const CHANNEL_LIBRARY = {
    lingerie: [
      { short: "01 // ULTRASONIC BONDING", tag: "LINGERIE CHANNEL 01 // BONDED STRETCH", title: "SHADOW & TENSION // <em>1,778 Live Specs</em>", sub: "280 GSM micro-modal interlock and zero-seam ultrasonic edge bonding calibrated at ±1.2mm tolerance.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(1).mp4", link: "/rawx-lingerie-main/index-b2b.html", cta: "OPEN B2B REGISTRY →" },
      { short: "02 // RUNWAY MOTION ARCHIVE", tag: "LINGERIE CHANNEL 02 // MOTION ARCHIVE", title: "KINETIC CONTOUR // <em>Atelier Motion</em>", sub: "High-recovery stretch architecture tested on live Dhaka atelier floors. MOQ 120 pcs · 72H prototype.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(4).mp4", link: "/rawx-motion-lab/", cta: "ENTER MOTION LAB →" },
      { short: "03 // DUAL MODE CATALOGUE", tag: "LINGERIE CHANNEL 03 // SERIOUS × CANDY", title: "DUAL-MODE ENGINE // <em>Instant Switch</em>", sub: "Switch seamlessly between editorial luxury and vibrant capsule lookbooks.", video: "/rawx-lingerie-main/assets/videos/ash%20(1).mp4", link: "/hub-main/rawx-catalogue-dual-mode.html", cta: "LAUNCH DUAL MODE →" },
      { short: "04 // 72H SAMPLE PROTOCOL", tag: "LINGERIE CHANNEL 04 // RAPID SAMPLING", title: "72H PROTOTYPE // <em>Dhaka Direct</em>", sub: "Direct pattern grading and custom hardware integration without middleman markup.", video: "/rawx-lingerie-main/assets/videos/kareena-k%20(1).mp4", link: "/hub-main/", cta: "COMMISSION SAMPLE →" }
    ],
    harness: [
      { short: "01 // 8MM BRIDLE HIDE", tag: "HARNESS CHANNEL 01 // STRUCTURAL LEATHER", title: "BRIDLE TENSION // <em>8mm Full-Grain</em>", sub: "Vegetable-tanned bridle cowhide hand-creased and load-tested for architectural restraint geometry.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(5).mp4", link: "/harness-main/gallery.html", cta: "VIEW HARNESS ARCHIVE →" },
      { short: "02 // 316L SURGICAL STEEL", tag: "HARNESS CHANNEL 02 // MILLED HARDWARE", title: "316L & BRASS // <em>Zero-Corrosion</em>", sub: "Custom CNC-milled 316L stainless shackles and solid brass D-rings built for permanent durability.", video: "/rawx-lingerie-main/assets/videos/generated_video%20(28).mp4", link: "/bracelets-main/", cta: "INSPECT 316L HARDWARE →" },
      { short: "03 // ATELIER RUNWAY CUT", tag: "HARNESS CHANNEL 03 // HANDFILM REEL", title: "STEEL & SILHOUETTE // <em>Live Lookbook</em>", sub: "Directed visual campaign pairing structural leather harnesses with heavyweight knitwear.", video: "/rawx-lingerie-main/assets/videos/nayanthara%20(1).mp4", link: "/rawx-motion-lab/", cta: "WATCH FULL REEL →" },
      { short: "04 // OEM HARDWARE DESK", tag: "HARNESS CHANNEL 04 // CUSTOM TOOLING", title: "CUSTOM ENGRAVING // <em>MOQ 120 Pcs</em>", sub: "Bespoke logo stamping, custom buckle molds, and 72H prototype dispatch.", video: "/rawx-lingerie-main/assets/videos/rawx-intro.mp4", link: "/b2b-desk-main/", cta: "OPEN OEM DESK →" }
    ],
    default: [
      { short: "01 // HANDFILM CINEMA", tag: "REEL 01 // HANDFILM ATELIER MOTION", title: "KINETIC SILHOUETTES // <em>Zero-Deviation</em>", sub: "Direct-from-floor garment motion telemetry calibrated at ±1.2mm tolerance. MOQ 120 pcs · 72H prototype dispatch.", video: "/rawx-lingerie-main/assets/videos/rawx-intro.mp4", link: "/rawx-motion-lab/", cta: "OPEN MOTION LAB →" },
      { short: "02 // 1,778 INTIMATES", tag: "REEL 02 // ULTRASONIC INTIMATES", title: "SHADOW & TENSION // <em>1,778 Live Specs</em>", sub: "280 GSM micro-modal interlock and seamless ultrasonic edge bonding engineered inside HANDS & HEAD Dhaka.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(1).mp4", link: "/rawx-lingerie-main/", cta: "EXPLORE LINGERIE WING →" },
      { short: "03 // 316L STEEL & HIDE", tag: "REEL 03 // HARDWARE ARCHITECTURE", title: "HIDE & STEEL // <em>Milled & Burnished</em>", sub: "Full-grain vegetable-tanned cowhide fused with surgical 316L stainless steel shackles and solid brass.", video: "/rawx-lingerie-main/assets/videos/generated_video%20(28).mp4", link: "/harness-main/", cta: "INSPECT HARNESS & STEEL →" },
      { short: "04 // 1,000M / 3 DAYS", tag: "REEL 04 // RAPID MILL & EXPORT", title: "1,000 METERS IN 3 DAYS // <em>Direct OEM Floor</em>", sub: "High-velocity fabric milling, 7–12 day sampling, and zero-markup global export infrastructure.", video: "/rawx-lingerie-main/assets/videos/rawx-bolly-new%20(4).mp4", link: "/hub-main/index-b2b.html", cta: "LAUNCH B2B TERMINAL →" }
    ]
  };

  function detectChannel() {
    const p = (window.location.pathname + " " + window.location.hostname).toLowerCase();
    if (p.includes("lingerie") || p.includes("apparel")) return CHANNEL_LIBRARY.lingerie;
    if (p.includes("harness") || p.includes("bracelet") || p.includes("leather")) return CHANNEL_LIBRARY.harness;
    return CHANNEL_LIBRARY.default;
  }

  function createCinemaBand(id, startIndex, compact) {
    const REELS = detectChannel();
    let idx = startIndex % REELS.length;
    const section = document.createElement("section");
    section.id = id;
    section.className = "rawx-cine-band" + (compact ? " rawx-cine-band--compact" : "");
    section.setAttribute("data-light", "crimson");
    section.setAttribute("aria-label", "RAWx Cinema Video Hub Section");

    section.innerHTML = `
      <div class="rawx-cine-video-wrap">
        <video class="rawx-cine-video" autoplay muted loop playsinline preload="metadata" src="${REELS[idx].video}"></video>
      </div>
      <div class="rawx-cine-lights" aria-hidden="true"></div>
      <div class="rawx-cine-beam" aria-hidden="true"></div>
      <div class="rawx-cine-grid-overlay" aria-hidden="true"></div>

      <div class="rawx-cine-top">
        <span class="rawx-cine-pill"><span class="rawx-cine-dot"></span><span data-cine-tag>${REELS[idx].tag}</span></span>
        <div class="rawx-cine-hud" role="group" aria-label="Lighting and Opacity Controls">
          <button type="button" class="rawx-cine-hud-btn is-on" data-light-mode="crimson">CRIMSON LIGHT</button>
          <button type="button" class="rawx-cine-hud-btn" data-light-mode="gold">SOLAR GOLD</button>
          <button type="button" class="rawx-cine-hud-btn" data-clear-toggle>CINEMA CLEAR</button>
        </div>
      </div>

      <div class="rawx-cine-center">
        <h2 class="rawx-cine-title" data-cine-title>${REELS[idx].title}</h2>
        <p class="rawx-cine-sub" data-cine-sub>${REELS[idx].sub}</p>
      </div>

      <div>
        <div class="rawx-cine-deck">
          ${REELS.map((r, i) => `
            <button type="button" class="rawx-cine-tab ${i === idx ? "is-active" : ""}" data-cine-tab="${i}">
              <span class="rawx-cine-tab-num">CHANNEL 0${i + 1}</span>
              <span class="rawx-cine-tab-name">${r.short}</span>
            </button>
          `).join("")}
        </div>

        <div class="rawx-cine-bottom">
          <div class="rawx-cine-controls">
            <button type="button" class="rawx-cine-btn" data-cine-prev>← PREV</button>
            <button type="button" class="rawx-cine-btn" data-cine-next>NEXT →</button>
            <a href="${REELS[idx].link}" class="rawx-cine-btn rawx-cine-btn--accent" data-cine-cta>${REELS[idx].cta}</a>
          </div>
          <div class="rawx-cine-progress" data-cine-dots>
            ${REELS.map((_, i) => `<span class="rawx-cine-bar ${i === idx ? "is-active" : ""}" data-cine-dot="${i}"></span>`).join("")}
          </div>
        </div>
      </div>
    `;

    const videoEl = section.querySelector("video");
    const tagEl = section.querySelector("[data-cine-tag]");
    const titleEl = section.querySelector("[data-cine-title]");
    const subEl = section.querySelector("[data-cine-sub]");
    const ctaEl = section.querySelector("[data-cine-cta]");
    const dots = section.querySelectorAll("[data-cine-dot]");
    const tabs = section.querySelectorAll("[data-cine-tab]");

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
      tabs.forEach((t, i) => t.classList.toggle("is-active", i === idx));
    }

    section.querySelector("[data-cine-prev]").addEventListener("click", () => render(idx - 1));
    section.querySelector("[data-cine-next]").addEventListener("click", () => render(idx + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => render(i)));
    tabs.forEach((t, i) => t.addEventListener("click", () => render(i)));

    // Lighting & Opacity HUD toggles
    const lightBtns = section.querySelectorAll("[data-light-mode]");
    lightBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-light-mode");
        section.setAttribute("data-light", mode);
        section.classList.remove("is-clear-mode");
        lightBtns.forEach((b) => b.classList.toggle("is-on", b === btn));
        const clearBtn = section.querySelector("[data-clear-toggle]");
        if (clearBtn) clearBtn.classList.remove("is-on");
      });
    });

    const clearBtn = section.querySelector("[data-clear-toggle]");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        const isClear = section.classList.toggle("is-clear-mode");
        clearBtn.classList.toggle("is-on", isClear);
      });
    }

    setInterval(() => {
      if (!document.hidden) render(idx + 1);
    }, 9500);

    return section;
  }

  function mountCinemaSections() {
    const body = document.body;
    if (!body) return;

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
