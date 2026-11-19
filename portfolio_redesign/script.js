(function () {
  var root = document.documentElement;
  var themeButton = document.querySelector('.theme-toggle');
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('portfolio-theme'); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeButton) themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    try { localStorage.setItem('portfolio-theme', theme); } catch (e) {}
  }
  setTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
  if (themeButton) themeButton.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  var menuButton = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  var filters = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.project-card');
  var empty = document.getElementById('filter-empty');
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      var visible = 0;
      filters.forEach(function (item) {
        var active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(function (card) {
        var categories = (card.getAttribute('data-category') || '').split(/\s+/);
        var show = filter === 'all' || categories.indexOf(filter) !== -1;
        card.hidden = !show;
        if (show) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  });

  var lightbox = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightbox-image');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var closeButton = document.querySelector('.lightbox-close');
  var lastFocused = null;
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImage.removeAttribute('src');
    if (lastFocused) lastFocused.focus();
  }
  document.querySelectorAll('[data-lightbox]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      lastFocused = link;
      lightboxImage.src = link.getAttribute('href');
      lightboxImage.alt = link.getAttribute('data-lightbox') || '';
      lightboxCaption.textContent = link.getAttribute('data-lightbox') || '';
      lightbox.hidden = false;
      if (closeButton) closeButton.focus();
    });
  });
  if (closeButton) closeButton.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.project-card, .toolkit-card, .about-copy, .intro-band-main').forEach(function (element) {
      element.classList.add('reveal');
      revealObserver.observe(element);
    });
  }
})();
