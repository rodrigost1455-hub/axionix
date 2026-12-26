/* AXIONIX · Menú del celular (inicio, paquetes, proyectos, servicios y energy) */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var narrow = matchMedia('(max-width: 860px)');
  var nav = $('#nav'), burger = $('.burger');
  function menu(open) {
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  $('#menu').addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
  narrow.addEventListener('change', function () { menu(false); });

  /* inicio: el menú toma el color de lo que tiene debajo (portada y NFC son oscuros) */
  if (document.body.classList.contains('pq') || !('IntersectionObserver' in window)) return;
  var bajo = [], tema = $('meta[name="theme-color"]');
  var ve = new IntersectionObserver(function (l) {
    l.forEach(function (e) { bajo = bajo.filter(function (x) { return x !== e.target; }); if (e.isIntersecting) bajo.push(e.target); });
    nav.classList.toggle('osc', !!bajo.length);
    tema.content = bajo.length ? '#05070d' : '#ffffff';
  }, { rootMargin: '0px 0px -97% 0px' });
  document.querySelectorAll('main .osc').forEach(function (s) { ve.observe(s); });
})();
