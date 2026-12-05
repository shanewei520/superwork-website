// Current-section state follows the viewport. Navigation itself uses native anchors.
const links = [...document.querySelectorAll('.nav__link')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.classList.contains('hero') ? 'top' : entry.target.id;
      for (const link of links) {
        const active = link.hash === '#' + id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }, {rootMargin:'-15% 0px -65% 0px', threshold:0});
  document.querySelectorAll('main > section, footer.closing').forEach(section => observer.observe(section));
}
const menuToggle = document.querySelector('.nav__toggle');
if (menuToggle) new MutationObserver(() => {
  menuToggle.setAttribute('aria-label', menuToggle.getAttribute('aria-expanded') === 'true' ? '关闭导航菜单' : '打开导航菜单');
}).observe(menuToggle, {attributes:true,attributeFilter:['aria-expanded']});
