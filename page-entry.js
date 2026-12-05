(() => {
  'use strict';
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
