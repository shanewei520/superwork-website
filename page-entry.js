(() => {
  'use strict';
  // Keep explicit classic links usable while new visits start with the motion edition.
  const siteRoot = new URL('.', document.currentScript.src);
  const current = new URL(location.href);
  const isHome = current.pathname === siteRoot.pathname ||
    current.pathname === new URL('index.html', siteRoot).pathname;
  if (isHome && current.searchParams.get('version') !== 'classic') {
    const motion = new URL('v2/', siteRoot);
    const anchors = {scenarios: 'scenes', connections: 'process', questions: 'control'};
    const anchor = current.hash.slice(1);
    motion.hash = anchors[anchor] || anchor;
    location.replace(motion.href);
    return;
  }
  const navigation = performance.getEntriesByType('navigation')[0];
  if (navigation?.type !== 'reload') return;

  // Run before styles and content so reloads cannot restore an old scroll or anchor.
  history.scrollRestoration = 'manual';
  if (location.hash) {
    const url = new URL(location.href);
    url.hash = '';
    history.replaceState(history.state, '', url.href);
  }
  const showFirstScreen = () => window.scrollTo({top:0, left:0, behavior:'instant'});
  showFirstScreen();
  window.addEventListener('pageshow', showFirstScreen, {once:true});
})();
