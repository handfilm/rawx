(function () {
  if (window.__RAWX_SHORT_NAV_ICON_HOVER__) return;
  window.__RAWX_SHORT_NAV_ICON_HOVER__ = true;

  const SHORT_MAP = [
    ["ATELIER WINGS", "WINGS"],
    ["WINGS", "WINGS"],
    ["ECOSYSTEM PORTALS", "ECOSYSTEM"],
    ["ECOSYSTEM", "ECOSYSTEM"],
    ["ARCHITECT & JOURNAL", "ARCHITECT"],
    ["ARCHITECT", "ARCHITECT"]
  ];

  function updateHeaderAnd72H() {
    const headerItems = document.querySelectorAll("header a, header button, nav a, nav button");
    headerItems.forEach((el) => {
      if (el.id === "rawx-icon-72h-trigger") return;
      const fullText = (el.textContent || "").trim();
      const upper = fullText.toUpperCase();

      // Convert 72H prototype trigger to icon-only button
      if (/72\s*H/i.test(upper) && fullText.length <= 24 && !el.closest("#rawx-story-dock-bar")) {
        el.id = "rawx-icon-72h-trigger";
        el.classList.add("rawx-icon-72h-btn");
        el.setAttribute("title", "72H");
        el.setAttribute("aria-label", "72H");
        el.innerHTML = "⚡";
        return;
      }

      // Shorten top dropdown/nav button names
      for (const [pattern, shortLabel] of SHORT_MAP) {
        if (upper === pattern || upper.startsWith(pattern + " ")) {
          const arrow = el.querySelector("svg, .arrow, [class*='chevron'], [class*='caret']");
          if (arrow && el.children.length <= 2) {
            for (const child of el.childNodes) {
              if (child.nodeType === Node.TEXT_NODE && child.textContent.trim()) {
                child.textContent = " " + shortLabel + " ";
              }
            }
          } else if (el.children.length === 0) {
            el.textContent = shortLabel;
          }
          el.setAttribute("title", shortLabel);
          break;
        }
      }
    });
  }

  function applyIconOnlyHoverAndLessText() {
    // Slider / wing tags like Atelier Motion Lab, Hide & Steel, Atelier Runway -> icon-only reveal on hover
    const tagCandidates = document.querySelectorAll("button, a, span, div");
    tagCandidates.forEach((el) => {
      if (el.children.length > 1) return;
      const txt = (el.textContent || "").trim();
      if (!txt || txt.length > 42) return;
      if (/atelier\s*(motion\s*lab|runway)|hide\s*(&|and)?\s*steel|motion\s*lab/i.test(txt)) {
        if (!el.dataset.rawxHoverIconOnly) {
          el.dataset.rawxHoverIconOnly = "1";
          el.setAttribute("data-hover-glyph", "✦");
          el.setAttribute("title", txt);
          if (el.children.length === 0) {
            el.innerHTML = `<span class="rawx-hover-label-text">${txt}</span>`;
          }
        }
      }
    });

    // Reduce visual clutter on long explanatory paragraphs until mouse over
    document.querySelectorAll("p").forEach((p) => {
      if (p.closest("#rawx-story-dock-bar")) return;
      const len = (p.textContent || "").trim().length;
      if (len > 85 && !p.classList.contains("rawx-less-text-copy")) {
        p.classList.add("rawx-less-text-copy");
        p.setAttribute("title", (p.textContent || "").trim().slice(0, 80));
      }
    });
  }

  function runAll() {
    updateHeaderAnd72H();
    applyIconOnlyHoverAndLessText();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(runAll, 160), { once: true });
  } else {
    setTimeout(runAll, 160);
  }
  setTimeout(runAll, 800);
  setTimeout(runAll, 1800);
})();
