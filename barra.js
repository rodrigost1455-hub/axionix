/* AXIONIX · Barra de Proyectos, Servicios y Energy: aparece al bajar y dice qué sección estás viendo */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var bar = $('bar'), name = $('bar-n'), x = $('bar-x'), m = $('bar-m');
  var first = name.textContent, secs = [].slice.call(document.querySelectorAll('[data-n]'));
  function pop(o) { m.hidden = !o; x.setAttribute('aria-expanded', o); }
  x.addEventListener('click', function () { pop(m.hidden); });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) pop(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#bar')) pop(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) { pop(false); x.focus(); } });
  if (!('IntersectionObserver' in window)) return bar.classList.add('in');
  new IntersectionObserver(function (e) { var on = !e[0].isIntersecting; bar.classList.toggle('in', on); if (!on) pop(false); }).observe(document.querySelector('.port h1'));
  var see = new IntersectionObserver(function (l) {
    l.forEach(function (e) {
      if (e.isIntersecting) name.textContent = e.target.dataset.n;
      else if (e.target === secs[0] && e.boundingClientRect.top > 0) name.textContent = first;
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  secs.forEach(function (s) { see.observe(s); });
})();
