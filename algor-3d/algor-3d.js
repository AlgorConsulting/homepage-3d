/* ALGOR 3D homepage layer. Adds: 3D hero blocks, the "data journey" scroll story, 3D card tilt.
   Install: put the algor-3d folder in the site's public folder and add before </body>:
   <script src="/algor-3d/algor-3d.js" defer></script> */
(function () {
  'use strict';
  if (window.__algor3d) return; window.__algor3d = true;
  var BASE = (document.currentScript && document.currentScript.src || '/algor-3d/algor-3d.js').replace(/[^/]*$/, '');
  var PREFIX = BASE.replace(/^https?:\/\/[^/]+/, '').replace(/\/algor-3d\/$/, '');
  function ROUTE() { var p = location.pathname; if (PREFIX && p.indexOf(PREFIX) === 0) p = p.slice(PREFIX.length); return p.replace(/\/+$/, '') || '/'; }
  // sharp on every screen: full device resolution, stepping down only if the phone cannot keep up
  function sharp(R, apply) {
    var max = Math.min(devicePixelRatio || 1, 3), q = max, last = 0, n = 0, sum = 0;
    return { get: function () { return q; }, tick: function (now) { var d = now - last; last = now; if (d > 250 || d <= 0) { n = sum = 0; return; } sum += d; if (++n < 40) return; var avg = sum / n; n = sum = 0; if (avg > 30 && q > 1.5) { q = Math.max(1.5, q - .5); apply(); } } };
  }
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEPS = [
    ['Scattered', 'Your data is everywhere.', 'ERP, CRM, finance, HR and spreadsheets. Each one holds a piece of the answer.'],
    ['Connected', 'We bring it together.', 'Automated pipelines pull every system into one place, in the cloud or on your own servers.'],
    ['Clean', 'Every record in its place.', 'We remove duplicates, fix formats and check the numbers, so teams can trust what they see.'],
    ['Intelligent', 'AI finds the pattern.', 'Trends, risks and opportunities surface from the noise. Ask a question in plain language.'],
    ['Visible', 'You see the answer.', 'Live dashboards in Tableau, Power BI or a custom app, built around the decisions you make.'],
    ['Decided', 'Same data. Smarter decisions.', 'See what your own data could look like.']
  ];
  var CSS = '\
.a3d{position:relative;height:720vh;background:#0b0b0d;color:#fff;font-family:"Plus Jakarta Sans",sans-serif}\
.a3d-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;background:radial-gradient(90% 80% at 68% 45%,#2a0d0f 0,#141114 45%,#0b0b0d 100%)}\
.a3d canvas{position:absolute;inset:0;width:100%;height:100%;display:block}\
.a3d-step{position:absolute;left:max(24px,calc(50vw - 610px));top:50%;width:min(400px,31vw);opacity:0;visibility:hidden;will-change:opacity,transform}\
.a3d-step h2{font:700 clamp(34px,4.2vw,58px)/1.06 Outfit,sans-serif;letter-spacing:-.02em;margin:0 0 18px;color:#fff;text-wrap:balance}\
.a3d-step p{font-size:clamp(16px,1.3vw,19px);line-height:1.6;color:#cfcaca;margin:0}\
.a3d-step.last{left:50%;top:auto;bottom:9vh;width:min(720px,88vw);text-align:center}\
.a3d-step.last h2{font-size:clamp(30px,3.6vw,50px);margin-bottom:10px}\
.a3d-cta{margin-top:24px;display:inline-flex;align-items:center;min-height:52px;padding:0 28px;border:0;border-radius:8px;background:#c4161c;color:#fff;font:600 17px "Plus Jakarta Sans",sans-serif;cursor:pointer;transition:background .2s}\
.a3d-cta:hover{background:#dc2228}.a3d-cta:focus-visible,.a3d-nav button:focus-visible{outline:3px solid #fff;outline-offset:3px}\
.a3d-nav{position:absolute;right:20px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;z-index:2}\
.a3d-nav button{display:flex;align-items:center;justify-content:flex-end;gap:10px;min-height:32px;background:none;border:0;padding:0 4px;color:#a39c9c;font:500 13px "Plus Jakarta Sans",sans-serif;cursor:pointer}\
.a3d-nav button::after{content:"";width:14px;height:2px;background:#6d6565;transition:width .3s,background .3s}\
.a3d-nav button span{padding:3px 9px;border-radius:6px;background:rgba(11,11,13,.78);opacity:0;transition:opacity .25s}.a3d-nav button[aria-current] span,.a3d-nav:hover span,.a3d-nav button:focus-visible span{opacity:1}.a3d-nav button[aria-current]{color:#fff}html.a3d-on header{background:#fff!important}.a3d-nav button[aria-current]::after{width:30px;background:#ff4a4a}\
.a3d-hero{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\
@media(max-width:1023px){#root{overflow-x:clip}}@media(max-width:820px){.a3d{height:620vh}.a3d-step,.a3d-step.last{left:50%;top:auto;bottom:calc(112px + env(safe-area-inset-bottom));width:86vw;text-align:center}.a3d-step h2{font-size:32px;margin-bottom:12px}.a3d-step.last{bottom:calc(112px + env(safe-area-inset-bottom))}\
.a3d-nav{top:auto;bottom:calc(66px + env(safe-area-inset-bottom));right:auto;left:50%;transform:translateX(-50%);flex-direction:row}.a3d-nav button span{display:none}.a3d-nav button{gap:0;min-height:40px;padding:0 5px}}\
.a3d.still{height:auto}.a3d.still .a3d-pin{position:relative;height:auto;overflow:visible;padding:110px 0 70px}.a3d.still canvas{position:relative;height:56vh}\
.a3d.still .a3d-step{position:static;opacity:1;visibility:visible;transform:none;width:min(680px,86vw);margin:0 auto 40px;text-align:left}.a3d.still .a3d-nav{display:none}';

  // ---------- helpers ----------
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ss(a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }
  function mix(a, b, t) { return a + (b - a) * t; }
  var threeP;
  function loadThree() {
    return threeP || (threeP = new Promise(function (ok, no) {
      if (window.THREE) return ok(window.THREE);
      var s = document.createElement('script'); s.src = BASE + 'three.min.js'; s.onload = function () { ok(window.THREE); }; s.onerror = no; document.head.appendChild(s);
    }));
  }
  function block(T, r) { // rounded cube
    var g = new T.BoxGeometry(1, 1, 1, 4, 4, 4), p = g.attributes.position, n = g.attributes.normal, v = new T.Vector3(), c = new T.Vector3(), h = .5 - r;
    function m(x) { var a = Math.abs(x); return Math.sign(x) * (a > .4 ? .5 : a > .1 ? .5 - r * .45 : 0); }
    for (var i = 0; i < p.count; i++) {
      v.set(m(p.getX(i)), m(p.getY(i)), m(p.getZ(i)));
      c.set(Math.max(-h, Math.min(h, v.x)), Math.max(-h, Math.min(h, v.y)), Math.max(-h, Math.min(h, v.z)));
      v.sub(c); if (v.lengthSq() < 1e-9) v.set(n.getX(i), n.getY(i), n.getZ(i)); v.normalize();
      n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, c.x + v.x * r, c.y + v.y * r, c.z + v.z * r);
    }
    return g;
  }
  function studio(T, R, dark) { // softbox reflections
    var s = new T.Scene(), pm = new T.PMREMGenerator(R);
    s.background = new T.Color(dark ? 0x0d0b0c : 0x8f8a8a);
    function box(c, k, x, y, z, w, h) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
    box(0xffffff, 9, 0, 9, 2, 10, 5); box(0xffffff, 6, -8, 2, 6, 2, 9); box(0xffffff, 3, 7, 3, 7, 4, 4); box(0xff2a2a, dark ? 9 : 2, 9, -2, -3, 4, 8); box(0xff5040, dark ? 3 : 1, -7, -5, -5, 8, 3);
    var t = pm.fromScene(s, .03).texture; pm.dispose(); return t;
  }
  function renderer(T, canvas, alpha) {
    var R = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = alpha === 'light' ? .9 : .92; return R;
  }
  function glowTex(T) {
    var c = document.createElement('canvas'); c.width = c.height = 128; var x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.2, 'rgba(255,120,100,.6)'); g.addColorStop(.5, 'rgba(220,20,30,.17)'); g.addColorStop(1, 'rgba(200,0,20,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
  }

  // ---------- scroll story ----------
  function story(T, root) {
    var pin = root.firstChild, canvas = pin.querySelector('canvas'), steps = [].slice.call(pin.querySelectorAll('.a3d-step')), nav = [].slice.call(pin.querySelectorAll('.a3d-nav button'));
    var small = innerWidth < 821, G = small ? 9 : 13, N = G * G * G, R = renderer(T, canvas, true), rnd = rng(7);
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, .1, 100), grp = new T.Group(); cam.position.z = 17; scene.add(grp);
    scene.environment = studio(T, R, true);
    var key = new T.DirectionalLight(0xffffff, 1.1); key.position.set(-4, 7, 8); scene.add(key);
    var mat = new T.MeshPhysicalMaterial({ metalness: .55, roughness: .42, clearcoat: .15, clearcoatRoughness: .5, envMapIntensity: .4 });
    var mesh = new T.InstancedMesh(block(T, .06), mat, N); mesh.frustumCulled = false; mesh.instanceMatrix.setUsage(T.DynamicDrawUsage); grp.add(mesh);
    var U = new Float32Array(N * 8); for (var i = 0; i < U.length; i++) U[i] = rnd();
    var RED = [.42, .02, .025], HOT = [.85, .07, .06], SIL = [.36, .36, .38], WHT = [.62, .62, .64], DRK = [.07, .07, .075];
    function col(o, a, b, t) { o.r = mix(a[0], b[0], t); o.g = mix(a[1], b[1], t); o.b = mix(a[2], b[2], t); }
    var step = 4.7 / G;

    // dashboard layout
    var dash = []; (function () {
      var F = small ? 2 : 3, cs = small ? .27 : .19, H = [.34, .46, .4, .58, .66, .6, .82, 1], nb = Math.floor(N * .66), sum = H.reduce(function (a, b) { return a + b; }), tot = 0;
      var L = H.map(function (h) { var l = Math.floor(nb / (F * F) * h / sum); tot += l * F * F; return l; }), mx = Math.max.apply(0, L), sc = Math.min(1, 3.7 / (mx * cs)); 
      L.forEach(function (l, b) { for (var y = 0; y < l; y++) for (var a = 0; a < F; a++) for (var c = 0; c < F; c++) dash.push([-2.9 + b * .83 + (a - (F - 1) / 2) * cs, -2.2 + y * cs * sc, (c - (F - 1) / 2) * cs, cs * .93, cs * sc * .93, b === 7 ? 2 : b % 2 ? 1 : 0]); });
      var rest = N - dash.length, nd = Math.floor(rest * .55), nl = rest - nd, k;
      for (k = 0; k < nd; k++) { var ring = k % 3, q = Math.floor(k / 3) / Math.ceil(nd / 3), an = Math.PI / 2 - q * Math.PI * 2, r = .78 + ring * .17; dash.push([-2.15 + Math.cos(an) * r, 2.2 + Math.sin(an) * r, 0, .13, .13, q < .68 ? 2 : 3]); }
      for (k = 0; k < nl; k++) { var f = k / (nl - 1) * 7, b0 = Math.min(6, Math.floor(f)), e = ss(0, 1, f - b0), top = function (j) { return -2.2 + L[j] * cs * sc + .5; }; dash.push([-2.9 + f * .83, mix(top(b0), top(b0 + 1), e), .42, .11, .11, 4]); }
    })();

    // wordmark layout
    var word = [], wcell = .1; (function () {
      var c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); c.width = 900; c.height = 260;
      x.font = '700 230px Georgia,"Times New Roman",serif'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; var ws = 'ALGOR'.split('').map(function (l) { return x.measureText(l).width; }), gap = 9, k = 880 / (ws.reduce(function (a, b) { return a + b; }) + gap * 4), px = 10, ends = []; x.save(); x.scale(k, k); 'ALGOR'.split('').forEach(function (l, i) { x.fillText(l, px / k, 135 / k); px += (ws[i] + gap) * k; ends.push(px - gap * k / 2); }); x.restore();
      var d = x.getImageData(0, 0, 900, 260).data, best, st;
      for (st = 5; st < 40; st += .25) { best = []; for (var y = st / 2; y < 260; y += st) for (var X = st / 2; X < 900; X += st) if (d[(Math.floor(y) * 900 + Math.floor(X)) * 4 + 3] > 120) best.push([X, y]); if (best.length * (small ? 1 : 2) <= N) break; }
      var s = 9.6 / 900; wcell = st * s;
      for (var i = 0; i < N; i++) { var p = best[i % best.length], z = Math.floor(i / best.length); word.push([(p[0] - 450) * s, (130 - p[1]) * s, -z * wcell, z > 1 ? 0 : 1, p[0] / 900, p[0] > ends[1] && p[0] < ends[2]]); }
    })();

    // each layout writes position, rotation, scale and colour of block i at time t
    var o = function () { return { x: 0, y: 0, z: 0, a: 0, b: 0, c: 0, s: 1, sy: 1, r: 0, g: 0, bl: 0 }; }, A = o(), B = o(), C = { r: 0, g: 0, b: 0 };
    function put(q, x, y, z, a, b, c, s, sy) { q.x = x; q.y = y; q.z = z; q.a = a; q.b = b; q.c = c; q.s = s; q.sy = sy; q.r = C.r; q.g = C.g; q.bl = C.b; }
    var L = [
      function (i, t, q) { var k = i * 8, r = 1.3 + 3.5 * Math.pow(U[k], .6), th = U[k + 1] * 6.283 + t * .04, ph = Math.acos(2 * U[k + 2] - 1);
        if (U[k + 6] < .22) col(C, RED, HOT, U[k + 5]); else col(C, DRK, SIL, U[k + 5]);
        put(q, r * Math.sin(ph) * Math.cos(th) * 1.15, r * Math.cos(ph) * .8 + Math.sin(t * .5 + U[k + 3] * 9) * .2, r * Math.sin(ph) * Math.sin(th) * .8, U[k + 3] * 6 + t * .25, U[k + 4] * 6 + t * .2, U[k + 5] * 6, .08 + .34 * Math.pow(U[k + 7], 3) + .05, 0); q.sy = q.s; },
      function (i, t, q) { var k = i * 8, w = (U[k] + t * .05) % 1, src = i % 5, x = -4.5 + w * 8.6, m = ss(.05, .52, w), a = ss(.5, .56, w), an = U[k + 1] * 6.283, rr = .34 * Math.sqrt(U[k + 2]), lane = i % 25,
          y0 = (src - 2) * 1.45 + Math.cos(an) * rr, z0 = Math.sin(src * 2.1) * 1.3 + Math.sin(an) * rr, y1 = (lane % 5 - 2) * .34, z1 = (Math.floor(lane / 5) - 2) * .34, gx = Math.round(x / .3) * .3;
        if (a > .5) col(C, lane % 3 ? WHT : HOT, HOT, 0); else col(C, DRK, SIL, U[k + 5]);
        put(q, mix(x, gx, a * .0), mix(y0, y1, m), mix(z0, z1, m), (1 - a) * (U[k + 3] * 6 + t), (1 - a) * U[k + 4] * 6, 0, mix(.1 + .12 * U[k + 7], .2, a), 0); q.sy = q.s; },
      function (i, t, q) { var x = i % G, y = Math.floor(i / G) % G, z = Math.floor(i / G / G), c = (G - 1) / 2, py = (y - c) * step, scan = Math.sin(t * .9) * 2.9, d = Math.abs(py - scan), glow = Math.exp(-d * d * 9), edge = (x === 0 || x === G - 1) + (y === 0 || y === G - 1) + (z === 0 || z === G - 1);
        col(C, edge > 1 ? RED : DRK, edge > 1 ? RED : SIL, .5); C.r = mix(C.r, .95, glow); C.g = mix(C.g, .07, glow); C.b = mix(C.b, .06, glow);
        put(q, (x - c) * step, py, (z - c) * step, 0, 0, 0, step * (.86 + glow * .1), 0); q.sy = q.s; },
      function (i, t, q) { var k = i * 8, orb = i % 3 === 0, m = Math.floor(i / 3);
        if (orb) { // three crossed orbits, evenly spaced
          var R3 = m % 3, cnt = Math.ceil(N / 9), an = Math.floor(m / 3) / cnt * 6.2832 + t * (.16 + R3 * .05), rad = 3.05 + R3 * .33, a = [.5, -.75, 1.35][R3], b = [.35, -.5, .1][R3], ox = Math.cos(an) * rad, oz = Math.sin(an) * rad, oy = -oz * Math.sin(a), z2 = oz * Math.cos(a), pulse = Math.pow(.5 + .5 * Math.sin(an * 2 - t * 2.2), 8);
          col(C, R3 === 1 ? RED : DRK, R3 === 1 ? HOT : SIL, .55); C.r += pulse * 1.2; C.g += pulse * .5; C.b += pulse * .45;
          put(q, ox * Math.cos(b) - oy * Math.sin(b), ox * Math.sin(b) + oy * Math.cos(b), z2, an, an, 0, .055 + pulse * .07, 0); q.sy = q.s; return; }
        var n = i - m - 1, f = (n + .5) / (N - Math.ceil(N / 3)), ph = Math.acos(clamp(1 - f) * 2 - 1), th = 2.399963 * n + t * .14, sx = Math.sin(ph) * Math.cos(th), sy = Math.cos(ph), sz = Math.sin(ph) * Math.sin(th), fire = Math.pow(.5 + .5 * Math.sin(t * 1.4 + U[k] * 6.283), 14), w = .5 + .5 * Math.sin(sy * 7 - t * 1.3), r = 2.2 + fire * .22 + w * .05;
        col(C, RED, HOT, w * .7); C.r = mix(C.r, 1.5, fire); C.g = mix(C.g, 1.1, fire); C.b = mix(C.b, 1, fire);
        put(q, sx * r, sy * r, sz * r, -Math.asin(sy), Math.atan2(sx, sz), 0, (small ? .2 : .115) + fire * .05, 0); q.sy = q.s; },
      function (i, t, q) { var d = dash[i], c = d[5]; if (c === 0) col(C, SIL, DRK, .45); else if (c === 1) col(C, WHT, SIL, .4); else if (c === 2) col(C, RED, HOT, .55 + .25 * Math.sin(t * 1.5 + d[1])); else if (c === 3) col(C, SIL, DRK, .55); else col(C, WHT, WHT, 0);
        put(q, d[0], d[1], d[2], 0, 0, 0, d[3], d[4]); },
      function (i, t, q) { var w = word[i], v = Math.exp(-Math.pow((w[4] * 9 - (t * 1.6) % 14 + 2), 2)); col(C, w[5] ? SIL : RED, w[5] ? WHT : HOT, .45 + v * .5);
        put(q, w[0], w[1], w[2] + v * .22, 0, 0, 0, wcell * .92 * w[3], 0); q.sy = q.s; }
    ];
    // group pose per stage: rotX, rotY, scale
    var pose = [[.1, 0, 1], [.16, -.42, .92], [.5, .7, .86], [.2, 0, .98], [.13, -.42, .98], [.06, 0, 1]];

    // supporting props
    var gt = glowTex(T);
    function glow(s) { var m = new T.Sprite(new T.SpriteMaterial({ map: gt, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); m.scale.setScalar(s); grp.add(m); return m; }
    var core = glow(7), gateGlow = glow(5);
    var ball = new T.Mesh(new T.IcosahedronGeometry(1.25, 2), new T.MeshBasicMaterial({ color: 0xff5a48, wireframe: true, transparent: true })); grp.add(ball);
    var gate = new T.Group(); [1.25, 1.55].forEach(function (r, j) { var m = new T.Mesh(new T.TorusGeometry(r, j ? .025 : .085, 16, 96), new T.MeshStandardMaterial({ color: j ? 0xffffff : 0xc4161c, metalness: .9, roughness: .2, emissive: 0xc4161c, emissiveIntensity: j ? .6 : .9 })); m.rotation.y = Math.PI / 2; gate.add(m); }); grp.add(gate);
    var scan = new T.Mesh(new T.PlaneGeometry(5, 5), new T.MeshBasicMaterial({ color: 0xff3030, transparent: true, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending })); scan.rotation.x = Math.PI / 2; grp.add(scan);
    var floor = new T.GridHelper(9, 18, 0x9c1a1e, 0x453b3d); floor.material.transparent = true; floor.position.y = -2.36; grp.add(floor);
    var tiles = ['ERP', 'CRM', 'Finance', 'HR', 'Sheets'].map(function (s, j) {
      var c = document.createElement('canvas'); c.width = 384; c.height = 224; var x = c.getContext('2d'); x.beginPath(); x.roundRect(6, 6, 372, 212, 34); x.fillStyle = 'rgba(28,23,25,.94)'; x.fill(); x.lineWidth = 5; x.strokeStyle = '#d8383c'; x.stroke();
      x.fillStyle = '#fff'; x.font = '600 74px Outfit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 192, 118);
      var tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
      var m = new T.Mesh(new T.PlaneGeometry(1.55, .9), new T.MeshBasicMaterial({ map: tx, transparent: true, side: T.DoubleSide, toneMapped: false, depthTest: false })); m.renderOrder = 5; grp.add(m);
      m.userData = { a: [[-2.3, 1.9, 2.6], [2.1, 2.2, 2.4], [2.5, -.7, 2.8], [-1.9, -1.8, 3], [-.1, .2, 3.6]][j], b: [-4.7, (j - 2) * 1.45, Math.sin(j * 2.1) * 1.3 + .3] }; return m;
    });

    var Q = sharp(R, function () { W = 0; }), W = 0, H = 0, mob = false, mx = 0, my = 0, cx = 0, cy = 0, dum = new T.Object3D(), e1 = new T.Euler(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), cc = new T.Color(), cur = -1, dpr = 0;
    function size() { var w = pin.clientWidth, h = canvas.clientHeight; if (w === W && h === H) return; W = w; H = h; mob = w < 821; R.setPixelRatio(Q.get()); R.setSize(w, h, false); cam.aspect = w / h; }
    function draw(S, t) {
      size();
      var k = Math.min(4, Math.floor(S)), f = S - k, tr = clamp((f - .28) / .5), n; if (S >= 5) { k = 4; tr = 1; }
      var w = [0, 0, 0, 0, 0, 0]; w[k] = 1 - ss(0, 1, tr); w[k + 1] = ss(0, 1, tr);
      for (n = 0; n < N; n++) {
        var dl = U[n * 8 + 4] * .45, u = ss(0, 1, clamp((tr - dl) / .55));
        if (u < 1) L[k](n, t, A); if (u > 0) L[k + 1](n, t, B); if (u <= 0) B = Object.assign(B, A); else if (u >= 1) Object.assign(A, B);
        var arc = Math.sin(u * Math.PI), sw = arc * 1.5, an = U[n * 8 + 1] * 6.283;
        dum.position.set(mix(A.x, B.x, u) + Math.cos(an) * sw, mix(A.y, B.y, u) + Math.sin(an) * sw, mix(A.z, B.z, u) + arc * (U[n * 8 + 2] * 3 - 1));
        q1.setFromEuler(e1.set(A.a, A.b, A.c)); if (u > 0 && u < 1) { q2.setFromEuler(e1.set(B.a, B.b, B.c)); q1.slerp(q2, u); }
        dum.quaternion.copy(q1); var s = mix(A.s, B.s, u) || 1e-5, sy = mix(A.sy, B.sy, u) || 1e-5; dum.scale.set(s, sy, s); dum.updateMatrix(); mesh.setMatrixAt(n, dum.matrix);
        mesh.setColorAt(n, cc.setRGB(mix(A.r, B.r, u), mix(A.g, B.g, u), mix(A.bl, B.bl, u)));
      }
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
      var u2 = ss(0, 1, tr), P = pose[k], Q = pose[k + 1]; cx += (mx - cx) * .06; cy += (my - cy) * .06;
      grp.rotation.set(mix(P[0], Q[0], u2) + cy * .12, mix(P[1], Q[1], u2) + cx * .22 + (w[2] * Math.sin(t * .25) * .5), 0);
      // framing: object right of the text on desktop, above it on mobile, centred for the wordmark
      var last = w[5], fit = mob ? Math.min(1, cam.aspect * 1.12) * (1 - w[1] * .14) : Math.min(1, cam.aspect / 1.64); grp.scale.setScalar(mix(P[2], Q[2], u2) * fit * mix(1, mob ? .86 : 1.02, last));
      cam.setViewOffset(W, H, mob || REDUCED ? 0 : -W * .175 * (1 - last), mob ? H * .15 : H * mix(-.03, .13, last), W, H);
      core.material.opacity = w[3] * .95; core.visible = w[3] > .01; core.scale.setScalar(6.6 + Math.sin(t * 2) * .35);
      ball.visible = core.visible; ball.material.opacity = w[3] * .5; ball.rotation.set(t * .2, t * .3, 0); ball.scale.setScalar(.6 + .4 * w[3]);
      gate.visible = gateGlow.visible = w[1] > .01; gate.scale.setScalar(Math.max(.001, w[1])); gateGlow.material.opacity = w[1] * .6; gate.rotation.x = t * .3;
      scan.visible = w[2] > .01; scan.position.y = Math.sin(t * .9) * 2.9; scan.material.opacity = w[2] * .11;
      floor.visible = w[4] > .01; floor.material.opacity = w[4] * .6;
      tiles.forEach(function (m, j) { var o = clamp(w[0] + w[1]), d = m.userData; m.visible = o > .01; m.material.opacity = o; var z = w[1] / (o || 1); m.position.set(mix(d.a[0], d.b[0], z), mix(d.a[1] + Math.sin(t * .7 + j) * .12, d.b[1], z), mix(d.a[2], d.b[2], z)); m.rotation.set(0, -grp.rotation.y * .7 + Math.sin(t * .4 + j * 2) * .14 * (1 - z), Math.sin(j * 3) * .1 * (1 - z)); });
      R.render(scene, cam);
      document.documentElement.classList.toggle('a3d-on', root.getBoundingClientRect().top < 100 && root.getBoundingClientRect().bottom > 0);
      if (REDUCED) return;
      steps.forEach(function (el, j) { var d = S - j, o = 1 - ss(.24, .42, Math.abs(d)); if (j === 0 && d < 0 || j === 5 && d > 0) o = 1; el.style.opacity = o; el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.transform = (mob || j === 5 ? 'translateX(-50%) ' : 'translateY(-50%) ') + 'translateY(' + (-d * 70).toFixed(1) + 'px)'; });
      var c = Math.round(S); if (c !== cur) { cur = c; nav.forEach(function (b, j) { j === c ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); }
    }
    function target() { var r = root.getBoundingClientRect(), d = r.height - innerHeight; return clamp(-r.top / d) * 5.3; }
    nav.forEach(function (b, j) { b.onclick = function () { var r = root.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * j / 5.3 + 2, behavior: 'smooth' }); }; });
    if (REDUCED) { addEventListener('scroll', function () { var b = root.getBoundingClientRect(); document.documentElement.classList.toggle('a3d-on', root.isConnected && b.top < 100 && b.bottom > 0); }, { passive: true }); draw(4, 1); addEventListener('resize', function () { if (root.isConnected) draw(4, 1); }); return; }
    var move = function (e) { if (e.pointerType === 'touch') return; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }; addEventListener('pointermove', move, { passive: true });
    var S = Math.min(5, target()), on = false, t0 = performance.now();
    function loop(now) { if (!on) return; if (!root.isConnected) { on = false; removeEventListener('pointermove', move); R.dispose(); R.forceContextLoss(); return; } var g = Math.min(5, target()); S += (g - S) * .12; if (Math.abs(g - S) < .0005) S = g; Q.tick(now); draw(S, (now - t0) / 1000); requestAnimationFrame(loop); }
    new IntersectionObserver(function (e) { var v = e[e.length - 1].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) { on = false; document.documentElement.classList.remove('a3d-on'); } if (!root.isConnected) { removeEventListener('pointermove', move); R.dispose(); R.forceContextLoss(); } }, { rootMargin: '150px' }).observe(root);
    draw(S, 0);
    root.__draw = function (s, t) { on = false; S = s; draw(s, t || 3); };
  }

  // ---------- hero blocks ----------
  function hero(T, sec) { // quiet data network: thin links, nodes and travelling pulses, kept clear of the headline
    var c = document.createElement('canvas'); c.className = 'a3d-hero'; c.setAttribute('aria-hidden', 'true'); sec.firstElementChild.appendChild(c);
    var R = new T.WebGLRenderer({ canvas: c, antialias: true, alpha: true }), scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 100), rnd = rng(21), small = innerWidth < 821, N = small ? 34 : 90; cam.position.z = 16;
    var grp = new T.Group(); scene.add(grp); var P = [];
    for (var i = 0; i < N; i++) { var side = i % 2 ? 1 : -1, r = Math.pow(rnd(), .7); P.push(new T.Vector3(side * (5 + r * 6.5), (rnd() - .5) * 8.5, (rnd() - .5) * 6)); }
    var links = []; P.forEach(function (p, i) { var d = P.map(function (q, j) { return [p.distanceToSquared(q), j]; }).sort(function (x, y) { return x[0] - y[0]; }); for (var k = 1; k <= 3; k++) if (d[k][0] < 9 && d[k][1] > i) links.push([i, d[k][1]]); });
    if (small) P.forEach(function (p) { var s = Math.sign(p.x); p.x = s * (1.32 + (Math.abs(p.x) - 5) * .1); p.z *= .3; });
    var lp = new Float32Array(links.length * 6); links.forEach(function (l, k) { lp.set([P[l[0]].x, P[l[0]].y, P[l[0]].z, P[l[1]].x, P[l[1]].y, P[l[1]].z], k * 6); });
    var lg = new T.BufferGeometry(); lg.setAttribute('position', new T.BufferAttribute(lp, 3)); grp.add(new T.LineSegments(lg, new T.LineBasicMaterial({ color: 0x8c9096, transparent: true, opacity: small ? .3 : .35 })));
    var ng = new T.BufferGeometry(); ng.setAttribute('position', new T.BufferAttribute(new Float32Array(P.length * 3).map(function (_, k) { return P[k / 3 | 0].getComponent(k % 3); }), 3));
    var dot = document.createElement('canvas'); dot.width = dot.height = 64; var dx = dot.getContext('2d'); dx.fillStyle = '#fff'; dx.beginPath(); dx.arc(32, 32, 22, 0, 6.3); dx.fill(); var dt = new T.CanvasTexture(dot);
    grp.add(new T.Points(ng, new T.PointsMaterial({ map: dt, color: 0x6b6f75, size: small ? .1 : .2, transparent: true, alphaTest: .3 })));
    var hubs = new T.Points(new T.BufferGeometry().setFromPoints(P.filter(function (_, i) { return i % 9 === 0; })), new T.PointsMaterial({ map: dt, color: 0xb3121a, size: small ? .15 : .34, transparent: true, alphaTest: .3 })); grp.add(hubs);
    (small ? [[-1.5, -3.6, 0, .4], [1.45, 3.1, 0, .34]] : [[-8.2, 2.2, -2, 1.3], [8.6, -2.4, -1, 1.6], [7.4, 3.3, -3, .9]]).forEach(function (w, j) { var m = new T.LineSegments(new T.EdgesGeometry(j === 1 ? new T.IcosahedronGeometry(w[3], 0) : new T.BoxGeometry(w[3], w[3], w[3])), new T.LineBasicMaterial({ color: j === 2 ? 0xb3121a : 0x7d8187, transparent: true, opacity: .55 })); m.position.set(w[0], w[1], w[2]); m.userData.s = .1 + j * .05; grp.add(m); });
    var NP = small ? 10 : 26, pp = new Float32Array(NP * 3), pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pp, 3));
    grp.add(new T.Points(pg, new T.PointsMaterial({ map: dt, color: 0xd11a22, size: small ? .09 : .16, transparent: true, alphaTest: .3 })));
    var pd = []; for (var q = 0; q < NP; q++) pd.push([Math.floor(rnd() * links.length), rnd(), .15 + rnd() * .25]);
    var W = 0, H = 0, mx = 0, my = 0, cx = 0, cy = 0, on = false;
    var move = function (e) { if (e.pointerType === 'touch') return; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }; if (!REDUCED) addEventListener('pointermove', move, { passive: true });
    function draw(t) {
      var w = c.clientWidth, h = c.clientHeight; if (w !== W || h !== H) { W = w; H = h; R.setPixelRatio(Math.min(devicePixelRatio || 1, 3)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      cx += (mx - cx) * .04; cy += (my - cy) * .04; var k = small ? 1 : Math.min(1, cam.aspect / 1.7); grp.scale.set(k, 1, 1);
      grp.rotation.set(cy * .06, small ? Math.sin(t * .2) * .05 : t * .015 + cx * .1, 0); grp.position.y = clamp(scrollY / (h || 1)) * 2.5;
      grp.children.forEach(function (m) { if (m.userData.s) { m.rotation.x = t * m.userData.s; m.rotation.y = t * m.userData.s * 1.3; } });
      pd.forEach(function (d, i) { var f = (d[1] + t * d[2]) % 1, l = links[d[0]], a = P[l[0]], b = P[l[1]]; pp[i * 3] = a.x + (b.x - a.x) * f; pp[i * 3 + 1] = a.y + (b.y - a.y) * f; pp[i * 3 + 2] = a.z + (b.z - a.z) * f; if (f + d[2] / 60 >= 1) d[0] = Math.floor(rnd() * links.length); });
      pg.attributes.position.needsUpdate = true; R.render(scene, cam);
    }
    if (REDUCED) { draw(2); addEventListener('resize', function () { if (c.isConnected) draw(2); }); return; }
    var t0 = performance.now(); function loop(n) { if (!on) return; draw((n - t0) / 1000); requestAnimationFrame(loop); }
    new IntersectionObserver(function (e) { var v = e[e.length - 1].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) on = false; if (!c.isConnected) { on = false; removeEventListener('pointermove', move); R.dispose(); R.forceContextLoss(); } }).observe(c);
  }

  // ---------- card tilt ----------
  function tilt(main) {
    if (REDUCED || !matchMedia('(hover:hover)').matches) return;
    [].forEach.call(main.querySelectorAll('section'), function (s) {
      var h = s.querySelector('h2'); if (!h || !/Our Core Solutions/i.test(h.textContent)) return;
      [].forEach.call(s.querySelectorAll('h3'), function (x) {
        var el = x.closest('[class*="rounded"]'); if (!el || el.dataset.a3d) return; el.dataset.a3d = 1;
        el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(), a = (e.clientX - r.left) / r.width - .5, b = (e.clientY - r.top) / r.height - .5; el.style.transition = 'transform .12s ease-out, box-shadow .3s'; el.style.transform = 'perspective(900px) rotateX(' + (-b * 9).toFixed(2) + 'deg) rotateY(' + (a * 11).toFixed(2) + 'deg) translateZ(10px)'; });
        el.addEventListener('pointerleave', function () { el.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1)'; el.style.transform = ''; });
      });
    });
  }

  // ---------- mount on the homepage, including in-app navigation ----------
  function build() {
    var root = document.createElement('section'); root.className = 'a3d' + (REDUCED ? ' still' : ''); root.setAttribute('aria-label', 'How ALGOR turns data into decisions');
    root.innerHTML = '<div class="a3d-pin"><canvas aria-hidden="true"></canvas>' + STEPS.map(function (s, i) { return '<div class="a3d-step' + (i === 5 ? ' last' : '') + '"><h2>' + s[1] + '</h2><p>' + s[2] + '</p>' + (i === 5 ? '<button type="button" class="a3d-cta">Book a Discovery Call</button>' : '') + '</div>'; }).join('') + '<nav class="a3d-nav" aria-label="Data journey steps">' + STEPS.map(function (s) { return '<button type="button" aria-label="' + s[0] + '"><span>' + s[0] + '</span></button>'; }).join('') + '</nav></div>';
    root.querySelector('.a3d-cta').onclick = function () { var b = [].filter.call(document.querySelectorAll('a,button'), function (x) { return !root.contains(x) && /Book a Discovery Call/i.test(x.textContent); })[0]; if (b) b.click(); };
    return root;
  }
  function webgl() { try { var c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true; } catch (e) { return false; } }
  var ok = webgl(), queued = false;
  function mount() {
    queued = false; if (!ok || ROUTE() !== '/' || document.querySelector('.a3d')) return;
    var h1 = document.querySelector('h1'), first = h1 && h1.closest('section'), second = first && first.nextElementSibling; if (!second || !first.firstElementChild) return;
    if (!document.getElementById('a3d-css')) { var st = document.createElement('style'); st.id = 'a3d-css'; st.textContent = CSS; document.head.appendChild(st); }
    var root = build(); second.after(root); tilt(first.parentNode);
    Promise.all([loadThree(), document.fonts ? document.fonts.load('600 74px Outfit').catch(function () { }) : 0]).then(function (r) { if (!root.isConnected) return; hero(r[0], first); story(r[0], root); }).catch(function (e) { console.error('ALGOR 3D:', e); root.remove(); });
  }
  function ask() { if (!queued) { queued = true; setTimeout(mount, 60); } }
  new MutationObserver(ask).observe(document.getElementById('root') || document.body, { childList: true, subtree: true }); ask();
})();
