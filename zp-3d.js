/* LIFEISGAMETZ — Athari za 3D: sakafu ya neon inayosogea, tilt ya kadi, hero ya 3D, michoro kwenye sehemu tupu.
 * Haizuii ukurasa: inajizima kwenye simu dhaifu / "reduce motion". */
(function () {
  if (window.__zp3d) return; window.__zp3d = true;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
  var weak = (navigator.hardwareConcurrency || 4) <= 2 || (navigator.deviceMemory && navigator.deviceMemory <= 2);
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- 1) Mandhari ya 3D: sakafu ya gridi + nuru zinazoelea ---------- */
  function background() {
    if (reduce || document.getElementById('zp3dBg')) return;
    var c = document.createElement('canvas'); c.id = 'zp3dBg'; c.setAttribute('aria-hidden', 'true'); document.body.insertBefore(c, document.body.firstChild);
    var x = c.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, weak ? 1 : 1.5), t = 0, raf = 0, orbs = [];
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    for (var i = 0; i < (weak ? 10 : 26); i++) orbs.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.2, s: .02 + Math.random() * .05, h: Math.random() < .5 ? 265 : (Math.random() < .5 ? 188 : 320), p: Math.random() * 6.28 });
    function frame() {
      t += .006; x.clearRect(0, 0, W, H);
      var hz = H * .62, vx = W / 2;                                           // upeo wa macho
      var g = x.createLinearGradient(0, hz, 0, H); g.addColorStop(0, 'rgba(139,92,246,0)'); g.addColorStop(1, 'rgba(139,92,246,.16)'); x.fillStyle = g; x.fillRect(0, hz, W, H - hz);
      x.lineWidth = 1;
      for (var k = 0; k < 16; k++) {                                          // mistari ya mlalo inayosogea kuelekea mbele
        var f = ((k + t * 4) % 16) / 16, y = hz + Math.pow(f, 2.2) * (H - hz);
        x.strokeStyle = 'rgba(167,139,250,' + (.05 + f * .22) + ')'; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke();
      }
      for (var j = -16; j <= 16; j++) {                                       // mistari ya wima inayoungana upeoni
        x.strokeStyle = 'rgba(34,211,238,' + (.05 + (1 - Math.abs(j) / 18) * .12) + ')'; x.beginPath(); x.moveTo(vx + j * 18, hz); x.lineTo(vx + j * W / 9, H); x.stroke();
      }
      orbs.forEach(function (o) {
        o.y -= o.s * .002; if (o.y < -.05) { o.y = 1.05; o.x = Math.random(); }
        var px = o.x * W + Math.sin(t * 2 + o.p) * 16, py = o.y * H, a = .35 + Math.sin(t * 3 + o.p) * .25;
        var rg = x.createRadialGradient(px, py, 0, px, py, o.r * 8); rg.addColorStop(0, 'hsla(' + o.h + ',95%,70%,' + a + ')'); rg.addColorStop(1, 'hsla(' + o.h + ',95%,60%,0)');
        x.fillStyle = rg; x.beginPath(); x.arc(px, py, o.r * 8, 0, 6.283); x.fill();
      });
      raf = requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) cancelAnimationFrame(raf); else frame(); });
    frame();
  }

  /* ---------- 2) Tilt ya 3D kwa kadi (kompyuta tu) ---------- */
  var TILT = '.p2-main,.zp-poster,.zp-promo,.zp-strip,.zp-cat,.zp-trl-card';
  function tilt() {
    if (!fine || reduce) return;
    var cur = null;
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest(TILT);
      if (cur && cur !== el) { cur.style.setProperty('--rx', '0deg'); cur.style.setProperty('--ry', '0deg'); }
      cur = el; if (!el) return;
      var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      el.style.setProperty('--ry', (px * 14).toFixed(2) + 'deg'); el.style.setProperty('--rx', (-py * 12).toFixed(2) + 'deg');
    }, { passive: true });
    document.addEventListener('pointerleave', function () { if (cur) { cur.style.setProperty('--rx', '0deg'); cur.style.setProperty('--ry', '0deg'); cur = null; } }, true);
  }

  /* ---------- 3) Hero ya 3D ya Home ---------- */
  function hero() {
    var root = document.getElementById('h3dRoot'); if (!root || root.dataset.done || !window.ZPArt) return; root.dataset.done = '1';
    root.innerHTML = '<section class="h3d" aria-label="Karibu LIFEISGAMETZ">' +
      '<div class="h3d-copy"><span class="h3d-eyebrow">DUKA LA GAMING TANZANIA</span>' +
      '<h1>Games zote. <em>Bei nafuu.</em> Papo hapo.</h1>' +
      '<p>PC, PSP, PS2, Android, Switch na Cloud Gaming — pakua games za bure, nunua kwa M-Pesa, Tigo Pesa na Airtel Money, na ufuate trailers mpya kila siku.</p>' +
      '<div class="h3d-cta"><a class="zp-btn" href="shop.html">Nunua Games</a><a class="zp-btn ghost" href="free-games.html">Games za Bure</a></div>' +
      '<div class="h3d-stats" id="h3dStats"><div><b>—</b><span>Games</span></div><div><b>—</b><span>Za bure</span></div><div><b>—</b><span>Trailers</span></div></div></div>' +
      '<div class="h3d-stage" id="h3dStage"><div class="h3d-scene" id="h3dScene"><div class="h3d-plate"></div>' +
      '<div class="h3d-ctrl h3d-logo-wrap" id="h3dLogo"><img class="h3d-logo" src="assets/logo-512.png" alt="LIFEISGAMETZ" width="280" height="280" loading="eager"></div>' +
      '<a class="h3d-card c1" href="shop.html" id="h3dC1"><i>🎮</i><span>Games mpya</span></a><a class="h3d-card c2" href="free-games.html" id="h3dC2"><i>🎁</i><span>Bure</span></a><a class="h3d-card c3" href="shop.html" id="h3dC3"><i>🔥</i><span>Maarufu</span></a>' +
      '<div class="h3d-orb o1">' + ZPArt.svg('coin', 66) + '</div><div class="h3d-orb o2">' + ZPArt.svg('star', 54) + '</div><div class="h3d-orb o3">' + ZPArt.svg('bolt', 46) + '</div>' +
      '</div></div></section>';
    var st = document.getElementById('h3dStage'), sc = document.getElementById('h3dScene');
    if (fine && !reduce) { var h = document.querySelector('.h3d'); h.addEventListener('pointermove', function (e) { var r = st.getBoundingClientRect(); var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; sc.style.setProperty('--sy', (-14 + px * 26).toFixed(1) + 'deg'); sc.style.setProperty('--sx', (8 - py * 18).toFixed(1) + 'deg'); }); h.addEventListener('pointerleave', function () { sc.style.setProperty('--sy', '-14deg'); sc.style.setProperty('--sx', '8deg'); }); }
    if (window.ZP && ZP.loadProducts) ZP.loadProducts().then(function (list) {
      list = list || []; var shop = list.filter(function (p) { return p.status !== 'soon' && p.status !== 'draft'; });
      var free = shop.filter(function (p) { return p.free; }), trl = shop.filter(function (p) { return p.trailerUrl; });
      var s = document.getElementById('h3dStats'); if (s) s.innerHTML = [[shop.length, 'Games'], [free.length, 'Za bure'], [trl.length, 'Trailers']].map(function (a) { return '<div><b>' + a[0] + '</b><span>' + a[1] + '</span></div>'; }).join('');
      var withImg = shop.filter(function (p) { return p.imageUrl; });
      [['h3dC1', withImg[0]], ['h3dC2', free.filter(function (p) { return p.imageUrl; })[0] || withImg[1]], ['h3dC3', withImg[2]]].forEach(function (a) {
        var el = document.getElementById(a[0]), p = a[1]; if (!el || !p) return;
        el.href = 'product.html?id=' + encodeURIComponent(p.id); el.innerHTML = '<img loading="lazy" alt="" src="' + esc(p.imageUrl) + '"><span>' + esc(p.name) + '</span>';
      });
    });
  }

  /* ---------- 4) Michoro kwenye sehemu tupu ---------- */
  var pics = ['controller', 'trophy', 'joystick', 'headset', 'rocket'], pi = 0;
  function decorateEmpty() {
    if (!window.ZPArt) return;
    document.querySelectorAll('.zp-empty:not([data-art])').forEach(function (e) {
      e.dataset.art = '1'; if (e.querySelector('svg.zp-art-svg')) return;
      var d = document.createElement('div'); d.innerHTML = ZPArt.svg(pics[pi++ % pics.length], 96); e.insertBefore(d.firstChild, e.firstChild);
    });
  }
  function boot() {
    background(); tilt(); hero(); decorateEmpty();
    var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { decorateEmpty(); hero(); }, 120); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
