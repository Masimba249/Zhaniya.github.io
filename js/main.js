// Header gets a border and shadow once the page scrolls.
(function () {
  var header = document.querySelector('.site-header');
  function update() { header.classList.toggle('scrolled', window.scrollY > 10); }
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

// Mobile menu.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
})();

// Underline the nav link of the section currently on screen.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function update() {
    var y = window.scrollY + 120;
    var current = 0;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

// Fade sections in as they scroll into view.
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();

// Profile photo: if it is missing, show the initial instead.
(function () {
  var img = document.querySelector('.hero-photo img');
  if (!img) return;
  function fallback() {
    var box = document.createElement('div');
    box.className = 'photo-fallback';
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', img.alt);
    box.textContent = img.getAttribute('data-initials') || '';
    img.replaceWith(box);
  }
  if (img.complete && img.naturalWidth === 0) fallback();
  else img.addEventListener('error', fallback);
})();

// Gallery and project photos: drop any that fail to load so the colour tile shows.
document.querySelectorAll('.gallery img, .proj .cover img').forEach(function (img) {
  if (img.complete && img.naturalWidth === 0) img.remove();
  else img.addEventListener('error', function () { img.remove(); });
});

document.getElementById('year').textContent = new Date().getFullYear();
