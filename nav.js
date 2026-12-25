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
})();
