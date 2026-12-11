// Lightweight enhancements only — the research portfolio remains usable without JS.
(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const nav = document.getElementById('mainNav');
  document.querySelectorAll('#mainNav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (nav?.classList.contains('show') && window.bootstrap?.Collapse) {
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const sections = [...document.querySelectorAll('section[id]')];
    const links = [...document.querySelectorAll('#mainNav .nav-link[href^="#"]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => {
            const active = link.getAttribute('href') === '#' + entry.target.id;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      });
    }, {rootMargin:'-18% 0px -65% 0px',threshold:0});
    sections.forEach(section => observer.observe(section));
  }
})();
