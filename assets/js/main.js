// Small enhancements only. The page works fully without JavaScript.
(function () {
  var root = document.documentElement;
  var topbar = document.querySelector('.topbar');

  // ---- Theme toggle (light / dark), remembered per browser ----
  var toggle = document.querySelector('.theme-toggle');
  function effectiveTheme() {
    var set = root.getAttribute('data-theme');
    if (set === 'light' || set === 'dark') return set;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // ---- Mobile menu ----
  var menuBtn = document.querySelector('.menu-toggle');
  function setMenu(open) {
    if (!topbar || !menuBtn) return;
    if (open) topbar.setAttribute('data-open', ''); else topbar.removeAttribute('data-open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () { setMenu(!topbar.hasAttribute('data-open')); });
    document.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // ---- Hairline under the top bar once the page scrolls ----
  function onScroll() { if (topbar) topbar.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Breadcrumb + nav highlight for the section in view ----
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sep = document.querySelector('.crumb-sep');
  var current = document.querySelector('.crumb-current');
  if (!('IntersectionObserver' in window) || !links.length) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  var sections = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var visible = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
    var id = null;
    for (var i = 0; i < sections.length; i++) { if (visible[sections[i].id]) { id = sections[i].id; break; } }
    links.forEach(function (a) { a.removeAttribute('aria-current'); });
    if (id) {
      byId[id].setAttribute('aria-current', 'true');
      current.textContent = byId[id].textContent;
      current.hidden = false; sep.hidden = false;
    } else {
      current.hidden = true; sep.hidden = true;
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(function (s) { io.observe(s); });
})();
