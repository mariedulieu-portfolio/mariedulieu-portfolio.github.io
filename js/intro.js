/* ==========================================================
   INTRO — image "JO-HomePage" (logos tracés dans la neige, vue du dessus)
   + skieurs vus du dessus qui laissent leurs traces sur et autour des logos.
   Tout est dessiné en Canvas 2D, dans le repère de l'image (1920 x 1080).
   ========================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var intro = document.getElementById('intro');
  if (!intro || root.classList.contains('no-intro')) return;

  var W = 1920, H = 1080;
  var SC = 0.5; // taille des skieurs (1 = grands)
  var stage = document.getElementById('introStage');
  var cv = document.getElementById('introCanvas');
  var ctx = cv.getContext('2d');
  var btn = document.getElementById('introEnter');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Calques de traces (persistants) : résolution x1.5 de l'image ---- */
  var TS = 1.5;
  var trail = document.createElement('canvas');
  trail.width = W * TS; trail.height = H * TS;
  var tctx = trail.getContext('2d');
  tctx.scale(TS, TS);

  /* ---- Mise en page : l'image est "cover" (paysage) ou "largeur" (portrait) ---- */
  var k = 1; // pixels canvas par pixel image
  function layout() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var portrait = vw / vh < 0.9;
    var s = portrait ? vw / W : Math.max(vw / W, vh / H);
    var w = W * s, h = H * s;
    stage.style.left = (vw - w) / 2 + 'px';
    stage.style.top = (vh - h) / 2 + 'px';
    stage.style.width = w + 'px';
    stage.style.height = h + 'px';
    intro.classList.toggle('intro-portrait', portrait);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var pw = Math.min(w * dpr, 2400);
    cv.width = Math.round(pw);
    cv.height = Math.round(pw * H / W);
    k = cv.width / W;
  }
  layout();
  window.addEventListener('resize', layout);

  /* ---- Trajectoires (coordonnées image) : slalom sur/autour des logos ---- */
  var PATHS = [
    // 1. slalom à travers le logo Paralympique (haut-gauche -> bas)
    [[-140, 40], [200, 190], [430, 110], [640, 310], [500, 520], [300, 650], [470, 770], [630, 910], [560, 1220]],
    // 2. traversée horizontale sur "ALPES 2030"
    [[-160, 640], [200, 720], [520, 560], [860, 660], [1130, 560], [1450, 700], [1800, 610], [2120, 720]],
    // 3. autour de la pyramide olympique puis vers les anneaux
    [[1720, -140], [1600, 210], [1330, 150], [1170, 400], [1330, 570], [1560, 470], [1720, 720], [1500, 910], [1250, 1010], [1180, 1230]],
    // 4. huit autour des anneaux
    [[2100, 1000], [1700, 900], [1490, 780], [1300, 860], [1120, 900], [1260, 990], [1490, 960], [1720, 1230]],
    // 5. autour des agitos
    [[-140, 910], [250, 880], [450, 760], [560, 830], [650, 910], [820, 830], [1010, 1010], [1160, 1230]],
    // 6. grande diagonale
    [[-140, -60], [400, 260], [900, 340], [1010, 570], [1500, 610], [1800, 900], [2100, 1160]],
    // 7. remontée entre les deux logos
    [[900, 1230], [830, 900], [960, 700], [880, 480], [1010, 300], [880, 90], [820, -140]]
  ];
  var SKIERS = [
    { delay: 0.0, speed: 430, suit: '#ee3124', skis: '#12327c', helmet: '#ffffff' },
    { delay: 0.8, speed: 470, suit: '#1b4f9f', skis: '#ee3124', helmet: '#ee3124' },
    { delay: 1.6, speed: 420, suit: '#b9479b', skis: '#ffffff', helmet: '#12327c' },
    { delay: 2.5, speed: 450, suit: '#12327c', skis: '#ee3124', helmet: '#ffffff' },
    { delay: 3.3, speed: 410, suit: '#ee3124', skis: '#ffffff', helmet: '#1b4f9f' },
    { delay: 4.2, speed: 500, suit: '#1b4f9f', skis: '#b9479b', helmet: '#ffffff' },
    { delay: 5.0, speed: 440, suit: '#c13b73', skis: '#12327c', helmet: '#ffffff' }
  ];

  /* Catmull-Rom -> polyligne dense avec abscisse curviligne */
  function buildPath(pts) {
    var out = [], p = [pts[0]].concat(pts, [pts[pts.length - 1]]), i, t;
    for (i = 0; i < p.length - 3; i++) {
      for (t = 0; t < 1; t += 0.04) {
        var t2 = t * t, t3 = t2 * t;
        out.push([
          0.5 * ((2 * p[i + 1][0]) + (-p[i][0] + p[i + 2][0]) * t + (2 * p[i][0] - 5 * p[i + 1][0] + 4 * p[i + 2][0] - p[i + 3][0]) * t2 + (-p[i][0] + 3 * p[i + 1][0] - 3 * p[i + 2][0] + p[i + 3][0]) * t3),
          0.5 * ((2 * p[i + 1][1]) + (-p[i][1] + p[i + 2][1]) * t + (2 * p[i][1] - 5 * p[i + 1][1] + 4 * p[i + 2][1] - p[i + 3][1]) * t2 + (-p[i][1] + 3 * p[i + 1][1] - 3 * p[i + 2][1] + p[i + 3][1]) * t3)
        ]);
      }
    }
    out.push(pts[pts.length - 1]);
    var len = [0];
    for (i = 1; i < out.length; i++) len[i] = len[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]);
    return { pts: out, len: len, total: len[len.length - 1] };
  }
  function sample(path, d) {
    var L = path.len, lo = 0, hi = L.length - 1;
    while (lo < hi - 1) { var m = (lo + hi) >> 1; if (L[m] <= d) lo = m; else hi = m; }
    var seg = L[hi] - L[lo] || 1, f = (d - L[lo]) / seg;
    var a = path.pts[lo], b = path.pts[hi];
    return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, a: Math.atan2(b[1] - a[1], b[0] - a[0]) };
  }
  SKIERS.forEach(function (s, i) { s.path = buildPath(PATHS[i]); s.last = null; s.done = false; });

  /* ---- Dessin d'un skieur (repère local : +x = direction de la descente) ---- */
  function drawSkier(c, s, x, y, ang, t, shadow) {
    var sway = Math.sin(t * 2.4 + s.delay * 3) * 0.1;      // léger virage des skis
    var plant = Math.sin(t * 5 + s.delay) * 0.18;           // balancement des bâtons
    c.save();
    c.translate(x, y);
    if (shadow) c.translate(7 * SC, 9 * SC);
    c.rotate(ang);
    c.scale(SC, SC);

    var col = function (v) { return shadow ? 'rgba(20,40,90,.20)' : v; };

    // skis
    c.save(); c.rotate(sway);
    [-9, 9].forEach(function (oy) {
      c.fillStyle = col(s.skis);
      roundRect(c, -46, oy - 3.2, 96, 6.4, 3);
      c.fill();
      if (!shadow) { c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-10, oy - 1, 22, 2); }
      // spatule relevée
      c.fillStyle = col(s.skis);
      c.beginPath(); c.moveTo(50, oy - 3.2); c.lineTo(60, oy); c.lineTo(50, oy + 3.2); c.closePath(); c.fill();
    });
    c.restore();

    // bâtons (vers l'arrière)
    c.lineCap = 'round';
    [-1, 1].forEach(function (sd) {
      var sx = 4, sy = 15 * sd;                             // départ à l'épaule
      var bx = sx - 46, by = sy + sd * 22 + plant * 14 * sd; // pointe du bâton, vers l'arrière
      c.strokeStyle = shadow ? 'rgba(20,40,90,.20)' : '#27324d';
      c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(sx, sy); c.lineTo(bx, by); c.stroke();
      if (!shadow) { c.fillStyle = '#27324d'; c.beginPath(); c.arc(bx, by, 3, 0, 6.3); c.fill(); }
    });

    // corps : épaules + dos
    c.fillStyle = col(s.suit);
    c.beginPath(); c.ellipse(2, 0, 13, 23, 0, 0, 6.3); c.fill();
    if (!shadow) {
      c.fillStyle = 'rgba(255,255,255,.28)';
      c.beginPath(); c.ellipse(-2, 0, 4, 15, 0, 0, 6.3); c.fill();
      // bras
      c.strokeStyle = s.suit; c.lineWidth = 7;
      c.beginPath(); c.moveTo(3, -17); c.lineTo(9, -14); c.moveTo(3, 17); c.lineTo(9, 14); c.stroke();
    }
    // casque
    c.fillStyle = col(s.helmet);
    c.beginPath(); c.arc(11, 0, 9, 0, 6.3); c.fill();
    if (!shadow) {
      c.fillStyle = '#1a2340';                               // lunettes
      c.beginPath(); c.ellipse(16.5, 0, 3.2, 6, 0, 0, 6.3); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = 1;
      c.beginPath(); c.arc(11, 0, 9, 0, 6.3); c.stroke();
    }
    c.restore();
  }
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  /* ---- Traces dans la neige ---- */
  function carve(s, x, y, ang) {
    var cs = Math.cos(ang), sn = Math.sin(ang), i, off, tx, ty;
    for (i = 0; i < 2; i++) {
      off = i ? 9 : -9;
      tx = x - cs * 40 * SC - sn * off * SC; ty = y - sn * 40 * SC + cs * off * SC;   // talon des skis
      var prev = s.last && s.last[i];
      if (prev) {
        tctx.lineCap = 'round';
        tctx.strokeStyle = 'rgba(95,120,160,.34)'; tctx.lineWidth = 2.2;      // sillon
        tctx.beginPath(); tctx.moveTo(prev[0], prev[1]); tctx.lineTo(tx, ty); tctx.stroke();
        tctx.strokeStyle = 'rgba(255,255,255,.7)'; tctx.lineWidth = 1;       // arête éclairée
        tctx.beginPath(); tctx.moveTo(prev[0] - 1.6, prev[1] - 1.6); tctx.lineTo(tx - 1.6, ty - 1.6); tctx.stroke();
      }
      (s.last = s.last || [])[i] = [tx, ty];
      // poudreuse
      if (parts.length < 500 && Math.random() < 0.55) {
        parts.push({ x: tx, y: ty, vx: (Math.random() - 0.5) * 40 - cs * 20, vy: (Math.random() - 0.5) * 40 - sn * 20, life: 0, max: 0.5 + Math.random() * 0.5, r: 0.8 + Math.random() * 1.4 });
      }
    }
  }
  var parts = [];

  /* ---- Boucle ---- */
  var start = 0, prevT = 0, raf = 0, done = false, shown = false;

  function frame(now) {
    if (done) return;
    if (!start) { start = now; prevT = now; }
    var t = (now - start) / 1000, dt = Math.min((now - prevT) / 1000, 0.05);
    prevT = now;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(k, 0, 0, k, 0, 0);

    var active = 0, finished = 0;
    SKIERS.forEach(function (s) {
      var d = (t - s.delay) * s.speed;
      if (d < 0) return;
      if (d > s.path.total) { s.done = true; }
      if (s.done) { finished++; return; }
      active++;
      var p = sample(s.path, d);
      carve(s, p.x, p.y, p.a);
      s.cur = p;
    });

    // traces
    ctx.drawImage(trail, 0, 0, W, H);

    // poudreuse
    for (var i = parts.length - 1; i >= 0; i--) {
      var q = parts[i]; q.life += dt;
      if (q.life > q.max) { parts.splice(i, 1); continue; }
      q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.94; q.vy *= 0.94;
      ctx.globalAlpha = (1 - q.life / q.max) * 0.85;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (1 + q.life), 0, 6.3); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // ombres puis skieurs
    SKIERS.forEach(function (s) { if (!s.done && s.cur && (t - s.delay) * s.speed >= 0) drawSkier(ctx, s, s.cur.x, s.cur.y, s.cur.a, t, true); });
    SKIERS.forEach(function (s) { if (!s.done && s.cur && (t - s.delay) * s.speed >= 0) drawSkier(ctx, s, s.cur.x, s.cur.y, s.cur.a, t, false); });

    if (finished === SKIERS.length) { // tous sortis : on laisse 1 s puis on entre
      if (!frame.endAt) frame.endAt = now;
      if (now - frame.endAt > 1000) { finish(); return; }
    }
    raf = requestAnimationFrame(frame);
  }

  /* ---- Sortie de l'intro ---- */
  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
    intro.classList.add('is-leaving');
    root.classList.remove('intro-on');
    root.classList.add('ready');
    window.scrollTo(0, 0);
    setTimeout(function () { intro.hidden = true; }, 1200);
  }

  btn.addEventListener('click', finish);
  document.addEventListener('keydown', function (e) { if (!done && (e.key === 'Escape' || e.key === 'Enter')) finish(); });
  btn.focus({ preventScroll: true });

  if (reduce) {
    // pas d'animation : image fixe + bouton, pas d'entrée automatique
    ctx.clearRect(0, 0, cv.width, cv.height);
  } else {
    raf = requestAnimationFrame(frame);
  }
})();
