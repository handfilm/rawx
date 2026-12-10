(function() {
  function fixEncoding(root) {
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && (node.nodeValue.includes('Â') || node.nodeValue.includes('â'))) {
        node.nodeValue = node.nodeValue
          .replace(/Â±/g, '±')
          .replace(/Â·/g, '·')
          .replace(/Â°/g, '°')
          .replace(/â€”/g, '—')
          .replace(/â€“/g, '–')
          .replace(/â†’/g, '→')
          .replace(/Â/g, '');
      }
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { fixEncoding(); setTimeout(fixEncoding, 600); });
  } else {
    fixEncoding(); setTimeout(fixEncoding, 600);
  }
})();
