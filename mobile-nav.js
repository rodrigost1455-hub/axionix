/* Axionix — menú móvil/tableta para las páginas con navbar propia (POS, Proyectos, FlowMind).
   Lee los enlaces que ya renderiza React y agrega botón + panel. Estilos en responsive.css. */
(function () {
  'use strict';
  function build(bar) {
    var nav = bar.closest('.nav'), links = bar.querySelectorAll('.hide-mobile a.nav-link');
    var actions = bar.lastElementChild;
    if (!nav || !links.length || !actions || nav.querySelector('.ax-menu-btn')) return;

    var btn = document.createElement('button');
    btn.className = 'ax-menu-btn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Abrir menú'); btn.setAttribute('aria-expanded', 'false');
    var ICON_OPEN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></svg>';
    var ICON_CLOSE = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>';
    btn.innerHTML = ICON_OPEN;

    var menu = document.createElement('div');
    menu.className = 'ax-mobile-menu'; menu.id = 'ax-mobile-menu';
    btn.setAttribute('aria-controls', menu.id);
    links.forEach(function (a) {
      var l = document.createElement('a');
      l.href = a.getAttribute('href'); l.textContent = a.textContent.trim();
      if (a.classList.contains('active')) l.className = 'active';
      menu.appendChild(l);
    });
    var login = Array.prototype.find.call(actions.querySelectorAll('a'), function (a) { return /iniciar/i.test(a.textContent); });
    if (login) {
      var c = login.cloneNode(true); c.removeAttribute('style'); menu.appendChild(c);
      login.classList.add('ax-hide-xs');
    }
    function set(open) {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      btn.innerHTML = open ? ICON_CLOSE : ICON_OPEN;
    }
    btn.addEventListener('click', function () { set(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    document.addEventListener('click', function (e) { if (!e.target.isConnected || nav.contains(e.target)) return; set(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1180) set(false); });
    actions.appendChild(btn); nav.appendChild(menu);
  }
  function init() {
    var bar = document.querySelector('.nav > .container');
    if (bar) return build(bar), true;
    return false;
  }
  function start() {
    if (init()) return;
    var root = document.getElementById('root') || document.body;
    var mo = new MutationObserver(function () { if (init()) mo.disconnect(); });
    mo.observe(root, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 15000);
  }
  if (document.readyState !== 'loading') start(); else document.addEventListener('DOMContentLoaded', start);
})();
