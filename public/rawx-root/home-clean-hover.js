(function () {
  if (window.__RAWX_HOME_CLEAN_HOVER__) return;
  window.__RAWX_HOME_CLEAN_HOVER__ = true;

  const p = window.location.pathname || "/";
  const isHome = p === "/" || p === "/index.html";
  if (!isHome) return;

  function applyHomeClean() {
    if (!document.body) return;
    document.body.classList.add("rawx-home-clean");

    // Mark secondary text blocks inside cards so they appear on mouse hover
    const targets = document.querySelectorAll("article p, [class*='card'] p, [class*='wing'] p, [class*='panel'] p");
    targets.forEach((el) => {
      if (!el.closest("header, nav, #rawx-left-mega-drawer, #rawx-pro-sb-modal, #rawx-live-dropdown, #rawx-live-native-stage")) {
        el.classList.add("rawx-hover-detail-copy");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyHomeClean, { once: true });
  } else {
    applyHomeClean();
  }
})();
