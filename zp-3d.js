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

  /* ---------- 3) Hero — auto-slide game images + clean gamepad ---------- */
  function hero() {
    var root = document.getElementById('h3dRoot'); if (!root || root.dataset.done || !window.ZPArt) return; root.dataset.done = '1';
    root.innerHTML = '<section class="h3d h3d-v33" aria-label="Karibu LIFEISGAMETZ">' +
      '<div class="h3d-copy"><span class="h3d-eyebrow">DUKA LA GAMING TANZANIA</span>' +
      '<h1>Games zote. <em>Bei nafuu.</em> Papo hapo.</h1>' +
      '<p>PC, PSP, PS2, Android, Switch na Cloud Gaming — nunua kwa M-Pesa, Tigo, Airtel, Visa, PayPal. Trailers mpya kila siku.</p>' +
      '<div class="h3d-cta"><a class="zp-btn" href="shop.html">Nunua Games</a><a class="zp-btn ghost" href="free-games.html">Games za Bure</a><a class="zp-btn ghost" href="trailers.html">Trailers</a></div>' +
      '<div class="h3d-stats" id="h3dStats"><div><b>—</b><span>Games</span></div><div><b>—</b><span>Za bure</span></div><div><b>—</b><span>Trailers</span></div></div></div>' +
      '<div class="h3d-stage" id="h3dStage">' +
      '  <div class="h3d-slider" id="h3dSlider" aria-live="polite">' +
      '    <div class="h3d-slide active h3d-slide-pad">' +
      '      <div class="h3d-pad-wrap">' + ZPArt.svg('controller', 280) + '</div>' +
      '      <div class="h3d-slide-cap"><b>LIFEISGAMETZ</b><span>Duka la digital games — Tanzania</span></div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="h3d-dots" id="h3dDots"></div>' +
      '</div></section>';

    function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }

    if (window.ZP && ZP.loadProducts) ZP.loadProducts().then(function (list) {
      list = list || [];
      var shop = list.filter(function (p) { return p.status !== 'soon' && p.status !== 'draft'; });
      var free = shop.filter(function (p) { return p.free; });
      var trl = shop.filter(function (p) { return p.trailerUrl; });
      var s = document.getElementById('h3dStats');
      if (s) s.innerHTML = [[shop.length,'Games'],[free.length,'Za bure'],[trl.length,'Trailers']].map(function(a){ return '<div><b>'+a[0]+'</b><span>'+a[1]+'</span></div>'; }).join('');

      var withImg = shop.filter(function (p) { return p.imageUrl; }).slice(0, 8);
      var slider = document.getElementById('h3dSlider');
      var dots = document.getElementById('h3dDots');
      if (!slider || !withImg.length) return;

      // Build slides: pad first, then game covers
      var slidesHtml = '<div class="h3d-slide active h3d-slide-pad"><div class="h3d-pad-wrap">' + ZPArt.svg('controller', 280) + '</div><div class="h3d-slide-cap"><b>LIFEISGAMETZ</b><span>Duka la digital games — Tanzania</span></div></div>';
      withImg.forEach(function (p, i) {
        var href = 'product.html?id=' + encodeURIComponent(p.id);
        slidesHtml += '<a class="h3d-slide" href="' + href + '" data-i="' + (i + 1) + '">' +
          '<img src="' + esc(p.imageUrl) + '" alt="' + esc(p.name) + '" loading="lazy">' +
          '<div class="h3d-slide-cap"><b>' + esc(p.name) + '</b><span>' +
          (p.free ? 'BURE' : (p.price != null ? Number(p.price).toLocaleString() + ' TZS' : 'Angalia')) +
          (p.platform ? ' · ' + esc(p.platform) : '') + '</span></div></a>';
      });
      slider.innerHTML = slidesHtml;

      var slides = slider.querySelectorAll('.h3d-slide');
      var n = slides.length;
      dots.innerHTML = Array.prototype.map.call(slides, function (_, i) {
        return '<button type="button" class="h3d-dot' + (i === 0 ? ' on' : '') + '" data-i="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>';
      }).join('');

      var cur = 0, timer = null;
      function go(i) {
        cur = (i + n) % n;
        slides.forEach(function (el, j) { el.classList.toggle('active', j === cur); });
        dots.querySelectorAll('.h3d-dot').forEach(function (d, j) { d.classList.toggle('on', j === cur); });
      }
      function next() { go(cur + 1); }
      function start() { stop(); if (n > 1 && !reduce) timer = setInterval(next, 4200); }
      function stop() { if (timer) clearInterval(timer); timer = null; }

      dots.addEventListener('click', function (e) {
        var b = e.target.closest('.h3d-dot'); if (!b) return;
        go(+b.dataset.i); start();
      });
      slider.addEventListener('mouseenter', stop);
      slider.addEventListener('mouseleave', start);
      start();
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
