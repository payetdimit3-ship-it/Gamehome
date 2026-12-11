/* LIFEISGAMETZ — Trailers (muundo wa sinema): kicheza kikubwa + orodha ya kucheza, vichujio vya platform, tafuta,
 * cheza inayofuata kiotomatiki, hover-preview, kibodi (← →, Space, F), link ya kushiriki, na kitufe cha Nunua/Pakua.
 * Matumizi: ZPTrailers.mount(element, { search: true|false, limit: namba, onCount: fn })  */
(function () {
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ytId = function (u) { var m = String(u || '').match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/); return m ? m[1] : ''; };
  var isYt = function (p) { return !!ytId(p.trailerUrl); };
  var thumb = function (p) { var id = ytId(p.trailerUrl); return p.imageUrl || (id ? 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg' : ''); };
  var money = function (n) { return (ZP && ZP.money) ? ZP.money(n) : Number(n || 0).toLocaleString(); };
  var platLabel = function (k) { var p = (window.ZP && ZP.PLATFORMS || []).find(function (x) { return x.key === k; }); return p ? p.label : (k || 'Game').toUpperCase(); };

  function mount(root, opt) {
    opt = opt || {}; if (!root) return;
    var all = [], list = [], cur = -1, plat = '', q = '', auto = true, ytMsgBound = false, state = { playing: false };
    root.classList.add('tc'); root.innerHTML = '<div class="zp-empty"><p>Inapakia trailers…</p></div>';

    function priceHtml(p) {
      if (p.status === 'soon') return '<b class="tc-price soon">🔥 Inakuja</b>';
      if (p.free) return '<b class="tc-price free">BURE</b>';
      return '<b class="tc-price">' + (p.discountPercent > 0 ? '<s>' + money(p.origPrice) + '</s> ' : '') + money(p.price) + ' <small>TZS</small></b>' + (p.discountPercent > 0 ? '<span class="tc-off">-' + p.discountPercent + '%</span>' : '');
    }
    function build() {
      var plats = {}; all.forEach(function (p) { if (p.platform) plats[p.platform] = (plats[p.platform] || 0) + 1; });
      root.innerHTML =
        '<div class="tc-bar"><div class="tc-chips" role="tablist" aria-label="Platform"><button type="button" class="tc-chip on" data-plat="">Zote <i>' + all.length + '</i></button>' +
        Object.keys(plats).map(function (k) { return '<button type="button" class="tc-chip" data-plat="' + esc(k) + '">' + esc(platLabel(k)) + ' <i>' + plats[k] + '</i></button>'; }).join('') + '</div>' +
        '<div class="tc-tools">' + (opt.search ? '<label class="zp-search tc-search"><input type="search" id="tcQ" placeholder="Tafuta trailer…" aria-label="Tafuta trailer" autocomplete="off"></label>' : '') +
        '<label class="tc-auto"><input type="checkbox" id="tcAuto" checked> Cheza inayofuata</label></div></div>' +
        '<div class="tc-grid"><div class="tc-main"><div class="tc-stage" id="tcStage"></div>' +
        '<div class="tc-info" id="tcInfo"></div></div><aside class="tc-list" id="tcList" aria-label="Orodha ya trailers"></aside></div>';
      root.querySelector('.tc-chips').addEventListener('click', function (e) { var b = e.target.closest('.tc-chip'); if (!b) return; plat = b.dataset.plat; root.querySelectorAll('.tc-chip').forEach(function (x) { x.classList.toggle('on', x === b); }); filter(); });
      var qi = root.querySelector('#tcQ'); if (qi) qi.addEventListener('input', function () { q = qi.value.trim().toLowerCase(); filter(); });
      root.querySelector('#tcAuto').addEventListener('change', function (e) { auto = e.target.checked; });
      root.querySelector('#tcList').addEventListener('click', function (e) { var c = e.target.closest('.tc-item'); if (c) select(+c.dataset.i, true); });
      root.querySelector('#tcList').addEventListener('pointerover', function (e) { var c = e.target.closest('.tc-item'); if (c) hoverPreview(c, true); });
      root.querySelector('#tcList').addEventListener('pointerout', function (e) { var c = e.target.closest('.tc-item'); if (c) hoverPreview(c, false); });
      root.setAttribute('tabindex', '0');
      root.addEventListener('keydown', function (e) {
        if (/input|textarea/i.test(e.target.tagName)) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select(Math.min(list.length - 1, cur + 1), true); }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select(Math.max(0, cur - 1), true); }
        else if (e.key === 'f' || e.key === 'F') fullscreen();
      });
      filter(true);
    }
    function filter(first) {
      list = all.filter(function (p) { return (!plat || p.platform === plat) && (!q || String(p.name).toLowerCase().indexOf(q) > -1); });
      if (opt.limit) list = list.slice(0, opt.limit);
      renderList();
      if (!list.length) { root.querySelector('#tcStage').innerHTML = '<div class="zp-empty"><p>Hakuna trailer iliyopatikana.</p></div>'; root.querySelector('#tcInfo').innerHTML = ''; cur = -1; return; }
      var want = first ? list.findIndex(function (p) { return p.id === (new URLSearchParams(location.search).get('id') || ''); }) : -1;
      select(want > -1 ? want : 0, false);
    }
    function renderList() {
      root.querySelector('#tcList').innerHTML = list.map(function (p, i) {
        return '<button type="button" class="tc-item" data-i="' + i + '" aria-label="Cheza trailer ya ' + esc(p.name) + '"><span class="th" style="--art:' + (window.ZP ? ZP.art(p.name) : '#222') + '">' + (thumb(p) ? '<img loading="lazy" alt="" src="' + esc(thumb(p)) + '" onerror="this.remove()">' : '') + '<em>▶</em></span><span class="tx"><b>' + esc(p.name) + '</b><small>' + esc(platLabel(p.platform)) + ' • ' + (p.status === 'soon' ? 'Inakuja' : p.free ? 'BURE' : money(p.price) + ' TZS') + '</small></span></button>';
      }).join('');
    }
    function stageHtml(p, play) {
      var id = ytId(p.trailerUrl), img = thumb(p);
      if (!play) return '<button type="button" class="tc-poster" id="tcPlay" aria-label="Cheza trailer ya ' + esc(p.name) + '" style="--art:' + (window.ZP ? ZP.art(p.name) : '#222') + '">' + (img ? '<img alt="" src="' + esc(img) + '" onerror="this.remove()">' : '') + '<span class="tc-big">▶</span><span class="tc-cap">Bonyeza kucheza trailer</span></button>';
      if (id) return '<iframe id="tcFrame" src="https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1" title="Trailer ya ' + esc(p.name) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
      return '<video id="tcVideo" src="' + esc(p.trailerUrl) + '" poster="' + esc(img) + '" controls autoplay playsinline preload="metadata"></video>';
    }
    function select(i, play) {
      if (i < 0 || i >= list.length) return; cur = i; var p = list[i];
      root.querySelectorAll('.tc-item').forEach(function (b, k) { b.classList.toggle('on', k === i); if (k === i) { var L = root.querySelector('#tcList'); try { var top = b.offsetTop - (L.clientHeight - b.offsetHeight) / 2, left = b.offsetLeft - (L.clientWidth - b.offsetWidth) / 2; L.scrollTo({ top: top, left: left, behavior: 'smooth' }); } catch (e) {} } });
      var st = root.querySelector('#tcStage'); st.innerHTML = stageHtml(p, !!play); state.playing = !!play;
      var pl = st.querySelector('#tcPlay'); if (pl) pl.addEventListener('click', function () { select(cur, true); });
      var v = st.querySelector('#tcVideo'); if (v) v.addEventListener('ended', next);
      var fr = st.querySelector('#tcFrame'); if (fr) { fr.addEventListener('load', function () { try { fr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*'); fr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }), '*'); } catch (e) {} }); bindYt(); }
      var href = 'product.html?id=' + encodeURIComponent(p.id), cta = p.status === 'soon' ? '<a class="zp-btn ghost" href="' + href + '">Angalia game</a>' : p.free ? '<a class="zp-btn" href="' + href + '">Pakua Free</a>' : '<a class="zp-btn" href="' + href + '">Nunua sasa</a><a class="zp-btn ghost" href="' + href + '">Maelezo</a>';
      root.querySelector('#tcInfo').innerHTML = '<div class="tc-meta"><span class="tc-plat">' + esc(platLabel(p.platform)) + '</span><h3>' + esc(p.name) + '</h3><div class="tc-pr">' + priceHtml(p) + '</div>' + (p.desc ? '<p>' + esc(String(p.desc).slice(0, 170)) + '</p>' : '') + '</div><div class="tc-cta">' + cta +
        '<button type="button" class="zp-btn ghost sm" id="tcShare" title="Nakili link ya trailer">🔗 Shiriki</button><button type="button" class="zp-btn ghost sm" id="tcFs" title="Skrini nzima (F)">⛶</button></div>';
      var sh = root.querySelector('#tcShare'); if (sh) sh.addEventListener('click', function () { var u = location.origin + '/trailers.html?id=' + encodeURIComponent(p.id); (navigator.share ? navigator.share({ title: p.name + ' — trailer', url: u }).catch(function () {}) : navigator.clipboard.writeText(u).then(function () { sh.textContent = '✅ Imenakiliwa'; setTimeout(function () { sh.textContent = '🔗 Shiriki'; }, 1500); })); });
      var fs = root.querySelector('#tcFs'); if (fs) fs.addEventListener('click', fullscreen);
    }
    function next() { if (auto && cur < list.length - 1) select(cur + 1, true); }
    function bindYt() {
      if (ytMsgBound) return; ytMsgBound = true;
      window.addEventListener('message', function (e) { if (!/youtube\.com$/.test(String(e.origin).replace(/^https?:\/\//, ''))) return; try { var d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; if (d && d.event === 'onStateChange' && d.info === 0) next(); else if (d && d.event === 'infoDelivery' && d.info && d.info.playerState === 0) next(); } catch (x) {} });
    }
    function fullscreen() { var el = root.querySelector('#tcStage'); if (!el) return; var f = el.requestFullscreen || el.webkitRequestFullscreen; if (f) f.call(el); }
    function hoverPreview(btn, on) {
      var p = list[+btn.dataset.i]; if (!p || isYt(p) || !p.trailerUrl || !matchMedia('(hover:hover)').matches) return;
      var th = btn.querySelector('.th'), v = th.querySelector('video');
      if (on && !v) { v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.src = p.trailerUrl; v.className = 'pv'; th.appendChild(v); v.play().catch(function () {}); }
      else if (!on && v) { v.pause(); v.remove(); }
    }
    ZP.loadProducts().then(function (products) {
      all = (products || []).filter(function (p) { return p.trailerUrl && p.status !== 'draft'; });
      if (opt.onCount) opt.onCount(all.length);
      if (!all.length) { root.innerHTML = '<div class="zp-empty"><h3>Bado hakuna trailers</h3><p>Admin akiweka trailer kwenye game, zitaonekana hapa.</p></div>'; return; }
      build();
    });
  }
  window.ZPTrailers = { mount: mount };
})();
