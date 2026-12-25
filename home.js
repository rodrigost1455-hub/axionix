/* AXIONIX · Inicio: menú y capítulos ligados al scroll (sin librerías) */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var seg = function (p, a, b) { return clamp((p - a) / (b - a)); };
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var io = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var out = function (x) { return 1 - Math.pow(1 - x, 3); };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrow = matchMedia('(max-width: 860px)');

  /* ---- menú del celular ---- */
  var nav = $('#nav'), burger = $('.burger');
  function menu(open) {
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  $('#menu').addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
  narrow.addEventListener('change', function () { menu(false); });

  /* ---- capítulo 1: el chat se escribe conforme bajas ---- */
  var waPhone = $('#wa-phone'), msgs = $$('.m');
  //            cliente, bot, cliente, bot, cliente, bot
  var AT = [.06, .20, .36, .50, .64, .78];
  function wa(p, enter) {
    msgs.forEach(function (m, i) {
      m.classList.toggle('on', p >= AT[i]);
      if (m.classList.contains('bot')) m.classList.toggle('typing', p >= AT[i - 1] + .035 && p < AT[i]);
    });
    var e = out(enter);
    waPhone.style.transform = 'perspective(1400px) translateY(' + mix(26, 0, e).toFixed(2) + 'vh) rotateY(' + mix(-22, 0, e).toFixed(2) + 'deg) scale(' + mix(.9, 1, e).toFixed(3) + ')';
  }

  /* ---- capítulo 2: la cámara avanza hacia la tarjeta ---- */
  var nfcEl = $('.ch-nfc'), film = $('.film'), cv = $('canvas', film), cx = cv.getContext('2d');
  var tap = $('.tap'), rings = $$('i', tap), nfcPhone = $('#nfc-phone'), nfcImg = $('img', nfcPhone);
  var A = $('.a', nfcEl), B = $$('.b', nfcEl);
  var N = 54, frames = [], asked = false, drawn = -1;
  function loadFrames() {
    if (asked) return; asked = true;
    var step = narrow.matches ? 2 : 1, order = [];
    // primero cuadros salteados (la animación ya funciona) y luego se rellenan los huecos
    [8, 4, 2, 1].forEach(function (s) { for (var i = 0; i < N; i += s) if (i % step === 0 && order.indexOf(i) < 0) order.push(i); });
    var k = 0;
    function next() {
      if (k >= order.length) return;
      var i = order[k++], im = new Image();
      im.onload = function () { frames[i] = im; drawn = -1; kick(); next(); };
      im.onerror = next;
      im.src = 'assets/inicio/nfc/' + (i < 10 ? '0' : '') + i + '.webp';
    }
    for (var c = 0; c < 6; c++) next();
  }
  function nearest(i) { for (var d = 0; d < N; d++) { if (frames[i - d]) return i - d; if (frames[i + d]) return i + d; } return -1; }
  function place(w, h, u, v) {                       // punto (u,v) de la foto → px del recuadro (object-fit: cover)
    var s = Math.max(w / 1280, h / 720), ox = (w - 1280 * s) * focus(w, h), oy = (h - 720 * s) / 2;
    return { s: s, x: ox, y: oy, px: ox + u * 1280 * s, py: oy + v * 720 * s };
  }
  function focus(w, h) { return w / h < 1.2 ? .55 : .5; }   // en vertical se centra en la tarjeta
  function nfc(p) {
    var w = film.clientWidth, h = film.clientHeight, dpr = Math.min(devicePixelRatio || 1, 1.5);
    var last = narrow.matches ? 40 : N - 1;
    var want = Math.round(io(seg(p, 0, .44)) * .35 * last + seg(p, 0, .44) * .65 * last), i = nearest(want);
    var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; drawn = -1; }
    if (i >= 0 && i !== drawn) {
      var c = place(pw, ph, 0, 0); cx.drawImage(frames[i], c.x, c.y, 1280 * c.s, 720 * c.s); drawn = i;
    }
    var fr = want / (N - 1), card = place(w, h, mix(.602, .527, fr), mix(.73, .65, fr));
    tap.style.left = card.px + 'px'; tap.style.top = card.py + 'px';
    var t = seg(p, .4, .62);
    tap.style.opacity = t > 0 && t < 1 ? 1 : 0;
    rings.forEach(function (r, k) {
      var q = seg(t, k * .16, .68 + k * .16);
      r.style.transform = 'scale(' + mix(.15, narrow.matches ? 1.1 : 1.9, out(q)).toFixed(3) + ')'; r.style.opacity = (q > 0 ? (1 - q) * .9 : 0).toFixed(3);
    });
    var a = 1 - seg(p, .24, .33), b = seg(p, .35, .45), up = out(seg(p, .42, .64));
    A.style.opacity = a; A.style.transform = 'translateY(' + ((1 - a) * -24).toFixed(1) + 'px)';
    B.forEach(function (el) { el.style.opacity = b; el.style.transform = 'translateY(' + ((1 - b) * 24).toFixed(1) + 'px)'; el.style.visibility = b > .02 ? '' : 'hidden'; });
    nfcPhone.style.transform = 'translateY(' + mix(120, 0, up).toFixed(2) + 'vh) rotate(' + mix(14, 0, up).toFixed(2) + 'deg)';
    var o = io(seg(p, .52, .72));
    nfcImg.style.clipPath = 'circle(' + (o * 140).toFixed(1) + '% at 50% 100%)';
  }

  /* ---- capítulo 3: el celular se vuelve computadora ---- */
  var webEl = $('.ch-web'), head = $('.head', webEl), frame = $('.frame'), inner = $('.frame-in'), foot = $('.foot', webEl);
  var capD = $$('.cap-d'), capM = $('.cap-m'), names = $$('.names li');
  function web(p) {
    if (narrow.matches) return;
    var W = innerWidth, H = webEl.firstElementChild.clientHeight;
    var hh = head.offsetTop + head.offsetHeight, t = io(seg(p, .08, .36));
    var h0 = Math.min(H - hh - 40, 640) * 1.06, w0 = h0 * 640 / 1385;
    var w1 = Math.min(1320, W - 96, (H - 56 - 100) * 1.6), h1 = w1 / 1.6;
    var w = mix(w0, w1, t), h = mix(h0, h1, t), y0 = hh + 34 + h0 / 2, y1 = 56 + (H - 56 - 64) / 2;
    frame.style.width = w.toFixed(1) + 'px'; frame.style.height = h.toFixed(1) + 'px';
    frame.style.transform = 'translate(-50%,-50%) translateY(' + (mix(y0, y1, t) - H / 2).toFixed(1) + 'px)';
    var r = mix(w0 * .155, 20, t); frame.style.borderRadius = r + 'px'; inner.style.borderRadius = (r - 7) + 'px';
    var tt = 1 - seg(p, .1, .2); head.style.opacity = tt; head.style.transform = 'translateY(' + ((1 - tt) * -40).toFixed(1) + 'px)';
    capM.style.opacity = 1 - seg(t, .3, .55);
    var x1 = seg(p, .54, .62), x2 = seg(p, .76, .84);
    capD[1].style.opacity = x1; capD[2].style.opacity = x2;
    capD.forEach(function (c, i) { c.style.transform = 'scale(' + mix(1.05, 1, out([1, x1, x2][i])).toFixed(4) + ')'; });
    foot.style.opacity = seg(p, .26, .36); foot.style.visibility = p > .27 ? '' : 'hidden';
    var on = x2 > .5 ? 2 : x1 > .5 ? 1 : 0;
    names.forEach(function (n, i) { n.classList.toggle('on', i === on); });
  }

  /* ---- motor: un solo rAF que duerme cuando nada se mueve ---- */
  var RUN = { wa: wa, nfc: nfc, web: web };
  var chs = $$('.ch').map(function (el) { return { el: el, fn: RUN[el.dataset.ch], p: -1, t: 0, e: 0 }; });
  var raf = 0, lastT = 0;
  function measure(c) {
    var r = c.el.getBoundingClientRect(), vh = innerHeight;
    c.t = clamp(-r.top / Math.max(1, r.height - vh)); c.e = clamp((vh - r.top) / vh);
    c.near = r.top < vh * 1.2 && r.bottom > -vh * .2;
  }
  function frameTick(now) {
    raf = 0;
    var k = 1 - Math.pow(.0009, Math.min(50, now - lastT || 16) / 1000), busy = false; lastT = now;
    chs.forEach(function (c) {
      measure(c);
      if (!c.near && c.p >= 0) { c.p = c.t; return; }
      c.p = c.p < 0 ? c.t : c.p + (c.t - c.p) * k;
      if (Math.abs(c.t - c.p) < .0004) c.p = c.t; else busy = true;
      c.fn(c.p, c.e);
    });
    if (busy) kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frameTick); }

  if (reduced) { $('img', film).src = 'assets/inicio/nfc/53.webp'; return; }   // la hoja de estilos ya muestra todo en su lugar
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', function () { drawn = -1; kick(); });
  addEventListener('load', kick);
  kick();
  if ('IntersectionObserver' in window) {
    var ob = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { ob.disconnect(); loadFrames(); } }, { rootMargin: '200% 0px' });
    ob.observe(nfcEl);
  } else loadFrames();
})();
