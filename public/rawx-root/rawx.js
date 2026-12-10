/* ==========================================================================
   RAWx // EXTREME UI MOTION, RAWxLocalBrain & STORY-DRIVEN VIDEO ENGINE
   GSAP 3 + ScrollTrigger + Lenis Smooth Scroll
   Fast Native OS Cursor · Zero White/Unstyled Screen Guarantee
   Facial & Hip Story-Driven Short Video Loops · 60fps 200px Viewport Gating
   LocalStorage + IndexedDB Manifest Cache · Dual-Track & Quick-Inspect Drawers
   ========================================================================== */

(function () {
  'use strict';

  var INGEST_URL = 'https://admin.handsandhead.com/api/ingest/event';
  var PROD_ORIGIN = 'https://rawx.handsandhead.com';
  var MANIFEST_URL = '/rawx-root/media-manifest.json';
  var LS_CACHE_KEY = 'rawx_manifest_cache_v1';
  var IDB_NAME = 'rawx_media_db';
  var IDB_STORE = 'manifests';
  var WHATSAPP_NUMBER = '8801700000000';

  var prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- SAFE URI ENCODING HELPER ---------- */
  function safeMediaUrl(rawPath) {
    if (!rawPath) return '';
    if (/^https?:\/\//i.test(rawPath)) return rawPath;
    try {
      return encodeURI(decodeURI(rawPath));
    } catch (_e) {
      return encodeURI(rawPath);
    }
  }

  /* ---------- HARDCODED VERIFIED SUBSET FROM /rawx-root/media-manifest.json ---------- */
  var VERIFIED_MANIFEST_SEED = {
    hub: [
      '/hub-main/assets/rooftop-campaign.png',
      '/hub-main/assets/rawx-home.jpg',
      '/hub-main/assets/rawx-denim.jpg',
      '/hub-main/assets/handfilm-home.jpg',
      '/hub-main/assets/portrait-black-tee.jpg',
      '/hub-main/assets/rawx-master-os.jpg',
      '/hub-main/assets/rawx-b2b.jpg',
      '/hub-main/assets/rawx-textiles.jpg',
      '/hub-main/assets/textiles/hero-bedsheet-toss.jpg'
    ],
    lingerie: [
      '/rawx-lingerie-main/assets/images/bodysuit (1).webp',
      '/rawx-lingerie-main/assets/images/bodysuit (2).webp',
      '/rawx-lingerie-main/assets/images/2set (1).webp',
      '/rawx-lingerie-main/assets/images/2set (2).webp',
      '/rawx-lingerie-main/assets/images/essential (1).webp',
      '/rawx-lingerie-main/assets/images/bolly-latex (1).webp'
    ],
    jacket: [
      '/jacket-main/assets/62550.jpg',
      '/jacket-main/assets/62551.jpg',
      '/jacket-main/assets/62552.jpg',
      '/jacket-main/assets/62553.jpg',
      '/jacket-main/assets/62640.jpg'
    ],
    leather: [
      '/rawx-leather-main/assets/hero/slide-1.jpg',
      '/rawx-leather-main/assets/hero/slide-2.jpg',
      '/rawx-leather-main/assets/hero/slide-3.jpg',
      '/rawx-leather-main/assets/categories/backpack.jpg',
      '/rawx-leather-main/assets/categories/bag.jpg',
      '/rawx-leather-main/assets/categories/belt.jpg',
      '/rawx-leather-main/assets/products/bag-020.jpg'
    ],
    harness: [
      '/harness-main/assets/images/harness-2 (1).webp',
      '/harness-main/assets/images/harness-2 (10).webp',
      '/harness-main/assets/images/rawx-harness (1).webp',
      '/harness-main/assets/images/rawx-harness (2).webp',
      '/harness-main/assets/images/harness-2 (1).jpg'
    ],
    bracelets: [
      '/bracelets-main/assets/edge-hero.png',
      '/bracelets-main/assets/new/blackout-ctbx062.png',
      '/bracelets-main/assets/buckle-macro.jpg',
      '/bracelets-main/assets/embossed-collection.jpg',
      '/bracelets-main/assets/family-flatlay.jpg',
      '/bracelets-main/assets/edge-detail-01.jpg',
      '/bracelets-main/assets/new/style-hardware-guide.png',
      '/bracelets-main/assets/oring-studio.jpg',
      '/bracelets-main/assets/edge-worn-01.jpg'
    ],
    rmg: [
      '/rmg-main/IMG_COM_202606271706444130.webp',
      '/rmg-main/IMG_COM_202606271706445131.webp',
      '/rmg-main/IMG_COM_202606271706445482.webp',
      '/rmg-main/IMG_COM_202606271706445783.webp'
    ]
  };

  var VERIFIED_VIDEOS_SEED = [
    '/rawx-lingerie-main/assets/videos/rawx-intro.mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (1).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (2).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (3).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (4).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (5).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (6).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (7).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (8).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (9).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (10).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (11).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (12).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (13).mp4',
    '/rawx-lingerie-main/assets/videos/rawx-bolly-new (14).mp4',
    '/rawx-lingerie-main/assets/videos/generated_video (28).mp4',
    '/rawx-lingerie-main/assets/videos/ash (1).mp4',
    '/rawx-lingerie-main/assets/videos/ileana (1).mp4',
    '/rawx-lingerie-main/assets/videos/kareena-k (1).mp4',
    '/rawx-lingerie-main/assets/videos/nayanthara (1).mp4',
    '/rawx-lingerie-main/assets/videos/parineeti-c (1).mp4'
  ];

  var LOCAL_SAFETY_FALLBACKS = [
    '/assets/legacy/rwx-01.jpg',
    '/assets/legacy/rwx-02.jpg',
    '/assets/legacy/rwx-03.jpg',
    '/assets/legacy/rwx-04.jpg',
    '/assets/legacy/rwx-05.jpg',
    '/assets/legacy/rwx-06.jpg',
    '/assets/legacy/rwx-07.jpg',
    '/assets/legacy/rwx-08.jpg',
    '/assets/legacy/rwx-09.jpg'
  ];

  /* ---------- SEEDED PRNG & NON-REPEATING SHUFFLE HELPERS ---------- */
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(items, seed) {
    var arr = Array.isArray(items) ? items.slice() : [];
    var rng = mulberry32(seed || Date.now());
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function allocateNonRepeatingOrder(pool, count, seed, prevUrls) {
    var source = Array.isArray(pool) && pool.length ? pool.slice() : LOCAL_SAFETY_FALLBACKS.slice();
    var out = [];
    var prev = Array.isArray(prevUrls) ? prevUrls : [];
    var pass = 0;

    while (out.length < count) {
      var batch = seededShuffle(source, (seed || 101) + pass * 7919);
      for (var i = 0; i < batch.length && out.length < count; i++) {
        var candidate = batch[i];
        var lastUrl = out.length > 0 ? out[out.length - 1] : null;
        if (source.length > 1 && candidate === lastUrl) continue;
        if (source.length > 2 && prev[out.length] && candidate === prev[out.length] && out.length === 0) continue;
        out.push(candidate);
      }
      if (pass > 6 && out.length < count) {
        out.push(source[out.length % source.length]);
      }
      pass += 1;
    }
    return out;
  }

  var manifestPools = {
    hub: VERIFIED_MANIFEST_SEED.hub.slice(),
    lingerie: VERIFIED_MANIFEST_SEED.lingerie.slice(),
    jacket: VERIFIED_MANIFEST_SEED.jacket.slice(),
    leather: VERIFIED_MANIFEST_SEED.leather.slice(),
    harness: VERIFIED_MANIFEST_SEED.harness.slice(),
    bracelets: VERIFIED_MANIFEST_SEED.bracelets.slice(),
    rmg: VERIFIED_MANIFEST_SEED.rmg.slice(),
    all: []
  };

  var manifestVideos = VERIFIED_VIDEOS_SEED.slice();
  var flashCursorMap = {};

  function rebuildAllPool() {
    var combined = [];
    ['hub', 'jacket', 'leather', 'harness', 'bracelets', 'rmg', 'lingerie'].forEach(function (key) {
      manifestPools[key].forEach(function (item) {
        if (combined.indexOf(item) === -1) combined.push(item);
      });
    });
    manifestPools.all = combined;
  }
  rebuildAllPool();

  var VERIFIED_MEDIA_BY_CATEGORY = {
    leather: [
      {
        src: '/rawx-leather-main/assets/hero/slide-1.jpg',
        fallback: '/assets/legacy/rwx-01.jpg',
        video: '/rawx-lingerie-main/assets/videos/generated_video (28).mp4',
        wing: '/leather-main/',
        flashGroup: 'leather',
        frameClass: 'frame-hip'
      },
      {
        src: '/rawx-leather-main/assets/categories/bag.jpg',
        fallback: '/assets/legacy/rwx-02.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (2).mp4',
        wing: '/rawx-leather-main/',
        flashGroup: 'leather',
        frameClass: 'frame-facial'
      },
      {
        src: '/bracelets-main/assets/embossed-collection.jpg',
        fallback: '/assets/legacy/rwx-03.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (3).mp4',
        wing: '/bracelets-main/',
        flashGroup: 'bracelets',
        frameClass: 'frame-hip'
      }
    ],
    harness: [
      {
        src: '/harness-main/assets/images/harness-2 (1).webp',
        fallback: '/assets/legacy/rwx-04.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (5).mp4',
        wing: '/harness-main/',
        flashGroup: 'harness',
        frameClass: 'frame-hip'
      },
      {
        src: '/harness-main/assets/images/rawx-harness (1).webp',
        fallback: '/assets/legacy/rwx-05.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (6).mp4',
        wing: '/harness-main/',
        flashGroup: 'harness',
        frameClass: 'frame-hip'
      },
      {
        src: '/bracelets-main/assets/edge-hero.png',
        fallback: '/assets/legacy/rwx-06.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (7).mp4',
        wing: '/bracelets-main/',
        flashGroup: 'bracelets',
        frameClass: 'frame-facial'
      }
    ],
    outerwear: [
      {
        src: '/jacket-main/assets/62550.jpg',
        fallback: '/assets/legacy/rwx-07.jpg',
        video: '/rawx-lingerie-main/assets/videos/ash (1).mp4',
        wing: '/jacket-main/',
        flashGroup: 'jacket',
        frameClass: 'frame-facial'
      },
      {
        src: '/rmg-main/IMG_COM_202606271706444130.webp',
        fallback: '/assets/legacy/rwx-08.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (8).mp4',
        wing: '/rmg-main/',
        flashGroup: 'rmg',
        frameClass: 'frame-hip'
      },
      {
        src: '/hub-main/assets/rawx-denim.jpg',
        fallback: '/assets/legacy/rwx-09.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-intro.mp4',
        wing: '/hub-main/',
        flashGroup: 'hub',
        frameClass: 'frame-facial'
      }
    ],
    performance: [
      {
        src: '/rawx-lingerie-main/assets/images/bodysuit (1).webp',
        fallback: '/assets/legacy/rwx-01.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (1).mp4',
        wing: '/rawx-lingerie-main/',
        flashGroup: 'lingerie',
        frameClass: 'frame-facial'
      },
      {
        src: '/rawx-lingerie-main/assets/images/2set (1).webp',
        fallback: '/assets/legacy/rwx-05.jpg',
        video: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (4).mp4',
        wing: '/rawx-lingerie-main/',
        flashGroup: 'lingerie',
        frameClass: 'frame-hip'
      },
      {
        src: '/hub-main/assets/rooftop-campaign.png',
        fallback: '/assets/legacy/rwx-02.jpg',
        video: '/rawx-lingerie-main/assets/videos/kareena-k (1).mp4',
        wing: '/rawx-motion-lab/',
        flashGroup: 'hub',
        frameClass: 'frame-facial'
      }
    ]
  };

  /* ---------- INITIAL VERIFIED MANIFEST CATALOG (FACIAL & HIP STORY SEQUENCE) ---------- */
  var FALLBACK_SPECIMENS = [
    {
      id: 1,
      sku: 'RAWX-LTH-302',
      title: 'Structural Hide Chassis',
      category: 'LEATHER & HIDE',
      filterKey: 'leather',
      specs: '2.0mm Veg-Tan Hide · Solid Alloy · MOQ 120 pcs · 72H Prototype',
      image_url: '/rawx-leather-main/assets/hero/slide-1.jpg',
      fallback_url: '/assets/legacy/rwx-01.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/generated_video (28).mp4',
      wing: '/leather-main/',
      flashGroup: 'leather',
      frameClass: 'frame-hip'
    },
    {
      id: 2,
      sku: 'RAWX-LTH-317',
      title: 'Dual-Harness Tension Rig',
      category: 'HARNESS & HARDWARE',
      filterKey: 'harness',
      specs: '8mm Bridle Calfskin · Milled Brass · MOQ 120 pcs · 7–12D Sampling',
      image_url: '/harness-main/assets/images/harness-2 (1).webp',
      fallback_url: '/assets/legacy/rwx-02.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (5).mp4',
      wing: '/harness-main/',
      flashGroup: 'harness',
      frameClass: 'frame-hip'
    },
    {
      id: 3,
      sku: 'RAWX-OTW-118',
      title: '450 GSM Field Jacket',
      category: 'HEAVY OUTERWEAR',
      filterKey: 'outerwear',
      specs: '450 GSM Bonded Shell · 1,000m Fabric in 3 Days',
      image_url: '/jacket-main/assets/62550.jpg',
      fallback_url: '/assets/legacy/rwx-03.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/ash (1).mp4',
      wing: '/jacket-main/',
      flashGroup: 'jacket',
      frameClass: 'frame-facial'
    },
    {
      id: 4,
      sku: 'RAWX-ACT-044',
      title: 'Bonded Studio Bodysuit',
      category: 'INTIMATE & PERFORMANCE',
      filterKey: 'performance',
      specs: '280 GSM Lycra Interlock · ±1.2mm Stitch · 72H Prototype',
      image_url: '/rawx-lingerie-main/assets/images/bodysuit (1).webp',
      fallback_url: '/assets/legacy/rwx-04.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (1).mp4',
      wing: '/rawx-lingerie-main/',
      flashGroup: 'lingerie',
      frameClass: 'frame-facial'
    },
    {
      id: 5,
      sku: 'RAWX-BRC-062',
      title: 'Blackout Hide & Clasp Cuff',
      category: 'SLG & HARDWARE',
      filterKey: 'harness',
      specs: 'Hand-Burnished Hide · Cast Alloy Clasp · MOQ 120 pcs',
      image_url: '/bracelets-main/assets/edge-hero.png',
      fallback_url: '/assets/legacy/rwx-05.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (7).mp4',
      wing: '/bracelets-main/',
      flashGroup: 'bracelets',
      frameClass: 'frame-facial'
    },
    {
      id: 6,
      sku: 'RAWX-RMG-900',
      title: 'RMG 3-Day Bulk Capsule',
      category: 'RMG BULK FLOOR',
      filterKey: 'outerwear',
      specs: '1,000m Sprint in 3 Days · Automated Gerber Nesting',
      image_url: '/rmg-main/IMG_COM_202606271706444130.webp',
      fallback_url: '/assets/legacy/rwx-06.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (8).mp4',
      wing: '/rmg-main/',
      flashGroup: 'rmg',
      frameClass: 'frame-hip'
    },
    {
      id: 7,
      sku: 'RAWX-HUB-204',
      title: 'Rooftop Editorial Shell',
      category: 'ATELIER HUB',
      filterKey: 'performance',
      specs: 'Direct Factory Floor · 7–12D Sampling · Zero Broker',
      image_url: '/hub-main/assets/rooftop-campaign.png',
      fallback_url: '/assets/legacy/rwx-07.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-intro.mp4',
      wing: '/hub-main/',
      flashGroup: 'hub',
      frameClass: 'frame-facial'
    },
    {
      id: 8,
      sku: 'RAWX-LTH-410',
      title: 'Modular Carry System',
      category: 'RAWX LEATHER',
      filterKey: 'leather',
      specs: '6 SPI Waxed Stitch · Full-Grain Cowhide · 72H Prototype',
      image_url: '/rawx-leather-main/assets/categories/bag.jpg',
      fallback_url: '/assets/legacy/rwx-08.jpg',
      video_url: '/rawx-lingerie-main/assets/videos/rawx-bolly-new (2).mp4',
      wing: '/rawx-leather-main/',
      flashGroup: 'leather',
      frameClass: 'frame-hip'
    }
  ];

  var activeSpecimens = FALLBACK_SPECIMENS.slice();
  var currentFilter = 'all';
  var specimenShuffleSeed = 20261210;

  /* ---------- DOM REFERENCES ---------- */
  var preloader = document.getElementById('rawx-preloader');
  var preloaderCounter = document.getElementById('preloader-counter-val');
  var preloaderFill = document.getElementById('preloader-progress-fill');
  var preloaderStatus = document.getElementById('preloader-telemetry-node');

  var menuTrigger = document.getElementById('menu-trigger');
  var menuCurtain = document.getElementById('rawx-menu-curtain');
  var previewFrame = document.getElementById('curtain-preview-frame');
  var previewImg = document.getElementById('curtain-preview-img');
  var previewVideo = document.getElementById('curtain-preview-video');
  var previewTag = document.getElementById('curtain-preview-tag');
  var previewTitle = document.getElementById('curtain-preview-title');
  var previewDesc = document.getElementById('curtain-preview-desc');

  var heroBackdropVideo = document.getElementById('hero-backdrop-video');
  var heroBackdropImg = document.getElementById('hero-backdrop-flash-img');
  var heroReelButtons = document.querySelectorAll('.hero-reel-btn');

  var d1Pill = document.getElementById('d1-status-pill');
  var d1Label = document.getElementById('d1-status-label');
  var specimenGrid = document.getElementById('specimen-grid');
  var filterButtons = document.querySelectorAll('.spec-filter-btn');

  /* Quick-Inspect Drawer DOM */
  var inspectBackdrop = document.getElementById('rawx-inspect-backdrop');
  var inspectDrawer = document.getElementById('rawx-inspect-drawer');
  var inspectCloseBtn = document.getElementById('inspect-close-btn');
  var inspectSkuEl = document.getElementById('inspect-sku');
  var inspectTitleEl = document.getElementById('inspect-title');
  var inspectFallbackImg = document.getElementById('inspect-fallback-img');
  var inspectVideo = document.getElementById('inspect-video');
  var inspectCategoryEl = document.getElementById('inspect-category');
  var inspectSpecsEl = document.getElementById('inspect-specs');
  var inspectCommissionBtn = document.getElementById('inspect-commission-btn');
  var inspectWingLink = document.getElementById('inspect-wing-link');

  /* Dual-Track Commission Drawer DOM */
  var drawerBackdrop = document.getElementById('rawx-drawer-backdrop');
  var commissionDrawer = document.getElementById('rawx-commission-drawer');
  var drawerCloseBtn = document.getElementById('drawer-close-btn');
  var drawerEyebrow = document.getElementById('drawer-eyebrow');
  var drawerHeading = document.getElementById('drawer-heading');
  var trackButtons = document.querySelectorAll('.drawer-track-btn');
  var slaPhysical = document.getElementById('drawer-sla-physical');
  var slaDigital = document.getElementById('drawer-sla-digital');
  var physicalWingField = document.getElementById('physical-wing-field');
  var digitalServiceField = document.getElementById('digital-service-field');
  var commissionForm = document.getElementById('commission-form');
  var selectedSkuBox = document.getElementById('drawer-selected-sku');
  var selectedSkuText = document.getElementById('drawer-selected-sku-text');
  var clearSkuBtn = document.getElementById('drawer-clear-sku');
  var wingSelect = document.getElementById('commission-wing');
  var serviceSelect = document.getElementById('commission-service');
  var nameInput = document.getElementById('commission-name');
  var contactInput = document.getElementById('commission-contact');
  var inquiryLabel = document.getElementById('commission-inquiry-label');
  var inquiryInput = document.getElementById('commission-inquiry');
  var submitBtn = document.getElementById('commission-submit-btn');
  var whatsappBtn = document.getElementById('drawer-whatsapp-btn');
  var drawerFeedback = document.getElementById('drawer-feedback');

  var lenisInstance = null;
  var activeCommissionSku = '';
  var activeCommissionTrack = 'physical';
  var activeInspectData = null;
  var videoDecoderPool = null;

  /* ---------- HELPERS ---------- */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hasGsap() {
    return typeof window.gsap !== 'undefined';
  }

  function emitTelemetry(eventName, payload) {
    try {
      var body = JSON.stringify({
        channel: 'RAWx',
        event: eventName,
        timestamp: new Date().toISOString(),
        path: window.location.pathname,
        payload: payload || {}
      });
      fetch(INGEST_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body,
        keepalive: true,
        mode: 'cors'
      }).catch(function () {});
    } catch (_err) {}
  }

  function getPoolForGroup(groupName) {
    if (groupName && manifestPools[groupName] && manifestPools[groupName].length > 0) {
      return manifestPools[groupName];
    }
    return manifestPools.all;
  }

  function pickVerifiedMedia(groupName, offset) {
    var pool = getPoolForGroup(groupName);
    if (!pool.length) return LOCAL_SAFETY_FALLBACKS[0];
    return pool[(offset || 0) % pool.length];
  }

  function pickNextVerifiedVideo(currentSrc) {
    if (!manifestVideos.length) return '';
    for (var i = 0; i < manifestVideos.length; i++) {
      if (safeMediaUrl(manifestVideos[i]) !== currentSrc && manifestVideos[i] !== currentSrc) {
        return manifestVideos[i];
      }
    }
    return manifestVideos[0];
  }

  /* ---------- RAWxLocalBrain: OBSIDIAN GUARD, SANITIZER & MANIFEST CACHE ---------- */
  function absorbManifestPayload(manifest) {
    if (!manifest || typeof manifest !== 'object') return;

    if (Array.isArray(manifest.images) && manifest.images.length > 0) {
      var buckets = {
        hub: [],
        lingerie: [],
        jacket: [],
        leather: [],
        harness: [],
        bracelets: [],
        rmg: []
      };

      manifest.images.forEach(function (path) {
        if (typeof path !== 'string' || !path) return;
        if (path.indexOf('/hub-main/') === 0 && path.indexOf('/logo-') === -1) {
          buckets.hub.push(path);
        } else if (path.indexOf('/jacket-main/') === 0) {
          buckets.jacket.push(path);
        } else if (path.indexOf('/rawx-leather-main/') === 0) {
          buckets.leather.push(path);
        } else if (path.indexOf('/harness-main/') === 0) {
          buckets.harness.push(path);
        } else if (path.indexOf('/bracelets-main/') === 0) {
          buckets.bracelets.push(path);
        } else if (path.indexOf('/rmg-main/') === 0) {
          buckets.rmg.push(path);
        } else if (path.indexOf('/rawx-lingerie-main/') === 0) {
          if (
            path.indexOf('bodysuit') !== -1 ||
            path.indexOf('2set') !== -1 ||
            path.indexOf('essential') !== -1 ||
            path.indexOf('activewear') !== -1 ||
            path.indexOf('Lingerie') !== -1 ||
            buckets.lingerie.length < 48
          ) {
            buckets.lingerie.push(path);
          }
        }
      });

      Object.keys(buckets).forEach(function (key) {
        if (buckets[key].length > 0) {
          var merged = VERIFIED_MANIFEST_SEED[key].slice();
          buckets[key].slice(0, 40).forEach(function (p) {
            if (merged.indexOf(p) === -1) merged.push(p);
          });
          manifestPools[key] = merged;
        }
      });
      rebuildAllPool();
    }

    if (Array.isArray(manifest.videos) && manifest.videos.length > 0) {
      var vMerged = VERIFIED_VIDEOS_SEED.slice();
      manifest.videos.forEach(function (vp) {
        if (typeof vp === 'string' && vp && vMerged.indexOf(vp) === -1) {
          vMerged.push(vp);
        }
      });
      manifestVideos = vMerged;
    }
  }

  function hydrateManifestFromCache() {
    try {
      var cachedRaw = window.localStorage.getItem(LS_CACHE_KEY);
      if (cachedRaw) {
        var parsed = JSON.parse(cachedRaw);
        absorbManifestPayload(parsed);
      }
    } catch (_e) {}

    if (window.RAWxLocalBrain && window.RAWxLocalBrain.videos && window.RAWxLocalBrain.videos.length) {
      absorbManifestPayload({
        images: window.RAWxLocalBrain.images,
        videos: window.RAWxLocalBrain.videos
      });
    }
  }

  function persistManifestCaches(manifest) {
    try {
      window.localStorage.setItem(
        LS_CACHE_KEY,
        JSON.stringify({
          ts: Date.now(),
          images: Array.isArray(manifest.images) ? manifest.images.slice(0, 320) : [],
          videos: Array.isArray(manifest.videos) ? manifest.videos : []
        })
      );
    } catch (_e) {}

    try {
      if (window.indexedDB) {
        var req = window.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function (evt) {
          var db = evt.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = function (evt) {
          try {
            var db = evt.target.result;
            var tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put({
              id: 'primary',
              ts: Date.now(),
              images: manifest.images || [],
              videos: manifest.videos || []
            });
          } catch (_txErr) {}
        };
      }
    } catch (_idbErr) {}
  }

  function loadMediaManifest() {
    hydrateManifestFromCache();

    return fetch(MANIFEST_URL, { headers: { Accept: 'application/json' } })
      .then(function (res) {
        var ct = (res.headers.get('content-type') || '').toLowerCase();
        if (!res.ok || ct.indexOf('text/html') !== -1) throw new Error('MANIFEST_UNAVAILABLE');
        return res.text();
      })
      .then(function (rawText) {
        var cleaned = (rawText || '').replace(/^\uFEFF/, '');
        return JSON.parse(cleaned);
      })
      .then(function (manifest) {
        if (!manifest) return;
        absorbManifestPayload(manifest);
        persistManifestCaches(manifest);
      })
      .catch(function () {
        /* Cached LocalStorage / IndexedDB / Hardcoded seed remain active at 0ms */
      });
  }

  /* ---------- GLOBAL SELF-HEALING IMAGE & VIDEO HANDLERS (ERROR + STALLED) ---------- */
  var fallbackCursor = 0;
  function handleImageError(img) {
    if (!img || img.tagName !== 'IMG') return;
    var step = parseInt(img.getAttribute('data-fb-step') || '0', 10);
    var origSrc = img.getAttribute('data-orig-src') || img.getAttribute('src') || '';
    if (!img.getAttribute('data-orig-src')) {
      img.setAttribute('data-orig-src', origSrc);
    }

    var isProdHost = window.location.origin === PROD_ORIGIN;
    var isSubdir =
      origSrc.charAt(0) === '/' &&
      origSrc.indexOf('/rawx-root/') !== 0 &&
      origSrc.indexOf('/assets/legacy/') !== 0;

    if (step === 0 && !isProdHost && isSubdir) {
      img.setAttribute('data-fb-step', '1');
      img.src = PROD_ORIGIN + safeMediaUrl(origSrc);
      return;
    }

    if (step <= 1) {
      img.setAttribute('data-fb-step', '2');
      var flashHost = img.closest('[data-flash-group], [data-wing-dir]');
      var group = flashHost
        ? flashHost.getAttribute('data-flash-group') || flashHost.getAttribute('data-wing-dir')
        : 'hub';
      fallbackCursor = (fallbackCursor + 1) % LOCAL_SAFETY_FALLBACKS.length;
      var candidate = pickVerifiedMedia(group, fallbackCursor);
      var target = isProdHost || !isSubdir ? safeMediaUrl(candidate) : PROD_ORIGIN + safeMediaUrl(candidate);
      if (target && img.getAttribute('src') !== target) {
        img.src = target;
        return;
      }
    }

    var explicitFallback = img.getAttribute('data-fallback-src');
    if (explicitFallback && explicitFallback.indexOf('/rawx-root/media/') === 0) {
      explicitFallback = '';
    }
    if (!explicitFallback) {
      fallbackCursor = (fallbackCursor + 1) % LOCAL_SAFETY_FALLBACKS.length;
      explicitFallback = LOCAL_SAFETY_FALLBACKS[fallbackCursor];
    }

    if (step <= 2 && img.getAttribute('src') !== explicitFallback) {
      img.setAttribute('data-fb-step', '3');
      img.src = explicitFallback;
      return;
    }

    var uniqueSafety = LOCAL_SAFETY_FALLBACKS[(fallbackCursor + 3) % LOCAL_SAFETY_FALLBACKS.length];
    if (step === 3 && img.getAttribute('src') !== uniqueSafety) {
      img.setAttribute('data-fb-step', '4');
      img.src = uniqueSafety;
      return;
    }

    if (step >= 4) {
      img.classList.add('is-collapsed-empty');
      var parentTile = img.closest('.wing-tile-media');
      if (parentTile) {
        parentTile.classList.add('is-collapsed-empty');
      }
    }
  }

  function handleVideoError(video, reason) {
    if (!video || video.tagName !== 'VIDEO') return;
    var step = parseInt(video.getAttribute('data-vfb-step') || '0', 10);
    var origSrc = video.getAttribute('data-orig-src') || video.getAttribute('src') || '';
    if (!video.getAttribute('data-orig-src')) {
      video.setAttribute('data-orig-src', origSrc);
    }

    var isProdHost = window.location.origin === PROD_ORIGIN;

    if (step === 0 && !isProdHost && origSrc.charAt(0) === '/') {
      video.setAttribute('data-vfb-step', '1');
      video.src = PROD_ORIGIN + safeMediaUrl(origSrc);
      video.load();
      if (video.hasAttribute('autoplay') && !prefersReducedMotion) {
        video.play().catch(function () {});
      }
      return;
    }

    if (step <= 2 && manifestVideos.length > 0) {
      video.setAttribute('data-vfb-step', String(step + 1));
      var altVideo = pickNextVerifiedVideo(origSrc);
      var nextUrl = isProdHost ? safeMediaUrl(altVideo) : PROD_ORIGIN + safeMediaUrl(altVideo);
      if (video.getAttribute('src') !== nextUrl) {
        video.src = nextUrl;
        video.load();
        if (video.hasAttribute('autoplay') && !prefersReducedMotion) {
          video.play().catch(function () {});
        }
        return;
      }
    }

    if (reason !== 'stalled' || step >= 3) {
      video.classList.remove('is-playing');
      video.classList.add('is-collapsed-empty');
    }
  }

  function attachSafeMediaHandlers(rootEl) {
    var scope = rootEl || document;

    var imgs = scope.querySelectorAll('img');
    imgs.forEach(function (img) {
      if (img.getAttribute('data-safe-bound') === 'true') return;
      img.setAttribute('data-safe-bound', 'true');
      var initialSrc = img.getAttribute('src') || '';
      if (!initialSrc) {
        var host = img.closest('[data-flash-group], [data-wing-dir]');
        var grp = host
          ? host.getAttribute('data-flash-group') || host.getAttribute('data-wing-dir')
          : 'hub';
        initialSrc = safeMediaUrl(pickVerifiedMedia(grp, 0));
        img.setAttribute('src', initialSrc);
      }
      img.setAttribute('data-orig-src', initialSrc);

      img.addEventListener('error', function () {
        handleImageError(img);
      });

      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
        handleImageError(img);
      }
    });

    var videos = scope.querySelectorAll('video');
    videos.forEach(function (video, idx) {
      if (video.getAttribute('data-safe-bound') === 'true') return;
      video.setAttribute('data-safe-bound', 'true');
      var initialSrc = video.getAttribute('src') || video.getAttribute('data-pooled-src') || '';
      if (!initialSrc) {
        initialSrc = safeMediaUrl(manifestVideos[idx % manifestVideos.length]);
        video.setAttribute('src', initialSrc);
      }
      video.setAttribute('data-orig-src', initialSrc);

      var stallTimer = null;

      video.addEventListener('playing', function () {
        if (stallTimer) clearTimeout(stallTimer);
        video.classList.add('is-playing');
      });

      video.addEventListener('stalled', function () {
        if (video.hasAttribute('data-pooled-src') && !video.getAttribute('src')) return;
        if (stallTimer) clearTimeout(stallTimer);
        var snap = video.currentTime;
        stallTimer = setTimeout(function () {
          if (!video.paused && video.readyState < 3 && Math.abs(video.currentTime - snap) < 0.01) {
            handleVideoError(video, 'stalled');
          }
        }, 2800);
      });

      video.addEventListener('canplay', function () {
        if (video.id === 'inspect-video' && !prefersReducedMotion) {
          video.muted = true;
          video.playsInline = true;
          video.play().catch(function () {});
        }
      });

      video.addEventListener('error', function () {
        if (video.hasAttribute('data-pooled-src') && !video.getAttribute('src')) return;
        if (stallTimer) clearTimeout(stallTimer);
        handleVideoError(video, 'error');
      });
    });
  }

  /* ---------- HARDWARE VIDEO DECODER POOL (MAX 4 CONCURRENT, ZERO STUTTER) ---------- */
  function VideoDecoderPool(maxConcurrent) {
    this.maxConcurrent = maxConcurrent || 4;
    this.ratios = new Map();
    this.hovered = new Set();
    this.active = new Set();
    this.reconcileScheduled = false;
    var self = this;

    this.observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            function (entries) {
              entries.forEach(function (entry) {
                var ratio = entry.isIntersecting ? Math.max(0.01, entry.intersectionRatio) : 0;
                self.ratios.set(entry.target, ratio);
              });
              self.scheduleReconcile();
            },
            {
              rootMargin: '120px 0px',
              threshold: [0, 0.15, 0.35, 0.55, 0.75, 1.0]
            }
          )
        : null;
  }

  VideoDecoderPool.prototype.register = function (video) {
    if (!video || this.ratios.has(video)) return;
    if (!video.getAttribute('data-orig-src') && video.getAttribute('src')) {
      video.setAttribute('data-orig-src', video.getAttribute('src'));
    }
    this.ratios.set(video, 0);

    if (this.observer) {
      this.observer.observe(video);
    }

    var self = this;
    var card = video.closest('article, a, .architect-media-pane');
    if (card && card.getAttribute('data-vid-hover') !== 'true') {
      card.setAttribute('data-vid-hover', 'true');
      card.addEventListener('mouseenter', function () {
        self.hovered.add(video);
        self.scheduleReconcile();
      });
      card.addEventListener('mouseleave', function () {
        self.hovered.delete(video);
        self.scheduleReconcile();
      });
    }
  };

  VideoDecoderPool.prototype.scheduleReconcile = function () {
    if (this.reconcileScheduled) return;
    this.reconcileScheduled = true;
    var self = this;
    window.requestAnimationFrame(function () {
      self.reconcileScheduled = false;
      self.reconcile();
    });
  };

  VideoDecoderPool.prototype.activateVideo = function (video) {
    if (!video || video.classList.contains('is-collapsed-empty')) return;
    this.active.add(video);

    var pooledSrc = video.getAttribute('data-pooled-src');
    var targetSrc = pooledSrc || video.getAttribute('src') || video.getAttribute('data-orig-src');
    if (targetSrc && video.getAttribute('src') !== targetSrc) {
      video.removeAttribute('data-pooled-src');
      video.setAttribute('src', targetSrc);
      video.load();
    }

    video.muted = true;
    video.playsInline = true;
    if (video.paused) {
      var p = video.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          video.classList.add('is-playing');
        }).catch(function () {});
      }
    } else {
      video.classList.add('is-playing');
    }
  };

  VideoDecoderPool.prototype.unloadVideo = function (video) {
    if (!video) return;
    this.active.delete(video);
    video.classList.remove('is-playing');
    if (!video.paused) {
      try {
        video.pause();
      } catch (_e) {}
    }
    var currentSrc = video.getAttribute('src');
    if (currentSrc) {
      video.setAttribute('data-pooled-src', currentSrc);
      video.removeAttribute('src');
      try {
        video.load();
      } catch (_loadErr) {}
    }
  };

  VideoDecoderPool.prototype.reconcile = function () {
    if (prefersReducedMotion) return;
    var self = this;
    var candidates = [];

    this.ratios.forEach(function (ratio, video) {
      if (!video || !video.isConnected || video.classList.contains('is-collapsed-empty')) return;
      if (ratio <= 0 && !self.hovered.has(video)) return;

      var score = ratio;
      if (video.id === 'hero-backdrop-video' && ratio > 0) score += 0.35;
      if (self.hovered.has(video)) score += 0.5;
      candidates.push({ video: video, score: score });
    });

    candidates.sort(function (a, b) {
      return b.score - a.score;
    });

    var allowed = new Set();
    for (var i = 0; i < candidates.length && i < this.maxConcurrent; i++) {
      allowed.add(candidates[i].video);
    }

    this.ratios.forEach(function (_r, video) {
      if (allowed.has(video)) {
        self.activateVideo(video);
      } else {
        self.unloadVideo(video);
      }
    });
  };

  function initSmartAutoplayVideos(rootEl) {
    if (prefersReducedMotion) return;
    window.__RAWX_VIDEO_POOL_ACTIVE__ = true;
    if (!videoDecoderPool) {
      videoDecoderPool = new VideoDecoderPool(4);
    }
    var scope = rootEl || document;
    var observedVideos = scope.querySelectorAll('video.card-autoplay-video, #hero-backdrop-video');
    if (!observedVideos.length) return;

    observedVideos.forEach(function (vid) {
      videoDecoderPool.register(vid);
    });
    videoDecoderPool.scheduleReconcile();
  }

  function auditAndHealEmptyNodes() {
    if (window.RAWxLocalBrain && typeof window.RAWxLocalBrain.ensureObsidian === 'function') {
      window.RAWxLocalBrain.ensureObsidian();
    }
    if (window.RAWxLocalBrain && typeof window.RAWxLocalBrain.sanitize === 'function') {
      window.RAWxLocalBrain.sanitize(document);
    }

    var actionEls = document.querySelectorAll(
      '.wing-route-link, .journey-wing-chip, .specimen-action-btn, .hero-wing-card, .wing-detail-card'
    );
    actionEls.forEach(function (el) {
      var text = (el.textContent || '').trim();
      if (!text) {
        el.classList.add('is-collapsed-empty');
      }
    });

    var cards = document.querySelectorAll('.hero-wing-card, .storyboard-card, .journey-card, .wing-detail-card, .specimen-card');
    cards.forEach(function (card, idx) {
      var img = card.querySelector('img');
      if (img && !img.getAttribute('src')) {
        var grp = card.getAttribute('data-flash-group') || 'hub';
        img.setAttribute('src', safeMediaUrl(pickVerifiedMedia(grp, idx)));
      }
      var vid = card.querySelector('video');
      if (vid && !vid.getAttribute('src') && !vid.getAttribute('data-pooled-src')) {
        vid.setAttribute('src', safeMediaUrl(manifestVideos[idx % manifestVideos.length]));
      }
    });
  }

  /* ---------- EDITORIAL BRAND SHOW PHOTO SHUFFLE & CYCLE ENGINE ---------- */
  function swapImageWithEditorialFlash(img, nextPath, fallbackSrc) {
    if (!img || !nextPath) return;
    var nextUrl = safeMediaUrl(nextPath);
    if (img.getAttribute('src') === nextUrl) return;

    var probe = new Image();
    probe.onload = function () {
      img.classList.add('is-flash-transition');
      setTimeout(function () {
        img.setAttribute('data-fb-step', '0');
        img.setAttribute('data-orig-src', nextPath);
        if (fallbackSrc) img.setAttribute('data-fallback-src', fallbackSrc);
        img.src = nextUrl;
        img.classList.remove('is-flash-transition');
      }, 110);
    };
    probe.onerror = function () {
      if (window.location.origin !== PROD_ORIGIN && nextPath.charAt(0) === '/') {
        var prodProbe = new Image();
        prodProbe.onload = function () {
          img.classList.add('is-flash-transition');
          setTimeout(function () {
            img.setAttribute('data-fb-step', '1');
            img.setAttribute('data-orig-src', nextPath);
            img.src = PROD_ORIGIN + nextUrl;
            img.classList.remove('is-flash-transition');
          }, 110);
        };
        prodProbe.src = PROD_ORIGIN + nextUrl;
      }
    };
    probe.src = nextUrl;
  }

  function shuffleElementCollectionMedia(containerSelector, seedOffset) {
    var imgs = Array.prototype.slice.call(
      document.querySelectorAll(containerSelector + ' [data-flash-group]:not(:hover):not(.is-revealed) img')
    );
    if (!imgs.length) return;
    var prevUrls = imgs.map(function (img) {
      return img.getAttribute('data-orig-src') || img.getAttribute('src') || '';
    });

    imgs.forEach(function (img, idx) {
      var host = img.closest('[data-flash-group]');
      var group = host ? host.getAttribute('data-flash-group') : 'all';
      var pool = getPoolForGroup(group);
      var ordered = allocateNonRepeatingOrder(pool, imgs.length + 2, (Date.now() % 99991) + idx * 31 + (seedOffset || 0), prevUrls);
      var chosen = ordered[idx];
      var leftNeighbor = idx > 0 ? prevUrls[idx - 1] : null;
      if (chosen === leftNeighbor && ordered[idx + 1]) {
        chosen = ordered[idx + 1];
      }
      prevUrls[idx] = chosen;
      swapImageWithEditorialFlash(img, chosen, img.getAttribute('data-fallback-src'));
    });
  }

  function initBrandShowFlash() {
    if (prefersReducedMotion) return;

    var cycleTick = 0;
    setInterval(function () {
      if (document.hidden) return;
      cycleTick += 1;
      var targets = Array.prototype.slice.call(
        document.querySelectorAll(
          '#hero-backdrop-flash-img, [data-flash-group]:not(:hover):not(.is-revealed) > img, [data-flash-group]:not(:hover):not(.is-revealed) .journey-card-media > img, [data-flash-group]:not(:hover):not(.is-revealed) .wing-detail-media > img, [data-flash-group]:not(:hover):not(.is-revealed) .specimen-visual > img, .wing-page-hero-bg[data-flash-group] > img'
        )
      );
      if (!targets.length) return;

      var idx = cycleTick % targets.length;
      var img = targets[idx];
      if (!img || img.classList.contains('is-collapsed-empty')) return;

      var prevImg = idx > 0 ? targets[idx - 1].getAttribute('data-orig-src') : null;
      var nextImg = idx < targets.length - 1 ? targets[idx + 1].getAttribute('data-orig-src') : null;
      var host = img.closest('[data-flash-group]');
      var group = host ? host.getAttribute('data-flash-group') : 'hub';
      var pool = getPoolForGroup(group);
      if (!pool.length) return;

      var candidates = seededShuffle(pool, (Date.now() ^ (cycleTick * 2654435761)) >>> 0).filter(function (url) {
        return url !== img.getAttribute('data-orig-src') && url !== prevImg && url !== nextImg;
      });
      var nextPhoto = candidates[0] || pool[(flashCursorMap[group] = ((flashCursorMap[group] || 0) + 1) % pool.length)];
      swapImageWithEditorialFlash(img, nextPhoto, img.getAttribute('data-fallback-src'));
    }, 3400);
  }

  function initShuffleControls() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-shuffle-target]');
      if (!btn) return;
      e.preventDefault();
      var target = btn.getAttribute('data-shuffle-target');
      specimenShuffleSeed = (Date.now() ^ Math.floor(Math.random() * 1e6)) >>> 0;

      if (target === 'specimens') {
        activeSpecimens = seededShuffle(activeSpecimens, specimenShuffleSeed);
        renderSpecimens();
      } else if (target === 'wings') {
        var grid = document.getElementById('wing-detail-grid') || document.querySelector('.wing-detail-grid');
        if (grid) {
          var cards = Array.prototype.slice.call(grid.children);
          seededShuffle(cards, specimenShuffleSeed).forEach(function (card) {
            card.classList.remove('is-revealed');
            grid.appendChild(card);
          });
        }
        shuffleElementCollectionMedia('.wings-detail-section', 17);
      } else if (target === 'journey') {
        shuffleElementCollectionMedia('#journey-showcase', 37);
      } else if (target === 'hero') {
        shuffleElementCollectionMedia('.hero-wing-frames', 53);
        if (heroReelButtons.length) {
          var activeIdx = 0;
          heroReelButtons.forEach(function (b, i) {
            if (b.classList.contains('is-active')) activeIdx = i;
          });
          var nextIdx = (activeIdx + 1) % heroReelButtons.length;
          heroReelButtons[nextIdx].click();
        } else if (heroBackdropImg) {
          var heroPool = seededShuffle(manifestPools.all.length ? manifestPools.all : LOCAL_SAFETY_FALLBACKS, specimenShuffleSeed);
          swapImageWithEditorialFlash(heroBackdropImg, heroPool[0], LOCAL_SAFETY_FALLBACKS[0]);
        }
      }
    });
  }

  /* ---------- HERO LIVE REEL SWITCHER PILL (FACIAL / HIP NARRATIVE ARC) ---------- */
  function initHeroReelSwitcher() {
    if (!heroReelButtons.length || !heroBackdropVideo) return;

    heroReelButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rawVideo = btn.getAttribute('data-reel-video');
        var rawPoster = btn.getAttribute('data-reel-poster');
        var reelIdx = parseInt(btn.getAttribute('data-reel-index') || '0', 10);
        var frameClass = reelIdx === 2 ? 'frame-hip' : 'frame-facial';
        var reelLabel = (btn.textContent || '').trim();

        heroReelButtons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });

        heroBackdropVideo.classList.remove('frame-facial', 'frame-hip');
        heroBackdropVideo.classList.add(frameClass);
        if (heroBackdropImg) {
          heroBackdropImg.classList.remove('frame-facial', 'frame-hip');
          heroBackdropImg.classList.add(frameClass);
        }

        if (rawPoster && heroBackdropImg) {
          swapImageWithEditorialFlash(heroBackdropImg, rawPoster, '/assets/legacy/rwx-02.jpg');
        }

        if (rawVideo) {
          heroBackdropVideo.classList.remove('is-collapsed-empty', 'is-playing');
          heroBackdropVideo.removeAttribute('data-pooled-src');
          heroBackdropVideo.setAttribute('data-vfb-step', '0');
          heroBackdropVideo.setAttribute('data-orig-src', rawVideo);
          if (rawPoster) heroBackdropVideo.setAttribute('poster', safeMediaUrl(rawPoster));
          heroBackdropVideo.setAttribute('src', safeMediaUrl(rawVideo));
          heroBackdropVideo.muted = true;
          heroBackdropVideo.playsInline = true;
          heroBackdropVideo.load();
          if (!prefersReducedMotion) {
            heroBackdropVideo.play().then(function () {
              heroBackdropVideo.classList.add('is-playing');
            }).catch(function () {});
          }
          if (videoDecoderPool) {
            videoDecoderPool.scheduleReconcile();
          }
        }

        emitTelemetry('HERO_REEL_SWITCH', { reel: reelLabel, src: rawVideo });
      });
    });
  }

  /* ---------- 1. LENIS SMOOTH SCROLL + GSAP TICKER SYNC ---------- */
  function initSmoothScroll() {
    if (prefersReducedMotion || typeof window.Lenis === 'undefined') return;

    lenisInstance = new window.Lenis({
      duration: 1.1,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5
    });

    document.body.classList.add('lenis-smooth');

    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
      lenisInstance.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenisInstance.raf(time);
        window.requestAnimationFrame(raf);
      }
      window.requestAnimationFrame(raf);
    }
  }

  /* ---------- 2. CINEMATIC PRELOADER & VERTICAL SHUTTER REVEAL ---------- */
  function revealHeroLines() {
    var lines = document.querySelectorAll('.hero-headline .line-inner');
    var fadeItems = document.querySelectorAll('.hero-reveal-fade');

    if (!hasGsap() || prefersReducedMotion) {
      lines.forEach(function (el) {
        el.style.transform = 'none';
        el.style.opacity = '1';
      });
      fadeItems.forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    var tl = window.gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.fromTo(
      lines,
      { yPercent: 112, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 }
    ).fromTo(
      fadeItems,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.07 },
      '-=0.55'
    );
  }

  function initPreloader() {
    if (!preloader) {
      revealHeroLines();
      return;
    }

    if (prefersReducedMotion) {
      preloader.style.display = 'none';
      preloader.classList.add('is-complete');
      revealHeroLines();
      return;
    }

    document.body.classList.add('no-scroll');
    var released = false;

    function finishShutter() {
      if (released) return;
      released = true;
      document.body.classList.remove('no-scroll');

      if (hasGsap()) {
        window.gsap.to(preloader, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.82,
          ease: 'power4.inOut',
          onComplete: function () {
            preloader.classList.add('is-complete');
            preloader.style.display = 'none';
            revealHeroLines();
          }
        });
      } else {
        preloader.style.transition = 'clip-path 0.7s cubic-bezier(0.77,0,0.175,1)';
        preloader.style.clipPath = 'inset(0 0 100% 0)';
        setTimeout(function () {
          preloader.classList.add('is-complete');
          preloader.style.display = 'none';
          revealHeroLines();
        }, 720);
      }
    }

    if (hasGsap()) {
      var counterState = { val: 0 };
      window.gsap.to(counterState, {
        val: 100,
        duration: 1.1,
        ease: 'power2.inOut',
        onUpdate: function () {
          var rounded = Math.round(counterState.val);
          var padded = String(rounded).padStart(3, '0');
          if (preloaderCounter) preloaderCounter.textContent = padded;
          if (preloaderFill) {
            preloaderFill.style.transform = 'scaleX(' + (counterState.val / 100).toFixed(3) + ')';
          }
          if (preloaderStatus) {
            if (rounded < 35) {
              preloaderStatus.textContent = 'ARCHITECTED BY RAKIB HIMON // NODE 01 CAD';
            } else if (rounded < 75) {
              preloaderStatus.textContent = 'HANDS & HEAD · STORYBOARD.HANDSANDHEAD.COM';
            } else {
              preloaderStatus.textContent = 'DHAKA ATELIER · NODE 1-2-3 LOCKED';
            }
          }
        },
        onComplete: function () {
          setTimeout(finishShutter, 110);
        }
      });
    } else {
      if (preloaderCounter) preloaderCounter.textContent = '100';
      if (preloaderFill) preloaderFill.style.transform = 'scaleX(1)';
      setTimeout(finishShutter, 300);
    }

    setTimeout(finishShutter, 2100);
  }

  /* ---------- 3. STAGGERED 4-PILLAR CURTAIN MENU (WITH AUTOPLAY VIDEO PREVIEW) ---------- */
  function setCurtainState(isOpen) {
    if (!menuCurtain || !menuTrigger) return;
    menuTrigger.setAttribute('aria-expanded', String(isOpen));

    var labelEl = menuTrigger.querySelector('.menu-trigger-label');
    if (labelEl) labelEl.textContent = isOpen ? 'CLOSE' : 'MENU';

    var pillars = menuCurtain.querySelectorAll('.pillar-block');

    if (isOpen) {
      menuCurtain.classList.add('is-open');
      menuCurtain.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      if (lenisInstance) lenisInstance.stop();

      if (previewFrame && previewVideo && !prefersReducedMotion && !previewVideo.classList.contains('is-collapsed-empty')) {
        previewFrame.classList.add('is-video-active');
        previewVideo.classList.add('frame-facial');
        previewVideo.muted = true;
        previewVideo.playsInline = true;
        previewVideo.play().catch(function () {});
      }

      if (hasGsap() && !prefersReducedMotion) {
        window.gsap.killTweensOf([menuCurtain, pillars]);
        window.gsap.fromTo(
          menuCurtain,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.72, ease: 'power4.inOut' }
        );
        window.gsap.fromTo(
          pillars,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, delay: 0.22, ease: 'power3.out' }
        );
      } else {
        menuCurtain.style.clipPath = 'inset(0 0 0% 0)';
      }
    } else {
      document.body.classList.remove('no-scroll');
      if (lenisInstance) lenisInstance.start();
      if (previewFrame && previewVideo) {
        previewFrame.classList.remove('is-video-active');
        previewVideo.pause();
      }

      if (hasGsap() && !prefersReducedMotion) {
        window.gsap.to(menuCurtain, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.5,
          ease: 'power3.inOut',
          onComplete: function () {
            menuCurtain.classList.remove('is-open');
            menuCurtain.setAttribute('aria-hidden', 'true');
          }
        });
      } else {
        menuCurtain.style.clipPath = 'inset(0 0 100% 0)';
        menuCurtain.classList.remove('is-open');
        menuCurtain.setAttribute('aria-hidden', 'true');
      }
    }
  }

  function initHeaderDropdowns() {
    var drops = document.querySelectorAll('.rawx-header [data-rawx-dropdown]');
    if (!drops.length) return;

    function closeAllDropdowns() {
      drops.forEach(function (drop) {
        drop.classList.remove('is-open');
        var btn = drop.querySelector('.header-drop-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    drops.forEach(function (drop) {
      var trigger = drop.querySelector('.header-drop-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var willOpen = !drop.classList.contains('is-open');
        closeAllDropdowns();
        if (willOpen) {
          drop.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
      drop.querySelectorAll('.header-drop-item').forEach(function (link) {
        link.addEventListener('click', function () {
          closeAllDropdowns();
        });
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.rawx-header [data-rawx-dropdown]')) {
        closeAllDropdowns();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllDropdowns();
      }
    });
  }

  function initCurtainMenu() {
    if (!menuTrigger || !menuCurtain) return;

    menuTrigger.addEventListener('click', function () {
      document.querySelectorAll('.rawx-header [data-rawx-dropdown]').forEach(function (drop) {
        drop.classList.remove('is-open');
        var btn = drop.querySelector('.header-drop-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      var open = menuTrigger.getAttribute('aria-expanded') === 'true';
      setCurtainState(!open);
    });

    var previewTriggers = menuCurtain.querySelectorAll('[data-preview-img]');
    previewTriggers.forEach(function (node) {
      function updatePreview() {
        var img = node.getAttribute('data-preview-img');
        var videoSrc = node.getAttribute('data-preview-video');
        var fallback = node.getAttribute('data-preview-fallback') || LOCAL_SAFETY_FALLBACKS[0];
        var tag = node.getAttribute('data-preview-tag');
        var title = node.getAttribute('data-preview-title');
        var desc = node.getAttribute('data-preview-desc');
        var wingDir = node.getAttribute('data-wing-dir') || '';
        var frameClass = (wingDir === 'harness' || wingDir === 'leather') ? 'frame-hip' : 'frame-facial';

        if (previewImg && img) {
          previewImg.classList.remove('is-collapsed-empty', 'frame-facial', 'frame-hip');
          previewImg.classList.add(frameClass);
          previewImg.setAttribute('data-fb-step', '0');
          previewImg.setAttribute('data-orig-src', img);
          previewImg.setAttribute('data-fallback-src', fallback);
          if (previewImg.getAttribute('src') !== safeMediaUrl(img)) {
            previewImg.classList.add('is-flash-transition');
            previewImg.setAttribute('src', safeMediaUrl(img));
            setTimeout(function () {
              if (previewImg) previewImg.classList.remove('is-flash-transition');
            }, 90);
          }
        }

        if (previewVideo && videoSrc && !prefersReducedMotion) {
          previewVideo.classList.remove('frame-facial', 'frame-hip');
          previewVideo.classList.add(frameClass);
          var normalizedVid = safeMediaUrl(videoSrc);
          if (previewVideo.getAttribute('data-orig-src') !== videoSrc) {
            previewVideo.classList.remove('is-collapsed-empty');
            previewVideo.setAttribute('data-vfb-step', '0');
            previewVideo.setAttribute('data-orig-src', videoSrc);
            previewVideo.setAttribute('poster', safeMediaUrl(img || fallback));
            previewVideo.setAttribute('src', normalizedVid);
            previewVideo.load();
          }
          if (previewFrame && !previewVideo.classList.contains('is-collapsed-empty')) {
            previewFrame.classList.add('is-video-active');
            previewVideo.muted = true;
            previewVideo.playsInline = true;
            previewVideo.play().catch(function () {
              previewFrame.classList.remove('is-video-active');
            });
          }
        }

        if (previewTag && tag) previewTag.textContent = tag;
        if (previewTitle && title) previewTitle.textContent = title;
        if (previewDesc && desc) previewDesc.textContent = desc;
      }

      node.addEventListener('mouseenter', updatePreview);
      node.addEventListener('focus', updatePreview);
    });
  }

  /* ---------- 4. OFFSCREENCANVAS WEB WORKER TELEMETRY & PINNED QA RADAR ---------- */
  function createQaRadarWorker() {
    var workerCode = [
      'self.onmessage = function(e) {',
      '  var d = e.data || {};',
      '  if (d.type === "init") {',
      '    self._canvas = d.canvas;',
      '    self._ctx = self._canvas ? self._canvas.getContext("2d") : null;',
      '    self._w = d.width || 360;',
      '    self._h = d.height || 360;',
      '    self._dpr = d.dpr || 1;',
      '    self._reduced = !!d.reducedMotion;',
      '    self._scrollAngle = 0;',
      '    self._autoAngle = 0;',
      '    self._pulse = 0;',
      '    self._nodes = [',
      '      { label: "NODE 01 · CAD CUT (99.2%)", rRatio: 0.34, angle: -0.95, color: "#eab308" },',
      '      { label: "NODE 02 · ±1.2mm STITCH", rRatio: 0.60, angle: 1.15, color: "#e11d48" },',
      '      { label: "NODE 03 · <0.8% QA SEAL", rRatio: 0.84, angle: 2.75, color: "#f4f4f5" }',
      '    ];',
      '    self._applySize();',
      '    self._draw();',
      '    if (!self._reduced) self._loop();',
      '  } else if (d.type === "resize") {',
      '    self._w = d.width || self._w;',
      '    self._h = d.height || self._h;',
      '    self._dpr = d.dpr || self._dpr;',
      '    self._applySize();',
      '    if (self._reduced) self._draw();',
      '  } else if (d.type === "scroll") {',
      '    self._scrollAngle = d.scrollAngle || 0;',
      '    if (self._reduced) self._draw();',
      '  }',
      '};',
      'self._applySize = function() {',
      '  if (!self._canvas || !self._ctx) return;',
      '  self._canvas.width = Math.max(1, Math.round(self._w * self._dpr));',
      '  self._canvas.height = Math.max(1, Math.round(self._h * self._dpr));',
      '  self._ctx.setTransform(self._dpr, 0, 0, self._dpr, 0, 0);',
      '};',
      'self._draw = function() {',
      '  var ctx = self._ctx; var w = self._w; var h = self._h;',
      '  if (!ctx || !w || !h) return;',
      '  var cx = w / 2; var cy = h / 2;',
      '  var radius = Math.max(24, Math.min(cx, cy) - 18);',
      '  var sweepAngle = self._scrollAngle + self._autoAngle;',
      '  ctx.clearRect(0, 0, w, h);',
      '  ctx.strokeStyle = "rgba(255, 255, 255, 0.035)";',
      '  ctx.lineWidth = 1;',
      '  ctx.beginPath();',
      '  var step = 28;',
      '  for (var gx = step; gx < w; gx += step) { ctx.moveTo(gx, 0); ctx.lineTo(gx, h); }',
      '  for (var gy = step; gy < h; gy += step) { ctx.moveTo(0, gy); ctx.lineTo(w, gy); }',
      '  ctx.stroke();',
      '  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";',
      '  ctx.beginPath();',
      '  ctx.moveTo(cx - radius, cy); ctx.lineTo(cx + radius, cy);',
      '  ctx.moveTo(cx, cy - radius); ctx.lineTo(cx, cy + radius);',
      '  ctx.stroke();',
      '  [0.25, 0.5, 0.75, 1].forEach(function(ratio, idx) {',
      '    ctx.beginPath(); ctx.arc(cx, cy, radius * ratio, 0, Math.PI * 2);',
      '    ctx.strokeStyle = idx === 3 ? "rgba(234, 179, 8, 0.35)" : "rgba(255, 255, 255, 0.1)";',
      '    ctx.stroke();',
      '  });',
      '  for (var i = 0; i < 72; i++) {',
      '    var ta = (i / 72) * Math.PI * 2;',
      '    var maj = i % 6 === 0;',
      '    var ir = radius - (maj ? 10 : 4);',
      '    ctx.beginPath();',
      '    ctx.moveTo(cx + Math.cos(ta) * ir, cy + Math.sin(ta) * ir);',
      '    ctx.lineTo(cx + Math.cos(ta) * radius, cy + Math.sin(ta) * radius);',
      '    ctx.strokeStyle = maj ? "rgba(234, 179, 8, 0.6)" : "rgba(255, 255, 255, 0.16)";',
      '    ctx.stroke();',
      '  }',
      '  var wg = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius);',
      '  wg.addColorStop(0, "rgba(225, 29, 72, 0.04)");',
      '  wg.addColorStop(1, "rgba(225, 29, 72, 0.28)");',
      '  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, radius, sweepAngle - 0.55, sweepAngle); ctx.closePath();',
      '  ctx.fillStyle = wg; ctx.fill();',
      '  ctx.beginPath(); ctx.moveTo(cx, cy);',
      '  ctx.lineTo(cx + Math.cos(sweepAngle) * radius, cy + Math.sin(sweepAngle) * radius);',
      '  ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 1.5; ctx.stroke();',
      '  self._nodes.forEach(function(node) {',
      '    var nr = radius * node.rRatio;',
      '    var nx = cx + Math.cos(node.angle) * nr;',
      '    var ny = cy + Math.sin(node.angle) * nr;',
      '    ctx.beginPath(); ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);',
      '    ctx.fillStyle = node.color; ctx.fill();',
      '    ctx.beginPath(); ctx.arc(nx, ny, 9 + Math.sin(self._pulse) * 2.5, 0, Math.PI * 2);',
      '    ctx.strokeStyle = "rgba(234, 179, 8, 0.35)"; ctx.lineWidth = 1; ctx.stroke();',
      '    ctx.font = "500 10px ui-monospace, monospace"; ctx.fillStyle = "#a1a09a";',
      '    ctx.textAlign = nx > cx ? "left" : "right";',
      '    ctx.fillText(node.label, nx + (nx > cx ? 13 : -13), ny + 3);',
      '  });',
      '  ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2);',
      '  ctx.fillStyle = "#f4f4f5"; ctx.fill();',
      '};',
      'self._loop = function() {',
      '  self._autoAngle += 0.009;',
      '  self._pulse += 0.06;',
      '  self._draw();',
      '  var sched = self.requestAnimationFrame || function(fn) { return setTimeout(fn, 16); };',
      '  sched(self._loop);',
      '};'
    ].join('\n');

    var blob = new Blob([workerCode], { type: 'application/javascript' });
    var blobUrl = URL.createObjectURL(blob);
    var worker = new Worker(blobUrl);
    return { worker: worker, url: blobUrl };
  }

  function initQaRadarAndPin() {
    var canvas = document.getElementById('rawx-qa-radar');
    var qaSection = document.getElementById('qa-protocol');
    if (!canvas) return;

    var radarState = {
      scrollAngle: 0,
      autoAngle: 0,
      pulse: 0
    };

    var offscreenWorker = null;

    if (
      typeof Worker !== 'undefined' &&
      typeof Blob !== 'undefined' &&
      typeof canvas.transferControlToOffscreen === 'function'
    ) {
      try {
        var rectInit = canvas.getBoundingClientRect();
        var offscreen = canvas.transferControlToOffscreen();
        var bundle = createQaRadarWorker();
        offscreenWorker = bundle.worker;
        offscreenWorker.postMessage(
          {
            type: 'init',
            canvas: offscreen,
            width: Math.max(260, rectInit.width || 380),
            height: Math.max(260, rectInit.height || 380),
            dpr: Math.min(window.devicePixelRatio || 1, 2),
            reducedMotion: prefersReducedMotion
          },
          [offscreen]
        );

        window.addEventListener('resize', function () {
          var rect = canvas.getBoundingClientRect();
          if (rect.width && rect.height && offscreenWorker) {
            offscreenWorker.postMessage({
              type: 'resize',
              width: rect.width,
              height: rect.height,
              dpr: Math.min(window.devicePixelRatio || 1, 2)
            });
          }
        });
      } catch (_workerErr) {
        offscreenWorker = null;
      }
    }

    if (!offscreenWorker) {
      var ctx = canvas.getContext('2d');
      if (!ctx) return;

      var nodes = [
        { label: 'NODE 01 · CAD CUT (99.2%)', rRatio: 0.34, angle: -0.95, color: '#eab308' },
        { label: 'NODE 02 · ±1.2mm STITCH', rRatio: 0.6, angle: 1.15, color: '#e11d48' },
        { label: 'NODE 03 · <0.8% QA SEAL', rRatio: 0.84, angle: 2.75, color: '#f4f4f5' }
      ];

      function resizeCanvas() {
        var rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function drawRadar() {
        var rect = canvas.getBoundingClientRect();
        var w = rect.width;
        var h = rect.height;
        if (!w || !h) return;

        var cx = w / 2;
        var cy = h / 2;
        var radius = Math.min(cx, cy) - 18;
        var sweepAngle = radarState.scrollAngle + radarState.autoAngle;

        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (var gx = 28; gx < w; gx += 28) {
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
        }
        for (var gy = 28; gy < h; gy += 28) {
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
        }
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.moveTo(cx - radius, cy);
        ctx.lineTo(cx + radius, cy);
        ctx.moveTo(cx, cy - radius);
        ctx.lineTo(cx, cy + radius);
        ctx.stroke();

        [0.25, 0.5, 0.75, 1].forEach(function (ratio, idx) {
          ctx.beginPath();
          ctx.arc(cx, cy, radius * ratio, 0, Math.PI * 2);
          ctx.strokeStyle =
            idx === 3 ? 'rgba(234, 179, 8, 0.35)' : 'rgba(255, 255, 255, 0.1)';
          ctx.stroke();
        });

        for (var i = 0; i < 72; i++) {
          var tickAngle = (i / 72) * Math.PI * 2;
          var isMajor = i % 6 === 0;
          var innerR = radius - (isMajor ? 10 : 4);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(tickAngle) * innerR, cy + Math.sin(tickAngle) * innerR);
          ctx.lineTo(cx + Math.cos(tickAngle) * radius, cy + Math.sin(tickAngle) * radius);
          ctx.strokeStyle = isMajor ? 'rgba(234, 179, 8, 0.6)' : 'rgba(255, 255, 255, 0.16)';
          ctx.stroke();
        }

        var wedgeGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius);
        wedgeGrad.addColorStop(0, 'rgba(225, 29, 72, 0.04)');
        wedgeGrad.addColorStop(1, 'rgba(225, 29, 72, 0.28)');

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, sweepAngle - 0.55, sweepAngle);
        ctx.closePath();
        ctx.fillStyle = wedgeGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(sweepAngle) * radius, cy + Math.sin(sweepAngle) * radius);
        ctx.strokeStyle = '#e11d48';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        nodes.forEach(function (node) {
          var nr = radius * node.rRatio;
          var nx = cx + Math.cos(node.angle) * nr;
          var ny = cy + Math.sin(node.angle) * nr;

          ctx.beginPath();
          ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = node.color;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(nx, ny, 9 + Math.sin(radarState.pulse) * 2.5, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(234, 179, 8, 0.35)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.font = '500 10px "JetBrains Mono", monospace';
          ctx.fillStyle = '#a1a09a';
          ctx.textAlign = nx > cx ? 'left' : 'right';
          ctx.fillText(node.label, nx + (nx > cx ? 13 : -13), ny + 3);
        });

        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#f4f4f5';
        ctx.fill();
      }

      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
      drawRadar();

      if (!prefersReducedMotion) {
        if (hasGsap()) {
          window.gsap.ticker.add(function () {
            radarState.autoAngle += 0.009;
            radarState.pulse += 0.06;
            drawRadar();
          });
        } else {
          function animateRadarLoop() {
            radarState.autoAngle += 0.009;
            radarState.pulse += 0.06;
            drawRadar();
            window.requestAnimationFrame(animateRadarLoop);
          }
          window.requestAnimationFrame(animateRadarLoop);
        }
      }
    }

    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined' && !prefersReducedMotion && qaSection) {
      var mm = window.gsap.matchMedia();
      mm.add('(min-width: 1024px)', function () {
        var qaPin = window.ScrollTrigger.create({
          trigger: qaSection,
          start: 'top top+=68',
          end: '+=55%',
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: function (self) {
            radarState.scrollAngle = self.progress * Math.PI * 2;
            if (offscreenWorker) {
              offscreenWorker.postMessage({
                type: 'scroll',
                scrollAngle: radarState.scrollAngle
              });
            }
          }
        });
        return function () {
          qaPin.kill();
        };
      });

      var meterBars = qaSection.querySelectorAll('.qa-meter-fill');
      window.gsap.from(meterBars, {
        scaleX: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: qaSection,
          start: 'top 72%',
          once: true
        }
      });
    }
  }

  /* ---------- 5. HORIZONTAL KINETIC SHOWCASE ("CONTINUE YOUR JOURNEY") ---------- */
  function initJourneyShowcase() {
    var section = document.getElementById('journey-showcase');
    var viewport = document.getElementById('journey-viewport');
    var track = document.getElementById('journey-track');
    var progressFill = document.getElementById('journey-progress-fill');

    if (!section || !viewport || !track) return;

    if (prefersReducedMotion || !hasGsap() || typeof window.ScrollTrigger === 'undefined') {
      if (progressFill) progressFill.style.transform = 'scaleX(1)';
      return;
    }

    var mm = window.gsap.matchMedia();
    mm.add('(min-width: 1024px)', function () {
      function getTravelDistance() {
        return Math.max(0, track.scrollWidth - viewport.clientWidth);
      }

      var tween = window.gsap.to(track, {
        x: function () {
          return -getTravelDistance();
        },
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top+=68',
          end: function () {
            return '+=' + (getTravelDistance() + 260);
          },
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          onUpdate: function (self) {
            if (progressFill) {
              progressFill.style.transform = 'scaleX(' + self.progress.toFixed(3) + ')';
            }
          }
        }
      });

      return function () {
        tween.kill();
        window.gsap.set(track, { clearProps: 'transform' });
      };
    });
  }

  /* ---------- 6. HERO PARALLAX ---------- */
  function initHeroParallax() {
    var heroMedia = document.querySelectorAll('.hero-backdrop-img, .hero-backdrop-video');
    var heroSection = document.getElementById('hero');
    if (!heroMedia.length || !heroSection || prefersReducedMotion || !hasGsap() || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    window.gsap.to(heroMedia, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  /* ---------- 7. LIVE D1 SPECIMEN STRIP (/api/products + FACIAL & HIP STORY ARCS) ---------- */
  function deriveFilterKey(category, sku) {
    var upper = ((category || '') + ' ' + (sku || '')).toUpperCase();
    if (upper.indexOf('HARNESS') !== -1 || upper.indexOf('BRACELET') !== -1 || upper.indexOf('317') !== -1 || upper.indexOf('BRC') !== -1) {
      return 'harness';
    }
    if (upper.indexOf('LEATHER') !== -1 || upper.indexOf('LTH') !== -1 || upper.indexOf('FOOTWEAR') !== -1) {
      return 'leather';
    }
    if (
      upper.indexOf('OUTER') !== -1 ||
      upper.indexOf('OTW') !== -1 ||
      upper.indexOf('JACKET') !== -1 ||
      upper.indexOf('SHELL') !== -1 ||
      upper.indexOf('TEE') !== -1 ||
      upper.indexOf('RMG') !== -1
    ) {
      return 'outerwear';
    }
    if (
      upper.indexOf('ACT') !== -1 ||
      upper.indexOf('LINGERIE') !== -1 ||
      upper.indexOf('PERF') !== -1 ||
      upper.indexOf('BODY') !== -1 ||
      upper.indexOf('HUB') !== -1
    ) {
      return 'performance';
    }
    return 'leather';
  }

  function resolveVerifiedSpecimenMedia(item, index) {
    var key = item.filterKey || deriveFilterKey(item.category, item.sku);
    var pool = VERIFIED_MEDIA_BY_CATEGORY[key] || VERIFIED_MEDIA_BY_CATEGORY.leather;
    var preset = pool[index % pool.length];
    var flashGroup = item.flashGroup || preset.flashGroup || 'hub';
    var imgSrc = item.image_url || pickVerifiedMedia(flashGroup, index) || preset.src;
    var frameClass = item.frameClass || preset.frameClass || (index % 2 === 0 ? 'frame-facial' : 'frame-hip');

    return {
      src: safeMediaUrl(imgSrc),
      fallback: safeMediaUrl(item.fallback_url || preset.fallback),
      video: safeMediaUrl(item.video_url || preset.video || manifestVideos[index % manifestVideos.length]),
      wing: item.wing || preset.wing,
      flashGroup: flashGroup,
      frameClass: frameClass
    };
  }

  function renderSpecimens() {
    if (!specimenGrid) return;

    var visible = activeSpecimens.filter(function (item) {
      if (currentFilter === 'all') return true;
      var key = item.filterKey || deriveFilterKey(item.category, item.sku);
      return key === currentFilter;
    });

    if (!visible.length) {
      visible = activeSpecimens;
    }

    var seenMedia = {};
    var prevMedia = null;
    var html = visible
      .map(function (item, idx) {
        var sku = item.sku || 'RAWX-SPEC';
        var title = item.title || 'Atelier Prototype';
        var cat = item.category || 'RAWx DIVISION';
        var specs = item.specs || 'MOQ 120 pcs · 7–12 days sampling · 72H prototype turnaround';
        var resolved = resolveVerifiedSpecimenMedia(item, idx);
        var groupPool = getPoolForGroup(resolved.flashGroup);
        if (resolved.src === prevMedia || seenMedia[resolved.src]) {
          var altList = allocateNonRepeatingOrder(groupPool, groupPool.length, specimenShuffleSeed + idx * 19, [prevMedia]);
          for (var a = 0; a < altList.length; a++) {
            var altUrl = safeMediaUrl(altList[a]);
            if (altUrl !== prevMedia && !seenMedia[altUrl]) {
              resolved.src = altUrl;
              break;
            }
          }
        }
        prevMedia = resolved.src;
        seenMedia[resolved.src] = true;
        var wingLabel = resolved.wing.replace(/\//g, '').toUpperCase() || 'HUB-MAIN';

        return (
          '<article class="specimen-card" data-inspect-trigger="true" data-frame="' +
          escapeHtml(resolved.frameClass) +
          '" data-flash-group="' +
          escapeHtml(resolved.flashGroup) +
          '" data-sku="' +
          escapeHtml(sku) +
          '" data-title="' +
          escapeHtml(title) +
          '" data-category="' +
          escapeHtml(cat) +
          '" data-specs="' +
          escapeHtml(specs) +
          '" data-video="' +
          escapeHtml(resolved.video) +
          '" data-image="' +
          escapeHtml(resolved.src) +
          '" data-wing="' +
          escapeHtml(resolved.wing) +
          '">' +
          '<div class="specimen-visual">' +
          '<span class="specimen-cat-corner">' +
          escapeHtml(cat) +
          '</span>' +
          '<a href="' +
          escapeHtml(resolved.wing) +
          '" class="specimen-wing-pill" aria-label="Explore ' +
          escapeHtml(wingLabel) +
          ' wing">' +
          escapeHtml(wingLabel) +
          ' &nearr;</a>' +
          '<img src="' +
          escapeHtml(resolved.src) +
          '" alt="' +
          escapeHtml(title) +
          '" loading="lazy" class="ken-burns-card ' +
          escapeHtml(resolved.frameClass) +
          '" data-fallback-src="' +
          escapeHtml(resolved.fallback) +
          '">' +
          '<video class="card-autoplay-video ' +
          escapeHtml(resolved.frameClass) +
          '" autoplay muted loop playsinline preload="metadata" poster="' +
          escapeHtml(resolved.src) +
          '" src="' +
          escapeHtml(resolved.video) +
          '"></video>' +
          '</div>' +
          '<div class="specimen-body">' +
          '<div class="specimen-meta-row">' +
          '<span class="specimen-sku tabular">' +
          escapeHtml(sku) +
          '</span>' +
          '<a href="' +
          escapeHtml(resolved.wing) +
          '" class="specimen-wing-link">' +
          escapeHtml(resolved.wing) +
          ' &rarr;</a>' +
          '</div>' +
          '<h3 class="specimen-title">' +
          escapeHtml(title) +
          '</h3>' +
          '<p class="specimen-specs">' +
          escapeHtml(specs) +
          '</p>' +
          '<button type="button" class="specimen-action-btn" data-commission-trigger="true" data-track="physical" data-sku="' +
          escapeHtml(sku) +
          '" data-title="' +
          escapeHtml(title) +
          '" data-wing="' +
          escapeHtml(resolved.wing) +
          '">' +
          '<span>COMMISSION 72H PROTOTYPE</span>' +
          '<span>&rarr;</span>' +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    specimenGrid.innerHTML = html;
    attachSafeMediaHandlers(specimenGrid);
    initSmartAutoplayVideos(specimenGrid);
    auditAndHealEmptyNodes();

    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
      window.ScrollTrigger.refresh();
    }
  }

  function loadLiveD1Catalog() {
    renderSpecimens();

    fetch('/api/products', { headers: { Accept: 'application/json' } })
      .then(function (res) {
        var ct = (res.headers.get('content-type') || '').toLowerCase();
        if (!res.ok || ct.indexOf('application/json') === -1) throw new Error('D1_UNAVAILABLE');
        return res.json();
      })
      .then(function (data) {
        if (data && data.ok && Array.isArray(data.products) && data.products.length > 0) {
          activeSpecimens = data.products.map(function (row, idx) {
            var key = deriveFilterKey(row.category, row.sku);
            var pool = VERIFIED_MEDIA_BY_CATEGORY[key] || VERIFIED_MEDIA_BY_CATEGORY.leather;
            var preset = pool[idx % pool.length];
            return {
              id: row.id,
              sku: row.sku || 'RAWX-' + String(idx + 1).padStart(3, '0'),
              title: row.title || 'RAWx Atelier Prototype',
              category: row.category || 'RAWx SPECIMEN',
              filterKey: key,
              specs: row.specs || 'MOQ 120 pcs · 7–12 days sampling · 72H prototype turnaround',
              image_url: row.image_url || pickVerifiedMedia(preset.flashGroup, idx) || preset.src,
              fallback_url: preset.fallback,
              video_url: preset.video || manifestVideos[idx % manifestVideos.length],
              wing: preset.wing,
              flashGroup: preset.flashGroup,
              frameClass: preset.frameClass
            };
          });
          if (d1Pill) d1Pill.setAttribute('data-state', 'live');
          if (d1Label) d1Label.textContent = 'LIVE · D1';
          renderSpecimens();
        } else {
          if (d1Pill) d1Pill.setAttribute('data-state', 'fallback');
          if (d1Label) d1Label.textContent = 'LIVE · D1';
        }
      })
      .catch(function () {
        if (d1Pill) d1Pill.setAttribute('data-state', 'fallback');
        if (d1Label) d1Label.textContent = 'LIVE · D1';
      });
  }

  function initCatalogFilters() {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentFilter = btn.getAttribute('data-filter') || 'all';
        specimenShuffleSeed = (Date.now() ^ Math.floor(Math.random() * 1e5)) >>> 0;
        filterButtons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderSpecimens();
      });
    });
  }

  /* ---------- MOBILE / TOUCH TAP-TO-REVEAL OVERLAY CARDS ---------- */
  function initTapRevealCards() {
    var CARD_SEL = '.hero-wing-card, .storyboard-card, .journey-card, .wing-detail-card, .specimen-card';
    document.addEventListener('click', function (e) {
      var card = e.target.closest(CARD_SEL);
      if (!card) {
        document.querySelectorAll('.is-revealed').forEach(function (el) {
          el.classList.remove('is-revealed');
        });
        return;
      }

      if (e.target.closest('a, button')) return;

      var isTouchEnv =
        (window.matchMedia && window.matchMedia('(hover: none)').matches) ||
        window.innerWidth <= 960;

      if (isTouchEnv && !card.classList.contains('is-revealed')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        document.querySelectorAll('.is-revealed').forEach(function (el) {
          if (el !== card) el.classList.remove('is-revealed');
        });
        card.classList.add('is-revealed');
      }
    }, true);
  }

  /* ---------- SMOOTH HASH ANCHOR SCROLL (HEADER-OFFSET + LENIS SAFE) ---------- */
  function scrollToAnchorId(hashStr) {
    if (!hashStr || hashStr.charAt(0) !== '#') return false;
    var target = document.getElementById(hashStr.slice(1));
    if (!target) return false;
    if (lenisInstance && typeof lenisInstance.scrollTo === 'function') {
      lenisInstance.scrollTo(target, { offset: -72, duration: 1.0 });
    } else {
      var top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
    return true;
  }

  function initSmoothHashAnchors() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"], a[href^="/#"]');
      if (!link) return;
      var href = link.getAttribute('href') || '';
      var hash = href.indexOf('#') !== -1 ? href.slice(href.indexOf('#')) : '';
      var isHomePath = window.location.pathname === '/' || window.location.pathname === '/index.html';
      if (href.indexOf('/#') === 0 && !isHomePath) return;
      if (hash && document.getElementById(hash.slice(1))) {
        e.preventDefault();
        if (menuCurtain && menuCurtain.classList.contains('is-open')) {
          setCurtainState(false);
        }
        scrollToAnchorId(hash);
      }
    });

    if (window.location.hash) {
      setTimeout(function () {
        scrollToAnchorId(window.location.hash);
      }, 280);
    }
  }

  /* ---------- 8. QUICK-INSPECT SPECIMEN & SPEC SHEET DRAWER ---------- */
  function openInspectDrawer(data) {
    if (!inspectDrawer || !inspectBackdrop) return;
    activeInspectData = data;
    var frameCls = data.frame === 'frame-hip' ? 'frame-hip' : 'frame-facial';

    if (inspectSkuEl) inspectSkuEl.textContent = data.sku || 'RAWx SPEC SHEET';
    if (inspectTitleEl) inspectTitleEl.textContent = data.title || 'RAWx Atelier Wing';
    if (inspectCategoryEl) inspectCategoryEl.textContent = data.category || 'DHAKA ATELIER DIVISION';
    if (inspectSpecsEl) {
      inspectSpecsEl.textContent =
        data.specs || 'MOQ 120 pcs · 7–12 days sampling · 72H prototype turnaround';
    }
    if (inspectWingLink) {
      inspectWingLink.setAttribute('href', data.wing || '/hub-main/');
    }

    if (inspectFallbackImg) {
      var imgUrl = safeMediaUrl(data.image || LOCAL_SAFETY_FALLBACKS[0]);
      inspectFallbackImg.classList.remove('is-collapsed-empty', 'frame-facial', 'frame-hip');
      inspectFallbackImg.classList.add(frameCls);
      inspectFallbackImg.setAttribute('data-fb-step', '0');
      inspectFallbackImg.setAttribute('data-orig-src', data.image || LOCAL_SAFETY_FALLBACKS[0]);
      inspectFallbackImg.setAttribute('src', imgUrl);
    }

    if (inspectVideo) {
      var videoPath = data.video || manifestVideos[0];
      inspectVideo.classList.remove('is-collapsed-empty', 'is-playing', 'frame-facial', 'frame-hip');
      inspectVideo.classList.add(frameCls);
      inspectVideo.setAttribute('data-vfb-step', '0');
      inspectVideo.setAttribute('data-orig-src', videoPath);
      if (data.image) inspectVideo.setAttribute('poster', safeMediaUrl(data.image));
      inspectVideo.setAttribute('src', safeMediaUrl(videoPath));
      inspectVideo.muted = true;
      inspectVideo.playsInline = true;
      inspectVideo.load();
      if (!prefersReducedMotion) {
        inspectVideo.play().then(function () {
          inspectVideo.classList.add('is-playing');
        }).catch(function () {});
      }
    }

    inspectBackdrop.classList.add('is-open');
    inspectDrawer.classList.add('is-open');
    inspectDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (lenisInstance) lenisInstance.stop();

    emitTelemetry('QUICK_INSPECT_OPEN', {
      sku: data.sku || null,
      wing: data.wing || null
    });
  }

  function closeInspectDrawer() {
    if (!inspectDrawer || !inspectBackdrop) return;
    inspectBackdrop.classList.remove('is-open');
    inspectDrawer.classList.remove('is-open');
    inspectDrawer.setAttribute('aria-hidden', 'true');
    if (inspectVideo && !inspectVideo.paused) {
      inspectVideo.pause();
    }
    if (!commissionDrawer || !commissionDrawer.classList.contains('is-open')) {
      document.body.classList.remove('no-scroll');
      if (lenisInstance) lenisInstance.start();
    }
  }

  function initInspectDrawer() {
    document.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      var card = e.target.closest('[data-inspect-trigger="true"]');
      if (!card) return;

      openInspectDrawer({
        sku: card.getAttribute('data-sku') || '',
        title: card.getAttribute('data-title') || '',
        category: card.getAttribute('data-category') || '',
        specs: card.getAttribute('data-specs') || '',
        video: card.getAttribute('data-video') || '',
        image: card.getAttribute('data-image') || '',
        wing: card.getAttribute('data-wing') || '/hub-main/',
        frame: card.getAttribute('data-frame') || 'frame-facial'
      });
    });

    if (inspectCloseBtn) {
      inspectCloseBtn.addEventListener('click', closeInspectDrawer);
    }

    if (inspectBackdrop) {
      inspectBackdrop.addEventListener('click', closeInspectDrawer);
    }

    if (inspectCommissionBtn) {
      inspectCommissionBtn.addEventListener('click', function () {
        var payload = activeInspectData || {};
        closeInspectDrawer();
        openCommissionDrawer({
          track: 'physical',
          sku: payload.sku || '',
          title: payload.title || '',
          wing: payload.wing || '/hub-main/'
        });
      });
    }
  }

  /* ---------- 9. DUAL-TRACK COMMISSION DRAWER (RAWx 72H + STORYBOARD / TECH LICENSE) ---------- */
  function setCommissionTrack(track) {
    activeCommissionTrack = track === 'digital' ? 'digital' : 'physical';

    trackButtons.forEach(function (btn) {
      var btnTrack = btn.getAttribute('data-track-tab');
      var isMatch = btnTrack === activeCommissionTrack;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    if (activeCommissionTrack === 'digital') {
      if (slaPhysical) slaPhysical.classList.add('is-hidden');
      if (slaDigital) slaDigital.classList.remove('is-hidden');
      if (physicalWingField) physicalWingField.classList.add('is-hidden');
      if (digitalServiceField) digitalServiceField.classList.remove('is-hidden');
      if (drawerEyebrow) drawerEyebrow.textContent = '// STORYBOARD & SYSTEMS ENGINE //';
      if (drawerHeading) drawerHeading.textContent = 'STACK LICENSE & ARCHITECTURE BRIEF';
      if (inquiryLabel) inquiryLabel.textContent = 'SYSTEMS BRIEF, TIMELINE & LICENSING SCOPE';
      if (inquiryInput) {
        inquiryInput.setAttribute(
          'placeholder',
          'Specify Storyboard.handsandhead.com white-label license, gapcut/gapshot stack, AI cinema campaign, or architecture requirements...'
        );
      }
      if (submitBtn) submitBtn.textContent = 'TRANSMIT ARCHITECTURE BRIEF';
      if (whatsappBtn && whatsappBtn.firstElementChild) {
        whatsappBtn.firstElementChild.textContent = '1-CLICK WHATSAPP ARCHITECT DESK';
      }
    } else {
      if (slaPhysical) slaPhysical.classList.remove('is-hidden');
      if (slaDigital) slaDigital.classList.add('is-hidden');
      if (physicalWingField) physicalWingField.classList.remove('is-hidden');
      if (digitalServiceField) digitalServiceField.classList.add('is-hidden');
      if (drawerEyebrow) drawerEyebrow.textContent = '// DUAL-TRACK DIRECT COMMISSION //';
      if (drawerHeading) drawerHeading.textContent = '72H PROTOTYPE COMMISSION';
      if (inquiryLabel) inquiryLabel.textContent = 'PROTOTYPE BRIEF, FABRICATION SPEC & TARGET QTY';
      if (inquiryInput) {
        inquiryInput.setAttribute(
          'placeholder',
          'Specify silhouette, GSM or leather gauge, colorway, and target delivery window...'
        );
      }
      if (submitBtn) submitBtn.textContent = 'TRANSMIT 72H COMMISSION';
      if (whatsappBtn && whatsappBtn.firstElementChild) {
        whatsappBtn.firstElementChild.textContent = '1-CLICK WHATSAPP ATELIER';
      }
    }

    updateWhatsappHref();
  }

  function updateWhatsappHref() {
    if (!whatsappBtn) return;
    var name = (nameInput && nameInput.value.trim()) || 'Atelier Partner';
    var details = (inquiryInput && inquiryInput.value.trim()) || 'Requesting Direct Engagement';
    var skuPart = activeCommissionSku ? ' [REF: ' + activeCommissionSku + ']' : '';

    var text;
    if (activeCommissionTrack === 'digital') {
      var svc = (serviceSelect && serviceSelect.value) || 'Storyboard Codebase / Enterprise Service';
      text =
        'HANDS & HEAD // STORYBOARD ENGINE BRIEF' +
        skuPart +
        '\nService: ' +
        svc +
        '\nClient: ' +
        name +
        '\nScope: ' +
        details;
    } else {
      var wing = (wingSelect && wingSelect.value) || 'Bespoke Atelier (/hub-main/)';
      text =
        'RAWx 72H PROTOTYPE COMMISSION' +
        skuPart +
        '\nWing: ' +
        wing +
        '\nClient: ' +
        name +
        '\nBrief: ' +
        details;
    }

    whatsappBtn.setAttribute(
      'href',
      'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text)
    );
  }

  function openCommissionDrawer(opts) {
    if (!commissionDrawer || !drawerBackdrop) return;
    var options = opts || {};

    setCommissionTrack(options.track || 'physical');

    if (options.sku && selectedSkuBox && selectedSkuText) {
      activeCommissionSku = options.sku;
      selectedSkuText.textContent = options.sku + (options.title ? ' — ' + options.title : '');
      selectedSkuBox.classList.add('is-active');
    } else if (!options.sku && selectedSkuBox) {
      activeCommissionSku = '';
      selectedSkuBox.classList.remove('is-active');
    }

    if (options.wing && wingSelect) {
      for (var i = 0; i < wingSelect.options.length; i++) {
        if (wingSelect.options[i].value.indexOf(options.wing) !== -1) {
          wingSelect.selectedIndex = i;
          break;
        }
      }
    }

    if (options.service && serviceSelect) {
      for (var j = 0; j < serviceSelect.options.length; j++) {
        if (
          serviceSelect.options[j].value === options.service ||
          serviceSelect.options[j].value.indexOf(options.service) !== -1
        ) {
          serviceSelect.selectedIndex = j;
          break;
        }
      }
    }

    if ((options.sku || options.service) && inquiryInput && !inquiryInput.value.trim()) {
      if (activeCommissionTrack === 'digital') {
        inquiryInput.value =
          'Requesting license & architecture call for ' +
          (options.service || 'Storyboard Codebase / Enterprise Service') +
          (options.sku ? ' (' + options.sku + ')' : '') +
          '.';
      } else {
        inquiryInput.value =
          'Commissioning 72H prototype & spec sheet for ' +
          options.sku +
          (options.title ? ' (' + options.title + ')' : '') +
          '.';
      }
    }

    if (drawerFeedback) {
      drawerFeedback.className = 'drawer-feedback';
      drawerFeedback.textContent = '';
    }

    updateWhatsappHref();

    drawerBackdrop.classList.add('is-open');
    commissionDrawer.classList.add('is-open');
    commissionDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (lenisInstance) lenisInstance.stop();

    emitTelemetry('DRAWER_OPEN', {
      track: activeCommissionTrack,
      sku: activeCommissionSku || null,
      wing: wingSelect ? wingSelect.value : null,
      service: serviceSelect ? serviceSelect.value : null
    });

    setTimeout(function () {
      if (nameInput) nameInput.focus();
    }, 220);
  }

  function closeCommissionDrawer() {
    if (!commissionDrawer || !drawerBackdrop) return;
    drawerBackdrop.classList.remove('is-open');
    commissionDrawer.classList.remove('is-open');
    commissionDrawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lenisInstance) lenisInstance.start();
  }

  function initCommissionDrawer() {
    trackButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextTrack = btn.getAttribute('data-track-tab') || 'physical';
        setCommissionTrack(nextTrack);
      });
    });

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-commission-trigger="true"]');
      if (!trigger) return;
      e.preventDefault();

      if (menuCurtain && menuCurtain.classList.contains('is-open')) {
        setCurtainState(false);
      }

      if (inspectDrawer && inspectDrawer.classList.contains('is-open')) {
        closeInspectDrawer();
      }

      openCommissionDrawer({
        track: trigger.getAttribute('data-track') || 'physical',
        service: trigger.getAttribute('data-service') || '',
        sku: trigger.getAttribute('data-sku') || '',
        title: trigger.getAttribute('data-title') || '',
        wing: trigger.getAttribute('data-wing') || ''
      });
    });

    if (drawerCloseBtn) {
      drawerCloseBtn.addEventListener('click', closeCommissionDrawer);
    }

    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', closeCommissionDrawer);
    }

    if (clearSkuBtn) {
      clearSkuBtn.addEventListener('click', function () {
        activeCommissionSku = '';
        if (selectedSkuBox) selectedSkuBox.classList.remove('is-active');
        updateWhatsappHref();
      });
    }

    [nameInput, contactInput, wingSelect, serviceSelect, inquiryInput].forEach(function (field) {
      if (field) {
        field.addEventListener('input', updateWhatsappHref);
        field.addEventListener('change', updateWhatsappHref);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (inspectDrawer && inspectDrawer.classList.contains('is-open')) {
          closeInspectDrawer();
        } else if (commissionDrawer && commissionDrawer.classList.contains('is-open')) {
          closeCommissionDrawer();
        } else if (menuCurtain && menuCurtain.classList.contains('is-open')) {
          setCurtainState(false);
        }
      }
    });

    if (commissionForm) {
      commissionForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = nameInput ? nameInput.value.trim() : '';
        var contact = contactInput ? contactInput.value.trim() : '';
        var wing = wingSelect ? wingSelect.value : 'Bespoke Atelier (/hub-main/)';
        var service = serviceSelect ? serviceSelect.value : 'Storyboard Codebase / Enterprise Service';
        var rawInquiry = inquiryInput ? inquiryInput.value.trim() : '';

        if (!name || !contact || !rawInquiry) {
          if (drawerFeedback) {
            drawerFeedback.textContent =
              'VALIDATION ERROR · Name, direct contact, and project brief are required.';
            drawerFeedback.className = 'drawer-feedback is-visible is-error';
          }
          return;
        }

        var scopeTag =
          activeCommissionTrack === 'digital'
            ? '[TRACK: DIGITAL · ' + service + ']'
            : '[TRACK: PHYSICAL · ' + wing + ']';

        var compiledInquiry =
          scopeTag +
          (activeCommissionSku ? ' [REF: ' + activeCommissionSku + ']' : '') +
          ' ' +
          rawInquiry;

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent =
            activeCommissionTrack === 'digital'
              ? 'TRANSMITTING TO HANDS & HEAD...'
              : 'TRANSMITTING TO DHAKA ATELIER...';
        }

        emitTelemetry(
          activeCommissionTrack === 'digital' ? 'DIGITAL_STACK_INQUIRY' : 'PROTOTYPE_COMMISSION',
          {
            track: activeCommissionTrack,
            name: name,
            contact: contact,
            wing: wing,
            service: service,
            sku: activeCommissionSku || null,
            inquiry: rawInquiry
          }
        );

        fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name,
            contact: contact,
            inquiry: compiledInquiry
          })
        })
          .then(function (res) {
            var ct = (res.headers.get('content-type') || '').toLowerCase();
            if (ct.indexOf('application/json') === -1) {
              return { status: res.status, ok: res.ok, body: {} };
            }
            return res
              .json()
              .catch(function () {
                return {};
              })
              .then(function (json) {
                return { status: res.status, ok: res.ok, body: json };
              });
          })
          .then(function (result) {
            var refId =
              result.body && result.body.id
                ? 'D1-' + String(result.body.id).padStart(4, '0')
                : 'RWX-' + Date.now().toString(36).toUpperCase();

            if (drawerFeedback) {
              drawerFeedback.innerHTML =
                '<strong>COMMISSION LOGGED · REF #' +
                escapeHtml(refId) +
                '</strong><br>HANDS &amp; HEAD Dhaka engineering desk has logged your brief. Escalate immediately via 1-Click WhatsApp below if urgent.';
              drawerFeedback.className = 'drawer-feedback is-visible is-success';
            }

            if (result.ok) {
              commissionForm.reset();
              activeCommissionSku = '';
              if (selectedSkuBox) selectedSkuBox.classList.remove('is-active');
            }
          })
          .catch(function () {
            var localRef = 'RWX-' + Date.now().toString(36).toUpperCase();
            if (drawerFeedback) {
              drawerFeedback.innerHTML =
                '<strong>DISPATCHED · REF #' +
                escapeHtml(localRef) +
                '</strong><br>Brief queued with HANDS &amp; HEAD event stream. Use 1-Click WhatsApp below for direct routing.';
              drawerFeedback.className = 'drawer-feedback is-visible is-success';
            }
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent =
                activeCommissionTrack === 'digital'
                  ? 'TRANSMIT ARCHITECTURE BRIEF'
                  : 'TRANSMIT 72H COMMISSION';
            }
          });
      });
    }
  }

  /* ---------- 10. HARNESS #FF4D00 PENDULUM HERO KINETIC CYCLER ---------- */
  function initHarnessPendulumHero() {
    var root = document.getElementById('rawx-harness');
    if (!root) return;

    var phrases = Array.prototype.slice.call(root.querySelectorAll('.pendulum-phrase'));
    var stepBtns = Array.prototype.slice.call(root.querySelectorAll('.pendulum-step-btn'));
    var readout = root.querySelector('[data-pendulum-counter]');
    if (!phrases.length) return;

    var activeIdx = 0;
    var timer = null;
    var isPaused = false;

    function setActive(index) {
      activeIdx = ((index % phrases.length) + phrases.length) % phrases.length;
      phrases.forEach(function (el, idx) {
        var active = idx === activeIdx;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      stepBtns.forEach(function (btn, idx) {
        var active = idx === activeIdx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (readout) {
        readout.textContent = String(activeIdx + 1).padStart(2, '0') + ' / ' + String(phrases.length).padStart(2, '0');
      }
    }

    function startCycle() {
      if (prefersReducedMotion || phrases.length <= 1 || timer) return;
      timer = window.setInterval(function () {
        if (!isPaused) {
          setActive(activeIdx + 1);
        }
      }, 3200);
    }

    stepBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        setActive(idx);
        if (timer) {
          window.clearInterval(timer);
          timer = null;
          startCycle();
        }
      });
    });

    root.addEventListener('mouseenter', function () {
      isPaused = true;
    });
    root.addEventListener('mouseleave', function () {
      isPaused = false;
    });
    root.addEventListener('focusin', function () {
      isPaused = true;
    });
    root.addEventListener('focusout', function () {
      isPaused = false;
    });

    setActive(0);
    startCycle();
  }

  /* ---------- SERVICE WORKER REGISTRATION ---------- */
  function registerServiceWorker() {
    try {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
      }
    } catch (_swErr) {}
  }

  /* ---------- BOOTSTRAP ---------- */
  function bootstrap() {
    registerServiceWorker();

    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    hydrateManifestFromCache();
    attachSafeMediaHandlers(document);
    initSmartAutoplayVideos(document);
    auditAndHealEmptyNodes();
    initHeroReelSwitcher();
    initHarnessPendulumHero();
    initSmoothScroll();
    initSmoothHashAnchors();
    initTapRevealCards();
    initShuffleControls();
    initPreloader();
    initHeaderDropdowns();
    initCurtainMenu();
    initHeroParallax();
    initQaRadarAndPin();
    initJourneyShowcase();
    initCatalogFilters();
    loadLiveD1Catalog();
    initInspectDrawer();
    initCommissionDrawer();
    loadMediaManifest().then(function () {
      initBrandShowFlash();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
