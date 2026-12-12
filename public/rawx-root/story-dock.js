(function () {
  if (document.getElementById("rawx-story-dock-bar")) return;

  const style = document.createElement("style");
  style.textContent = `
    #rawx-story-dock-bar {
      position: fixed !important;
      bottom: 14px !important;
      right: 14px !important;
      z-index: 2147483647 !important;
      display: flex !important;
      flex-wrap: wrap !important;
      align-items: center !important;
      gap: 6px !important;
      padding: 8px 10px !important;
      background: rgba(8, 8, 12, 0.94) !important;
      border: 1px solid rgba(250, 204, 21, 0.75) !important;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.8) !important;
      font-family: monospace, sans-serif !important;
    }
    #rawx-story-dock-bar a {
      display: inline-flex !important;
      align-items: center !important;
      padding: 6px 10px !important;
      background: #e11d48 !important;
      color: #ffffff !important;
      border: 1px solid #facc15 !important;
      text-decoration: none !important;
      font-size: 11px !important;
      font-weight: 800 !important;
      letter-spacing: 0.06em !important;
      text-transform: uppercase !important;
    }
    #rawx-story-dock-bar a.alt {
      background: #14141c !important;
      color: #facc15 !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);

  const bar = document.createElement("div");
  bar.id = "rawx-story-dock-bar";
  bar.innerHTML = `
    <a href="/story.html">STORY 01</a>
    <a href="/story-two.html" class="alt">STORY 02</a>
    <a href="/story-three.html" class="alt">OBSESSION</a>
    <a href="/story-quiet.html" class="alt">QUIET</a>
  `;
  (document.body || document.documentElement).appendChild(bar);
})();





