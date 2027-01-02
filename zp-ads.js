/* LIFEISGAMETZ — Tazama tangazo kisha pakua (games za bure). Inapakiwa na zp-catalog.js
 * ZP.unlock(productId, name) → Promise<[{label,url}]>  |  ZP.unlockButton(p) → HTML ya kitufe  |  click handler ya data-unlock */
(function () {
  var ZP = window.ZP = window.ZP || {};
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var css = document.createElement('style');
  css.textContent = '.adm{position:fixed;inset:0;z-index:950;background:rgba(3,6,24,.93);display:grid;place-items:center;padding:14px}' +
    '.adm-box{width:min(560px,100%);max-height:94vh;overflow:auto;background:#0b1236;border:1px solid #27378a;border-radius:20px;padding:18px;color:#fff;box-shadow:0 24px 70px rgba(0,0,0,.6)}' +
    '.adm-box h3{margin:0 0 4px;font:800 18px system-ui}.adm-box p{margin:0 0 12px;color:#9db0da;font-size:13px}' +
    '.adm-stage{position:relative;aspect-ratio:16/10;background:#000;border-radius:14px;overflow:hidden;display:grid;place-items:center;cursor:pointer}' +
    '.adm-stage img,.adm-stage video{width:100%;height:100%;object-fit:contain}.adm-stage iframe{width:100%;height:100%;border:0;background:#fff}' +
    '.adm-tag{position:absolute;left:8px;top:8px;padding:3px 8px;border-radius:6px;background:rgba(0,0,0,.65);color:#fff;font:700 11px system-ui;letter-spacing:.06em}' +
    '.adm-bar{height:8px;border-radius:6px;background:#16226a;margin:14px 0 8px;overflow:hidden}.adm-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7c5cff,#2be879);transition:width .25s linear}' +
    '.adm-row{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}.adm-btn{height:44px;padding:0 20px;border-radius:12px;border:0;font:800 14px system-ui;cursor:pointer;background:linear-gradient(90deg,#16a34a,#0ea5a4);color:#fff}.adm-btn[disabled]{background:#1b2766;color:#6f82c0;cursor:not-allowed}' +
    '.adm-x{background:none;border:1px solid #2b43a8;color:#cfe0ff;height:44px;padding:0 14px;border-radius:12px;cursor:pointer;font:600 13px system-ui}' +
    '.adm-links{display:grid;gap:8px;margin-top:6px}.adm-links a{display:flex;justify-content:space-between;gap:8px;padding:12px 14px;border-radius:12px;background:#0f2a6b;border:1px solid #2b43a8;color:#fff;text-decoration:none;font-weight:700}.adm-links a:hover{border-color:#2be879}' +
    '.adm-err{color:#ff8a8a;font-size:13px;margin-top:8px}';
  document.head.appendChild(css);

  function api(path, body) {
    return fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) }).then(function (r) { return r.json().then(function (d) { d._status = r.status; return d; }); });
  }
  function linksHtml(links) {
    return '<div class="adm-links">' + links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer"><span>⬇️ ' + esc(l.label) + '</span><span>↗</span></a>'; }).join('') + '</div>';
  }
  ZP.unlock = function (pid, name) {
    return new Promise(function (resolve, reject) {
      api('/api/ads/start', { productId: pid }).then(function (d) {
        if (d.error) return reject(new Error(d.error));
        if (d.skip) return resolve(d.links || []);
        var m = document.createElement('div'); m.className = 'adm'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
        var ad = d.ad, stage = '';
        if (ad.type === 'image') stage = '<img alt="Tangazo" src="' + esc(ad.mediaUrl) + '">';
        else if (ad.type === 'video') stage = '<video src="' + esc(ad.mediaUrl) + '" autoplay muted loop playsinline></video>';
        else stage = '<iframe sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" title="Tangazo"' + (ad.w && ad.h ? ' width="' + ad.w + '" height="' + ad.h + '" style="width:' + ad.w + 'px;height:' + ad.h + 'px;max-width:100%;flex:none"' : '') + ' srcdoc="' + esc('<!doctype html><html><body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#fff">' + ad.html + '</body></html>') + '"></iframe>';
        m.innerHTML = '<div class="adm-box"><h3>📺 Tazama tangazo kupata link</h3><p>' + esc(name || 'Game') + ' ni BURE — tangazo hili linatusaidia kuendelea kutoa games bure. Subiri sekunde <b id="admN">' + d.seconds + '</b>.</p>' +
          '<div class="adm-stage" id="admStage"' + (ad.type === 'html' ? ' style="aspect-ratio:auto;height:' + Math.min(ad.h || 250, 420) + 'px;overflow:auto;background:#fff;display:flex;justify-content:center;align-items:flex-start"' : '') + '>' + stage + '<span class="adm-tag">TANGAZO</span></div><div class="adm-bar"><i id="admBar"></i></div>' +
          '<div id="admBody"><div class="adm-row"><button class="adm-btn" id="admGo" disabled>⏳ Subiri…</button><button class="adm-x" id="admClose" type="button">Funga</button></div><div class="adm-err" id="admErr" role="alert"></div></div></div>';
        document.body.appendChild(m);
        var left = d.seconds, total = d.seconds, done = false, timer;
        var N = m.querySelector('#admN'), B = m.querySelector('#admBar'), G = m.querySelector('#admGo');
        var oldOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
        var vid = m.querySelector('#admStage video');
        if (vid) { var snd = document.createElement('button'); snd.type = 'button'; snd.className = 'adm-x'; snd.textContent = '🔇 Washa sauti';
          snd.onclick = function () { vid.muted = !vid.muted; snd.textContent = vid.muted ? '🔇 Washa sauti' : '🔊 Zima sauti'; }; G.parentNode.insertBefore(snd, G.nextSibling); }
        function close() { clearInterval(timer); document.body.style.overflow = oldOverflow; m.remove(); document.removeEventListener('keydown', onKey); }
        function onKey(e) { if (e.key === 'Escape') close(); }
        document.addEventListener('keydown', onKey);
        m.querySelector('#admClose').onclick = function () { close(); resolve(null); };
        if (ad.hasLink) m.querySelector('#admStage').addEventListener('click', function () { api('/api/ads/click', { token: d.token }).then(function (c) { if (c.url) window.open(c.url, '_blank', 'noopener'); }); });
        timer = setInterval(function () {
          if (document.hidden) return;   // muda unahesabiwa tab ikiwa wazi
          left--; N.textContent = Math.max(0, left); B.style.width = Math.min(100, (total - left) / total * 100) + '%';
          if (left > 0) G.textContent = '⏳ Subiri sekunde ' + left;
          else { clearInterval(timer); done = true; G.disabled = false; G.textContent = '⬇️ Pakua sasa'; G.click(); }   // link zinafunguka zenyewe
        }, 1000);
        G.onclick = function () {
          if (!done) return; G.disabled = true; G.textContent = '⏳ Inafungua…';
          api('/api/ads/complete', { token: d.token }).then(function (r) {
            if (r.success) { m.querySelector('#admBody').innerHTML = '<p style="color:#2be879;margin:0 0 6px;font-weight:700">✅ Asante! Chagua link ya kupakua:</p>' + linksHtml(r.links || []); resolve(r.links || []); }
            else { m.querySelector('#admErr').textContent = r.error || 'Imeshindwa. Jaribu tena.'; if (r.wait) { G.disabled = false; G.textContent = '⬇️ Jaribu tena'; } }
          }).catch(function () { m.querySelector('#admErr').textContent = 'Hitilafu ya mtandao.'; G.disabled = false; G.textContent = '⬇️ Jaribu tena'; });
        };
      }).catch(function () { reject(new Error('Hitilafu ya mtandao — ads API haipatikani. Jaribu tena.')); });
    });
  };
  ZP.unlockButton = function (p, cls) {
    return '<button type="button" class="' + (cls || 'fg-dl') + '" data-unlock="' + esc(p.id) + '" data-name="' + esc(p.name) + '" style="border:0;width:100%;cursor:pointer">📺 Tazama tangazo → ⬇️ Pakua' + (p.linkCount > 1 ? ' (' + p.linkCount + ' links)' : '') + '</button>';
  };
  // Banner ya kawaida: <div data-ad-slot></div> popote ukurasani (mteja habanwi, hasubiri chochote)
  function fillSlots() {
    var els = document.querySelectorAll('[data-ad-slot]:not([data-done])'); if (!els.length) return;
    els.forEach(function (e) { e.dataset.done = '1'; });
    fetch('/api/ads/slot').then(function (r) { return r.json(); }).then(function (d) {
      if (!d.ad) { els.forEach(function (e) { e.remove(); }); return; }
      els.forEach(function (e) {
        var ad = d.ad, h = '';
        if (ad.type === 'image') h = '<img alt="Tangazo" src="' + esc(ad.mediaUrl) + '" style="max-width:100%;border-radius:10px">';
        else if (ad.type === 'video') h = '<video src="' + esc(ad.mediaUrl) + '" autoplay muted loop playsinline style="max-width:100%;border-radius:10px"></video>';
        else h = '<iframe sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" title="Tangazo" width="' + (ad.w || 300) + '" height="' + (ad.h || 250) + '" style="border:0;max-width:100%;background:#fff;border-radius:10px" srcdoc="' + esc('<!doctype html><html><body style="margin:0">' + ad.html + '</body></html>') + '"></iframe>';
        e.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;margin:14px auto;max-width:100%';
        e.innerHTML = '<small style="color:#6f82c0;font:600 10px system-ui;letter-spacing:.1em">TANGAZO</small>' + h;
      });
    }).catch(function () {});
  }
  document.addEventListener('DOMContentLoaded', function () { fillSlots(); var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(fillSlots, 300); }).observe(document.body, { childList: true, subtree: true }); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-unlock]'); if (!b || b.dataset.busy) return;
    e.preventDefault(); b.dataset.busy = '1';
    ZP.unlock(b.dataset.unlock, b.dataset.name).then(function (links) {
      if (links && links.length) { var box = document.createElement('div'); box.innerHTML = linksHtml(links); b.replaceWith(box.firstChild); }
    }).catch(function (err) { alert(err.message || 'Imeshindwa'); }).then(function () { delete b.dataset.busy; });
  });
})();
