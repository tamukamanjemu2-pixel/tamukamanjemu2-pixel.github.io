// Intentionally tiny: GitHub Pages serves this site without a build step.
document.getElementById('year').textContent = new Date().getFullYear();
// Collapse the mobile menu after selecting a section.
document.querySelectorAll('#navLinks .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navLinks');
    if (window.bootstrap && menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
