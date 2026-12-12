(function () {
  if (window.__RAWX_VERTICAL_MOVIE_THEATER__) return;
  window.__RAWX_VERTICAL_MOVIE_THEATER__ = true;

  const STRICT_TOP_LABELS = [
    ["ATELIER WINGS", "WINGS"],
    ["WINGS", "WINGS"],
    ["ECOSYSTEM PORTALS", "ECOSYSTEM"],
    ["ECOSYSTEM", "ECOSYSTEM"],
    ["ARCHITECT & JOURNAL", "ARCHITECT"],
    ["ARCHITECT", "ARCHITECT"]
  ];

  function lockTopDropdownLabels() {
    const items = document.querySelectorAll("header a, header button, nav a, nav button");
    items.forEach((el) => {
      if (el.closest("#rawx-story-dock-bar") || el.classList.contains("rawx-icon-only-trigger")) return;
      const txt = (el.textContent || "").trim();
      const upper = txt.toUpperCase();

      for (const [matchKey, shortVal] of STRICT_TOP_LABELS) {
        if (upper === matchKey || upper.startsWith(matchKey + " ")) {
          const childIcon = el.querySelector("svg, .arrow, [class*='chevron'], [class*='caret']");
          if (childIcon && el.children.length <= 2) {
            for (const node of el.childNodes) {
              if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                node.textContent = " " + shortVal + " ";
              }
            }
          } else if (el.children.length === 0) {
            el.textContent = shortVal;
          }
          el.setAttribute("aria-label", shortVal);
          el.setAttribute("title", shortVal);
          break;
        }
      }
    });
  }

  function stripStageAndButtonText() {
    // Remove button text inside stage/shuffle/story triggers so they remain pure icon triggers
    const btns = document.querySelectorAll("button, a[data-story-icon]");
    btns.forEach((btn) => {
      if (btn.closest("header, nav") && !btn.closest("#rawx-story-dock-bar")) return;
      const label = (btn.getAttribute("title") || btn.getAttribute("aria-label") || btn.textContent || "").trim();
      if (
        /shuffle|jump|next|top|story|act|72\s*h/i.test(label) ||
        btn.closest("#rawx-story-dock-bar") ||
        btn.hasAttribute("data-shuffle-act") ||
        btn.hasAttribute("data-shuffle2-act") ||
        btn.hasAttribute("data-shuffle3-act") ||
        btn.hasAttribute("data-shuffle-quiet")
      ) {
        let icon = "↻";
        if (/top|↑/i.test(label)) icon = "↑";
        else if (/72\s*h|⚡/i.test(label)) icon = "⚡";
        else if (/01|story\s*01/i.test(label)) icon = "①";
        else if (/02|story\s*02/i.test(label)) icon = "②";
        else if (/03|obsession/i.test(label)) icon = "③";
        else if (/quiet|q/i.test(label)) icon = "◎";
        else if (/jump|next|act/i.test(label)) icon = "▶";

        btn.classList.add("rawx-icon-only-trigger");
        if (!btn.getAttribute("title")) btn.setAttribute("title", label || icon);
        if (!btn.getAttribute("aria-label")) btn.setAttribute("aria-label", label || icon);
        btn.innerHTML = icon;
      }
    });
  }

  function mountSuperGridSections(manifest) {
    if (!document.body) return;
    if (document.getElementById("rawx-super-grid-stage-1")) return;

    const videos = (manifest && Array.isArray(manifest.videos)) ? manifest.videos : [];
    const images = (manifest && Array.isArray(manifest.images)) ? manifest.images : [];
    const pool = [];

    for (let i = 0; i < 8; i++) {
      if (videos.length > 0) {
        pool.push({ type: "video", src: videos[(i * 37 + 1) % videos.length] });
      } else if (images.length > 0) {
        pool.push({ type: "image", src: images[(i * 19 + 2) % images.length] });
      }
    }
    if (!pool.length) return;

    const stage = document.createElement("section");
    stage.id = "rawx-super-grid-stage-1";
    stage.className = "rawx-super-grid-stage";

    const matrix = document.createElement("div");
    matrix.className = "rawx-super-grid-matrix";

    matrix.innerHTML = pool.map((entry) => {
      if (entry.type === "video") {
        return `<div class="rawx-super-grid-tile"><video muted loop playsinline preload="metadata" src="${entry.src}"></video></div>`;
      }
      return `<div class="rawx-super-grid-tile"><img loading="lazy" decoding="async" src="${entry.src}" alt="RAWx frame" /></div>`;
    }).join("");

    stage.appendChild(matrix);

    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(stage, footer);
    } else {
      document.body.appendChild(stage);
    }
  }

  function enableVerticalScrollTheater() {
    if (!("IntersectionObserver" in window)) return;
    const targets = document.querySelectorAll("section, .rawx-story-act, .rawx-super-grid-stage");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        const vids = el.querySelectorAll("video");
        if (entry.isIntersecting) {
          el.setAttribute("data-rawx-theater-active", "1");
          vids.forEach((v) => {
            v.muted = true;
            v.play().catch(() => {});
          });
        } else {
          el.removeAttribute("data-rawx-theater-active");
          vids.forEach((v) => {
            if (!el.matches(":hover")) {
              v.pause();
            }
          });
        }
      });
    }, { threshold: 0.25 });

    targets.forEach((sec) => observer.observe(sec));
  }

  function initTheater(manifest) {
    lockTopDropdownLabels();
    stripStageAndButtonText();
    mountSuperGridSections(manifest);
    enableVerticalScrollTheater();
  }

  fetch("/rawx-root/media-manifest.json?v=" + Date.now())
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(() => initTheater(data), 180), { once: true });
      } else {
        setTimeout(() => initTheater(data), 180);
      }
      setTimeout(() => initTheater(data), 900);
    })
    .catch(() => {
      initTheater(null);
    });
})();
