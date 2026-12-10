const AVAILABLE_DIRS = ["articles-main","bracelets-main","harness-main","hub-main","images","jacket-main","leather-main","me-main","rawx-leather-main","rawx-lingerie-main","rawx-motion-lab","rmg-main"];
(function() {
  // আসল রুট ম্যাপ (যাতে কোনো লিঙ্ক কখনো হ্যাশ বা 404-এ আটকে না থাকে)
  function resolveRoute(label, currentHref) {
    const t = (label || '').toUpperCase().trim();
    const h = (currentHref || '').toLowerCase();

    if (t.includes('STORYBOARD') || h.includes('storyboard')) return { url: 'https://storyboard.handsandhead.com', ext: true };
    if (t.includes('NEXOS') || t.includes('ADMIN')) return { url: 'https://admin.handsandhead.com', ext: true };
    if (t.includes('GAPCUT')) return { url: 'https://gapcut.handsandhead.com', ext: true };
    if (t.includes('GAPSHOT')) return { url: 'https://gapshot.handsandhead.com', ext: true };
    if (t.includes('HR EXPORT')) return { url: 'https://hr.handsandhead.com', ext: true };
    if (t.includes('B2B PORTAL') || t.includes('RMG BULK')) return { url: '/hub-main/index-b2b.html', ext: false };
    if (t.includes('B2B DESK')) return { url: '/hub-main/index-b2b.html', ext: false };
    if (t.includes('DUAL MODE')) return { url: '/hub-main/rawx-catalogue-dual-mode.html', ext: false };
    if (t.includes('ATELIER HUB') || t === 'HUB') return { url: '/hub-main/', ext: false };
    if (t.includes('LINGERIE')) return { url: '/rawx-lingerie-main/', ext: false };
    if (t.includes('MOTION LAB') || t.includes('HANDFILM')) return { url: '/rawx-motion-lab/', ext: false };
    if (t.includes('JACKET')) return { url: '/jacket-main/', ext: false };
    if (t.includes('HARNESS')) return { url: '/harness-main/', ext: false };
    if (t.includes('LEATHER') || t.includes('BRACELET')) return { url: '/leather-main/', ext: false };
    if (t.includes('RAKIB') || t.includes('ARCHITECT') || t.includes('JOURNAL')) return { url: '/me-main/', ext: false };
    if (t.includes('APPAREL') || t.includes('HEAVY TEE') || t.includes('CLOTHES') || t.includes('FOOTWEAR') || t.includes('HEADWEAR')) {
      // লোকাল ফোল্ডারে থাকলে সরাসরি সেখানে যাবে, না থাকলে হাব ক্যাটালগে যাবে
      const slug = t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const match = AVAILABLE_DIRS.find(d => d.toLowerCase().includes(slug));
      return { url: match ? `/${match}/` : '/hub-main/rawx-catalogue-dual-mode.html', ext: false };
    }
    return null;
  }

  // UTF-8 ক্যারেক্টার ক্লিনআপ
  function cleanUTF8(root) {
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && (node.nodeValue.includes('Â') || node.nodeValue.includes('â'))) {
        node.nodeValue = node.nodeValue
          .replace(/Â±/g, '±').replace(/Â·/g, '·').replace(/Â°/g, '°')
          .replace(/â€”/g, '—').replace(/â€“/g, '–').replace(/â†’/g, '→')
          .replace(/Â/g, '');
      }
    }
  }

  // টপ বার ও কার্টেন মেনু ফিক্স স্টাইল (কোনো মিনিমাইজিং ছাড়া সব অ্যাপ ও প্যানেল একসাথে)
  const style = document.createElement('style');
  style.textContent = `
    * { cursor: auto !important; box-sizing: border-box; }
    a, button { cursor: pointer !important; }

    /* টপ বার: সব অ্যাপ এবং বাটন এক সারিতে পরিষ্কার ও ক্লিকেবল রাখা */
    header, .site-header {
      position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important;
      z-index: 99999 !important;
      display: flex !important; align-items: center !important; justify-content: space-between !important;
      flex-wrap: wrap !important; gap: 8px !important;
      padding: 10px 24px !important;
      background: rgba(6, 6, 8, 0.96) !important;
      backdrop-filter: blur(20px) !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.14) !important;
    }
    header a, header button {
      pointer-events: auto !important;
      white-space: nowrap !important;
      font-size: 10px !important;
      letter-spacing: 0.13em !important;
      padding: 7px 11px !important;
      border: 1px solid rgba(255,255,255,0.14) !important;
      background: rgba(16,16,22,0.85) !important;
      color: #f4f4f5 !important;
      text-decoration: none !important;
      transition: all 0.2s ease !important;
    }
    header a:hover, header button:hover {
      border-color: #e11d48 !important;
      background: #e11d48 !important;
      color: #fff !important;
    }

    /* সব অ্যাপ কুইক-ডক বার (টপ বারের ঠিক নিচে সব লাইভ অ্যাপ ও পোর্টাল এক ক্লিকে) */
    #rx-all-apps-strip {
      position: fixed; top: 52px; left: 0; right: 0; z-index: 99990;
      display: flex; align-items: center; gap: 6px; overflow-x: auto;
      padding: 6px 24px;
      background: rgba(11, 11, 15, 0.94);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(230, 199, 156, 0.22);
      scrollbar-width: none;
    }
    #rx-all-apps-strip::-webkit-scrollbar { display: none; }
    .rx-app-chip {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 5px 10px;
      background: #14141b; border: 1px solid rgba(255,255,255,0.14);
      color: #e5e7eb; font-family: ui-monospace, monospace; font-size: 9.5px;
      letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none;
      white-space: nowrap; transition: all 0.2s ease;
    }
    .rx-app-chip:hover {
      border-color: #e6c79c; background: #1f1f29; color: #fff;
    }
    .rx-app-chip.live {
      border-color: rgba(225, 29, 72, 0.55); color: #fff;
    }
    .rx-app-chip.live::before {
      content: ""; width: 5px; height: 5px; border-radius: 50%; background: #e11d48;
    }

    /* হিরো এবং কার্টেন মেনু যেন টপ বারের নিচে পরিষ্কারভাবে দেখা যায় */
    main, section:first-of-type { padding-top: 86px !important; }
    #curtain-menu, [class*="curtain"], [id*="curtain"] {
      padding-top: 92px !important;
      overflow-y: auto !important;
    }
  `;
  document.head.appendChild(style);

  function buildAllAppsStrip() {
    if (document.getElementById('rx-all-apps-strip')) return;
    const apps = [
      { name: '01 // LINGERIE (1,700+)', href: '/rawx-lingerie-main/', live: true },
      { name: '02 // HUB STOREFRONT', href: '/hub-main/', live: true },
      { name: '03 // B2B ENGINE (766)', href: '/hub-main/index-b2b.html', live: true },
      { name: '04 // DUAL MODE', href: '/hub-main/rawx-catalogue-dual-mode.html', live: false },
      { name: '05 // MOTION LAB', href: '/rawx-motion-lab/', live: true },
      { name: '06 // JACKETS', href: '/jacket-main/', live: false },
      { name: '07 // LEATHER', href: '/leather-main/', live: false },
      { name: '08 // HARNESS', href: '/harness-main/', live: false },
      { name: '09 // ARCHITECT (RAKIB HIMON)', href: '/me-main/', live: false },
      { name: '10 // STORYBOARD.HANDSANDHEAD ↗', href: 'https://storyboard.handsandhead.com', ext: true, live: true },
      { name: '11 // NEXOS ADMIN ↗', href: 'https://admin.handsandhead.com', ext: true, live: false },
      { name: '12 // B2B GLOBAL ↗', href: 'https://b2b.handsandhead.com', ext: true, live: false },
      { name: '13 // GAPCUT NLE ↗', href: 'https://gapcut.handsandhead.com', ext: true, live: false },
      { name: '14 // HR EXPORT ↗', href: 'https://hr.handsandhead.com', ext: true, live: false }
    ];

    const strip = document.createElement('div');
    strip.id = 'rx-all-apps-strip';
    strip.innerHTML = apps.map(a =>
      `<a href="${a.href}" ${a.ext ? 'target="_blank"' : ''} class="rx-app-chip ${a.live ? 'live' : ''}">${a.name}</a>`
    ).join('');
    document.body.appendChild(strip);
  }

  // সব ব্রোকেন বা হ্যাশ অ্যাংকর (#storyboard-engine ইত্যাদি) ঠিক করা
  function repairAllLinks() {
    document.querySelectorAll('a').forEach(a => {
      const href = a.getAttribute('href') || '';
      const label = a.innerText || a.textContent || '';
      const resolved = resolveRoute(label, href);
      if (resolved) {
        a.setAttribute('href', resolved.url);
        if (resolved.ext) a.setAttribute('target', '_blank');
      }
    });
  }

  // গ্লোবাল ক্লিক ইন্টারসেপ্টর: কোনো বাটন বা প্যানেল যেন হ্যাশ লিঙ্কে আটকে না যায়
  document.addEventListener('click', function(e) {
    const target = e.target.closest('a, button');
    if (!target) return;
    if (target.id === 'rx-all-apps-strip' || target.closest('#rx-all-apps-strip')) return;

    const href = target.getAttribute('href') || '';
    const label = (target.innerText || target.textContent || '').trim();

    // যদি লিঙ্কটি ব্রোকেন হ্যাশ (#...) হয় তবে সরাসরি আসল পেইজে নিয়ে যাওয়া
    if (href.startsWith('#') && href.length > 1) {
      const resolved = resolveRoute(label, href);
      if (resolved) {
        e.preventDefault();
        e.stopPropagation();
        if (resolved.ext) window.open(resolved.url, '_blank');
        else window.location.href = resolved.url;
      }
    }
  }, true);

  function boot() {
    cleanUTF8(document.body);
    buildAllAppsStrip();
    repairAllLinks();
    setTimeout(() => { cleanUTF8(document.body); repairAllLinks(); }, 700);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
