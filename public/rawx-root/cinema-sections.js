(function () {
  if (window.__RAWX_THEATER_ENGINE_V15_1__) return;
  window.__RAWX_THEATER_ENGINE_V15_1__ = true;

  let MEDIA_POOL = { images: [], videos: [] };
  let toastTimer = null;

  function clearStuckLoaders() {
    const candidates = Array.from(document.querySelectorAll("div, section, aside"));
    candidates.forEach((el) => {
      if (el.closest(".rawx-cine-band")) return;
      const txt = (el.innerText || "").trim();
      if (
        txt.includes("IF THIS TAKES MORE THAN A FEW SECONDS") ||
        txt.includes("TAP TO RELOAD") ||
        (txt.includes("ONE CORE. MANY WORLDS") && el.offsetHeight > 120)
      ) {
        el.style.display = "none";
      }
    });
  }

  function showToast(msg) {
    let t = document.getElementById("rawx-cine-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "rawx-cine-toast";
      document.body.appendChild(t);
    }
    t.textContent = "RAWx THEATER // " + msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2000);
  }

  function pickRandom(arr, fallback) {
    if (!Array.isArray(arr) || arr.length === 0) return fallback;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function healBrokenMedia() {
    const imgs = Array.from(document.querySelectorAll("img"));
    imgs.forEach((img) => {
      if (img.closest(".rawx-cine-band")) return;
      const isBroken = !img.getAttribute("src") || (img.complete && img.naturalWidth === 0);
      if (isBroken && MEDIA_POOL.images.length > 0) {
        const replacement = pickRandom(MEDIA_POOL.images, "");
        if (replacement && img.getAttribute("src") !== replacement) {
          img.setAttribute("src", replacement);
        }
      }
      const host = img.closest("article, .card, .product-card, figure, div") || img.parentElement;
      if (host && !host.dataset.rawxHoverBound) {
        host.dataset.rawxHoverBound = "1";
        const label = img.alt || img.getAttribute("src")?.split("/").pop() || "RAWx SPECIMEN";
        host.setAttribute("title", `RAWx // ${decodeURIComponent(label)}  MOQ 120  72H`);
      }
    });

    const vids = Array.from(document.querySelectorAll("video"));
    vids.forEach((v) => {
      if (v.closest(".rawx-cine-band")) return;
      if (!v.getAttribute("poster") && MEDIA_POOL.images.length > 0) {
        v.setAttribute("poster", pickRandom(MEDIA_POOL.images, ""));
      }
      if (v.networkState === 3 && MEDIA_POOL.videos.length > 0 && !v.dataset.rawxVidHealed) {
        v.dataset.rawxVidHealed = "1";
        v.setAttribute("src", pickRandom(MEDIA_POOL.videos, v.getAttribute("src")));
        v.play().catch(() => {});
      }
    });
  }

  document.addEventListener("error", (e) => {
    const el = e.target;
    if (!el || el.closest(".rawx-cine-band")) return;
    if (el.tagName === "IMG" && MEDIA_POOL.images.length > 0 && !el.dataset.rawxHealed) {
      el.dataset.rawxHealed = "1";
      el.setAttribute("src", pickRandom(MEDIA_POOL.images, el.getAttribute("src")));
    } else if (el.tagName === "VIDEO" && MEDIA_POOL.videos.length > 0 && !el.dataset.rawxVidHealed) {
      el.dataset.rawxVidHealed = "1";
      el.setAttribute("src", pickRandom(MEDIA_POOL.videos, el.getAttribute("src")));
      el.play().catch(() => {});
    }
  }, true);

  const CHANNELS = [
    { short: "SHADOW & TENSION", tag: "RAWx THEATER // CH-01", title: "SHADOW &amp; <em>TENSION</em>", sub: "1,778 live intimate specs  Ultrasonic edge bonding  MOQ 120 pcs  72H prototype.", link: "/rawx-lingerie-main/" },
    { short: "HIDE & 316L STEEL", tag: "RAWx THEATER // CH-02", title: "HIDE &amp; <em>316L STEEL</em>", sub: "Full-grain vegetable-tanned leather & surgical 316L hardware  Direct Dhaka atelier.", link: "/harness-main/" },
    { short: "KINETIC MOTION LAB", tag: "RAWx THEATER // CH-03", title: "MOTION <em>ARCHIVE</em>", sub: "High-speed garment & cinema reels  1.2mm tolerance  1,000m mill sprint in 3 days.", link: "/rawx-motion-lab/" },
    { short: "GLOBAL B2B EXPORT", tag: "RAWx THEATER // CH-04", title: "DHAKA <em>DIRECT B2B</em>", sub: "2,400+ verified export SKUs  Zero middleman markup  712 day sample dispatch.", link: "/hub-main/index-b2b.html" }
  ];

  function getChannelVideo(index) {
    if (MEDIA_POOL.videos && MEDIA_POOL.videos.length > 0) {
      return MEDIA_POOL.videos[index % MEDIA_POOL.videos.length];
    }
    return "/rawx-lingerie-main/assets/videos/rawx-intro.mp4";
  }

  function createTheaterBand(id, startIdx, compact) {
    let idx = startIdx % CHANNELS.length;
    let autoRotate = true;
    let autoPool = false;
    let currentRate = 1.0;

    const section = document.createElement("section");
    section.id = id;
    section.className = "rawx-cine-band" + (compact ? " rawx-cine-band--compact" : "");
    section.setAttribute("data-light", "crimson");
    section.setAttribute("data-grade", "noir");
    section.setAttribute("tabindex", "0");

    const cur = CHANNELS[idx];
    const vidSrc = getChannelVideo(idx);
    const peerVidSrc = getChannelVideo(idx + 1);
    const posterSrc = pickRandom(MEDIA_POOL.images, "");

    const poolThumbs = [0, 1, 2, 3].map((k) => {
      const src = MEDIA_POOL.images[(idx * 7 + k * 13) % Math.max(1, MEDIA_POOL.images.length)] || "";
      const name = decodeURIComponent(src.split("/").pop() || `SPEC-${k + 1}`);
      return `<div class="rawx-cine-pool-card" data-pool-img="${src}"><img src="${src}" alt="${name}"><span class="rawx-cine-pool-cap">${name}</span></div>`;
    }).join("");

    section.innerHTML = `
      <div class="rawx-cine-video-wrap">
        <video class="rawx-cine-video" autoplay muted loop playsinline preload="metadata" ${posterSrc ? `poster="${posterSrc}"` : ""} src="${vidSrc}"></video>
        <video class="rawx-cine-video-dual" autoplay muted loop playsinline preload="metadata" src="${peerVidSrc}"></video>
      </div>
      <div class="rawx-cine-spotlight" aria-hidden="true"></div>
      <div class="rawx-cine-lights" aria-hidden="true"></div>
      <div class="rawx-cine-beam" aria-hidden="true"></div>

      <div class="rawx-cine-top">
        <div class="rawx-cine-brand-group">
          <span class="rawx-cine-pill">
            <span class="rawx-cine-dot"></span>
            <span data-cine-tag>${cur.tag}</span>
            <span class="rawx-cine-timecode" data-cine-time>00:00</span>
          </span>
          <span class="rawx-cine-subtle-creator">ARCH // RAKIB HIMON</span>
        </div>
        <div class="rawx-cine-hud">
          <button type="button" class="rawx-cine-hud-btn is-on" data-light="crimson">CRIMSON</button>
          <button type="button" class="rawx-cine-hud-btn" data-light="gold">GOLD</button>
          <button type="button" class="rawx-cine-hud-btn" data-light="cyber">CYBER</button>
          <button type="button" class="rawx-cine-hud-btn" data-clear>CLEAR</button>
          <button type="button" class="rawx-cine-hud-btn" data-split>SPLIT</button>
          <button type="button" class="rawx-cine-hud-btn" data-speed>1.0X</button>
          <button type="button" class="rawx-cine-hud-btn" data-auto-pool>AUTO-POOL</button>
          <button type="button" class="rawx-cine-hud-btn" data-theater>THEATER </button>
        </div>
      </div>

      <div class="rawx-cine-center">
        <h2 class="rawx-cine-title" data-cine-title>${cur.title}</h2>
        <div class="rawx-cine-hover-meta">
          <span class="rawx-cine-spec-chip">MOQ 120 PCS</span>
          <span class="rawx-cine-spec-chip">72H PROTOTYPE</span>
          <span class="rawx-cine-spec-chip">1,000M / 3 DAYS</span>
        </div>
        <p class="rawx-cine-sub" data-cine-sub>${cur.sub}</p>
      </div>

      <div class="rawx-cine-reveal-zone">
        ${MEDIA_POOL.images.length > 0 ? `<div class="rawx-cine-pool-strip" data-pool-strip>${poolThumbs}</div>` : ""}

        <div class="rawx-cine-scrubber" data-scrubber>
          <div class="rawx-cine-scrubber-fill" data-scrub-fill></div>
        </div>

        <div class="rawx-cine-deck">
          ${CHANNELS.map((c, i) => {
            const thumbImg = MEDIA_POOL.images[i % Math.max(1, MEDIA_POOL.images.length)] || "";
            return `
              <button type="button" class="rawx-cine-tab ${i === idx ? "is-active" : ""}" data-tab="${i}">
                ${thumbImg ? `<img class="rawx-cine-thumb" src="${thumbImg}" alt="">` : ""}
                <div style="min-width:0;flex:1;">
                  <span class="rawx-cine-tab-num">REEL 0${i + 1}</span>
                  <span class="rawx-cine-tab-name">${c.short}</span>
                </div>
              </button>
            `;
          }).join("")}
        </div>

        <div class="rawx-cine-bottom">
          <div class="rawx-cine-controls">
            <button type="button" class="rawx-cine-btn" data-prev> PREV</button>
            <button type="button" class="rawx-cine-btn" data-next>NEXT </button>
            <button type="button" class="rawx-cine-btn" data-shuffle-media>SHUFFLE POOL </button>
            <a href="${cur.link}" class="rawx-cine-btn rawx-cine-btn--accent" data-cta>OPEN WING </a>
          </div>
          <div class="rawx-cine-progress">
            ${CHANNELS.map((_, i) => `<span class="rawx-cine-bar ${i === idx ? "is-active" : ""}" data-dot="${i}"></span>`).join("")}
          </div>
        </div>
      </div>
    `;

    const vid = section.querySelector(".rawx-cine-video");
    const dualVid = section.querySelector(".rawx-cine-video-dual");
    const timeEl = section.querySelector("[data-cine-time]");
    const scrub = section.querySelector("[data-scrubber]");
    const scrubFill = section.querySelector("[data-scrub-fill]");
    const titleEl = section.querySelector("[data-cine-title]");
    const subEl = section.querySelector("[data-cine-sub]");
    const tagEl = section.querySelector("[data-cine-tag]");
    const ctaEl = section.querySelector("[data-cta]");
    const tabs = section.querySelectorAll("[data-tab]");
    const dots = section.querySelectorAll("[data-dot]");

    section.addEventListener("mousemove", (e) => {
      const r = section.getBoundingClientRect();
      section.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
      section.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
    });

    if (vid) {
      vid.addEventListener("timeupdate", () => {
        const c = vid.currentTime || 0;
        const d = vid.duration || 1;
        if (timeEl) {
          const s = Math.floor(c);
          timeEl.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
        }
        if (scrubFill && d > 0) scrubFill.style.width = ((c / d) * 100).toFixed(1) + "%";
      });
    }

    if (scrub && vid) {
      scrub.addEventListener("click", (e) => {
        const r = scrub.getBoundingClientRect();
        if (vid.duration) vid.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * vid.duration;
      });
    }

    function refreshPoolStrip() {
      const strip = section.querySelector("[data-pool-strip]");
      if (!strip || MEDIA_POOL.images.length === 0) return;
      strip.innerHTML = [0, 1, 2, 3].map(() => {
        const src = pickRandom(MEDIA_POOL.images, "");
        const name = decodeURIComponent(src.split("/").pop() || "SPECIMEN");
        return `<div class="rawx-cine-pool-card" data-pool-img="${src}"><img src="${src}" alt="${name}"><span class="rawx-cine-pool-cap">${name}</span></div>`;
      }).join("");
      strip.querySelectorAll("[data-pool-img]").forEach((card) => {
        card.addEventListener("click", () => {
          showToast("SELECTED ASSET: " + card.querySelector(".rawx-cine-pool-cap").textContent);
        });
      });
    }

    section.querySelectorAll("[data-pool-img]").forEach((card) => {
      card.addEventListener("click", () => {
        showToast("SELECTED ASSET: " + card.querySelector(".rawx-cine-pool-cap").textContent);
      });
    });

    function render(nextIdx, customVidSrc) {
      idx = (nextIdx + CHANNELS.length) % CHANNELS.length;
      const item = CHANNELS[idx];
      const targetSrc = customVidSrc || getChannelVideo(idx);
      if (vid && vid.getAttribute("src") !== targetSrc) {
        vid.classList.add("is-switching");
        setTimeout(() => {
          if (MEDIA_POOL.images.length > 0) vid.setAttribute("poster", pickRandom(MEDIA_POOL.images, ""));
          vid.setAttribute("src", targetSrc);
          vid.playbackRate = currentRate;
          vid.play().catch(() => {});
          vid.classList.remove("is-switching");
        }, 160);
      }
      if (dualVid) {
        const pSrc = getChannelVideo(idx + 1);
        dualVid.setAttribute("src", pSrc);
        dualVid.play().catch(() => {});
      }
      if (tagEl) tagEl.textContent = item.tag;
      if (titleEl) titleEl.innerHTML = item.title;
      if (subEl) subEl.textContent = item.sub;
      if (ctaEl) ctaEl.setAttribute("href", item.link);
      tabs.forEach((t, i) => t.classList.toggle("is-active", i === idx));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
      if (autoPool) refreshPoolStrip();
    }

    section.querySelector("[data-prev]").addEventListener("click", () => render(idx - 1));
    section.querySelector("[data-next]").addEventListener("click", () => render(idx + 1));

    section.querySelector("[data-shuffle-media]").addEventListener("click", () => {
      const randVid = pickRandom(MEDIA_POOL.videos, getChannelVideo(idx + 1));
      render(idx + 1, randVid);
      refreshPoolStrip();
      healBrokenMedia();
      showToast("SHUFFLED ASSETS & HEALED BROKEN LINKS");
    });

    const autoPoolBtn = section.querySelector("[data-auto-pool]");
    if (autoPoolBtn) {
      autoPoolBtn.addEventListener("click", () => {
        autoPool = !autoPool;
        autoPoolBtn.classList.toggle("is-on", autoPool);
        showToast(autoPool ? "AUTO-POOL SHUFFLE ON" : "AUTO-POOL SHUFFLE OFF");
      });
    }

    tabs.forEach((t, i) => t.addEventListener("click", () => render(i)));
    dots.forEach((d, i) => d.addEventListener("click", () => render(i)));

    const lightBtns = section.querySelectorAll("[data-light]");
    lightBtns.forEach((b) => {
      b.addEventListener("click", () => {
        section.setAttribute("data-light", b.getAttribute("data-light"));
        section.classList.remove("is-clear-mode");
        lightBtns.forEach((x) => x.classList.toggle("is-on", x === b));
      });
    });

    const clearBtn = section.querySelector("[data-clear]");
    if (clearBtn) clearBtn.addEventListener("click", () => {
      clearBtn.classList.toggle("is-on", section.classList.toggle("is-clear-mode"));
    });

    const splitBtn = section.querySelector("[data-split]");
    if (splitBtn) splitBtn.addEventListener("click", () => {
      splitBtn.classList.toggle("is-on", section.classList.toggle("is-split"));
    });

    const speedBtn = section.querySelector("[data-speed]");
    const speeds = [1.0, 1.5, 0.75];
    let sIdx = 0;
    if (speedBtn) speedBtn.addEventListener("click", () => {
      sIdx = (sIdx + 1) % speeds.length;
      currentRate = speeds[sIdx];
      if (vid) vid.playbackRate = currentRate;
      speedBtn.textContent = currentRate.toFixed(1) + "X";
    });

    const theaterBtn = section.querySelector("[data-theater]");
    if (theaterBtn) theaterBtn.addEventListener("click", () => {
      const on = section.classList.toggle("is-theater");
      theaterBtn.classList.toggle("is-on", on);
      theaterBtn.textContent = on ? "EXIT " : "THEATER ";
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        section.classList.remove("is-theater");
        if (theaterBtn) { theaterBtn.classList.remove("is-on"); theaterBtn.textContent = "THEATER "; }
      }
    });

    setInterval(() => {
      if (!document.hidden && autoRotate) render(idx + 1);
    }, 10000);

    return section;
  }

  function mountAll() {
    const body = document.body;
    if (!body) return;

    if (!document.getElementById("rawx-cine-band-top")) {
      const anchor = document.querySelector("#rawx-wing-live-app") || document.querySelector("main") || document.querySelector(".rawx-header");
      const topBand = createTheaterBand("rawx-cine-band-top", 0, true);
      if (anchor && anchor.parentNode) {
        if (anchor.id === "rawx-wing-live-app") anchor.parentNode.insertBefore(topBand, anchor);
        else anchor.insertAdjacentElement("afterend", topBand);
      }
    }

    if (!document.getElementById("rawx-cine-band-mid")) {
      const container = document.querySelector("#rawx-wing-live-app") || document.querySelector("main") || body;
      const blocks = Array.from(container.children).filter((el) => !["SCRIPT", "STYLE", "HEADER", "FOOTER"].includes(el.tagName) && el.offsetHeight > 120);
      if (blocks.length >= 2) {
        blocks[Math.floor(blocks.length / 2)].insertAdjacentElement("afterend", createTheaterBand("rawx-cine-band-mid", 1, false));
      }
    }

    if (!document.getElementById("rawx-cine-band-bottom")) {
      const footer = document.querySelector("footer");
      const botBand = createTheaterBand("rawx-cine-band-bottom", 2, true);
      if (footer && footer.parentNode) footer.parentNode.insertBefore(botBand, footer);
      else body.appendChild(botBand);
    }

    healBrokenMedia();
    clearStuckLoaders();
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data) MEDIA_POOL = data;
    })
    .catch(() => {})
    .finally(() => {
      mountAll();
      setTimeout(mountAll, 300);
      setTimeout(clearStuckLoaders, 2200);
      setInterval(healBrokenMedia, 3500);
    });
})();
