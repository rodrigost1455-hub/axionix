/* ==========================================================================
   AXIONIX · THE INTELLIGENCE CORE
   Escena 3D del Hero: esfera de partículas + red neuronal + anillos orbitales,
   tarjetas de servicio en órbita (DOM), pulsos de energía, parallax con mouse
   y transición por scroll.

   Stack: Three.js (WebGL) · GSAP · ScrollTrigger — cargados bajo demanda desde
   unpkg con SRI, solo después del primer pintado. Sin videos ni APIs de pago.
   Marcado: Hero() en app.jsx · estilos: hero.css
   ========================================================================== */
(function () {
  'use strict';

  var LIBS = {
    three: ['https://unpkg.com/three@0.158.0/build/three.min.js', 'sha384-5UGTcMIxVUKFeJH0zOS3lqMAZNBG+fCXJbi3UglUq6ABO4MQJu6rxNa+MPP+qtwq'],
    gsap:  ['https://unpkg.com/gsap@3.12.5/dist/gsap.min.js', 'sha384-g4NTh/Iv5PPU4xPyhEWqPcwtNXOvdaDI8LLnyYfyNZOjKJeYQyjzQ9X5275eBjpt'],
    st:    ['https://unpkg.com/gsap@3.12.5/dist/ScrollTrigger.min.js', 'sha384-Z3REaz79l2IaAZqJsSABtTbhjgOUYyV3p90XNnAPCSHg3EMTz1fouunq9WZRtj3d']
  };
  var LOGO = 'assets/axionix-logo-full.png';

  function loadScript(def) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = def[0]; s.integrity = def[1]; s.crossOrigin = 'anonymous'; s.async = true;
      s.onload = function () { res(); };
      s.onerror = function () { rej(new Error('No se pudo cargar ' + def[0])); };
      document.head.appendChild(s);
    });
  }
  function hasWebGL() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch (e) { return false; }
  }
  function whenReady(sel, cb) {
    var el = document.querySelector(sel);
    if (el) return cb(el);
    var n = 0, t = setInterval(function () {
      el = document.querySelector(sel);
      if (el || ++n > 200) { clearInterval(t); if (el) cb(el); }
    }, 50);
  }
  function idle(fn) {
    if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 1200 });
    else setTimeout(fn, 250);
  }

  /* ------------------------------------------------------------------ */
  whenReady('#hero', function (root) {
    if (root.__hx) return;
    root.__hx = true;

    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var coarse = matchMedia('(pointer: coarse)').matches;
    var small = matchMedia('(max-width: 820px)').matches;
    var lowCpu = (navigator.hardwareConcurrency || 4) <= 2 || (navigator.deviceMemory || 4) <= 2;
    var lite = small || coarse || lowCpu;

    function fallback() { root.classList.remove('is-live'); root.classList.add('no-gl'); }
    if (!hasWebGL()) { fallback(); return; }

    // Carga diferida: primero se pinta el texto, luego se descarga el motor 3D.
    idle(function () {
      Promise.all([loadScript(LIBS.three), loadScript(LIBS.gsap).then(function () { return loadScript(LIBS.st); })])
        .then(function () { start(root); })
        .catch(function (e) { if (window.console) console.warn('[hero]', e.message); fallback(); });
    });

    /* ================================================================== */
    function start(root) {
      var THREE = window.THREE, gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      var fxHost = root.querySelector('.hx-fx');
      var anchor = root.querySelector('.hx-anchor');
      var copy = root.querySelector('.hx-copy');
      var cardEls = [].slice.call(root.querySelectorAll('.hx-card'));
      if (!fxHost || !anchor || !cardEls.length) { fallback(); return; }

      var canvas = document.createElement('canvas');
      var renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
      } catch (e) { fallback(); return; }
      renderer.setClearColor(0x000000, 0);
      fxHost.appendChild(canvas);
      var pr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 1.75);
      renderer.setPixelRatio(pr);

      /* ---------- quality ---------- */
      var Q = {
        count: lite ? 3600 : 9500,
        nodes: lite ? 54 : 128,
        floorX: lite ? 64 : 120, floorZ: lite ? 20 : 34,
        step: 0
      };

      /* ---------- scene / camera ---------- */
      var FOV = 30;
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(FOV, 1, 10, 9000);
      var W = 1, H = 1, D = 1000, R = 170;
      var world = new THREE.Group();      // posición del núcleo + parallax
      var core = new THREE.Group();       // giro propio del núcleo
      world.add(core); scene.add(world);

      var state = {
        part: 0, form: 0, net: 0, logo: 0, rings: 0, link: 0, floor: 0,
        scroll: 0, exit: 0, spin: 0, speed: 1, speedT: 1, orbit: 0, time: 0,
        mx: 0, my: 0, hover: -1, visible: true
      };
      if (reduced) { state.part = state.form = state.net = state.logo = state.rings = state.link = state.floor = 1; }

      var U = {   // uniformes compartidos
        uTime: { value: 0 }, uD: { value: 1000 }, uR: { value: R }, uPR: { value: pr },
        uPulse: { value: [new THREE.Vector4(0, 0, 1, -1), new THREE.Vector4(0, 0, 1, -1), new THREE.Vector4(0, 0, 1, -1)] }
      };

      var rnd = Math.random;
      function randDir(out) {
        var u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u);
        out.set(s * Math.cos(a), u, s * Math.sin(a)); return out;
      }

      /* ---------- sphere particles ---------- */
      var N = Q.count;
      var gTarget = new Float32Array(N * 3), gScatter = new Float32Array(N * 3), gRand = new Float32Array(N * 4);
      var tmp = new THREE.Vector3(), golden = Math.PI * (3 - Math.sqrt(5));
      for (var i = 0; i < N; i++) {
        var inner = rnd() < 0.13;
        var y = 1 - (i / (N - 1)) * 2, rr = Math.sqrt(1 - y * y), ph = i * golden;
        tmp.set(Math.cos(ph) * rr, y, Math.sin(ph) * rr);
        var rad = inner ? (0.22 + rnd() * 0.7) : (0.985 + rnd() * 0.03);
        if (inner) randDir(tmp);
        gTarget[i * 3] = tmp.x * rad; gTarget[i * 3 + 1] = tmp.y * rad; gTarget[i * 3 + 2] = tmp.z * rad;
        randDir(tmp); var sr = 1.8 + rnd() * 3.4;
        gScatter[i * 3] = tmp.x * sr; gScatter[i * 3 + 1] = tmp.y * sr * 0.8; gScatter[i * 3 + 2] = tmp.z * sr;
        gRand[i * 4] = rnd(); gRand[i * 4 + 1] = rnd(); gRand[i * 4 + 2] = rnd(); gRand[i * 4 + 3] = rnd();
      }
      var pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      pGeo.setAttribute('aTarget', new THREE.BufferAttribute(gTarget, 3));
      pGeo.setAttribute('aScatter', new THREE.BufferAttribute(gScatter, 3));
      pGeo.setAttribute('aRand', new THREE.BufferAttribute(gRand, 4));

      var COMMON_UNI = function (extra) {
        var o = { uTime: U.uTime, uD: U.uD, uR: U.uR, uPR: U.uPR, uPulse: U.uPulse };
        for (var k in extra) o[k] = extra[k];
        return o;
      };

      var pMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
        uniforms: COMMON_UNI({ uForm: { value: 0 }, uAlpha: { value: 0 }, uSize: { value: 2.05 }, uExpand: { value: 0 } }),
        vertexShader: [
          'attribute vec3 aTarget; attribute vec3 aScatter; attribute vec4 aRand;',
          'uniform float uTime,uForm,uAlpha,uSize,uPR,uD,uR,uExpand; uniform vec4 uPulse[3];',
          'varying float vA; varying vec3 vC;',
          'const float PI=3.14159265;',
          'mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}',
          'void main(){',
          '  float f=clamp((uForm-aRand.x*0.5)/0.5,0.,1.);',
          '  float e=1.-pow(1.-f,3.);',
          '  vec3 sc=aScatter*uR; sc.xz=rot((1.-e)*(3.+aRand.y*2.))*sc.xz;',
          '  vec3 tg=aTarget*uR;',
          '  vec3 p=mix(sc,tg,e);',
          '  vec3 n=normalize(aTarget);',
          '  float tw=sin(uTime*.9+aRand.z*6.2831);',
          '  p+=n*tw*uR*.005*e;',
          '  float glow=0.;',
          '  for(int i=0;i<3;i++){ vec4 pu=uPulse[i]; if(pu.w>=0.){',
          '    float an=acos(clamp(dot(n,pu.xyz),-1.,1.)); float x=(an-pu.w*PI*1.15)/.17;',
          '    glow+=exp(-x*x)*(1.-pu.w*.65); } }',
          '  p+=n*glow*uR*.03*e;',
          '  p*=1.+uExpand*(.45+aRand.y*1.3);',
          '  vec4 mv=modelViewMatrix*vec4(p,1.);',
          '  float front=smoothstep(-uR,uR,mv.z+uD);',
          '  vA=e*uAlpha*1.25*(.26+.74*front)*(.62+.38*(tw*.5+.5))*(1.-uExpand*.75);',
          '  vec3 c=mix(vec3(.231,.510,.965),vec3(.133,.827,.933),aRand.w);',
          '  vC=mix(c,vec3(1.),clamp(glow*.85+step(.97,aRand.w)*.65,0.,1.));',
          '  gl_PointSize=(.85+aRand.y*1.5+glow*1.6)*uSize*uPR*(uD/-mv.z);',
          '  gl_Position=projectionMatrix*mv;',
          '}'
        ].join('\n'),
        fragmentShader: [
          'varying float vA; varying vec3 vC;',
          'void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard;',
          '  float a=smoothstep(.5,0.,d); a*=a;',
          '  gl_FragColor=vec4(mix(vC,vec3(1.),a*a*.55),a*vA); }'
        ].join('\n')
      });
      var points = new THREE.Points(pGeo, pMat);
      points.frustumCulled = false; points.renderOrder = 2;
      core.add(points);

      /* ---------- neural network (nodes + connections) ---------- */
      var M = Q.nodes, nodePos = [];
      for (i = 0; i < M; i++) { var v = randDir(new THREE.Vector3()); nodePos.push(v); }
      var nGeo = new THREE.BufferGeometry(), nT = new Float32Array(M * 3), nR = new Float32Array(M * 4);
      for (i = 0; i < M; i++) {
        nT[i * 3] = nodePos[i].x; nT[i * 3 + 1] = nodePos[i].y; nT[i * 3 + 2] = nodePos[i].z;
        nR[i * 4] = rnd(); nR[i * 4 + 1] = rnd(); nR[i * 4 + 2] = rnd(); nR[i * 4 + 3] = rnd();
      }
      nGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(M * 3), 3));
      nGeo.setAttribute('aTarget', new THREE.BufferAttribute(nT, 3));
      nGeo.setAttribute('aRand', new THREE.BufferAttribute(nR, 4));
      var nMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
        uniforms: COMMON_UNI({ uNet: { value: 0 }, uAlpha: { value: 1 } }),
        vertexShader: [
          'attribute vec3 aTarget; attribute vec4 aRand;',
          'uniform float uTime,uNet,uPR,uD,uR,uAlpha; varying float vA;',
          'void main(){',
          '  float k=clamp((uNet-aRand.x*.6)/.4,0.,1.);',
          '  vec3 p=aTarget*uR*1.0; vec4 mv=modelViewMatrix*vec4(p,1.);',
          '  float front=smoothstep(-uR,uR,mv.z+uD);',
          '  float bl=.55+.45*sin(uTime*1.6+aRand.z*6.28);',
          '  vA=k*uAlpha*(.35+.65*front)*bl;',
          '  gl_PointSize=(3.4+aRand.y*4.)*uPR*(uD/-mv.z)*(.4+.6*k);',
          '  gl_Position=projectionMatrix*mv; }'
        ].join('\n'),
        fragmentShader: [
          'varying float vA; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard;',
          '  float a=smoothstep(.5,0.,d); float c=smoothstep(.16,0.,d);',
          '  gl_FragColor=vec4(mix(vec3(.2,.62,1.),vec3(1.),c),(a*a*.9+c)*vA); }'
        ].join('\n')
      });
      var nodes = new THREE.Points(nGeo, nMat);
      nodes.frustumCulled = false; nodes.renderOrder = 3; core.add(nodes);

      // conexiones: 3 vecinos más cercanos + algunas cuerdas largas
      var segs = [], seen = {};
      function addSeg(a, b, long) {
        var key = a < b ? a + '_' + b : b + '_' + a;
        if (seen[key]) return; seen[key] = 1; segs.push([a, b, long ? 1 : 0]);
      }
      for (i = 0; i < M; i++) {
        var ds = [];
        for (var j = 0; j < M; j++) if (j !== i) ds.push([nodePos[i].distanceToSquared(nodePos[j]), j]);
        ds.sort(function (p, q) { return p[0] - q[0]; });
        for (var kk = 0; kk < 3; kk++) if (ds[kk][0] < 0.62) addSeg(i, ds[kk][1], 0);
      }
      for (i = 0; i < Math.round(M * 0.16); i++) {
        var a = (rnd() * M) | 0, b = (rnd() * M) | 0;
        if (a !== b && nodePos[a].distanceTo(nodePos[b]) > 1.15) addSeg(a, b, 1);
      }
      var SL = segs.length, lP = new Float32Array(SL * 6), lT = new Float32Array(SL * 2), lS = new Float32Array(SL * 2), lD = new Float32Array(SL * 2), lL = new Float32Array(SL * 2);
      segs.forEach(function (s, idx) {
        var A = nodePos[s[0]], B = nodePos[s[1]], seed = rnd(), dl = rnd();
        lP[idx * 6] = A.x; lP[idx * 6 + 1] = A.y; lP[idx * 6 + 2] = A.z;
        lP[idx * 6 + 3] = B.x; lP[idx * 6 + 4] = B.y; lP[idx * 6 + 5] = B.z;
        lT[idx * 2] = 0; lT[idx * 2 + 1] = 1; lS[idx * 2] = lS[idx * 2 + 1] = seed; lD[idx * 2] = lD[idx * 2 + 1] = dl; lL[idx * 2] = lL[idx * 2 + 1] = s[2];
      });
      var lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute('position', new THREE.BufferAttribute(lP, 3));
      lGeo.setAttribute('aT', new THREE.BufferAttribute(lT, 1));
      lGeo.setAttribute('aSeed', new THREE.BufferAttribute(lS, 1));
      lGeo.setAttribute('aDelay', new THREE.BufferAttribute(lD, 1));
      lGeo.setAttribute('aLong', new THREE.BufferAttribute(lL, 1));
      var lMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
        uniforms: COMMON_UNI({ uNet: { value: 0 }, uLink: { value: 0 }, uAlpha: { value: 1 } }),
        vertexShader: [
          'attribute float aT,aSeed,aDelay,aLong; uniform float uTime,uNet,uLink,uD,uR,uAlpha;',
          'varying float vA; varying float vH;',
          'void main(){',
          '  float prog=clamp((uNet-aDelay*.6)/.4,0.,1.);',
          '  vec3 p=position*uR; vec4 mv=modelViewMatrix*vec4(p,1.);',
          '  float front=smoothstep(-uR,uR,mv.z+uD);',
          '  float head=smoothstep(prog,prog-.18,aT)*step(aT,prog+.0001);',
          '  float pos=fract(uTime*.32+aSeed*3.7);',
          '  float gate=step(.52,fract(aSeed*7.3+uTime*.07));',
          '  float x=(aT-pos)*7.; vH=exp(-x*x)*gate*uLink;',
          '  vA=prog*step(aT,prog)*uAlpha*(.15+.3*front)*(1.-aLong*.45);',
          '  gl_Position=projectionMatrix*mv; }'
        ].join('\n'),
        fragmentShader: [
          'varying float vA; varying float vH;',
          'void main(){ vec3 c=mix(vec3(.23,.51,.97),vec3(.7,.95,1.),clamp(vH,0.,1.));',
          '  gl_FragColor=vec4(c,vA+vH*.85); }'
        ].join('\n')
      });
      var lines = new THREE.LineSegments(lGeo, lMat);
      lines.frustumCulled = false; lines.renderOrder = 2; core.add(lines);

      /* ---------- orbit rings + service beams ---------- */
      var RING = [
        { tilt: 50, roll: -10, r: 1.8,  w: 0.075 },
        { tilt: 42, roll: 14,  r: 1.95, w: 0.075 },
        { tilt: 14, roll: -20, r: 2.1,  w: 0.075 }
      ];
      var rGroup = new THREE.Group(); world.add(rGroup);
      var ringMats = [];
      RING.forEach(function (rg, ri) {
        rg.eul = new THREE.Euler(rg.tilt * Math.PI / 180, 0, rg.roll * Math.PI / 180, 'ZXY');
        var SEG = 180, pos = new Float32Array(SEG * 3), ang = new Float32Array(SEG);
        for (var s = 0; s < SEG; s++) {
          var t = s / SEG * Math.PI * 2; pos[s * 3] = Math.cos(t); pos[s * 3 + 1] = 0; pos[s * 3 + 2] = Math.sin(t); ang[s] = s / SEG;
        }
        var g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aA', new THREE.BufferAttribute(ang, 1));
        var m = new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
          uniforms: { uTime: U.uTime, uRing: { value: 0 }, uRad: { value: 1 }, uPh: { value: ri * .33 }, uAlpha: { value: 1 } },
          vertexShader: 'attribute float aA; uniform float uRad; varying float vAng; void main(){ vAng=aA; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*uRad,1.); }',
          fragmentShader: [
            'uniform float uTime,uRing,uPh,uAlpha; varying float vAng;',
            'void main(){ float d=fract(vAng-uTime*.045-uPh); d=min(d,1.-d); float h=exp(-d*d*180.);',
            '  float draw=step(vAng,uRing*1.001);',
            '  gl_FragColor=vec4(mix(vec3(.23,.51,.97),vec3(.55,.95,1.),h),(.07+.5*h)*uRing*uAlpha*draw); }'
          ].join('\n')
        });
        var loop = new THREE.LineLoop(g, m); loop.frustumCulled = false; loop.renderOrder = 1;
        loop.rotation.copy(rg.eul); rGroup.add(loop); ringMats.push(m); rg.mesh = loop;
      });

      // cards → rings (2 por anillo, fase opuesta)
      var ASSIGN = [
        { ring: 0, th: -135 }, // ai
        { ring: 1, th: -45 },  // inv
        { ring: 2, th: 180 },  // web
        { ring: 2, th: 0 },    // rsv
        { ring: 1, th: 135 },  // pos
        { ring: 0, th: 45 }    // nfc
      ];
      var CN = cardEls.length;
      var cards = cardEls.map(function (el, idx) {
        var as = ASSIGN[idx % ASSIGN.length];
        return { el: el, ring: as.ring, th0: as.th * Math.PI / 180, intro: 0, hl: 0, pos: new THREE.Vector3(), w: 120, h: 50, x: 0, y: 0, front: 1, s: 1 };
      });

      // beams (núcleo → tarjeta)
      var bP = new Float32Array(CN * 6), bT = new Float32Array(CN * 2), bI = new Float32Array(CN * 2), bS = new Float32Array(CN * 2);
      for (i = 0; i < CN; i++) { bT[i * 2] = 0; bT[i * 2 + 1] = 1; bI[i * 2] = bI[i * 2 + 1] = i; }
      var bGeo = new THREE.BufferGeometry();
      var bPos = new THREE.BufferAttribute(bP, 3); bPos.setUsage(THREE.DynamicDrawUsage);
      var bStr = new THREE.BufferAttribute(bS, 1); bStr.setUsage(THREE.DynamicDrawUsage);
      bGeo.setAttribute('position', bPos); bGeo.setAttribute('aT', new THREE.BufferAttribute(bT, 1));
      bGeo.setAttribute('aId', new THREE.BufferAttribute(bI, 1)); bGeo.setAttribute('aS', bStr);
      var bMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
        uniforms: { uTime: U.uTime, uLink: { value: 0 }, uAlpha: { value: 1 } },
        vertexShader: [
          'attribute float aT,aId,aS; uniform float uTime,uLink,uAlpha; varying float vA; varying float vH;',
          'void main(){ float p=fract(uTime*(.38+aS*.5)+aId*.29); float x=(aT-p)*8.;',
          '  vH=exp(-x*x)*uLink*(.65+aS);',
          '  vA=uLink*uAlpha*(.1+aS*.55)*(.4+.6*aT);',
          '  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }'
        ].join('\n'),
        fragmentShader: [
          'varying float vA; varying float vH;',
          'void main(){ vec3 c=mix(vec3(.23,.51,.97),vec3(.75,.97,1.),clamp(vH,0.,1.)); gl_FragColor=vec4(c,vA+vH*.8); }'
        ].join('\n')
      });
      var beams = new THREE.LineSegments(bGeo, bMat);
      beams.frustumCulled = false; beams.renderOrder = 2; world.add(beams);

      /* ---------- glow sprites + logo ---------- */
      function radialTex(stops, size) {
        var c = document.createElement('canvas'); c.width = c.height = size || 256;
        var x = c.getContext('2d'), g = x.createRadialGradient(c.width / 2, c.height / 2, 0, c.width / 2, c.height / 2, c.width / 2);
        stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
        x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
        var t = new THREE.CanvasTexture(c); return t;
      }
      var halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: radialTex([[0, 'rgba(70,160,255,.55)'], [.35, 'rgba(59,130,246,.22)'], [.7, 'rgba(34,211,238,.06)'], [1, 'rgba(34,211,238,0)']]),
        transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0
      }));
      halo.renderOrder = 0; world.add(halo);
      var backing = new THREE.Sprite(new THREE.SpriteMaterial({
        map: radialTex([[0, 'rgba(4,9,22,.92)'], [.55, 'rgba(6,14,32,.62)'], [1, 'rgba(6,14,32,0)']]),
        transparent: true, depthTest: false, depthWrite: false, opacity: 0
      }));
      backing.renderOrder = 1; world.add(backing);
      var logoMat = new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, opacity: 0 });
      var logo = new THREE.Sprite(logoMat); logo.renderOrder = 6; world.add(logo);
      var logoGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: radialTex([[0, 'rgba(120,220,255,.65)'], [.4, 'rgba(59,130,246,.2)'], [1, 'rgba(59,130,246,0)']]),
        transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0
      }));
      logoGlow.renderOrder = 5; world.add(logoGlow);
      var logoAspect = 720 / 468;
      new THREE.TextureLoader().load(LOGO, function (t) {
        t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; logoMat.map = t; logoMat.needsUpdate = true;
        if (t.image && t.image.width) logoAspect = t.image.width / t.image.height;
        layout(); if (reduced) renderOnce();
      });

      /* ---------- floor wave (dot landscape) ---------- */
      var FX = Q.floorX, FZ = Q.floorZ, FN = FX * FZ;
      var fPos = new Float32Array(FN * 3), fRnd = new Float32Array(FN);
      for (var zi = 0; zi < FZ; zi++) for (var xi = 0; xi < FX; xi++) {
        var ii = zi * FX + xi;
        fPos[ii * 3] = (xi / (FX - 1) - .5); fPos[ii * 3 + 1] = 0; fPos[ii * 3 + 2] = zi / (FZ - 1); fRnd[ii] = rnd();
      }
      var fGeo = new THREE.BufferGeometry();
      fGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3)); fGeo.setAttribute('aRand', new THREE.BufferAttribute(fRnd, 1));
      var fMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
        uniforms: { uTime: U.uTime, uPR: U.uPR, uFloor: { value: 0 }, uWidth: { value: 1600 }, uDepth: { value: 1400 }, uAmp: { value: 46 }, uAlpha: { value: 1 } },
        vertexShader: [
          'attribute float aRand; uniform float uTime,uPR,uFloor,uWidth,uDepth,uAmp,uAlpha; varying float vA; varying float vH;',
          'void main(){ float x=position.x*uWidth, z=position.z;',
          '  float w=sin(x*.0042+uTime*.7+z*3.2)*.55+sin(x*.0091-uTime*.5+z*5.)*.28+sin(z*7.-uTime*.9)*.17;',
          '  float env=smoothstep(0.,.35,z)*(1.-smoothstep(.62,1.,z)*.0);',
          '  vec3 p=vec3(x, w*uAmp*(.35+z*.9), -z*uDepth);',
          '  vec4 mv=modelViewMatrix*vec4(p,1.);',
          '  vH=w*.5+.5; vA=uFloor*uAlpha*2.4*(1.-smoothstep(.5,1.,z))*(.3+.7*vH)*(.55+.45*aRand);',
          '  gl_PointSize=(1.5+aRand*1.6+vH*1.8)*uPR*(1000./-mv.z);',
          '  gl_Position=projectionMatrix*mv; }'
        ].join('\n'),
        fragmentShader: [
          'varying float vA; varying float vH; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard;',
          '  float a=smoothstep(.5,0.,d); vec3 c=mix(vec3(.15,.4,.95),vec3(.45,.92,1.),vH);',
          '  gl_FragColor=vec4(c,a*a*vA); }'
        ].join('\n')
      });
      var floor = new THREE.Points(fGeo, fMat); floor.frustumCulled = false; floor.renderOrder = 0;
      scene.add(floor);

      /* ---------- layout ---------- */
      var layoutInfo = { aL: 0, aT: 0, cx: 0, cy: 0 };
      var rx = 2, xsq = 1;
      function layout() {
        var rr = root.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
        W = Math.max(1, rr.width); H = Math.max(1, rr.height);
        renderer.setSize(W, H, false);
        camera.aspect = W / H;
        D = (H / 2) / Math.tan(FOV * Math.PI / 360);
        camera.position.set(0, 0, D); camera.near = D * 0.2; camera.far = D * 8; camera.updateProjectionMatrix();
        U.uD.value = D;
        layoutInfo.aL = ar.left - rr.left; layoutInfo.aT = ar.top - rr.top;
        var cx = layoutInfo.aL + ar.width / 2, cy = layoutInfo.aT + ar.height / 2;
        layoutInfo.cx = cx; layoutInfo.cy = cy;
        root.style.setProperty('--cx', cx + 'px'); root.style.setProperty('--cy', cy + 'px');

        var hw = 0;
        cards.forEach(function (c) { c.w = c.el.offsetWidth || 130; c.h = c.el.offsetHeight || 52; hw = Math.max(hw, c.w / 2); });
        var halfAvail = Math.min(W - cx - 10, ar.width / 2 + (small ? 0 : 90));
        var Rpx = small ? Math.min(ar.width * .31, ar.height * .27)
                        : Math.min(ar.height * .31, (halfAvail - hw * .85) / 2.1);
        R = Math.max(70, Rpx);
        U.uR.value = R;
        rx = Math.max(.6, Math.min(1, (halfAvail - hw * .85) / (R * 2.1)));
        xsq = 1; if (small) { xsq = Math.max(.5, Math.min(1, (halfAvail - hw * .85) / (R * 2.1))); rx = 1; }
        world.position.set(cx - W / 2, -(cy - H / 2), 0);
        // logo + sprites
        var lw = R * 0.92; logo.scale.set(lw, lw / logoAspect, 1); logo.position.set(0, R * 0.02, 1);
        logoGlow.scale.set(R * 1.15, R * 1.15, 1);
        halo.scale.set(R * 5.2, R * 5.2, 1);
        backing.scale.set(R * 2.2, R * 2.2, 1);
        ringMats.forEach(function (m, ri) { m.uniforms.uRad.value = R * RING[ri].r * rx; });
        // floor
        fMat.uniforms.uWidth.value = W * 1.5; fMat.uniforms.uDepth.value = Math.min(1500, D * 1.1);
        fMat.uniforms.uAmp.value = H * .05;
        floor.position.set(0, -H * .5 - H * .02 + H * .07, D * .16);
        if (typeof measureTrack === 'function' && scrolly) { measureTrack(); ScrollTrigger.refresh(); }
      }

      /* ---------- hover / interactions ---------- */
      function pulseFrom(dirLocal) {
        // dirLocal: dirección en coords de "world" → pasar a coords del núcleo
        var q = core.quaternion.clone().invert();
        var d = dirLocal.clone().normalize().applyQuaternion(q);
        var slot = pulses.reduce(function (best, p, idx) { return (p.w < 0 || (best >= 0 && pulses[best].w >= 0 && p.w > pulses[best].w)) ? idx : best; }, 0);
        pulses[slot].set(d.x, d.y, d.z, 0);
      }
      var pulses = U.uPulse.value;
      cards.forEach(function (c, idx) {
        function on() { state.hover = idx; state.speedT = .08; c.el.classList.add('is-hl'); gsap.to(c, { hl: 1, duration: .45, ease: 'power2.out', onUpdate: reduced ? renderOnce : null }); pulseFrom(c.pos); if (reduced) renderOnce(); }
        function off() { if (state.hover === idx) state.hover = -1; state.speedT = 1; c.el.classList.remove('is-hl'); gsap.to(c, { hl: 0, duration: .6, ease: 'power2.out', onUpdate: reduced ? renderOnce : null }); }
        c.el.addEventListener('pointerenter', on); c.el.addEventListener('pointerleave', off);
        c.el.addEventListener('focus', on); c.el.addEventListener('blur', off);
      });
      if (!reduced && !coarse) {
        window.addEventListener('pointermove', function (e) {
          state.mx = (e.clientX / innerWidth) * 2 - 1; state.my = (e.clientY / innerHeight) * 2 - 1;
        }, { passive: true });
      }

      /* ---------- animación guiada por scroll ----------
         El hero queda fijo (position:sticky dentro de .hx-track) y el progreso
         del scroll arma el núcleo:
           0–26 %  las partículas forman la esfera
           18–44 % logo, red neuronal y anillos
           38–75 % aparecen los servicios (escalonados)
           70–80 % conexiones y pulsos de energía
           86–100% salida: la esfera se expande y da paso a la siguiente sección
         Antes de hacer scroll, una entrada breve muestra la nube de partículas. */
      root.classList.add('is-live');
      var track = root.parentElement && root.parentElement.classList.contains('hx-track') ? root.parentElement : null;
      var hint = root.querySelector('.hx-scroll');
      var scrolly = !reduced && !!track;
      var stickyTop = 0, dist = 0;
      function measureTrack() {
        if (!scrolly) return;
        var vh = window.innerHeight;
        track.classList.add('is-scrolly');
        var hh = root.offsetHeight;
        stickyTop = Math.min(0, vh - hh);                 // si el hero es más alto que la pantalla, se fija por abajo
        dist = Math.round(vh * (small ? 1.35 : 1.75));
        root.style.setProperty('--hx-top', stickyTop + 'px');
        track.style.height = (hh + dist) + 'px';
      }
      if (!reduced) {
        gsap.timeline({ delay: .1 })
          .to(state, { part: 1, duration: 1.2, ease: 'power1.out' }, 0)
          .to(state, { floor: 1, duration: 2.4, ease: 'power1.out' }, .3)
          .to(state, { form: .1, duration: 1.4, ease: 'power2.out' }, .2);   // la nube "respira" hacia el centro

        if (scrolly) {
          measureTrack();
          var st = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: track, scrub: .9, invalidateOnRefresh: true,
              start: function () { return 'top ' + stickyTop + 'px'; },
              end: function () { return '+=' + dist; }
            }
          });
          st.fromTo(state, { form: .1 }, { form: 1, duration: .26, ease: 'power2.inOut' }, 0)
            .to(state, { spin: 1, duration: 1 }, 0)
            .to(state, { logo: 1, duration: .14, ease: 'power2.out' }, .18)
            .to(state, { net: 1, duration: .18, ease: 'power1.inOut' }, .22)
            .to(state, { rings: 1, duration: .14, ease: 'power2.out' }, .30);
          cards.forEach(function (c, i) {
            st.to(c, { intro: 1, duration: .14, ease: 'back.out(1.35)' }, .38 + i * .045);
          });
          st.to(state, { link: 1, duration: .10, ease: 'power2.out' }, .70)
            .to(state, { exit: 1, duration: .14, ease: 'power1.in' }, .86);
          if (hint) st.to(hint, { opacity: 0, y: 10, duration: .05 }, 0);
          if (copy) st.to(copy, { opacity: 0, yPercent: -10, duration: .14, ease: 'power1.in' }, .86);
        } else {
          // sin contenedor de scroll: animación por tiempo (respaldo)
          var tl = gsap.timeline({ delay: 1.2 });
          tl.to(state, { form: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
            .to(state, { logo: 1, duration: 1.1 }, .9).to(state, { net: 1, duration: 1.3 }, 1)
            .to(state, { rings: 1, duration: 1.3 }, 1.3);
          cards.forEach(function (c, i) { tl.to(c, { intro: 1, duration: .95, ease: 'back.out(1.35)' }, 1.5 + i * .25); });
          tl.to(state, { link: 1, duration: 1 }, 3);
        }
      } else {
        cards.forEach(function (c) { c.intro = 1; });
        if (hint) hint.style.display = 'none';
      }

      /* ---------- loop ---------- */
      var ambientNext = 0, ambientI = 0;
      var frameAcc = 0, frameN = 0, perfEpoch = 0;
      var eul = new THREE.Euler(), tv = new THREE.Vector3(), tv2 = new THREE.Vector3();
      var coreSpin = 0;
      var smooth = function (a, b, t) { return a + (b - a) * t; };
      var clamp01 = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };

      function update(dt) {
        state.time += dt; U.uTime.value = state.time;
        // scroll suavizado
        state.scroll = state.exit;
        var s = state.scroll, sx = clamp01((s - .05) / .95);
        state.speed = smooth(state.speed, state.speedT, 1 - Math.pow(.02, dt));
        if (!reduced) state.orbit += dt * state.speed * (1 + s * 1.5);

        // parallax del mundo
        var ty = reduced ? 0 : (coarse ? Math.sin(state.time * .35) * .07 : state.mx * .26);
        var tx = reduced ? 0 : (coarse ? Math.cos(state.time * .27) * .04 : state.my * .16);
        world.rotation.y = smooth(world.rotation.y, ty, 1 - Math.pow(.02, dt));
        world.rotation.x = smooth(world.rotation.x, tx, 1 - Math.pow(.02, dt));
        world.position.y = -(layoutInfo.cy - H / 2) + s * H * .13;
        var ws = 1 + sx * .28; world.scale.setScalar(ws);
        world.updateMatrixWorld(true);

        // giro del núcleo
        if (!reduced) { coreSpin += dt * (.11 + s * .5) * (.4 + .6 * state.speed); core.rotation.y = coreSpin + state.spin * Math.PI * 1.1; core.rotation.x = .22 + Math.sin(state.time * .21) * .05; }
        else { core.rotation.set(.22, .6, 0); }
        floor.position.y = -H * .5 + H * .09 - s * H * .1;

        // uniformes
        var fade = 1 - sx * .9;
        pMat.uniforms.uForm.value = state.form; pMat.uniforms.uAlpha.value = state.part * fade; pMat.uniforms.uExpand.value = sx * sx * .95;
        nMat.uniforms.uNet.value = state.net; nMat.uniforms.uAlpha.value = fade;
        lMat.uniforms.uNet.value = state.net; lMat.uniforms.uLink.value = state.link; lMat.uniforms.uAlpha.value = fade;
        ringMats.forEach(function (m) { m.uniforms.uRing.value = state.rings; m.uniforms.uAlpha.value = fade; });
        bMat.uniforms.uLink.value = state.link; bMat.uniforms.uAlpha.value = fade;
        fMat.uniforms.uFloor.value = state.floor; fMat.uniforms.uAlpha.value = 1 - sx * .6;
        var lo = state.logo * (1 - sx * 1.3); lo = lo < 0 ? 0 : lo;
        logoMat.opacity = lo; backing.material.opacity = state.logo * .95 * fade;
        halo.material.opacity = state.part * (.55 + .45 * state.form) * fade;
        logoGlow.material.opacity = lo * (.55 + .25 * Math.sin(state.time * 1.7));
        var lsc = (.86 + .14 * state.logo) * (1 + Math.sin(state.time * 1.7) * .012);
        var lw = R * .92 * lsc; logo.scale.set(lw, lw / logoAspect, 1);

        // pulsos de superficie (ambient + eventos)
        for (var p = 0; p < 3; p++) { var pu = pulses[p]; if (pu.w >= 0) { pu.w += dt / 1.7; if (pu.w > 1) pu.w = -1; } }
        if (!reduced && state.link > .5 && state.time > ambientNext) {
          var nd = nodePos[(rnd() * M) | 0];
          var k2 = ambientI++ % 3; pulses[k2].set(nd.x, nd.y, nd.z, 0);
          ambientNext = state.time + 1.4 + rnd() * 1.4;
        }

        // tarjetas
        for (var i = 0; i < CN; i++) {
          var c = cards[i], rg = RING[c.ring];
          var th = c.th0 + state.orbit * rg.w + state.spin * .9;
          var e = c.intro; var ee = 1 - Math.pow(1 - clamp01(e), 3);
          var rad = R * rg.r * rx * (.32 + .68 * ee) * (1 + sx * .45);
          tv.set(Math.cos(th) * rad, 0, Math.sin(th) * rad).applyEuler(rg.eul);
          tv.x *= xsq;
          c.pos.copy(tv);                                   // coords locales de "world"
          tv2.copy(tv).applyMatrix4(world.matrixWorld);     // coords de escena
          var sc = D / (D - tv2.z);
          var scrX = W / 2 + tv2.x * sc, scrY = H / 2 - tv2.y * sc;
          var front = clamp01((tv.z / (R * rg.r * rx)) * .5 + .5);
          c.front = front;
          var k = sc * (.8 + .2 * front) * (.55 + .45 * ee) * (1 + c.hl * .1);
          var op = clamp01(e * 1.4) * (.62 + .38 * front) * clamp01(1 - sx * 2.4);
          op = Math.max(op, c.hl * clamp01(e) * (1 - sx));
          var tilt = (tv2.x / (R * 2.2)) * 4 - world.rotation.y * 6;
          c.el.style.transform = 'translate3d(' + (scrX - layoutInfo.aL).toFixed(1) + 'px,' + (scrY - layoutInfo.aT).toFixed(1) + 'px,0) translate(-50%,-50%) rotate(' + tilt.toFixed(2) + 'deg) scale(' + k.toFixed(3) + ')';
          c.el.style.opacity = op.toFixed(3);
          c.el.style.zIndex = front > .5 || c.hl > .1 ? 3 : 1;
          c.el.style.pointerEvents = op > .35 ? 'auto' : 'none';
          // beam: del borde del núcleo a la tarjeta
          var L = Math.max(1, tv.length());
          var a0 = R * 1.03 / L, a1 = Math.max(a0, 1 - (c.w * .36 / L));
          bP[i * 6] = tv.x * a0; bP[i * 6 + 1] = tv.y * a0; bP[i * 6 + 2] = tv.z * a0;
          bP[i * 6 + 3] = tv.x * a1; bP[i * 6 + 4] = tv.y * a1; bP[i * 6 + 5] = tv.z * a1;
          var str = (.16 + .5 * front * .6) * ee + c.hl * .9;
          bS[i * 2] = bS[i * 2 + 1] = str;
        }
        bPos.needsUpdate = true; bStr.needsUpdate = true;
      }

      function renderOnce() { update(0); renderer.render(scene, camera); }

      var perfSteps = 0;
      function tick(time, deltaMs) {
        if (!state.visible || document.hidden) return;
        var dt = Math.min(deltaMs / 1000, .05);
        update(dt);
        renderer.render(scene, camera);
        // calidad adaptativa: si baja de ~42 fps tras la entrada, reduce resolución / partículas
        if (state.time > 5.2 && perfSteps < 2) {
          frameAcc += deltaMs; frameN++;
          if (frameN >= 90) {
            if (frameAcc / frameN > 24) {
              perfSteps++;
              if (perfSteps === 1) { pr = Math.max(1, pr * .75); renderer.setPixelRatio(pr); U.uPR.value = pr; layout(); }
              else { pGeo.setDrawRange(0, Math.floor(N * .6)); fGeo.setDrawRange(0, Math.floor(FN * .6)); }
            } else perfSteps = 9;
            frameAcc = 0; frameN = 0;
          }
        }
      }

      layout();
      // dos pasadas: la 2.ª tras la carga de fuentes/imagenes que alteran el layout
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); if (reduced) renderOnce(); });
      var rto; var ro = new ResizeObserver(function () { clearTimeout(rto); rto = setTimeout(function () { layout(); if (reduced) renderOnce(); }, 80); });
      ro.observe(root); ro.observe(anchor);
      window.addEventListener('resize', function () { clearTimeout(rto); rto = setTimeout(function () { layout(); }, 120); });

      if (reduced) { renderOnce(); }
      else { gsap.ticker.add(tick); gsap.ticker.lagSmoothing(500, 33); }

      // context lost → fallback elegante
      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); gsap.ticker.remove(tick); fallback(); cards.forEach(function (c) { c.el.removeAttribute('style'); }); });

      // observador de visibilidad extra (por si ScrollTrigger tarda en inicializar)
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { state.visible = en[0].isIntersecting; }, { threshold: 0 }).observe(root);
      }
      window.__hx = { state: state, cards: cards, renderOnce: renderOnce };
    }
  });
})();
