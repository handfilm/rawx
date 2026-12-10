const SEED_VIDS = ["/rawx-lingerie-main/assets/videos/ash (1).mp4","/rawx-lingerie-main/assets/videos/ash (10).mp4","/rawx-lingerie-main/assets/videos/ash (11).mp4","/rawx-lingerie-main/assets/videos/ash (12).mp4","/rawx-lingerie-main/assets/videos/ash (2).mp4","/rawx-lingerie-main/assets/videos/ash (3).mp4","/rawx-lingerie-main/assets/videos/ash (4).mp4","/rawx-lingerie-main/assets/videos/ash (5).mp4","/rawx-lingerie-main/assets/videos/ash (6).mp4","/rawx-lingerie-main/assets/videos/ash (7).mp4","/rawx-lingerie-main/assets/videos/ash (8).mp4","/rawx-lingerie-main/assets/videos/ash (9).mp4","/rawx-lingerie-main/assets/videos/generated_video (28).mp4","/rawx-lingerie-main/assets/videos/ileana (1).mp4","/rawx-lingerie-main/assets/videos/ileana (2).mp4","/rawx-lingerie-main/assets/videos/ileana (3).mp4","/rawx-lingerie-main/assets/videos/ileana (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (1).mp4","/rawx-lingerie-main/assets/videos/kareena-k (10).mp4","/rawx-lingerie-main/assets/videos/kareena-k (11).mp4","/rawx-lingerie-main/assets/videos/kareena-k (12).mp4","/rawx-lingerie-main/assets/videos/kareena-k (13).mp4","/rawx-lingerie-main/assets/videos/kareena-k (14).mp4","/rawx-lingerie-main/assets/videos/kareena-k (15).mp4","/rawx-lingerie-main/assets/videos/kareena-k (16).mp4","/rawx-lingerie-main/assets/videos/kareena-k (17).mp4","/rawx-lingerie-main/assets/videos/kareena-k (18).mp4","/rawx-lingerie-main/assets/videos/kareena-k (19).mp4","/rawx-lingerie-main/assets/videos/kareena-k (2).mp4","/rawx-lingerie-main/assets/videos/kareena-k (20).mp4","/rawx-lingerie-main/assets/videos/kareena-k (21).mp4","/rawx-lingerie-main/assets/videos/kareena-k (22).mp4","/rawx-lingerie-main/assets/videos/kareena-k (23).mp4","/rawx-lingerie-main/assets/videos/kareena-k (24).mp4","/rawx-lingerie-main/assets/videos/kareena-k (25).mp4","/rawx-lingerie-main/assets/videos/kareena-k (26).mp4","/rawx-lingerie-main/assets/videos/kareena-k (27).mp4","/rawx-lingerie-main/assets/videos/kareena-k (28).mp4","/rawx-lingerie-main/assets/videos/kareena-k (29).mp4","/rawx-lingerie-main/assets/videos/kareena-k (3).mp4","/rawx-lingerie-main/assets/videos/kareena-k (30).mp4","/rawx-lingerie-main/assets/videos/kareena-k (4).mp4","/rawx-lingerie-main/assets/videos/kareena-k (5).mp4","/rawx-lingerie-main/assets/videos/kareena-k (6).mp4","/rawx-lingerie-main/assets/videos/kareena-k (7).mp4","/rawx-lingerie-main/assets/videos/kareena-k (8).mp4","/rawx-lingerie-main/assets/videos/kareena-k (9).mp4","/rawx-lingerie-main/assets/videos/nayanthara (1).mp4","/rawx-lingerie-main/assets/videos/nayanthara (2).mp4","/rawx-lingerie-main/assets/videos/nayanthara (3).mp4","/rawx-lingerie-main/assets/videos/nayanthara (4).mp4","/rawx-lingerie-main/assets/videos/nayanthara (5).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (1).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (10).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (11).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (12).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (13).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (14).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (15).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (16).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (17).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (18).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (19).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (2).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (20).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (3).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (4).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (5).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (6).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (7).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (8).mp4","/rawx-lingerie-main/assets/videos/parineeti-c (9).mp4"];
const SEED_IMGS = ["/hub-main/assets/images/activewear (1).png","/hub-main/assets/images/activewear (10).png","/hub-main/assets/images/activewear (11).png","/hub-main/assets/images/activewear (12).png","/hub-main/assets/images/activewear (13).png","/hub-main/assets/images/activewear (14).png","/hub-main/assets/images/activewear (15).png","/hub-main/assets/images/activewear (16).png","/hub-main/assets/images/activewear (17).png","/hub-main/assets/images/activewear (18).png","/hub-main/assets/images/activewear (19).png","/hub-main/assets/images/activewear (2).png","/hub-main/assets/images/activewear (20).png","/hub-main/assets/images/activewear (21).png","/hub-main/assets/images/activewear (22).png","/hub-main/assets/images/activewear (23).png","/hub-main/assets/images/activewear (24).png","/hub-main/assets/images/activewear (25).png","/hub-main/assets/images/activewear (26).png","/hub-main/assets/images/activewear (27).png","/hub-main/assets/images/activewear (3).png","/hub-main/assets/images/activewear (4).png","/hub-main/assets/images/activewear (5).png","/hub-main/assets/images/activewear (6).png","/hub-main/assets/images/activewear (7).png","/hub-main/assets/images/activewear (8).png","/hub-main/assets/images/activewear (9).png","/hub-main/assets/jute/jute-doormat-geometric.jpeg","/hub-main/assets/jute/jute-fiber-tensile-test.jpeg","/hub-main/assets/jute/jute-home-bundle-family.jpeg","/hub-main/assets/jute/jute-matting-rolls-factory.jpeg","/hub-main/assets/jute/jute-rug-rollout-warehouse.jpeg","/hub-main/assets/jute/jute-rug-shoulder-carry.jpeg","/hub-main/assets/jute/jute-rug-studio-standing.jpeg","/hub-main/assets/jute/jute-table-runner-dining.jpeg","/hub-main/assets/jute/jute-team-sustainable-sack.jpeg","/hub-main/assets/jute/jute-tote-hanging-row.jpeg","/hub-main/assets/jute/jute-tote-studio-editorial.jpeg","/hub-main/assets/jute/jute-tote-urban-lifestyle.jpeg","/hub-main/assets/jute/jute-tote-workshop-table.jpeg","/hub-main/assets/jute/jute-twine-spool-macro.jpeg","/hub-main/assets/jute/jute-weaving-handloom.jpeg","/hub-main/assets/textiles/bathrobes-shelf-fall.jpg","/hub-main/assets/textiles/bathrobes-stacked.jpg","/hub-main/assets/textiles/blackout-curtains-factory.jpg","/hub-main/assets/textiles/chenille-throw-cape.jpg","/hub-main/assets/textiles/cushion-covers-scissors.jpg","/hub-main/assets/textiles/hero-bedsheet-toss.jpg","/hub-main/assets/textiles/jacquard-bedlinen-flying.jpg","/hub-main/assets/textiles/jacquard-bedlinen-macro.jpg","/hub-main/assets/textiles/jacquard-bedlinen-unroll.jpg","/hub-main/assets/textiles/kids-bedding-cape.jpg","/hub-main/assets/textiles/kids-bedding-jump.jpg","/hub-main/assets/textiles/mattress-protector-hands.jpg","/hub-main/assets/textiles/table-linen-action.jpg","/hub-main/assets/textiles/table-linen-folded.jpg","/hub-main/assets/textiles/terry-towels-droplet.jpg","/hub-main/assets/textiles/terry-towels-portrait.jpg","/hub-main/assets/textiles/terry-towels-stack.jpg","/hub-main/assets/textiles/waffle-towel-single.jpg","/hub-main/assets/thumbs/arutemika.jpg","/hub-main/assets/thumbs/handfilm-home.jpg","/hub-main/assets/thumbs/handfilm-tutorial.jpg","/hub-main/assets/thumbs/handsandhead-store.jpg","/hub-main/assets/thumbs/rakib-article.jpg","/hub-main/assets/thumbs/rawx-ai-studio-alt.jpg","/hub-main/assets/thumbs/rawx-ai-studio.jpg","/hub-main/assets/thumbs/rawx-b2b.jpg","/hub-main/assets/thumbs/rawx-denim.jpg","/hub-main/assets/thumbs/rawx-home.jpg","/hub-main/assets/thumbs/rawx-jute.jpg","/hub-main/assets/thumbs/rawx-master-os.jpg","/hub-main/assets/thumbs/rawx-textiles.jpg","/hub-main/assets/thumbs/rmg-home.jpg","/hub-main/assets/thumbs/rmg.png","/hub-main/assets/workflow-architect/apps-script-node.jpeg","/hub-main/assets/workflow-architect/codespaces-node.jpeg","/hub-main/assets/workflow-architect/command-center.jpeg","/hub-main/assets/workflow-architect/data-strategy.jpeg","/hub-main/assets/workflow-architect/ecosystem-diagram.jpeg","/hub-main/assets/workflow-architect/intro-portrait.jpeg","/hub-main/assets/workflow-architect/pc-station.jpeg","/hub-main/assets/workflow-architect/tablet-layer.jpeg","/hub-main/assets/workflow-architect/tactical-mobile.jpeg","/hub-main/assets/workflow-architect/termux-terminal.jpeg","/hub-main/assets/workflow-architect/workflow-architect (3).jpeg","/hub-main/assets/workflow-architect/workflow-architect (4).jpeg","/hub-main/assets/workflow-architect/workflow-architect (5).jpeg","/hub-main/assets/workflow-architect/workflow-architect (6).jpeg","/hub-main/assets/workflow-architect/workflow-architect (7).jpeg"];
(function() {
  const path = window.location.pathname.toLowerCase();

  // Clean any UTF-8 mojibake across the DOM (e.g. EN â–¼ -> EN ▼, FW26 — -> FW26 —)
  function sanitizeText(root) {
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null, false);
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && (n.nodeValue.includes('\u00C2') || n.nodeValue.includes('\u00E2'))) {
        n.nodeValue = n.nodeValue
          .replace(/\u00C2\u00B7/g, '\u00B7')
          .replace(/\u00C2\u00B0/g, '\u00B0')
          .replace(/\u00C2\u00B1/g, '\u00B1')
          .replace(/\u00E2\u20AC\u201D/g, '\u2014')
          .replace(/\u00E2\u20AC\u201C/g, '\u2013')
          .replace(/\u00E2\u2020\u2019/g, '\u2192')
          .replace(/\u00E2\u2013\u00BC/g, '\u25BC')
          .replace(/\u00E2\u2013\u00B6/g, '\u25B6')
          .replace(/\u00C2/g, '');
      }
    }
  }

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

    /* Kill legacy floating crosshair coordinates (X395 Y522) */
    [id*="cursor"], [class*="cursor"], [class*="crosshair"], #coords, .coords {
      display: none !important; opacity: 0 !important; pointer-events: none !important;
    }

    /* Sticky Top Dimension Bar */
    .mv-topbar {
      position: sticky; top: 0; left: 0; right: 0; z-index: 95;
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
      gap: 8px; padding: 10px 28px;
      background: rgba(5,5,7,0.94); backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.12);
    }
    .mv-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0; }
    .mv-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 8px 14px; border: 1px solid rgba(255,255,255,0.2);
      background: #111116; color: #f4f4f5; text-decoration: none; text-transform: uppercase;
      font-family: ui-monospace, monospace; font-size: 10px; font-weight: 600;
      letter-spacing: 0.12em; line-height: 1; white-space: nowrap;
      position: relative; overflow: hidden;
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s, background 0.25s, box-shadow 0.25s;
    }
    .mv-btn:hover { transform: translateY(-2px); border-color: #e6c79c; background: #1a1a22; box-shadow: 0 8px 20px rgba(225,29,72,0.25); }
    .mv-btn.active, .mv-btn.primary { background: #e11d48; border-color: #e11d48; color: #fff; font-weight: 700; }
    .mv-btn.champagne { background: #e6c79c; border-color: #e6c79c; color: #050507; font-weight: 800; }
    .mv-btn.champagne:hover { background: #fff; border-color: #fff; }

    /* Compact Dual-Buffer Cinema Hero */
    .mv-hero {
      position: relative; width: 100%; min-height: 560px;
      display: flex; align-items: flex-end;
      padding: 56px 32px 38px;
      border-bottom: 1px solid rgba(255,255,255,0.12);
      overflow: hidden; background: #050507;
    }
    .mv-hero video, .mv-hero img.mv-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; transition: opacity 0.7s ease, transform 8s cubic-bezier(0.16, 1, 0.3, 1);
      filter: brightness(0.65) contrast(1.12);
    }
    .mv-hero video.active-cut { opacity: 1; transform: scale(1.06); z-index: 1; }
    .mv-hero video.standby-cut { opacity: 0; transform: scale(1.0); z-index: 0; }
    .mv-grad {
      position: absolute; inset: 0; z-index: 2;
      background: linear-gradient(to top, #050507 8%, rgba(5,5,7,0.24) 54%, rgba(5,5,7,0.72) 100%);
    }
    .mv-inner { position: relative; z-index: 3; max-width: 1180px; width: 100%; }
    .mv-story-bar { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; max-width: 540px; }
    .mv-seg { flex: 1; height: 4px; background: rgba(255,255,255,0.18); overflow: hidden; cursor: pointer; }
    .mv-seg-fill { height: 100%; width: 0%; background: #e6c79c; transition: width 0.15s linear; }
    .mv-seg.done .mv-seg-fill { width: 100%; background: #e11d48; }
    .mv-cut-label { font-family: ui-monospace, monospace; font-size: 10px; letter-spacing: 0.14em; color: #e6c79c; white-space: nowrap; }
    .mv-tag { font-family: ui-monospace, monospace; font-size: 11px; letter-spacing: 0.16em; color: #e6c79c; text-transform: uppercase; display: block; margin-bottom: 8px; }
    .mv-title { font-size: clamp(38px, 6.2vw, 80px); font-weight: 900; line-height: 0.94; letter-spacing: -0.025em; margin: 0 0 14px; color: #fff; text-transform: uppercase; }
    .mv-title em { font-style: italic; font-weight: 300; color: #e6c79c; }
    .mv-sub { font-size: 15px; color: #d1d5db; max-width: 640px; line-height: 1.6; margin-bottom: 20px; }
    .mv-stats {
      display: grid; grid-template-columns: repeat(4, minmax(130px, 1fr)); gap: 16px;
      border-top: 1px solid rgba(255,255,255,0.16); padding-top: 14px;
      font-family: ui-monospace, monospace; font-size: 11px;
    }
    .mv-stat strong { display: block; font-size: 19px; color: #e6c79c; margin-bottom: 2px; }

    /* =========================================================================
       DIRECTOR'S CAMPAIGN STAGE (Replaces static play button stage with live video cuts)
       ========================================================================= */
    .mv-stage-wrap {
      padding: 64px 32px; border-top: 1px solid rgba(255,255,255,0.1);
      background: radial-gradient(circle at 50% 40%, #170d12 0%, #050507 75%);
    }
    .mv-stage {
      position: relative; width: 100%; height: 72vh; min-height: 480px;
      border: 1px solid rgba(230,199,156,0.28); overflow: hidden; background: #08080b;
      box-shadow: 0 28px 60px rgba(0,0,0,0.85);
    }
    .mv-stage video {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
      transition: opacity 0.6s ease, transform 6s ease-out;
    }
    .mv-stage-overlay {
      position: absolute; inset: 0; z-index: 3;
      background: linear-gradient(to top, rgba(5,5,7,0.88) 0%, transparent 45%, rgba(5,5,7,0.55) 100%);
      display: flex; flex-direction: column; justify-content: space-between; padding: 24px 28px;
    }
    .mv-stage-controls {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
    }

    /* =========================================================================
       3D MAGNETIC HOVER CARDS & DUAL-VELOCITY LIVING CONTACT SHEET
       ========================================================================= */
    .mv-section {
      padding: 58px 0; border-top: 1px solid rgba(255,255,255,0.09); background: #050507;
    }
    .mv-sec-head {
      padding: 0 32px 22px; display: flex; flex-wrap: wrap;
      justify-content: space-between; align-items: flex-end; gap: 16px;
    }
    .mv-sec-head h2 { font-size: clamp(26px, 3.8vw, 46px); font-weight: 900; margin: 0; text-transform: uppercase; }
    .mv-rail {
      display: flex; gap: 18px; overflow-x: auto; padding: 10px 32px 22px;
      scrollbar-width: thin; scrollbar-color: #e11d48 #111;
    }
    .mv-rail::-webkit-scrollbar { height: 4px; }
    .mv-rail::-webkit-scrollbar-thumb { background: #e11d48; }
    .mv-rail .mv-card { flex: 0 0 305px; }

    .mv-grid-wrap { padding: 64px 32px; border-top: 1px solid rgba(255,255,255,0.09); background: #050507; }
    .mv-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 22px; margin-top: 28px;
      perspective: 1200px;
    }

    /* 3D Perspective + Spotlight Sheen Card */
    .mv-card {
      position: relative; background: #0d0d11; border: 1px solid rgba(255,255,255,0.12);
      overflow: hidden; transform-style: preserve-3d;
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.35s;
    }
    .mv-card::after {
      content: ""; position: absolute; inset: 0; z-index: 4; pointer-events: none;
      background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(230,199,156,0.22), transparent 58%);
      opacity: 0; transition: opacity 0.25s;
    }
    .mv-card:hover::after { opacity: 1; }
    .mv-card:hover {
      border-color: #e6c79c;
      box-shadow: 0 24px 48px rgba(0,0,0,0.88), 0 0 26px rgba(225,29,72,0.34);
      z-index: 6;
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
      opacity: 0; transform: translateY(6px); transition: all 0.25s;
    }
    .mv-card:hover .mv-expand-badge { opacity: 1; transform: translateY(0); }
    .mv-meta {
      padding: 13px 15px; font-family: ui-monospace, monospace; font-size: 10px;
      letter-spacing: 0.1em; display: flex; justify-content: space-between; align-items: center;
      border-top: 1px solid rgba(255,255,255,0.08);
    }

    /* Fullscreen Lightbox */
    .mv-modal {
      position: fixed; inset: 0; background: rgba(0,0,0,0.92); backdrop-filter: blur(14px);
      z-index: 120; display: none; align-items: center; justify-content: center; padding: 24px;
    }
    .mv-modal.open { display: flex; }
    .mv-modal-box {
      width: 100%; max-width: 920px; background: #0c0c10; border: 1px solid rgba(255,255,255,0.2);
      display: grid; grid-template-columns: 1.15fr 1fr; overflow: hidden; max-height: 90vh;
    }
    @media (max-width: 768px) { .mv-modal-box { grid-template-columns: 1fr; } .mv-stats { grid-template-columns: repeat(2, 1fr); } }
    .mv-modal-media { position: relative; min-height: 440px; background: #050507; }
    .mv-modal-media video, .mv-modal-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .mv-modal-info { padding: 30px; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; }
  `;
  document.head.appendChild(style);

  const STORIES = {
    HUB: {
      key: 'HUB',
      tag: 'DIMENSION 01 // SECOND-SKIN & SENSUAL ARCHITECTURE',
      title: 'ANATOMY OF <em>Desire</em>',
      sub: 'Intimate contour, micro-modal compression, and sculptural silhouettes filmed inside the Dhaka atelier. Hover any frame for 3D tilt & live motion.',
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

  // 3D Magnetic Card Tilt + Spotlight Handler
  window.mvCardMove = function(e, card) {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const px = (x / r.width) * 100;
    const py = (y / r.height) * 100;
    const rotY = ((x / r.width) - 0.5) * 10;
    const rotX = (0.5 - (y / r.height)) * 10;
    card.style.setProperty('--mx', px + '%');
    card.style.setProperty('--my', py + '%');
    card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) translateY(-6px) scale(1.025)`;
  };
  window.mvCardLeave = function(card) {
    card.style.transform = '';
    window.mvPause(card);
  };

  // Hardware Video Decoder Pool (Max 4 simultaneous streams for locked 60fps)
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
              <p style="font-size:13px;color:#9ca3af;line-height:1.6;">Unedited atelier capture from Dhaka. Ready for direct D2C order or 72H private-label sampling.</p>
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
      <div class="mv-card"
           onclick="mvOpenLightbox('${img}','${vid}','${title}')"
           onmousemove="mvCardMove(event, this)"
           onmouseenter="mvPlay(this)"
           onmouseleave="mvCardLeave(this)">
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

  function buildTopbarAndHero(videos, images) {
    if (!document.getElementById('mv-topbar-root')) {
      const topbar = document.createElement('div');
      topbar.id = 'mv-topbar-root';
      topbar.className = 'mv-topbar';
      topbar.innerHTML = `
        <nav class="mv-nav">
          <a href="/" class="mv-btn">← MASTER ATELIER</a>
          <a href="/hub-main/" class="mv-btn ${cfg.key==='HUB'?'active':''}">01 // SECOND-SKIN HUB</a>
          <a href="/hub-main/index-b2b.html" class="mv-btn ${cfg.key==='B2B'?'active':''}">02 // B2B ENGINE (766)</a>
          <a href="/hub-main/rawx-catalogue-dual-mode.html" class="mv-btn ${cfg.key==='DUAL'?'active':''}">03 // DUAL MODE</a>
          <a href="/hub-main/index-about.html" class="mv-btn ${cfg.key==='ABOUT'?'active':''}">04 // ARCHITECT DOSSIER</a>
          <a href="/rawx-lingerie-main/" class="mv-btn champagne">05 // INTIMATE FLAGSHIP ↗</a>
        </nav>
      `;
      document.body.insertBefore(topbar, document.body.firstChild);
    }

    if (document.getElementById('mv-hero-root')) return;
    const hero = document.createElement('section');
    hero.id = 'mv-hero-root';
    hero.className = 'mv-hero';

    const clips = [];
    for (let i = 0; i < 5; i++) {
      const v = videos.length ? videos[(cfg.clipOffset + i * 3) % videos.length] : '';
      clips.push({ src: v, dur: 4 + ((i * 2) % 5), pos: i % 2 === 0 ? '50% 20%' : '50% 62%', label: cfg.chapters[i] });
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
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px;">
          <a href="#mv-campaign-stage" class="mv-btn champagne">WATCH FW26 LIVE REEL ↓</a>
          <a href="#mv-sliders-root" class="mv-btn">LIVING CONTACT SHEET ↓</a>
        </div>
        <div class="mv-stats">
          ${cfg.stats.map(s => `<div class="mv-stat"><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join('')}
        </div>
      </div>
    `;

    const topbar = document.getElementById('mv-topbar-root');
    topbar.parentNode.insertBefore(hero, topbar.nextSibling);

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

  // Upgrade the Campaign FW26 stage + inject Dual-Velocity Living Contact Sheet & Infinite Archive
  function buildDynamicCampaignAndArchive(videos, images) {
    // Hide static non-playing campaign banner if present so our live director's stage takes over cleanly
    document.querySelectorAll('section, div').forEach(el => {
      if (el.id && el.id.startsWith('mv-')) return;
      const txt = (el.innerText || '').trim();
      if (txt.includes('CUT ON SITE, DHAKA') && el.offsetHeight > 250 && el.offsetHeight < 950) {
        el.style.display = 'none';
      }
    });

    if (document.getElementById('mv-campaign-stage')) return;
    const container = document.createElement('div');
    container.id = 'mv-sliders-root';

    let stageIdx = cfg.clipOffset + 2;
    const firstStageVid = videos.length ? videos[stageIdx % videos.length] : '';

    const rails = [
      { id: 'mv-rail-1', dir: 0.75, sub: 'THE ARCHIVE // UNEDITED CONTACT-SHEET GRAIN', title: 'LIVING CONTACT SHEET — TRACK 01', offset: cfg.clipOffset + 4 },
      { id: 'mv-rail-2', dir: -0.75, sub: 'COUNTER-FLOW // SCULPTED HIP & SILHOUETTE', title: 'LIVING CONTACT SHEET — TRACK 02', offset: cfg.clipOffset + 20 },
      { id: 'mv-rail-3', dir: 0.85, sub: '316L HARDWARE & TENSION ARCHITECTURE', title: 'ATELIER HARDWARE — TRACK 03', offset: cfg.clipOffset + 36 }
    ];

    let html = `
      <section id="mv-campaign-stage" class="mv-stage-wrap">
        <div class="mv-stage">
          <video id="mv-director-vid" src="${firstStageVid}" autoplay muted loop playsinline style="object-position:50% 35%;"></video>
          <div class="mv-stage-overlay">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="mv-tag" style="margin:0;color:#e11d48;">● LIVE DIRECTOR'S CUT // NO RETOUCHING</span>
              <span id="mv-stage-tc" style="font-family:monospace;font-size:12px;color:#e6c79c;">00:00:00</span>
            </div>
            <div class="mv-stage-controls">
              <div>
                <h2 style="font-size:clamp(24px,4vw,46px);font-weight:900;margin:0 0 6px;">CAMPAIGN FW26 — CUT ON SITE, DHAKA</h2>
                <p style="font-size:13px;color:#d1d5db;margin:0;">Raw studio motion capture directly from the Dhaka floor. Switch angles or slow-motion below.</p>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <button type="button" id="mv-stage-next" class="mv-btn champagne">NEXT CUT ↻</button>
                <button type="button" id="mv-stage-crop" class="mv-btn">FOCUS: HIP / GAZE</button>
                <button type="button" id="mv-stage-slow" class="mv-btn">0.5X SLOW-MO</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    html += rails.map((r, rIdx) => {
      let cards = '';
      for (let i = 0; i < 16; i++) {
        const idx = r.offset + i;
        const img = images.length ? images[idx % images.length] : '';
        const vid = videos.length ? videos[idx % videos.length] : '';
        cards += makeCard(img, vid, idx, 'ARCHIVE 0' + (rIdx + 1));
      }
      return `
        <section class="mv-section">
          <div class="mv-sec-head">
            <div>
              <span class="mv-tag">${r.sub}</span>
              <h2>${r.title}</h2>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="mv-btn" onclick="document.getElementById('${r.id}').scrollBy({left:-660,behavior:'smooth'})">← PREV</button>
              <button class="mv-btn" onclick="document.getElementById('${r.id}').scrollBy({left:660,behavior:'smooth'})">NEXT →</button>
            </div>
          </div>
          <div id="${r.id}" class="mv-rail">${cards}</div>
        </section>
      `;
    }).join('');

    html += `
      <section class="mv-grid-wrap">
        <span class="mv-tag">UNLIMITED AUTO-LOADING ARCHIVE // 3,200+ LIVE FRAMES</span>
        <h2 style="font-size:clamp(28px,4vw,48px);font-weight:900;margin:0;text-transform:uppercase;">THE ARCHIVE — FULL INTERACTIVE MATRIX</h2>
        <div id="mv-infinite-grid" class="mv-grid"></div>
        <div id="mv-sentinel" style="padding:44px 0;text-align:center;font-family:monospace;font-size:11px;color:#e6c79c;">LOADING NEXT ARCHIVE WAVE...</div>
      </section>
    `;

    container.innerHTML = html;
    document.body.appendChild(container);

    // Director's Stage Interactive Controls
    const dVid = document.getElementById('mv-director-vid');
    let cropMode = '50% 35%';
    document.getElementById('mv-stage-next').onclick = () => {
      if (!videos.length) return;
      stageIdx = (stageIdx + 1) % videos.length;
      dVid.style.opacity = '0.2';
      setTimeout(() => {
        dVid.src = videos[stageIdx];
        dVid.play().catch(() => {});
        dVid.style.opacity = '1';
      }, 220);
    };
    document.getElementById('mv-stage-crop').onclick = () => {
      cropMode = cropMode === '50% 35%' ? '50% 20%' : (cropMode === '50% 20%' ? '50% 65%' : '50% 35%');
      dVid.style.objectPosition = cropMode;
    };
    document.getElementById('mv-stage-slow').onclick = (e) => {
      dVid.playbackRate = dVid.playbackRate === 1.0 ? 0.5 : 1.0;
      e.target.textContent = dVid.playbackRate === 0.5 ? '1.0X NORMAL' : '0.5X SLOW-MO';
    };
    setInterval(() => {
      const tc = document.getElementById('mv-stage-tc');
      if (tc && dVid && !isNaN(dVid.currentTime)) {
        const s = Math.floor(dVid.currentTime);
        const ms = Math.floor((dVid.currentTime % 1) * 30);
        tc.textContent = `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}:${String(ms).padStart(2, '0')}`;
      }
    }, 100);

    // Opposing velocity smooth auto-glide for the 3 Living Contact Sheet tracks
    const railEls = rails.map(r => {
      const el = document.getElementById(r.id);
      let paused = false;
      el.addEventListener('mouseenter', () => paused = true);
      el.addEventListener('mouseleave', () => paused = false);
      if (r.dir < 0) el.scrollLeft = 1800;
      return { el, dir: r.dir, isPaused: () => paused };
    });

    function glideLoop() {
      for (const item of railEls) {
        if (!item.isPaused() && item.el.offsetParent !== null) {
          item.el.scrollLeft += item.dir;
          if (item.dir > 0 && item.el.scrollLeft >= item.el.scrollWidth - item.el.clientWidth - 2) item.el.scrollLeft = 0;
          else if (item.dir < 0 && item.el.scrollLeft <= 2) item.el.scrollLeft = item.el.scrollWidth - item.el.clientWidth - 4;
        }
      }
      requestAnimationFrame(glideLoop);
    }
    requestAnimationFrame(glideLoop);

    // Infinite Scroll Matrix
    let fullImgs = images.slice();
    let fullVids = videos.slice();
    let streamIdx = cfg.clipOffset + 52;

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

    fetch('/rawx-root/lingerie-manifest.json', { headers: { Accept: 'application/json' } })
      .then(r => {
        const ct = (r.headers.get('content-type') || '').toLowerCase();
        if (!r.ok || ct.includes('text/html')) throw new Error('BAD_MANIFEST');
        return r.text();
      })
      .then(t => JSON.parse((t || '').replace(/^\uFEFF/, '')))
      .then(d => {
        if (d.images && d.images.length) fullImgs = d.images;
        if (d.videos && d.videos.length) fullVids = d.videos;
      })
      .catch(() => {});
  }

  function boot() {
    sanitizeText(document.body);
    buildTopbarAndHero(SEED_VIDS, SEED_IMGS);
    buildDynamicCampaignAndArchive(SEED_VIDS, SEED_IMGS);
    setTimeout(() => sanitizeText(document.body), 700);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
