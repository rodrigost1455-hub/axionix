/* AXIONIX · Proyectos: la barra aparece al bajar y dice qué proyecto estás viendo */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var bar = $('bar'), name = $('bar-n'), x = $('bar-x'), m = $('bar-m');
  function pop(o) { m.hidden = !o; x.setAttribute('aria-expanded', o); }
  x.addEventListener('click', function () { pop(m.hidden); });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) pop(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#bar')) pop(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) { pop(false); x.focus(); } });
  if (!('IntersectionObserver' in window)) return bar.classList.add('in');
  new IntersectionObserver(function (e) { var on = !e[0].isIntersecting; bar.classList.toggle('in', on); if (!on) pop(false); }).observe($('pr-h'));
  var see = new IntersectionObserver(function (l) {
    l.forEach(function (e) {
      if (e.isIntersecting) name.textContent = e.target.dataset.n;
      else if (e.target.id === 'sir-domingo' && e.boundingClientRect.top > 0) name.textContent = 'Proyectos';
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  [].forEach.call(document.querySelectorAll('.pro'), function (s) { see.observe(s); });
})();
