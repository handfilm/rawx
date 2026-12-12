(function () {
  if (window.__RAWX_TOP_BAR_POLISH__) return;
  window.__RAWX_TOP_BAR_POLISH__ = true;

  const LABEL_MAP = [
    { pattern: /atelier\s*wings/i,         shortLabel: "WINGS" },
    { pattern: /ecosystem\s*portals?/i,    shortLabel: "ECO SYSTEM" },
    { pattern: /ecosystem/i,               shortLabel: "ECO SYSTEM" },
    { pattern: /architect\s*(&|and)?\s*journal/i, shortLabel: "ARCHITECT" },
    { pattern: /architect/i,               shortLabel: "ARCHITECT" }
  ];

  function rewriteTopButtons(root) {
    const scope = root || document;
    const candidates = scope.querySelectorAll("header button, header a, nav button, nav a, [role='button']");

    candidates.forEach((el) => {
      if (el.id === "rawx-g-rot-btn" || el.closest("#rawx-num-story-dock") || el.closest("#rawx-mode-dock")) return;
      const rawText = (el.textContent || "").replace(/[▾▼•·]/g, "").trim();
      if (!rawText || rawText.length > 36) return;

      for (const rule of LABEL_MAP) {
        if (rule.pattern.test(rawText)) {
          if (el.dataset.rawxShortened !== rule.shortLabel) {
            el.dataset.rawxShortened = rule.shortLabel;
            el.setAttribute("data-rawx-nav-pill", "1");
            el.innerHTML = `<span>${rule.shortLabel}</span><span class="rawx-caret">▾</span>`;
          }
          break;
        }
      }
    });
  }

  function boot() {
    rewriteTopButtons(document);
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.addedNodes && m.addedNodes.length) {
          rewriteTopButtons(document);
          break;
        }
      }
    });
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
