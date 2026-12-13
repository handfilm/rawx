(function () {
  if (window.__RAWX_FIX_TOPBAR_AND_LOAD__) return;
  window.__RAWX_FIX_TOPBAR_AND_LOAD__ = true;

  // 1. Stop infinite browser tab spinner caused by background media streams
  function stabilizeLoading() {
    document.querySelectorAll("video").forEach((v, idx) => {
      v.preload = "metadata";
      if (idx > 2) {
        try { v.pause(); } catch (e) {}
      }
    });
  }

  window.addEventListener("load", () => {
    stabilizeLoading();
    setTimeout(() => {
      try { window.stop(); } catch (e) {}
    }, 2500);
  }, { once: true });

  setTimeout(() => {
    stabilizeLoading();
    try { window.stop(); } catch (e) {}
  }, 4500);

  // 2. Align opened topbar dropdowns cleanly under their trigger button without clipping item 01-03
  document.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("header button, nav button, header a, nav a") : null;
    if (!btn) return;
    requestAnimationFrame(() => {
      const rect = btn.getBoundingClientRect();
      document.querySelectorAll("header [role='menu'], nav [role='menu'], header [class*='dropdown'], nav [class*='dropdown'], header [class*='menu-panel'], nav [class*='menu-panel']").forEach((panel) => {
        const st = window.getComputedStyle(panel);
        if (st.display !== "none" && st.visibility !== "hidden" && panel.offsetHeight > 0) {
          panel.style.position = "fixed";
          panel.style.top = Math.round(rect.bottom + 8) + "px";
          panel.style.left = Math.max(12, Math.min(window.innerWidth - 340, Math.round(rect.left))) + "px";
          panel.style.maxHeight = "calc(100vh - 80px)";
          panel.style.overflowY = "auto";
          panel.style.zIndex = "2147483645";
        }
      });
    });
  }, true);
})();
