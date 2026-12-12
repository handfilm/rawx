(function () {
  if (document.getElementById("rawx-guaranteed-blink-btn")) return;

  const style = document.createElement("style");
  style.textContent = `
    @keyframes rawxGuaranteedPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(225, 29, 72, 0.85), 0 6px 20px rgba(0,0,0,0.75); transform: scale(1); }
      50% { box-shadow: 0 0 0 9px rgba(225, 29, 72, 0), 0 0 24px rgba(250, 204, 21, 0.9); transform: scale(1.04); }
    }
    #rawx-guaranteed-blink-btn {
      position: fixed !important;
      top: 14px !important;
      left: 14px !important;
      z-index: 2147483647 !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 8px !important;
      padding: 10px 16px !important;
      background: #e11d48 !important;
      color: #ffffff !important;
      border: 2px solid #facc15 !important;
      border-radius: 4px !important;
      font-family: monospace, sans-serif !important;
      font-size: 12px !important;
      font-weight: 800 !important;
      letter-spacing: 0.08em !important;
      text-transform: uppercase !important;
      cursor: pointer !important;
      pointer-events: auto !important;
      visibility: visible !important;
      opacity: 1 !important;
      animation: rawxGuaranteedPulse 1.05s infinite !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);

  let step = 0;
  const btn = document.createElement("button");
  btn.id = "rawx-guaranteed-blink-btn";
  btn.type = "button";
  btn.innerHTML = '<span style="width:9px;height:9px;border-radius:50%;background:#facc15;display:inline-block;"></span><span>STORY ACTS // NEXT</span>';

  btn.addEventListener("click", function () {
    const acts = document.querySelectorAll(".rawx-story-act, section");
    if (acts.length > 0) {
      step = (step + 1) % acts.length;
      acts[step].scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollBy({ top: 520, behavior: "smooth" });
    }
  });

  (document.body || document.documentElement).appendChild(btn);
})();
