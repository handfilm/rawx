const SEED_VIDS = ["/rawx-lingerie-main/assets/videos/ash (1).mp4","/rawx-lingerie-main/assets/videos/ash (10).mp4","/rawx-lingerie-main/assets/videos/ash (11).mp4","/rawx-lingerie-main/assets/videos/ash (12).mp4","/rawx-lingerie-main/assets/videos/ash (2).mp4","/rawx-lingerie-main/assets/videos/ash (3).mp4","/rawx-lingerie-main/assets/videos/ash (4).mp4","/rawx-lingerie-main/assets/videos/ash (5).mp4","/rawx-lingerie-main/assets/videos/ash (6).mp4","/rawx-lingerie-main/assets/videos/ash (7).mp4","/rawx-lingerie-main/assets/videos/ash (8).mp4","/rawx-lingerie-main/assets/videos/ash (9).mp4","/rawx-lingerie-main/assets/videos/generated_video (28).mp4","/rawx-lingerie-main/assets/videos/ileana (1).mp4","/rawx-lingerie-main/assets/videos/ileana (2).mp4","/rawx-lingerie-main/assets/videos/ileana (3).mp4","/rawx-lingerie-main/assets/videos/ileana (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (1).mp4","/rawx-lingerie-main/assets/videos/kareena-k (10).mp4","/rawx-lingerie-main/assets/videos/kareena-k (11).mp4","/rawx-lingerie-main/assets/videos/kareena-k (12).mp4","/rawx-lingerie-main/assets/videos/kareena-k (13).mp4","/rawx-lingerie-main/assets/videos/kareena-k (14).mp4","/rawx-lingerie-main/assets/videos/kareena-k (15).mp4","/rawx-lingerie-main/assets/videos/kareena-k (16).mp4","/rawx-lingerie-main/assets/videos/kareena-k (17).mp4","/rawx-lingerie-main/assets/videos/kareena-k (18).mp4","/rawx-lingerie-main/assets/videos/kareena-k (19).mp4","/rawx-lingerie-main/assets/videos/kareena-k (2).mp4","/rawx-lingerie-main/assets/videos/kareena-k (20).mp4","/rawx-lingerie-main/assets/videos/kareena-k (21).mp4","/rawx-lingerie-main/assets/videos/kareena-k (22).mp4","/rawx-lingerie-main/assets/videos/kareena-k (23).mp4","/rawx-lingerie-main/assets/videos/kareena-k (24).mp4","/rawx-lingerie-main/assets/videos/kareena-k (25).mp4","/rawx-lingerie-main/assets/videos/kareena-k (26).mp4","/rawx-lingerie-main/assets/videos/kareena-k (27).mp4","/rawx-lingerie-main/assets/videos/kareena-k (28).mp4","/rawx-lingerie-main/assets/videos/kareena-k (29).mp4","/rawx-lingerie-main/assets/videos/kareena-k (3).mp4","/rawx-lingerie-main/assets/videos/kareena-k (30).mp4","/rawx-lingerie-main/assets/videos/kareena-k (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (5).mp4","/rawx-lingerie-main/assets/videos/kareena-k (6).mp4","/rawx-lingerie-main/assets/videos/kareena-k (7).mp4","/rawx-lingerie-main/assets/videos/kareena-k (8).mp4","/rawx-lingerie-main/assets/videos/kareena-k (9).mp4","/rawx-lingerie-main/assets/videos/nayanthara (1).mp4","/rawx-lingerie-main/assets/videos/nayanthara (2).mp4","/rawx-lingerie-main/assets/videos/nayanthara (3).mp4","/rawx-lingerie-main/assets/videos/nayanthara (4).mp4","/rawx-lingerie-main/assets/videos/nayanthara (5).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (1).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (10).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (11).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (12).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (13).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (14).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (15).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (16).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (17).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (18).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (19).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (2).mp4"];
const SEED_IMGS = ["/hub-main/assets/images/activewear (1).png","/hub-main/assets/images/activewear (10).png","/hub-main/assets/images/activewear (11).png","/hub-main/assets/images/activewear (12).png","/hub-main/assets/images/activewear (13).png","/hub-main/assets/images/activewear (14).png","/hub-main/assets/images/activewear (15).png","/hub-main/assets/images/activewear (16).png","/hub-main/assets/images/activewear (17).png","/hub-main/assets/images/activewear (18).png","/hub-main/assets/images/activewear (19).png","/hub-main/assets/images/activewear (2).png","/hub-main/assets/images/activewear (20).png","/hub-main/assets/images/activewear (21).png","/hub-main/assets/images/activewear (22).png","/hub-main/assets/images/activewear (23).png","/hub-main/assets/images/activewear (24).png","/hub-main/assets/images/activewear (25).png","/hub-main/assets/images/activewear (26).png","/hub-main/assets/images/activewear (27).png","/hub-main/assets/images/activewear (3).png","/hub-main/assets/images/activewear (4).png","/hub-main/assets/images/activewear (5).png","/hub-main/assets/images/activewear (6).png","/hub-main/assets/images/activewear (7).png","/hub-main/assets/images/activewear (8).png","/hub-main/assets/images/activewear (9).png","/hub-main/assets/jute/jute-doormat-geometric.jpeg","/hub-main/assets/jute/jute-fiber-tensile-test.jpeg","/hub-main/assets/jute/jute-home-bundle-family.jpeg","/hub-main/assets/jute/jute-matting-rolls-factory.jpeg","/hub-main/assets/jute/jute-rug-rollout-warehouse.jpeg","/hub-main/assets/jute/jute-rug-shoulder-carry.jpeg","/hub-main/assets/jute/jute-rug-studio-standing.jpeg","/hub-main/assets/jute/jute-table-runner-dining.jpeg","/hub-main/assets/jute/jute-team-sustainable-sack.jpeg","/hub-main/assets/jute/jute-tote-hanging-row.jpeg","/hub-main/assets/jute/jute-tote-studio-editorial.jpeg","/hub-main/assets/jute/jute-tote-urban-lifestyle.jpeg","/hub-main/assets/jute/jute-tote-workshop-table.jpeg","/hub-main/assets/jute/jute-twine-spool-macro.jpeg","/hub-main/assets/jute/jute-weaving-handloom.jpeg","/hub-main/assets/textiles/bathrobes-shelf-fall.jpg","/hub-main/assets/textiles/bathrobes-stacked.jpg","/hub-main/assets/textiles/blackout-curtains-factory.jpg","/hub-main/assets/textiles/chenille-throw-cape.jpg","/hub-main/assets/textiles/cushion-covers-scissors.jpg","/hub-main/assets/textiles/hero-bedsheet-toss.jpg","/hub-main/assets/textiles/jacquard-bedlinen-flying.jpg","/hub-main/assets/textiles/jacquard-bedlinen-macro.jpg","/hub-main/assets/textiles/jacquard-bedlinen-unroll.jpg","/hub-main/assets/textiles/kids-bedding-cape.jpg","/hub-main/assets/textiles/kids-bedding-jump.jpg","/hub-main/assets/textiles/mattress-protector-hands.jpg","/hub-main/assets/textiles/table-linen-action.jpg","/hub-main/assets/textiles/table-linen-folded.jpg","/hub-main/assets/textiles/terry-towels-droplet.jpg","/hub-main/assets/textiles/terry-towels-portrait.jpg","/hub-main/assets/textiles/terry-towels-stack.jpg","/hub-main/assets/textiles/waffle-towel-single.jpg","/hub-main/assets/thumbs/arutemika.jpg","/hub-main/assets/thumbs/handfilm-home.jpg","/hub-main/assets/thumbs/handfilm-tutorial.jpg","/hub-main/assets/thumbs/handsandhead-store.jpg","/hub-main/assets/thumbs/rakib-article.jpg","/hub-main/assets/thumbs/rawx-ai-studio-alt.jpg","/hub-main/assets/thumbs/rawx-ai-studio.jpg","/hub-main/assets/thumbs/rawx-b2b.jpg","/hub-main/assets/thumbs/rawx-denim.jpg","/hub-main/assets/thumbs/rawx-home.jpg","/hub-main/assets/thumbs/rawx-jute.jpg","/hub-main/assets/thumbs/rawx-master-os.jpg","/hub-main/assets/thumbs/rawx-textiles.jpg","/hub-main/assets/thumbs/rmg-home.jpg","/hub-main/assets/thumbs/rmg.png","/hub-main/assets/workflow-architect/apps-script-node.jpeg","/hub-main/assets/workflow-architect/codespaces-node.jpeg","/hub-main/assets/workflow-architect/command-center.jpeg","/hub-main/assets/workflow-architect/data-strategy.jpeg","/hub-main/assets/workflow-architect/ecosystem-diagram.jpeg"];
(function() {
  const path = window.location.pathname.toLowerCase();

  // =========================================================================
  // 1. GLOBAL STYLE OVERRIDES — FIX BUTTON COLLISIONS, KILL LAGGY CROSSHAIR
  // =========================================================================
  const style = document.createElement('style');
  style.textContent = `
    * { cursor: auto !important; box-sizing: border-box; }
    a, button { cursor: pointer !important; }
    html, body {
      background: #050507 !important;
      color: #f4f4f5 !important;
      overflow-x: hidden !important;
      margin: 0; padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    /* Hide legacy floating X/Y coordinate text & custom cursor remnants */
    [id*="cursor"], [class*="cursor-dot"], [class*="crosshair"], #coords, .coords {
      display: none !important; opacity: 0 !important; pointer-events: none !important;
    }

    /* Clean, Non-Overlapping Glass Header Fix */
    header, nav.top-nav {
      display: flex !important; align-items: center !important; justify-content: space-between !important;
      flex-wrap: wrap !important; gap: 16px !important;
      padding: 14px 32px !important;
      background: rgba(5,5,7,0.92) !important;
      backdrop-filter: blur(20px) !important;
      border-bottom: 1px solid rgba(255,255,255,0.1) !important;
      z-index: 80 !important;
    }
    header a, header button, nav a, nav button {
      position: relative !important; z-index: 2 !important;
      white-space: nowrap !important;
      letter-spacing: 0.14em !important;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
    }

    /* =========================================================================
       2. DUAL-BUFFER CINEMA STORY HERO (3-10s DYNAMIC CUTS)
       ========================================================================= */
    .mv-hero {
      position: relative; width: 100%; height: 92vh; min-height: 660px;
      display: flex; align-items: flex-end;
      padding: 92px 36px 52px;
      border-bottom: 1px solid rgba(255,255,255,0.12);
      overflow: hidden; background: #050507;
    }
    .mv-hero video, .mv-hero img.mv-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; transition: opacity 0.7s ease, transform 8s cubic-bezier(0.16, 1, 0.3, 1);
      filter: brightness(0.66) contrast(1.12);
    }
    .mv-hero video.active-cut { opacity: 1; transform: scale(1.07); z-index: 1; }
    .mv-hero video.standby-cut { opacity: 0; transform: scale(1.0); z-index: 0; }
    .mv-grad {
      position: absolute; inset: 0; z-index: 2;
      background:
        radial-gradient(circle at 75% 30%, rgba(225,29,72,0.14), transparent 55%),
        linear-gradient(to top, #050507 6%, rgba(5,5,7,0.25) 52%, rgba(5,5,7,0.75) 100%);
    }
    .mv-inner { position: relative; z-index: 3; max-width: 1200px; width: 100%; }

    /* Magnetic Brutalist Dimension Pills */
    .mv-nav {
      display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 24px;
      font-family: ui-monospace, monospace; font-size: 10px; letter-spacing: 0.14em;
    }
    .mv-btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 18px; border: 1px solid rgba(255,255,255,0.2);
      background: rgba(10,10,14,0.82); backdrop-filter: blur(12px);
      color: #f4f4f5; text-decoration: none; text-transform: uppercase;
      font-family: ui-monospace, monospace; font-size: 10px; letter-spacing: 0.14em;
      position: relative; overflow: hidden;
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s, box-shadow 0.25s, background 0.25s;
    }
    .mv-btn::before {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(120deg, transparent, rgba(230,199,156,0.22), transparent);
      transform: translateX(-100%); transition: transform 0.55s ease;
    }
    .mv-btn:hover::before { transform: translateX(100%); }
    .mv-btn:hover {
      transform: translateY(-2px);
      border-color: #e6c79c;
      box-shadow: 0 8px 24px rgba(225,29,72,0.28);
    }
    .mv-btn.active, .mv-btn.primary {
      background: #e11d48; border-color: #e11d48; color: #fff; font-weight: 700;
      box-shadow: 0 6px 22px rgba(225,29,72,0.38);
    }
    .mv-btn.champagne {
      background: #e6c79c; border-color: #e6c79c; color: #050507; font-weight: 800;
    }
    .mv-btn.champagne:hover { background: #fff; border-color: #fff; }

    /* Story Chapter Progress Bar */
    .mv-story-bar {
      display: flex; align-items: center; gap: 8px; margin-bottom: 18px; max-width: 560px;
    }
    .mv-seg {
      flex: 1; height: 4px; background: rgba(255,255,255,0.16); overflow: hidden; cursor: pointer;
      transition: height 0.2s;
    }
    .mv-seg:hover { height: 6px; }
    .mv-seg-fill { height: 100%; width: 0%; background: #e6c79c; transition: width 0.15s linear; }
    .mv-seg.done .mv-seg-fill { width: 100%; background: #e11d48; }
    .mv-cut-label {
      font-family: ui-monospace, monospace; font-size: 10px; letter-spacing: 0.14em;
      color: #e6c79c; white-space: nowrap;
    }

    .mv-tag {
      font-family: ui-monospace, monospace; font-size: 11px; letter-spacing: 0.16em;
      color: #e6c79c; text-transform: uppercase; display: block; margin-bottom: 10px;
    }
    .mv-title {
      font-size: clamp(40px, 6.8vw, 88px); font-weight: 900; line-height: 0.93;
      letter-spacing: -0.025em; margin: 0 0 18px; color: #fff; text-transform: uppercase;
    }
    .mv-title em { font-style: italic; font-weight: 300; color: #e6c79c; }
    .mv-sub { font-size: 15px; color: #d1d5db; max-width: 660px; line-height: 1.65; margin-bottom: 26px; }
    .mv-stats {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 14px;
      border-top: 1px solid rgba(255,255,255,0.14); padding-top: 18px;
      font-family: ui-monospace, monospace; font-size: 11px;
    }
    .mv-stat strong { display: block; font-size: 20px; color: #e6c79c; margin-bottom: 3px; }
    /* Pinned Top Dimension Bar — Zero Mid-Hero Floating Clutter */
    .mv-topbar {
      position: sticky; top: 0; left: 0; right: 0; z-index: 95;
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: 8px; padding: 10px 28px;
      background: rgba(5,5,7,0.94); backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.12);
    }
    .mv-nav {
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0;
    }
    .mv-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 8px 14px; border: 1px solid rgba(255,255,255,0.2);
      background: #111116; color: #f4f4f5; text-decoration: none; text-transform: uppercase;
      font-family: ui-monospace, monospace; font-size: 10px; font-weight: 600;
      letter-spacing: 0.12em; line-height: 1; white-space: nowrap;
      transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
    }
    .mv-btn:hover { transform: translateY(-1px); border-color: #e6c79c; background: #1a1a22; }
    .mv-btn.active, .mv-btn.primary { background: #e11d48; border-color: #e11d48; color: #fff; font-weight: 700; }
    .mv-btn.champagne { background: #e6c79c; border-color: #e6c79c; color: #050507; font-weight: 800; }
    .mv-btn.champagne:hover { background: #fff; border-color: #fff; }

    /* Compact, Unclipped Hero so B2B Controls & Stats Sit Cleanly in View */
    .mv-hero {
      position: relative; width: 100%; height: auto; min-height: 540px;
      display: flex; align-items: flex-end;
      padding: 56px 32px 36px;
      border-bottom: 1px solid rgba(255,255,255,0.12);
      overflow: hidden; background: #050507;
    }
    .mv-stats {
      display: grid; grid-template-columns: repeat(4, minmax(130px, 1fr)); gap: 16px;
      border-top: 1px solid rgba(255,255,255,0.16); padding-top: 16px; margin-top: 8px;
      font-family: ui-monospace, monospace; font-size: 11px;
    }
    @media (max-width: 768px) {
      .mv-stats { grid-template-columns: repeat(2, 1fr); }
      .mv-topbar { padding: 10px 16px; }
      .mv-hero { padding: 40px 20px 28px; min-height: 460px; }
    }

    /* =========================================================================
       3. TRANSFORMED B2B SPEC & TELEMETRY DECK (REPLACES BROKEN WHITE BLOCK)
       ========================================================================= */
    .mv-spec-deck {
      padding: 72px 36px; border-top: 1px solid rgba(255,255,255,0.1);
      background: radial-gradient(circle at 20% 20%, #160c10 0%, #050507 65%);
    }
    .mv-spec-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 22px; margin-top: 32px; perspective: 1200px;
    }
    .mv-spec-card {
      position: relative; background: linear-gradient(145deg, #111116 0%, #0a0a0d 100%);
      border: 1px solid rgba(255,255,255,0.12); padding: 28px;
      display: flex; flex-direction: column; justify-content: space-between; gap: 18px;
      transform-style: preserve-3d;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s, box-shadow 0.35s;
      overflow: hidden;
    }
    .mv-spec-card::after {
      content: ""; position: absolute; inset: -1px;
      background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(230,199,156,0.18), transparent 60%);
      opacity: 0; transition: opacity 0.3s; pointer-events: none;
    }
    .mv-spec-card:hover::after { opacity: 1; }
    .mv-spec-card:hover {
      transform: translateY(-8px) scale(1.02);
      border-color: #e6c79c;
      box-shadow: 0 24px 48px rgba(0,0,0,0.75), 0 0 28px rgba(225,29,72,0.22);
    }
    .mv-spec-val { font-size: 32px; font-weight: 900; color: #fff; letter-spacing: -0.02em; }
    .mv-spec-val span { color: #e11d48; }

    /* =========================================================================
       4. AUTO-GLIDING MULTI-TRACK KINETIC VIDEO SLIDERS + MASSIVE CARD HOVER
       ========================================================================= */
    .mv-section {
      padding: 60px 0; border-top: 1px solid rgba(255,255,255,0.09);
      background: #050507;
      content-visibility: auto; contain-intrinsic-size: auto 640px;
    }
    .mv-sec-head {
      padding: 0 36px 24px; display: flex; flex-wrap: wrap;
      justify-content: space-between; align-items: flex-end; gap: 16px;
    }
    .mv-sec-head h2 {
      font-size: clamp(26px, 3.8vw, 46px); font-weight: 900; margin: 0;
      letter-spacing: -0.02em; text-transform: uppercase;
    }
    .mv-arrows { display: flex; gap: 10px; }
    .mv-arrow {
      background: #121217; border: 1px solid rgba(255,255,255,0.18); color: #fff;
      width: 44px; height: 44px; font-size: 16px;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .mv-arrow:hover {
      border-color: #e6c79c; background: #e11d48; color: #fff; transform: scale(1.06);
    }

    .mv-rail {
      display: flex; gap: 20px; overflow-x: auto; padding: 8px 36px 20px;
      scrollbar-width: thin; scrollbar-color: #e11d48 #111;
    }
    .mv-rail::-webkit-scrollbar { height: 4px; }
    .mv-rail::-webkit-scrollbar-thumb { background: #e11d48; }
    .mv-rail .mv-card { flex: 0 0 315px; }

    .mv-grid-wrap { padding: 64px 36px; border-top: 1px solid rgba(255,255,255,0.09); background: #050507; }
    .mv-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(285px, 1fr)); gap: 22px; margin-top: 28px;
    }

    /* Massive Hover Effect Card */
    .mv-card {
      position: relative; background: #0d0d11; border: 1px solid rgba(255,255,255,0.1);
      overflow: hidden;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s, box-shadow 0.4s;
    }
    .mv-card:hover {
      transform: translateY(-8px) scale(1.025);
      border-color: #e6c79c;
      box-shadow: 0 22px 46px rgba(0,0,0,0.85), 0 0 26px rgba(225,29,72,0.32);
      z-index: 5;
    }
    .mv-media {
      position: relative; aspect-ratio: 3/4;
      background: radial-gradient(circle at 50% 30%, #261218 0%, #09090c 100%);
      overflow: hidden;
    }
    .mv-media video {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1;
      transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .mv-media img {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 2;
      transition: opacity 0.35s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .mv-card:hover .mv-media img { transform: scale(1.09); }
    .mv-card:hover .mv-media video { transform: scale(1.06); }
    .mv-card:hover .mv-media img.vid-ready { opacity: 0; }
    .mv-pill {
      position: absolute; top: 12px; left: 12px; z-index: 3;
      background: rgba(5,5,7,0.84); border: 1px solid rgba(255,255,255,0.2);
      color: #e6c79c; font-family: ui-monospace, monospace; font-size: 9px; padding: 4px 9px;
    }
    .mv-expand-badge {
      position: absolute; bottom: 12px; right: 12px; z-index: 3;
      background: #e11d48; color: #fff; font-family: ui-monospace, monospace;
      font-size: 9px; font-weight: 700; padding: 5px 10px;
      opacity: 0; transform: translateY(6px);
      transition: opacity 0.25s, transform 0.25s;
    }
    .mv-card:hover .mv-expand-badge { opacity: 1; transform: translateY(0); }
    .mv-meta {
      padding: 14px 16px; font-family: ui-monospace, monospace; font-size: 10px;
      letter-spacing: 0.1em; display: flex; justify-content: space-between; align-items: center;
      border-top: 1px solid rgba(255,255,255,0.07);
    }

    /* Full-Screen Cinema Reel Modal */
    .mv-modal {
      position: fixed; inset: 0; background: rgba(0,0,0,0.9); backdrop-filter: blur(14px);
      z-index: 120; display: none; align-items: center; justify-content: center; padding: 24px;
    }
    .mv-modal.open { display: flex; }
    .mv-modal-box {
      width: 100%; max-width: 900px; background: #0c0c10; border: 1px solid rgba(255,255,255,0.18);
      display: grid; grid-template-columns: 1.15fr 1fr; overflow: hidden; max-height: 90vh;
    }
    @media (max-width: 768px) { .mv-modal-box { grid-template-columns: 1fr; } }
    .mv-modal-media { position: relative; min-height: 440px; background: #050507; }
    .mv-modal-media video, .mv-modal-media img {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
    }
    .mv-modal-info { padding: 32px; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; }
  `;
  document.head.appendChild(style);

  // =========================================================================
  // 2. DISTINCT DIMENSION STORIES PER PAGE
  // =========================================================================
  const STORIES = {
    HUB: {
      key: 'HUB',
      tag: 'DIMENSION 01 // SECOND-SKIN & SENSUAL ARCHITECTURE',
      title: 'ANATOMY OF <em>Desire</em>',
      sub: 'Intimate contour, micro-modal compression, and sculptural silhouettes filmed inside the Dhaka atelier. Experience continuous cinema cuts and multi-track kinetic reels.',
      clipOffset: 0,
      chapters: ['01 // THE GAZE', '02 // HIP CONTOUR', '03 // SILK & SHADOW', '04 // TENSION FIT', '05 // NIGHT REEL'],
      stats: [['1,700+', 'INTIMATE ARCHIVE'], ['1,500+', 'HUB SPECIMENS'], ['316L STEEL', 'SURGICAL HARDWARE'], ['72 HOURS', 'PROTOTYPE DISPATCH']]
    },
    B2B: {
      key: 'B2B',
      tag: 'DIMENSION 02 // COMMERCIAL PRODUCTION ENGINE V3',
      title: 'RAWX <em>//</em> ENGINE',
      sub: 'Factory-direct wholesale terminal featuring 766+ verified production frames. Inspect construction, pull tech-packs, and commission bulk runs at MOQ 120 pcs.',
      clipOffset: 10,
      chapters: ['01 // ATELIER FLOOR', '02 // SEAM TENSION', '03 // MESH WEAVE', '04 // HARDWARE TEST', '05 // EXPORT LINE'],
      stats: [['766', 'VERIFIED FRAMES'], ['1,000M / 3D', 'FABRIC CAPACITY'], ['MOQ 120', 'DIRECT RUNS'], ['FOB / EXW', 'DHAKA GLOBAL']]
    },
    DUAL: {
      key: 'DUAL',
      tag: 'DIMENSION 03 // SERIOUS HARDWARE vs CANDY POLARITY',
      title: 'STRAPPED <em>In Steel</em>',
      sub: 'Tactical cage backs, matte steel rings, and high-saturation editorial silhouettes engineered for zero-compromise visual impact.',
      clipOffset: 20,
      chapters: ['01 // CAGE BACK', '02 // STEEL RINGS', '03 // CANDY DROP', '04 // SCULPTED WAIST', '05 // RUNWAY CUT'],
      stats: [['MODE 01', 'SERIOUS HARDWARE'], ['MODE 02', 'CANDY EDITORIAL'], ['±1.2MM', 'STITCH TOLERANCE'], ['99.2%', 'LASER CAD NEST']]
    },
    ABOUT: {
      key: 'ABOUT',
      tag: 'DIMENSION 04 // RAKIB HIMON & HANDS & HEAD MONOGRAPH',
      title: 'BANGLADESH TO <em>Global</em>',
      sub: '25+ years of Dhaka manufacturing mastery fused with AI cinema architecture by Rakib Himon. No middlemen, no seasonal filler—pure construction.',
      clipOffset: 30,
      chapters: ['01 // THE ARCHITECT', '02 // DHAKA ATELIER', '03 // HANDFILM LAB', '04 // RAW MATERIAL', '05 // GLOBAL EXPORT'],
      stats: [['EST. 2006', 'HANDS & HEAD'], ['25+ YRS', 'EXPORT MASTERY'], ['HANDFILM', 'AI CINEMA LAB'], ['ZERO', 'SHOWROOM MARKUP']]
    }
  };

  let cfg = STORIES.HUB;
  if (path.includes('index-b2b')) cfg = STORIES.B2B;
  else if (path.includes('dual-mode')) cfg = STORIES.DUAL;
  else if (path.includes('index-about')) cfg = STORIES.ABOUT;

  // =========================================================================
  // 3. REPLACE BROKEN UNSTYLED WHITE SECTION WITH 3D INTERACTIVE SPEC DECK
  // =========================================================================
  function upgradeBrokenSection() {
    document.querySelectorAll('div, section, main, header').forEach(el => {
      if (el.id && el.id.startsWith('mv-')) return;
      const txt = (el.innerText || '').trim();
      const bg = window.getComputedStyle(el).backgroundColor;
      if (txt.startsWith('RAWx_ARCHIIVE') || (bg === 'rgb(255, 255, 255)' && txt.includes('Wholesale Procurement Terminal'))) {
        el.style.display = 'none';
      }
    });

    if (document.getElementById('mv-spec-deck')) return;
    const deck = document.createElement('section');
    deck.id = 'mv-spec-deck';
    deck.className = 'mv-spec-deck';
    deck.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px;">
        <div>
          <span class="mv-tag">FACTORY-DIRECT TELEMETRY // BANGLADESH TO GLOBAL</span>
          <h2 style="font-size:clamp(28px,4.2vw,52px);font-weight:900;margin:0;text-transform:uppercase;">WHOLESALE &amp; ATELIER PROTOCOL</h2>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="https://wa.me/8801711000000?text=RAWx%2072H%20Prototype%20%26%20Tech-Pack%20Request" target="_blank" class="mv-btn champagne">REQUEST 72H PROTOTYPE ↗</a>
          <a href="/hub-main/index-b2b.html" class="mv-btn primary">OPEN 766-FRAME B2B ENGINE →</a>
        </div>
      </div>
      <div class="mv-spec-grid">
        <div class="mv-spec-card" onmousemove="mvTilt(event, this)">
          <span class="mv-tag" style="margin:0;">01 // ORIGIN &amp; MILL</span>
          <div class="mv-spec-val">DHAKA, <span>BD</span></div>
          <p style="font-size:13px;color:#9ca3af;line-height:1.6;margin:0;">Direct manufacturing inside HANDS &amp; HEAD. Ready to produce 1,000 meters of any custom knit or mesh fabric in 3 days.</p>
          <span class="mv-tag" style="margin:0;color:#fff;">ZERO MIDDLEMAN MARKUP</span>
        </div>
        <div class="mv-spec-card" onmousemove="mvTilt(event, this)">
          <span class="mv-tag" style="margin:0;">02 // SAMPLING &amp; LEAD TIME</span>
          <div class="mv-spec-val">72H <span>/ 25D</span></div>
          <p style="font-size:13px;color:#9ca3af;line-height:1.6;margin:0;">72-hour physical sample dispatch via DHL/FedEx air. Full bulk production completed in 25–35 days at MOQ 120 pcs.</p>
          <span class="mv-tag" style="margin:0;color:#fff;">INCOTERMS: FOB / EXW / DDP</span>
        </div>
        <div class="mv-spec-card" onmousemove="mvTilt(event, this)">
          <span class="mv-tag" style="margin:0;">03 // HARDWARE &amp; TENSION</span>
          <div class="mv-spec-val">316L <span>STEEL</span></div>
          <p style="font-size:13px;color:#9ca3af;line-height:1.6;margin:0;">Surgical-grade stainless rings, sliders, and clasps paired with ±1.2mm 4-needle flatlock tension seams.</p>
          <span class="mv-tag" style="margin:0;color:#fff;">99.2% CAD LASER NESTING</span>
        </div>
        <div class="mv-spec-card" onmousemove="mvTilt(event, this)">
          <span class="mv-tag" style="margin:0;">04 // LIVE ARCHIVE</span>
          <div class="mv-spec-val">3,200<span>+</span></div>
          <p style="font-size:13px;color:#9ca3af;line-height:1.6;margin:0;">Every frame is a live production reference—spec it, inspect fit videos, or license the digital stack on Storyboard.handsandhead.com.</p>
          <a href="https://storyboard.handsandhead.com" target="_blank" class="mv-btn" style="align-self:flex-start;">STORYBOARD.HANDSANDHEAD ↗</a>
        </div>
      </div>
    `;
    document.body.appendChild(deck);
  }

  window.mvTilt = function(e, card) {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  };

  // =========================================================================
  // 4. HERO DUAL-BUFFER STORY SEQUENCER
  // =========================================================================
  function buildHero(videos, images) {
    if (document.getElementById('mv-hero-root')) return;
        let topbar = document.getElementById('mv-topbar-root');
    if (!topbar) {
      topbar = document.createElement('div');
      topbar.id = 'mv-topbar-root';
      topbar.className = 'mv-topbar';
      topbar.innerHTML = \<nav class="mv-nav">
          <a href="/" class="mv-btn">← MASTER ATELIER</a>
          <a href="/hub-main/" class="mv-btn ${cfg.key==='HUB'?'active':''}">01 // SECOND-SKIN HUB</a>
          <a href="/hub-main/index-b2b.html" class="mv-btn ${cfg.key==='B2B'?'active':''}">02 // B2B ENGINE (766)</a>
          <a href="/hub-main/rawx-catalogue-dual-mode.html" class="mv-btn ${cfg.key==='DUAL'?'active':''}">03 // DUAL MODE</a>
          <a href="/hub-main/index-about.html" class="mv-btn ${cfg.key==='ABOUT'?'active':''}">04 // ARCHITECT DOSSIER</a>
          <a href="/rawx-lingerie-main/" class="mv-btn champagne">05 // INTIMATE FLAGSHIP ↗</a>
        </nav>\;
      document.body.insertBefore(topbar, document.body.firstChild);
    }
    const hero = document.createElement('section');
    hero.id = 'mv-hero-root';
    hero.className = 'mv-hero';

    const clips = [];
    for (let i = 0; i < 5; i++) {
      const v = videos.length ? videos[(cfg.clipOffset + i * 3) % videos.length] : '';
      const dur = 4 + ((i * 2) % 5); // 4s to 8s dynamic story cuts
      const pos = i % 2 === 0 ? '50% 20%' : '50% 62%';
      clips.push({ src: v, dur: dur, pos: pos, label: cfg.chapters[i] });
    }
    const fallbackImg = images.length ? images[cfg.clipOffset % images.length] : '';

    hero.innerHTML = `
      <img class="mv-bg" src="${fallbackImg}" alt="RAWx" onerror="this.style.display='none'" />
      <video id="mv-vid-a" class="active-cut" muted playsinline></video>
      <video id="mv-vid-b" class="standby-cut" muted playsinline></video>
      <div class="mv-grad"></div>
      <div class="mv-inner">
        

        <div class="mv-story-bar">
          ${clips.map((_, idx) => `<div class="mv-seg" data-seg="${idx}"><div class="mv-seg-fill" id="mv-fill-${idx}"></div></div>`).join('')}
          <span class="mv-cut-label" id="mv-cut-label">${clips[0].label}</span>
        </div>

        <span class="mv-tag">${cfg.tag}</span>
        <h1 class="mv-title">${cfg.title}</h1>
        <p class="mv-sub">${cfg.sub}</p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px;">
          <a href="#mv-sliders-root" class="mv-btn champagne">EXPLORE KINETIC REELS ↓</a>
          <a href="/rawx-motion-lab/" class="mv-btn">OPEN MOTION LAB ↗</a>
        </div>
        <div class="mv-stats">
          ${cfg.stats.map(s => `<div class="mv-stat"><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join('')}
        </div>
      </div>
    `;

    const topNav = document.querySelector('header');
    if (topNav && window.getComputedStyle(topNav).position === 'fixed') {
      topNav.parentNode.insertBefore(hero, topNav.nextSibling);
    } else {
      document.body.insertBefore(hero, document.body.firstChild);
    }

    if (!videos.length) return;
    let currentClip = 0, activeSlot = 'a', elapsed = 0;
    const vidA = document.getElementById('mv-vid-a');
    const vidB = document.getElementById('mv-vid-b');

    function playClip(idx) {
      currentClip = idx % clips.length;
      elapsed = 0;
      const c = clips[currentClip];
      const nextVid = activeSlot === 'a' ? vidB : vidA;
      const prevVid = activeSlot === 'a' ? vidA : vidB;
      activeSlot = activeSlot === 'a' ? 'b' : 'a';

      nextVid.src = c.src;
      nextVid.style.objectPosition = c.pos;
      nextVid.currentTime = (currentClip * 1.2) % 3;
      nextVid.play().then(() => {
        nextVid.className = 'active-cut';
        prevVid.className = 'standby-cut';
        setTimeout(() => prevVid.pause(), 700);
      }).catch(() => {});

      document.getElementById('mv-cut-label').textContent = c.label + ' (' + c.dur + 'S)';
      clips.forEach((_, sIdx) => {
        const seg = document.querySelector(`.mv-seg[data-seg="${sIdx}"]`);
        const fill = document.getElementById(`mv-fill-${sIdx}`);
        if (sIdx < currentClip) { seg.classList.add('done'); fill.style.width = '100%'; }
        else { seg.classList.remove('done'); fill.style.width = '0%'; }
      });
    }

    document.querySelectorAll('.mv-seg').forEach(seg => {
      seg.addEventListener('click', () => playClip(parseInt(seg.dataset.seg, 10)));
    });

    playClip(0);
    setInterval(() => {
      elapsed += 0.2;
      const dur = clips[currentClip].dur;
      const fill = document.getElementById(`mv-fill-${currentClip}`);
      if (fill) fill.style.width = Math.min(100, (elapsed / dur) * 100) + '%';
      if (elapsed >= dur) playClip(currentClip + 1);
    }, 200);
  }

  // =========================================================================
  // 5. 4 AUTO-GLIDING KINETIC VIDEO SLIDERS + INFINITE STREAM + LIGHTBOX
  // =========================================================================
  const livePool = new Set();
  window.mvPlay = function(card) {
    const v = card.querySelector('video');
    const img = card.querySelector('img');
    if (!v) return;
    if (!v.src && v.dataset.src) v.src = v.dataset.src;
    if (livePool.size >= 4) {
      const oldest = livePool.values().next().value;
      if (oldest && oldest !== v) { oldest.pause(); livePool.delete(oldest); }
    }
    livePool.add(v);
    v.play().then(() => { if (img) img.classList.add('vid-ready'); }).catch(() => {});
  };
  window.mvPause = function(card) {
    const v = card.querySelector('video');
    const img = card.querySelector('img');
    if (img) img.classList.remove('vid-ready');
    if (!v) return;
    v.pause();
    livePool.delete(v);
  };

  window.mvOpenLightbox = function(img, vid, title) {
    let modal = document.getElementById('mv-lightbox');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'mv-lightbox';
      modal.className = 'mv-modal';
      modal.onclick = e => { if (e.target === modal) modal.classList.remove('open'); };
      modal.innerHTML = `
        <div class="mv-modal-box">
          <div class="mv-modal-media">
            <img id="mv-lb-img" alt="Specimen" />
            <video id="mv-lb-vid" autoplay muted loop playsinline></video>
          </div>
          <div class="mv-modal-info">
            <div>
              <span class="mv-tag">CINEMA REEL INSPECTION</span>
              <h3 id="mv-lb-title" style="font-size:26px;font-weight:900;margin:0 0 12px;"></h3>
              <p style="font-size:13px;color:#9ca3af;line-height:1.6;">High-definition atelier capture from the RAWx Dhaka production archive. Available for direct D2C order or 72H private-label sampling.</p>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <a href="https://wa.me/8801711000000?text=RAWx%20Specimen%20Inquiry" target="_blank" class="mv-btn champagne" style="justify-content:center;">COMMISSION THIS SPECIMEN ↗</a>
              <button onclick="document.getElementById('mv-lightbox').classList.remove('open')" class="mv-btn" style="justify-content:center;">CLOSE PREVIEW ✕</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
    document.getElementById('mv-lb-title').textContent = title;
    const lImg = document.getElementById('mv-lb-img');
    const lVid = document.getElementById('mv-lb-vid');
    lImg.src = img || '';
    lImg.style.display = img ? 'block' : 'none';
    if (vid) { lVid.src = vid; lVid.style.display = 'block'; lVid.play().catch(() => {}); }
    else lVid.style.display = 'none';
    modal.classList.add('open');
  };

  function makeCard(img, vid, idx, tag) {
    const pos = idx % 2 === 0 ? '50% 20%' : '50% 62%';
    const focus = idx % 2 === 0 ? 'FACIAL // GAZE' : 'HIP // CONTOUR';
    const title = `SPECIMEN #${String(idx + 1).padStart(4, '0')}`;
    return `
      <div class="mv-card" onclick="mvOpenLightbox('${img}','${vid}','${title}')" onmouseenter="mvPlay(this)" onmouseleave="mvPause(this)">
        <div class="mv-media">
          <span class="mv-pill">${tag} · ${focus}</span>
          <span class="mv-expand-badge">EXPAND REEL ↗</span>
          ${vid ? `<video data-src="${vid}" src="${vid}#t=0.2" style="object-position:${pos}" muted loop playsinline preload="metadata" onerror="this.remove()"></video>` : ''}
          ${img ? `<img src="${img}" style="object-position:${pos}" loading="lazy" onerror="this.remove()" />` : ''}
        </div>
        <div class="mv-meta">
          <span>${title}</span>
          <span style="color:#e6c79c;">${vid ? '▶ LIVE MOTION' : 'ATELIER STILL'}</span>
        </div>
      </div>
    `;
  }

  function buildSlidersAndStream(videos, images) {
    if (document.getElementById('mv-sliders-root')) return;
    const container = document.createElement('div');
    container.id = 'mv-sliders-root';

    const rails = [
      { id: 'mv-rail-1', dir: 0.65, sub: 'TRACK 01 // AUTO-GLIDING FACIAL & EXPRESSION REELS', title: 'INTIMATE GAZE KINETIC SLIDER', offset: cfg.clipOffset + 2 },
      { id: 'mv-rail-2', dir: -0.65, sub: 'TRACK 02 // REVERSE-FLOW CONTOUR & SILHOUETTE', title: 'HIP & SECOND-SKIN MOTION SLIDER', offset: cfg.clipOffset + 16 },
      { id: 'mv-rail-3', dir: 0.75, sub: 'TRACK 03 // 316L HARDWARE & TACTILE CONSTRUCTION', title: 'STEEL & HARNESS RUNWAY SLIDER', offset: cfg.clipOffset + 30 },
      { id: 'mv-rail-4', dir: -0.55, sub: 'TRACK 04 // MOTION LAB & HANDFILM CINEMA ARCHIVE', title: 'RAWx MOTION LAB SPOTLIGHT SLIDER', offset: cfg.clipOffset + 44 }
    ];

    let html = rails.map((r, rIdx) => {
      let cards = '';
      for (let i = 0; i < 16; i++) {
        const idx = r.offset + i;
        const img = images.length ? images[idx % images.length] : '';
        const vid = videos.length ? videos[idx % videos.length] : '';
        cards += makeCard(img, vid, idx, 'TRACK 0' + (rIdx + 1));
      }
      return `
        <section class="mv-section">
          <div class="mv-sec-head">
            <div>
              <span class="mv-tag">${r.sub}</span>
              <h2>${r.title}</h2>
            </div>
            <div class="mv-arrows">
              <button class="mv-arrow" onclick="document.getElementById('${r.id}').scrollBy({left:-660,behavior:'smooth'})">←</button>
              <button class="mv-arrow" onclick="document.getElementById('${r.id}').scrollBy({left:660,behavior:'smooth'})">→</button>
            </div>
          </div>
          <div id="${r.id}" class="mv-rail" data-dir="${r.dir}">${cards}</div>
        </section>
      `;
    }).join('');

    html += `
      <section class="mv-grid-wrap">
        <span class="mv-tag">UNLIMITED AUTO-LOADING ARCHIVE // 3,200+ LIVE FRAMES</span>
        <h2 style="font-size:clamp(28px,4vw,48px);font-weight:900;margin:0;text-transform:uppercase;">COMPLETE MULTI-DIMENSIONAL CATALOGUE</h2>
        <div id="mv-infinite-grid" class="mv-grid"></div>
        <div id="mv-sentinel" style="padding:44px 0;text-align:center;font-family:monospace;font-size:11px;color:#e6c79c;">LOADING NEXT ARCHIVE WAVE...</div>
      </section>
    `;

    container.innerHTML = html;
    document.body.appendChild(container);

    // Smooth 60fps auto-glide engine for all 4 rails (pauses automatically when user hovers or touches)
    const railEls = rails.map(r => {
      const el = document.getElementById(r.id);
      let paused = false;
      el.addEventListener('mouseenter', () => paused = true);
      el.addEventListener('mouseleave', () => paused = false);
      el.addEventListener('touchstart', () => paused = true, { passive: true });
      el.addEventListener('touchend', () => paused = false);
      if (r.dir < 0) el.scrollLeft = 1800;
      return { el, dir: r.dir, isPaused: () => paused };
    });

    function glideLoop() {
      for (const item of railEls) {
        if (!item.isPaused() && item.el.offsetParent !== null) {
          item.el.scrollLeft += item.dir;
          if (item.dir > 0 && item.el.scrollLeft >= item.el.scrollWidth - item.el.clientWidth - 2) {
            item.el.scrollLeft = 0;
          } else if (item.dir < 0 && item.el.scrollLeft <= 2) {
            item.el.scrollLeft = item.el.scrollWidth - item.el.clientWidth - 4;
          }
        }
      }
      requestAnimationFrame(glideLoop);
    }
    requestAnimationFrame(glideLoop);

    // Infinite scroll loader
    let fullImgs = images.slice();
    let fullVids = videos.slice();
    let streamIdx = cfg.clipOffset + 60;

    function loadNextWave() {
      const grid = document.getElementById('mv-infinite-grid');
      if (!grid || (!fullImgs.length && !fullVids.length)) return;
      let batch = '';
      for (let i = 0; i < 16; i++) {
        const cur = streamIdx++;
        const img = fullImgs.length ? fullImgs[cur % fullImgs.length] : '';
        const vid = fullVids.length ? fullVids[cur % fullVids.length] : '';
        batch += makeCard(img, vid, cur, 'ARCHIVE');
      }
      grid.insertAdjacentHTML('beforeend', batch);
    }

    loadNextWave();
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) loadNextWave();
    }, { rootMargin: '650px' }).observe(document.getElementById('mv-sentinel'));

    fetch('/rawx-root/lingerie-manifest.json').then(r => r.json()).then(d => {
      if (d.images && d.images.length) fullImgs = d.images;
      if (d.videos && d.videos.length) fullVids = d.videos;
    }).catch(() => {});
  }

  function boot() {
    buildHero(SEED_VIDS, SEED_IMGS);
    upgradeBrokenSection();
    buildSlidersAndStream(SEED_VIDS, SEED_IMGS);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

