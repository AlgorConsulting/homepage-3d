/* ALGOR "Data Reactor": a cinematic 3D activation band shown after the hero of every page.
   A circuit floor powers up, the pedestal lights, an energy beam fires and a holographic
   intelligence core assembles with live data panels, all driven by scroll.
   Loaded by algor-3d.js (same folder). */
(function () {
  'use strict';
  if (window.__algorReactor) return; window.__algorReactor = true;
  var BASE = (document.currentScript && document.currentScript.src || '/algor-3d/algor-reactor.js').replace(/[^/]*$/, '');
  var PREFIX = BASE.replace(/^https?:\/\/[^/]+/, '').replace(/\/algor-3d\/$/, '');
  function ROUTE() { var p = location.pathname; if (PREFIX && p.indexOf(PREFIX) === 0) p = p.slice(PREFIX.length); return p.replace(/\/+$/, '') || '/'; }
  // sharp on every screen: full device resolution, stepping down only if the phone cannot keep up
  function sharp(R, apply) {
    var max = Math.min(devicePixelRatio || 1, 3), q = max, last = 0, n = 0, sum = 0;
    return { get: function () { return q; }, tick: function (now) { var d = now - last; last = now; if (d > 250 || d <= 0) { n = sum = 0; return; } sum += d; if (++n < 40) return; var avg = sum / n; n = sum = 0; if (avg > 30 && q > 1.5) { q = Math.max(1.5, q - .5); apply(); } } };
  }
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // page -> [eyebrow, headline, sub, core shape, panels [title, value, chart], status lines]
  var PAGES = {
    '/': ['Decision Intelligence Core', 'One core. Every number your business runs on.', 'ERP, CRM, finance and operations data, connected, cleaned and turned into answers in seconds.', 'ico',
      [['Revenue', '$988.7M', 'line'], ['Margin', '30.1%', 'ring'], ['On-time', '94.1%', 'bars'], ['Forecast', '+12.4%', 'line'], ['Alerts', '3 live', 'pulse'], ['Data quality', '99.2%', 'ring']],
      ['Sources connected', 'Records cleaned', 'AI models online', 'Dashboards live']],
    '/solutions': ['Solutions Engine', 'Seven solutions. One intelligence core.', 'From data cleaning to AI copilots, every service plugs into the same governed data foundation.', 'ico',
      [['AI Copilots', 'Ask in English', 'pulse'], ['Data Cleaning', '99.2% valid', 'ring'], ['BI Dashboards', 'Tableau · Power BI', 'bars'], ['KPI Pipelines', 'Auto-refresh', 'line'], ['Real-time Alerts', '< 60 s', 'pulse'], ['Growth Analytics', '+18% YoY', 'line']],
      ['Pipelines automated', 'Data standardised', 'Copilot trained', 'Insights delivered']],
    '/industries': ['Industry Grid', 'Built for the way your sector runs.', 'Manufacturing, healthcare, retail, pharma, finance and education, each with its own KPIs and data model.', 'globe',
      [['Manufacturing', 'OEE 84%', 'bars'], ['Healthcare', 'TAT −22%', 'line'], ['Retail', 'Sell-through', 'bars'], ['Pharma', 'Batch yield', 'ring'], ['Finance', 'DSO 41 d', 'line'], ['Education', 'Retention', 'ring']],
      ['Sector model loaded', 'KPIs mapped', 'Benchmarks applied', 'Roadmap ready']],
    '/algor-academy': ['ALGOR Academy', 'Train the people who run on data.', '37 instructor-led courses across BI, data engineering, cloud platforms, data science and Generative AI.', 'knot',
      [['Tableau', 'Certified', 'bars'], ['Power BI', 'PL-300', 'ring'], ['SQL & Python', 'Foundations', 'line'], ['Databricks', 'Lakehouse', 'bars'], ['Snowflake', 'SnowPro', 'ring'], ['Generative AI', 'Copilots', 'pulse']],
      ['Skills assessed', 'Program composed', 'Labs provisioned', 'Teams certified']],
    '/hr-staffing': ['Talent Network', 'Analytics talent, on demand.', 'Dedicated analysts, engineers and AI specialists who plug into your team at a fraction of local cost.', 'dodeca',
      [['Data Analyst', 'Mid · Senior', 'bars'], ['BI Developer', 'Tableau · PBI', 'line'], ['Data Engineer', 'Cloud · ETL', 'bars'], ['ML Engineer', 'Models · MLOps', 'pulse'], ['Annual saving', 'up to 80%', 'ring'], ['Onboarding', '2 weeks', 'line']],
      ['Role defined', 'Specialist matched', 'Access secured', 'Team operating']],
    '/about': ['The ALGOR Method', 'Strategy, technology and execution in one team.', 'Founder-led consultants who understand the business problem before they touch the data.', 'octa',
      [['Strategy', 'Business first', 'line'], ['Technology', 'Modern stack', 'bars'], ['Execution', 'Weeks, not months', 'ring'], ['Academy', 'Upskilling', 'pulse'], ['Staffing', 'Dedicated talent', 'bars'], ['Trust', 'NDA · Secure', 'ring']],
      ['Problem understood', 'Data mapped', 'Solution built', 'Value proven']],
    '/resources': ['Insight Library', 'Practical playbooks for data-driven teams.', 'Guides, case studies and industry watch, written by the people who build the dashboards.', 'ico',
      [['Guides', 'By industry', 'bars'], ['Case studies', 'Real results', 'line'], ['Maturity model', '5 levels', 'ring'], ['Blog', 'Weekly', 'pulse'], ['Newsroom', 'Industry watch', 'line'], ['Demo', 'See it live', 'bars']],
      ['Topics indexed', 'Insights curated', 'Playbooks published', 'Teams informed']],
    '/contact': ['Discovery Channel', 'Thirty minutes to your first insight.', 'Tell us where your data lives and what decision keeps you up at night. We will show you the path.', 'octa',
      [['Discovery call', '30 min', 'pulse'], ['Data audit', 'Free', 'ring'], ['Roadmap', '8 weeks', 'line'], ['Sample dashboard', 'On your KPIs', 'bars'], ['ROI', '90 days', 'line'], ['Response', '< 24 h', 'ring']],
      ['Channel open', 'Context captured', 'Expert assigned', 'Call booked']],
    '/trust-centre': ['Trust Core', 'Your data stays yours. Always.', 'Encryption, least-privilege access and your own infrastructure where you need it.', 'cube',
      [['Encryption', 'AES-256 · TLS', 'ring'], ['Access', 'Least privilege', 'bars'], ['NDA', 'Before day one', 'pulse'], ['Residency', 'Your cloud', 'line'], ['Audit trail', 'Every action', 'bars'], ['Deletion', 'On exit', 'ring']],
      ['Perimeter sealed', 'Keys rotated', 'Access audited', 'Compliance verified']]
  };

  var VAR = { '/': [72, 'arc', 0, 3, 1.6, 0], '/solutions': [6, 'helix', .6, 3, 1.2, .4], '/industries': [72, 'wall', -.35, 2, 2.2, -.2], '/algor-academy': [8, 'helix', -.7, 4, 1.4, .6],
    '/hr-staffing': [6, 'arc', .9, 2, 1, -.3], '/about': [72, 'wall', .3, 3, 1.8, .2], '/resources': [8, 'arc', -1, 3, 1.3, .8], '/contact': [72, 'arc', .45, 2, 2, -.5], '/trust-centre': [4, 'wall', -.5, 4, 1.6, .3] };
  var CSS = '\
.arx{position:relative;height:230vh;background:#060607;color:#fff;font-family:"Plus Jakarta Sans",sans-serif;isolation:isolate}\
.arx-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;background:radial-gradient(70% 65% at 66% 58%,#2b0709 0,#100708 48%,#060607 100%)}\
.arx canvas{position:absolute;inset:0;width:100%;height:100%;display:block}\
.arx-txt{position:absolute;left:max(24px,calc(50vw - 610px));top:50%;transform:translateY(-50%);width:min(430px,34vw);z-index:2}\
.arx-eye{font:700 12px Outfit,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#ff5a52;display:flex;align-items:center;gap:10px}\
.arx-eye:before{content:"";width:26px;height:2px;background:#ff3a3a;box-shadow:0 0 12px #ff2a2a}\
.arx h2{font:700 clamp(32px,3.7vw,54px)/1.06 Outfit,sans-serif;letter-spacing:-.02em;margin:16px 0 16px;text-wrap:balance}\
.arx-sub{font-size:clamp(15px,1.15vw,18px);line-height:1.6;color:#c9c2c2;margin:0 0 26px}\
.arx-st{list-style:none;margin:0;padding:0;display:grid;gap:10px;font:500 14px "Plus Jakarta Sans",sans-serif}\
.arx-st li{display:flex;align-items:center;gap:12px;color:#6f6868;transition:color .4s}\
.arx-st li i{width:18px;height:18px;border-radius:50%;border:1.5px solid #4a4142;position:relative;flex:none;transition:all .4s}\
.arx-st li.on{color:#fff}.arx-st li.on i{border-color:#ff3a3a;background:#ff3a3a;box-shadow:0 0 14px #ff2a2a}\
.arx-st li.on i:after{content:"";position:absolute;left:5px;top:2px;width:4px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}\
.arx-meter{position:absolute;right:max(24px,calc(50vw - 610px));top:13vh;z-index:2;font:600 12px Outfit,sans-serif;letter-spacing:.2em;color:#9a8f8f;text-align:right}\
.arx-meter b{display:block;font:700 34px Outfit,sans-serif;letter-spacing:0;color:#fff;text-shadow:0 0 18px rgba(255,40,40,.6)}\
.arx-scan{position:absolute;inset:0;pointer-events:none;z-index:1;background:repeating-linear-gradient(0deg,rgba(255,255,255,.018) 0 1px,transparent 1px 3px);mix-blend-mode:overlay}\
html.arx-on header{background:#fff!important}@media(max-width:1023px){#root{overflow-x:clip}}@media(max-width:820px){.arx{height:190vh}.arx h2{font-size:clamp(25px,7.4vw,32px);margin:10px 0 14px}.arx-txt{left:50%;top:auto;bottom:calc(88px + env(safe-area-inset-bottom));transform:translateX(-50%);width:88vw;text-align:center}.arx-eye{justify-content:center}.arx-sub{display:none}\
.arx-st{grid-template-columns:1fr 1fr;font-size:12.5px;text-align:left}.arx-meter{top:80px;right:20px;font-size:10px}.arx-meter b{font-size:24px}}\
@media(min-width:821px) and (max-height:520px){.arx h2,.a3d-step h2{font-size:26px;margin:8px 0}.arx-sub{font-size:13px;line-height:1.45;margin:0 0 10px}.arx-st{grid-template-columns:1fr 1fr;gap:6px;font-size:12px}.arx-txt{top:57%}.arx-meter{display:none}}\
.arx.still{height:auto}.arx.still .arx-pin{height:100vh}';

  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ss(a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }
  function rng(s) { return function () { s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function loadThree() {
    return window.__a3dThree || (window.__a3dThree = new Promise(function (ok, no) {
      if (window.THREE) return ok(window.THREE);
      var s = document.createElement('script'); s.src = BASE + 'three.min.js'; s.onload = function () { ok(window.THREE); }; s.onerror = no; document.head.appendChild(s);
    }));
  }

  // ---------- textures ----------
  function circuitTex(T, seed) { // glowing traces wrapped round the pedestal
    var c = document.createElement('canvas'); c.width = 1024; c.height = 384; var x = c.getContext('2d'), r = rng(seed);
    x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 384); x.strokeStyle = '#fff'; x.fillStyle = '#fff'; x.lineCap = 'round'; x.lineJoin = 'round';
    for (var i = 0; i < 46; i++) {
      var px = Math.floor(r() * 64) * 16, py = Math.floor(r() * 22 + 1) * 16, n = 2 + Math.floor(r() * 5); x.lineWidth = r() < .3 ? 5 : 2.5; x.beginPath(); x.moveTo(px, py);
      for (var k = 0; k < n; k++) { if (k % 2) py = Math.max(16, Math.min(368, py + (r() < .5 ? -1 : 1) * Math.floor(1 + r() * 5) * 16)); else px += (r() < .5 ? -1 : 1) * Math.floor(1 + r() * 6) * 16; x.lineTo(px, py); }
      x.stroke(); x.beginPath(); x.arc(px, py, x.lineWidth * 1.8, 0, 6.3); x.fill();
    }
    x.fillRect(0, 10, 1024, 4); x.fillRect(0, 370, 1024, 4);
    var t = new T.CanvasTexture(c); t.wrapS = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function glowTex(T) {
    var c = document.createElement('canvas'); c.width = c.height = 128; var x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,140,120,.75)'); g.addColorStop(.45, 'rgba(230,30,30,.22)'); g.addColorStop(1, 'rgba(200,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
  }
  function dialTex(T) { // horizontal holographic dial around the beam
    var c = document.createElement('canvas'); c.width = c.height = 1024; var x = c.getContext('2d'); x.translate(512, 512); x.strokeStyle = '#ff6a5a'; x.fillStyle = '#ff6a5a';
    [[480, 3], [440, 1.5], [300, 2], [262, 1]].forEach(function (a) { x.lineWidth = a[1]; x.beginPath(); x.arc(0, 0, a[0], 0, 6.2832); x.stroke(); });
    for (var i = 0; i < 180; i++) { var an = i / 180 * 6.2832, l = i % 15 ? 14 : 34; x.lineWidth = i % 15 ? 2 : 4; x.beginPath(); x.moveTo(Math.cos(an) * 440, Math.sin(an) * 440); x.lineTo(Math.cos(an) * (440 - l), Math.sin(an) * (440 - l)); x.stroke(); }
    x.lineWidth = 16; [[.2, 1.1], [2.3, 3.4], [4.1, 5.6]].forEach(function (s) { x.beginPath(); x.arc(0, 0, 360, s[0], s[1]); x.stroke(); });
    x.font = '600 26px Outfit,sans-serif'; x.textAlign = 'center'; ['DATA', 'CLEAN', 'MODEL', 'INSIGHT'].forEach(function (s, i) { x.save(); x.rotate(i * 1.5708 + .55); x.fillText(s, 0, -400); x.restore(); });
    var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  }
  function panelTex(T, p, i, solid) { // holographic data card
    var c = document.createElement('canvas'); c.width = 560; c.height = 340; var x = c.getContext('2d'), r = rng(i * 31 + 5);
    var g = x.createLinearGradient(0, 0, 0, 340); g.addColorStop(0, 'rgba(120,10,14,.55)'); g.addColorStop(1, 'rgba(40,4,6,.35)'); if (solid) { x.fillStyle = 'rgba(24,6,8,.93)'; x.beginPath(); x.roundRect(8, 8, 544, 324, 18); x.fill(); } x.fillStyle = g; x.beginPath(); x.roundRect(8, 8, 544, 324, 18); x.fill();
    x.strokeStyle = 'rgba(255,110,100,.9)'; x.lineWidth = 2; x.stroke();
    x.lineWidth = 6; x.strokeStyle = '#ff7466'; [[8, 8, 1, 1], [552, 8, -1, 1], [8, 332, 1, -1], [552, 332, -1, -1]].forEach(function (k) { x.beginPath(); x.moveTo(k[0], k[1] + k[3] * 40); x.lineTo(k[0], k[1]); x.lineTo(k[0] + k[2] * 40, k[1]); x.stroke(); });
    x.fillStyle = '#ffb3aa'; x.font = '600 ' + (solid ? 32 : 22) + 'px Outfit,sans-serif'; x.fillText(('0' + (i + 1)).slice(-2) + '  ·  ' + p[0].toUpperCase(), 36, 58);
    x.fillStyle = '#fff'; x.font = '700 52px Outfit,sans-serif'; x.fillText(p[1], 36, 124);
    x.strokeStyle = '#ff5a4e'; x.fillStyle = 'rgba(255,90,78,.85)'; x.lineWidth = 4;
    if (p[2] === 'bars') for (var b = 0; b < 12; b++) { var h = 30 + r() * 120 * (b / 14 + .4); x.fillRect(36 + b * 40, 300 - h, 26, h); }
    else if (p[2] === 'line') { x.beginPath(); for (var k = 0; k <= 24; k++) { var yy = 270 - k * 4 - Math.sin(k * .8 + i) * 22 - r() * 14; k ? x.lineTo(36 + k * 20, yy) : x.moveTo(36, yy); } x.stroke(); x.lineTo(516, 300); x.lineTo(36, 300); x.globalAlpha = .2; x.fill(); x.globalAlpha = 1; }
    else if (p[2] === 'ring') { x.lineWidth = 18; x.strokeStyle = 'rgba(255,255,255,.15)'; x.beginPath(); x.arc(280, 232, 70, 0, 6.3); x.stroke(); x.strokeStyle = '#ff4a3e'; x.beginPath(); x.arc(280, 232, 70, -1.57, -1.57 + 6.28 * (.55 + r() * .4)); x.stroke(); }
    else { x.beginPath(); for (var k2 = 0; k2 <= 48; k2++) { var y2 = 232 + (k2 % 12 === 6 ? -70 : k2 % 12 === 7 ? 50 : 0) + Math.sin(k2) * 4; k2 ? x.lineTo(36 + k2 * 10, y2) : x.moveTo(36, y2); } x.stroke(); }
    var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function envMap(T, R) {
    var s = new T.Scene(), pm = new T.PMREMGenerator(R); s.background = new T.Color(0x050505);
    function box(c, k, x, y, z, w, h) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
    box(0xffffff, 4, 0, 9, 3, 10, 4); box(0xff2020, 8, 8, 1, -4, 3, 10); box(0xff3020, 5, -8, 0, 4, 3, 8); box(0xffffff, 2, -6, 4, 7, 3, 3);
    var t = pm.fromScene(s, .04).texture; pm.dispose(); return t;
  }

  // ---------- the scene ----------
  function reactor(T, root, cfg, vr) {
    vr = vr || VAR['/']; var SIDES = vr[0];
    var pin = root.firstChild, canvas = pin.querySelector('canvas'), lis = [].slice.call(pin.querySelectorAll('.arx-st li')), meter = pin.querySelector('.arx-meter b');
    var R = new T.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' }); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.1; R.setClearColor(0x000000, 0);
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 200), env = envMap(T, R); scene.environment = env; scene.fog = new T.Fog(0x070405, 16, 34);
    var key = new T.DirectionalLight(0xffffff, .9); key.position.set(-5, 8, 6); scene.add(key);
    var redL = new T.PointLight(0xff2a2a, 0, 14, 1.6); redL.position.set(0, 1.4, 0); scene.add(redL);
    var gt = glowTex(T), U = { t: { value: 0 }, on: { value: 0 }, cell: { value: vr[4] } }, small = innerWidth < 821;

    // circuit floor: grid seams, traces and energy pulses radiating from the pedestal
    var floor = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U,
      vertexShader: 'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform float t,on,cell;varying vec2 vP;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}' +
        'void main(){vec2 p=vP;float r=length(p);vec2 g=abs(fract(p/cell)-.5);float seam=smoothstep(.485,.5,max(g.x,g.y));vec2 c=floor(p/cell);' +
        'vec2 f=abs(fract(p/.4)-.5);float fine=smoothstep(.47,.5,max(f.x,f.y))*.25;float tr=0.;float hc=h(c);' +
        'if(hc>.55){vec2 q=fract(p/cell)-.5;tr=hc>.78?smoothstep(.03,0.,abs(q.y-(hc-.8)*2.)):smoothstep(.03,0.,abs(q.x+(hc-.6)*2.));}' +
        'float wave=fract(r*.09-t*.28);float pulse=smoothstep(.0,.05,wave)*smoothstep(.12,.05,wave);float flow=tr*(.35+.65*smoothstep(.6,1.,sin(r*1.4-t*3.+hc*6.)));' +
        'float fade=exp(-r*.11);float lit=on*fade;vec3 base=vec3(.035,.03,.032)*(1.-seam*.6);' +
        'vec3 col=base+vec3(1.,.12,.1)*(seam*(.06+.9*pulse)*lit+flow*1.6*lit+fine*.15*lit)+vec3(1.,.5,.45)*flow*lit*.25;' +
        'float halo=exp(-r*r*.12)*on;col+=vec3(.9,.06,.05)*halo*.55;gl_FragColor=vec4(col,smoothstep(29.,12.,r));}' }));
    floor.rotation.x = -Math.PI / 2; scene.add(floor);

    // pedestal: square plinth with light strips, circuit-etched cylinder, emitter ring
    var dark = new T.MeshStandardMaterial({ color: 0x141416, metalness: .85, roughness: .32, envMapIntensity: 1.1 });
    var ped = new T.Group(); scene.add(ped);
    var slab = new T.Mesh(new T.BoxGeometry(4.4, .32, 4.4), dark); slab.position.y = .16; ped.add(slab);
    var slab2 = new T.Mesh(new T.BoxGeometry(3.5, .2, 3.5), dark); slab2.position.y = .42; ped.add(slab2);
    var strip = new T.MeshBasicMaterial({ color: 0xff2a2a, toneMapped: false }), strips = [];
    [[0, 2.21, 4.1, .05], [0, -2.21, 4.1, .05], [2.21, 0, .05, 4.1], [-2.21, 0, .05, 4.1]].forEach(function (s) { var m = new T.Mesh(new T.BoxGeometry(s[2], .06, s[3]), strip); m.position.set(s[0], .3, s[1]); ped.add(m); strips.push(m); });
    var ctex = circuitTex(T, 9), body = new T.Mesh(new T.CylinderGeometry(1.15, 1.2, 2.1, SIDES, 1, false), new T.MeshStandardMaterial({ color: 0x0f1012, metalness: .9, roughness: .3, emissive: 0xff2420, emissiveMap: ctex, emissiveIntensity: 0 }));
    body.position.y = 1.57; ped.add(body);
    var bands = [.55, 2.6].map(function (y) { var m = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, .16, SIDES), dark); m.position.y = y; ped.add(m); return m; });
    var lip = new T.Mesh(new T.TorusGeometry(1.08, .06, 16, SIDES > 12 ? 96 : SIDES), strip); lip.rotation.x = Math.PI / 2; lip.position.y = 2.7; ped.add(lip);
    var disc = new T.Mesh(new T.CircleGeometry(1.02, SIDES > 12 ? 64 : SIDES), new T.MeshBasicMaterial({ color: 0xffd0c8, toneMapped: false, transparent: true })); disc.rotation.x = -Math.PI / 2; disc.position.y = 2.69; ped.add(disc); if (SIDES <= 12) { lip.rotation.z = Math.PI / SIDES; disc.rotation.z = Math.PI / SIDES; }

    // energy beam: soft outer column, hot inner core and rising streaks
    var beamMat = function (w) { return new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { t: U.t, on: U.on, w: { value: w } },
      vertexShader: 'varying vec2 vU;varying vec3 vN;varying vec3 vV;void main(){vU=uv;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float t,on,w;varying vec2 vU;varying vec3 vN;varying vec3 vV;void main(){float e=pow(abs(dot(vN,vV)),w);float y=vU.y;float streak=.6+.4*sin(vU.x*80.+t*2.)*sin(y*14.-t*9.);' +
        'float a=e*pow(1.-y,1.25)*on*streak*smoothstep(0.,.04,y);gl_FragColor=vec4(mix(vec3(1.,.16,.1),vec3(1.,.8,.75),e*e)*a*1.15,a);}' }); };
    var beam = new T.Mesh(new T.CylinderGeometry(.8, 1, 11, 64, 1, true), beamMat(1.6)); beam.position.y = 2.7 + 5.5; scene.add(beam);
    var core2 = new T.Mesh(new T.CylinderGeometry(.18, .26, 11, 32, 1, true), beamMat(.5)); core2.position.y = beam.position.y; scene.add(core2);
    var NS = small ? 70 : 160, sp = new Float32Array(NS * 3), sd = [], r0 = rng(3);
    for (var i = 0; i < NS; i++) { sd.push([r0() * 6.283, .2 + r0() * .9, r0(), .6 + r0() * 1.4]); }
    var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3));
    var sparks = new T.Points(sg, new T.PointsMaterial({ map: gt, size: .22, color: 0xff8070, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })); scene.add(sparks);
    var flare = new T.Sprite(new T.SpriteMaterial({ map: gt, color: 0xffffff, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); flare.position.y = 2.75; scene.add(flare);

    // holographic core (shape per page) with orbit rings and node cloud
    var holo = new T.Group(); holo.position.y = 6.3; scene.add(holo);
    var shape = { ico: new T.IcosahedronGeometry(1.25, 1), globe: new T.SphereGeometry(1.3, 18, 12), knot: new T.TorusKnotGeometry(.85, .26, 120, 10, 2, 3), dodeca: new T.DodecahedronGeometry(1.3, 0), octa: new T.OctahedronGeometry(1.45, 0), cube: new T.BoxGeometry(1.7, 1.7, 1.7, 2, 2, 2) }[cfg[3]] || new T.IcosahedronGeometry(1.25, 1);
    var wire = new T.LineSegments(new T.EdgesGeometry(shape, 1), new T.LineBasicMaterial({ color: 0xff6a5a, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); holo.add(wire);
    var shell = new T.Mesh(shape, new T.MeshPhysicalMaterial({ color: 0x2a0204, metalness: .2, roughness: .15, transmission: 0, transparent: true, opacity: .35, emissive: 0xff1a1a, emissiveIntensity: .25, side: T.DoubleSide, depthWrite: false })); shell.scale.setScalar(.985); holo.add(shell);
    var nodePos = shape.attributes.position, ng = new T.BufferGeometry(); ng.setAttribute('position', nodePos.clone());
    var nodes = new T.Points(ng, new T.PointsMaterial({ map: gt, size: .3, color: 0xffb0a0, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })); holo.add(nodes);
    var orb = new T.Sprite(new T.SpriteMaterial({ map: gt, color: 0xff5040, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); holo.add(orb);
    var rings = [[2.1, .9, .2], [2.45, -.6, .9], [2.8, 1.45, -.4], [3.15, .2, 1.3]].slice(0, vr[3]).map(function (q, j) {
      var m = new T.Mesh(new T.TorusGeometry(q[0], j === 1 ? .035 : .018, 8, 160), new T.MeshBasicMaterial({ color: j === 1 ? 0xff3a3a : 0xffc0b8, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }));
      var g = new T.Group(); g.rotation.set(q[1], q[2], 0); g.add(m);
      var bead = new T.Sprite(new T.SpriteMaterial({ map: gt, color: 0xffffff, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); bead.scale.setScalar(.5); g.add(bead); g.userData = { m: m, bead: bead, r: q[0] };
      holo.add(g); return g;
    });
    var dial = new T.Mesh(new T.PlaneGeometry(7.4, 7.4), new T.MeshBasicMaterial({ map: dialTex(T), transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false })); dial.rotation.x = -Math.PI / 2; dial.position.y = 4.1; scene.add(dial);

    // floating data panels, wired to the core
    var panels = cfg[4].map(function (p, j) {
      var n = cfg[4].length, an = (j / n) * Math.PI * 2 + .35, rad = small ? 4.1 : 5.2, y = 5.2 + (j % 2 ? 1.5 : -.2) + (j % 3) * .25;
      var m = new T.Mesh(new T.PlaneGeometry(2.9, 1.76), new T.MeshBasicMaterial({ map: panelTex(T, p, j, small), transparent: true, blending: small ? T.NormalBlending : T.AdditiveBlending, depthWrite: false, depthTest: !small, fog: !small, side: T.DoubleSide, toneMapped: false }));
      m.userData = { an: an, rad: rad, y: y, j: j }; scene.add(m);
      var lg = new T.BufferGeometry(); lg.setAttribute('position', new T.BufferAttribute(new Float32Array(6), 3));
      var line = new T.Line(lg, new T.LineBasicMaterial({ color: 0xff5a4e, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); scene.add(line); m.userData.line = line;
      return m;
    });

    var Q = sharp(R, function () { W = 0; }), W = 0, H = 0, mob = false, mx = 0, my = 0, cx = 0, cy = 0, lastLit = -1, fitD = 24, fitY = .15;
    function size() { var w = pin.clientWidth, h = pin.clientHeight; if (w === W && h === H) return; W = w; H = h; mob = w < 821; R.setPixelRatio(Q.get()); R.setSize(w, h, false); cam.aspect = w / h; if (mob) { var tt = pin.querySelector('.arx-txt').getBoundingClientRect().top - pin.getBoundingClientRect().top; fitD = Math.max(24, 9.2 * h / (Math.max(160, tt - 66) * .65)); fitY = .5 - (66 + tt) / 2 / h + .045; scene.fog.near = fitD - 6; scene.fog.far = fitD + 14; } }
    function draw(P, t) {
      size(); U.t.value = t;
      var aFloor = ss(.02, .2, P), aPed = ss(.14, .3, P), aBeam = ss(.28, .42, P), aCore = ss(.4, .58, P), aRing = ss(.5, .68, P), aPan = ss(.6, .86, P);
      U.on.value = aFloor; var flick = aPed > 0 && aPed < 1 ? (Math.sin(t * 60) > 0 ? 1 : .35) : 1;
      strip.color.setRGB(1 * aPed * flick + .06, .1 * aPed, .08 * aPed); body.material.emissiveIntensity = aPed * (1.6 + .5 * Math.sin(t * 2.2)) * flick; ctex.offset.x = t * .015;
      disc.material.opacity = aPed; disc.material.color.setRGB(1, .6 + .3 * aBeam, .55 + .3 * aBeam);
      redL.intensity = aPed * 18 + aBeam * 30; flare.scale.setScalar(.01 + aBeam * (5.2 + Math.sin(t * 8) * .3)); flare.material.opacity = aBeam;
      beam.material.uniforms.on.value = aBeam; core2.material.uniforms.on.value = aBeam; beam.scale.set(1, Math.max(.001, aBeam), 1); core2.scale.copy(beam.scale);
      beam.position.y = core2.position.y = 2.7 + 5.5 * aBeam;
      for (var i = 0; i < NS; i++) { var d = sd[i], k = (d[2] + t * .09 * d[3]) % 1, rr = d[1] * (1 - k * .5); sp[i * 3] = Math.cos(d[0] + t * .6) * rr; sp[i * 3 + 1] = 2.8 + k * 9 * aBeam; sp[i * 3 + 2] = Math.sin(d[0] + t * .6) * rr; }
      sg.attributes.position.needsUpdate = true; sparks.material.opacity = aBeam * .9;
      var cs = .001 + aCore; holo.scale.setScalar(cs * (1 + Math.sin(t * 1.3) * .02)); holo.rotation.y = t * .25; holo.position.y = 6.3 + Math.sin(t * .9) * .12;
      wire.material.opacity = aCore; shell.material.opacity = aCore * .4; nodes.material.opacity = aCore; orb.material.opacity = aCore * .9; orb.scale.setScalar(2.8 + Math.sin(t * 3) * .25);
      rings.forEach(function (g, j) { var u = g.userData, a = ss(.5 + j * .05, .66 + j * .05, P); u.m.material.opacity = a * (j === 1 ? .9 : .55); g.scale.setScalar(.4 + .6 * a); u.m.rotation.z = t * (.3 + j * .15) * (j % 2 ? -1 : 1); var an = t * (1 + j * .4); u.bead.position.set(Math.cos(an) * u.r, Math.sin(an) * u.r, 0); u.bead.material.opacity = a; });
      dial.material.opacity = aRing * .7; dial.rotation.z = -t * .12; dial.scale.setScalar(.6 + .4 * aRing);
      panels.forEach(function (m) { var u = m.userData, a = ss(.6 + u.j * .035, .74 + u.j * .035, P), an = u.an + t * .05, rad = u.rad * (.55 + .45 * a);
        var n = panels.length; if (vr[1] === 'helix') { an = u.j / n * Math.PI * 2.4 + t * .08; m.position.set(Math.cos(an) * rad, 3.6 + u.j / n * 4.6 + Math.sin(t * .8 + u.j) * .1, Math.sin(an) * rad); }
        else if (vr[1] === 'wall') { var col = u.j % 3, row = Math.floor(u.j / 3), wa = -.62 + col * .62 + Math.sin(t * .1) * .05, wr = rad * 1.15 * (.6 + .4 * a), base = Math.atan2(cam.position.x, cam.position.z) + Math.PI; m.position.set(Math.sin(base + wa) * wr, 4.4 + row * 2.1 + Math.sin(t * .8 + u.j) * .08, Math.cos(base + wa) * wr); }
        else m.position.set(Math.cos(an) * rad, u.y + Math.sin(t * .8 + u.j) * .1, Math.sin(an) * rad); m.lookAt(cam.position.x, m.position.y, cam.position.z);
        var fl = a > 0 && a < 1 ? (Math.sin(t * 50 + u.j) > -.2 ? 1 : .2) : 1; m.material.opacity = a * fl * (.9 + .1 * Math.sin(t * 3 + u.j)); m.scale.set(1, .2 + .8 * ss(0, .6, a), 1);
        if (small) { // carousel in camera space; arc slides, helix climbs, wall shows pairs
          var ca = Math.atan2(cam.position.x, cam.position.z), pair = vr[1] === 'wall', cnt = pair ? n / 2 : n, me = pair ? Math.floor(u.j / 2) : u.j, o = me - (t * .32) % cnt; o -= Math.round(o / cnt) * cnt; var hold = Math.sign(o) * ss(.34, .66, Math.abs(o) % 1) + (o < 0 ? Math.ceil(o) : Math.floor(o));
          var sx = pair ? (u.j % 2 ? 1.52 : -1.52) + hold * 7 : hold * (vr[1] === 'helix' ? 2.2 : 5), sy = 4.2 + (vr[1] === 'helix' ? -hold * 2.4 : 0), sc = pair ? 1 : 1.22;
          m.position.set(Math.cos(ca) * sx + Math.sin(ca) * 2.6, sy, -Math.sin(ca) * sx + Math.cos(ca) * 2.6); m.rotation.set(0, ca, 0); m.scale.multiplyScalar(sc); m.renderOrder = 20; m.material.opacity = a * (1 - ss(.15, .8, Math.abs(hold))); }
        var nd = m.position.clone().project(cam), safe = mob ? 1 : ss(-.42, -.12, nd.x); m.material.opacity *= safe;
        var pa = u.line.geometry.attributes.position.array; pa[0] = holo.position.x; pa[1] = holo.position.y; pa[2] = 0; pa[3] = m.position.x * .93; pa[4] = m.position.y - .5; pa[5] = m.position.z * .93; u.line.geometry.attributes.position.needsUpdate = true; u.line.material.opacity = small ? 0 : a * .45 * safe; });
      // camera: slow orbit, rises with activation, follows the pointer
      cx += (mx - cx) * .05; cy += (my - cy) * .05;
      var orbit = -.5 + vr[2] + P * .7 + t * .02 + cx * .18, dist = mob ? fitD : 21, hgt = 2.4 + vr[5] + P * 1.6 - cy * .6;
      cam.position.set(Math.sin(orbit) * dist, hgt + 2, Math.cos(orbit) * dist); cam.lookAt(0, 3.5 + aCore * 1.1, 0);
      cam.setViewOffset(W, H, mob || REDUCED ? 0 : -W * .19, mob ? H * fitY : 0, W, H);
      R.render(scene, cam);
      var lit = Math.floor(clamp((P - .2) / .62) * 4.001); if (lit !== lastLit) { lastLit = lit; lis.forEach(function (li, j) { li.classList.toggle('on', j < lit); }); }
      document.documentElement.classList.toggle('arx-on', root.getBoundingClientRect().top < 100 && root.getBoundingClientRect().bottom > 0);
      meter.textContent = Math.round(ss(0, .9, P) * 100) + '%';
    }
    function target() { var r = root.getBoundingClientRect(), d = r.height - innerHeight; return d > 0 ? clamp(-r.top / d * 1.12 + .02) : 1; }
    var move = function (e) { if (e.pointerType === 'touch') return; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; };
    if (REDUCED) { draw(1, 2); addEventListener('resize', function () { if (root.isConnected) draw(1, 2); }); return; }
    addEventListener('pointermove', move, { passive: true });
    var S = target(), on = false, t0 = performance.now();
    function kill() { on = false; removeEventListener('pointermove', move); R.dispose(); R.forceContextLoss(); }
    function loop(now) { if (!on) return; if (!root.isConnected) return kill(); var g = target(); S += (g - S) * .08; Q.tick(now); draw(S, (now - t0) / 1000); requestAnimationFrame(loop); }
    new IntersectionObserver(function (e) { var v = e[e.length - 1].isIntersecting; if (!root.isConnected) return kill(); if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) { on = false; document.documentElement.classList.remove('arx-on'); } }, { rootMargin: '120px' }).observe(root);
    draw(S, 0); root.__draw = function (p, t) { on = false; draw(p, t || 4); };
  }

  // ---------- mount after the hero on each page ----------
  function key() { var p = ROUTE(); return PAGES[p] ? p : null; }
  function build(cfg) {
    var root = document.createElement('section'); root.className = 'arx' + (REDUCED ? ' still' : ''); root.setAttribute('aria-label', cfg[0]);
    root.innerHTML = '<div class="arx-pin"><canvas aria-hidden="true"></canvas><div class="arx-scan"></div><div class="arx-txt"><div class="arx-eye">' + cfg[0] + '</div><h2>' + cfg[1] + '</h2><p class="arx-sub">' + cfg[2] + '</p><ul class="arx-st">' +
      cfg[5].map(function (s) { return '<li><i></i>' + s + '</li>'; }).join('') + '</ul></div><div class="arx-meter" aria-hidden="true">SYSTEM ONLINE<b>0%</b></div></div>';
    return root;
  }
  function webgl() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } }
  var ok = webgl(), queued = false, shownFor = null;
  function mount() {
    queued = false; if (!ok) return; var k = key(), cur = document.querySelector('.arx');
    if (cur && cur.dataset.page !== k) { cur.remove(); cur = null; }
    if (!k || cur) return;
    var h1 = document.querySelector('main h1, h1'); if (!h1) return; var hero = h1.closest('section'); if (!hero || !hero.parentNode) return;
    var anchor = hero; if (k === '/') { anchor = document.querySelector('.a3d'); if (!anchor) return; }
    if (!document.getElementById('arx-css')) { var st = document.createElement('style'); st.id = 'arx-css'; st.textContent = CSS; document.head.appendChild(st); }
    var cfg = PAGES[k], root = build(cfg); root.dataset.page = k; anchor.after(root);
    Promise.all([loadThree(), document.fonts ? document.fonts.load('700 52px Outfit').catch(function () { }) : 0]).then(function (r) { if (root.isConnected) reactor(r[0], root, cfg, VAR[k]); }).catch(function (e) { console.error('ALGOR reactor:', e); ok = false; root.remove(); });
  }
  function ask() { if (!queued) { queued = true; setTimeout(mount, 120); } }
  new MutationObserver(ask).observe(document.getElementById('root') || document.body, { childList: true, subtree: true }); ask();
})();
