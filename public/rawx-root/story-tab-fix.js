(function () {
  if (window.__RAWX_STORY_TAB_FIX__) return;
  window.__RAWX_STORY_TAB_FIX__ = true;

  const ALL_STORY_ITEMS = [
    { label: "ALL STORIES",       url: "/stories-hub.html" },
    { label: "ORTHODOX RAW",      url: "/orthodox-raw.html" },
    { label: "CURVES & CRACKS",   url: "/activewear-curves.html" },
    { label: "THONGS & GARTER",   url: "/thongs-garter.html" },
    { label: "MICRO GLUTES",      url: "/micro-glutes-eyes.html" },
    { label: "CURVES & THONGS",   url: "/curves-thongs.html" },
    { label: "LEATHER BAGS",      url: "/leather-bags.html" },
    { label: "SLIDER CINEMA",     url: "/slider-cinema.html" },
    { label: "SINGLE STORY",      url: "/single-story.html" },
    { label: "QUIET",             url: "/story-quiet.html" }
  ];

  function minimizeLegacyPill() {
    // Find any bottom-right floating container holding 01 / 02 / 03 story buttons and shrink/move it away from rotating button
    document.querySelectorAll("div, nav, aside").forEach((el) => {
      if (el.id === "rawx-g-rot-btn" || el.id === "rawx-rot-menu-btn" || el.id === "rawx-mode-dock") return;
      const cs = window.getComputedStyle(el);
      if (cs.position === "fixed") {
        const bottom = parseFloat(cs.bottom);
        const right = parseFloat(cs.right);
        const txt = (el.textContent || "").trim();
        if (!isNaN(bottom) && bottom < 90 && !isNaN(right) && right < 140 && /\b01\b/.test(txt) && /\b02\b/.test(txt)) {
          el.style.setProperty("right", "auto", "important");
          el.style.setProperty("left", "50%", "important");
          el.style.setProperty("bottom", "10px", "important");
          el.style.setProperty("transform", "translateX(-50%) scale(0.72)", "important");
          el.style.setProperty("transform-origin", "bottom center", "important");
          el.style.setProperty("opacity", "0.75", "important");
          el.style.setProperty("z-index", "85", "important");
        }
      }
    });
  }

  function injectIntoStoryTab() {
    const path = window.location.pathname || "/";
    // 1. If a VOL. 01 / story-quiet top header exists, append all new stories right into it
    const volLink = document.querySelector('a[href*="story-quiet"], a[href*="vol"]');
    if (volLink && volLink.parentElement && !volLink.parentElement.dataset.rawxStoriesInjected) {
      const container = volLink.parentElement;
      container.dataset.rawxStoriesInjected = "1";
      ALL_STORY_ITEMS.forEach((st) => {
        if (!container.querySelector(`a[href="${st.url}"]`)) {
          const a = document.createElement("a");
          a.href = st.url;
          a.className = "rawx-story-chip" + (path === st.url ? " is-active" : "");
          a.textContent = st.label;
          a.title = st.label;
          container.appendChild(a);
        }
      });
    }

    // 2. Also populate any Story dropdown menu if present
    document.querySelectorAll("div, ul, nav").forEach((box) => {
      const links = Array.from(box.querySelectorAll("a"));
      const hasQuiet = links.some((l) => /story-quiet/i.test(l.getAttribute("href") || ""));
      if (hasQuiet && links.length >= 2 && links.length <= 8 && !box.dataset.rawxDropdownExpanded) {
        box.dataset.rawxDropdownExpanded = "1";
        ALL_STORY_ITEMS.forEach((st) => {
          if (!box.querySelector(`a[href="${st.url}"]`)) {
            const item = document.createElement("a");
            item.href = st.url;
            item.className = "rawx-story-chip" + (path === st.url ? " is-active" : "");
            item.style.margin = "3px";
            item.textContent = st.label;
            box.appendChild(item);
          }
        });
      }
    });

    // 3. On story pages, ensure top quick-switch strip is always visible
    if (/story|orthodox|activewear|thongs|micro|curves|leather|slider/i.test(path) && !document.getElementById("rawx-story-subbar")) {
      const bar = document.createElement("nav");
      bar.id = "rawx-story-subbar";
      bar.className = "rawx-story-subbar";
      bar.innerHTML = ALL_STORY_ITEMS.map((st) => `
        <a href="${st.url}" class="rawx-story-chip ${path === st.url ? "is-active" : ""}" title="${st.label}">${st.label}</a>
      `).join("");
      document.body.insertBefore(bar, document.body.firstChild);
    }
  }

  function runFix() {
    minimizeLegacyPill();
    injectIntoStoryTab();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      runFix();
      setTimeout(runFix, 450);
      setTimeout(runFix, 1400);
    }, { once: true });
  } else {
    runFix();
    setTimeout(runFix, 450);
    setTimeout(runFix, 1400);
  }
})();
