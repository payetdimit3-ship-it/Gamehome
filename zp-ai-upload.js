/* LIFEISGAMETZ — Upload ya picha kwa AI chat zote (wateja + admin) na kumbukumbu.
 * Ongeza <script src="zp-ai-upload.js"></script> kwenye ukurasa wenye AI chat. Script hii:
 *  • inaongeza kitufe cha 📎 Picha kando ya sehemu ya kuandika (inapunguza picha kuwa ndogo kabla ya kutuma),
 *  • inaweka picha kwenye ombi la AI (field `images`) — hakuna haja ya kubadilisha code ya ukurasa,
 *  • inaongeza kitambulisho cha mgeni (x-zp-vid) ili AI imkumbuke hata bila kuingia.
 */
(function () {
  if (window.__zpAiUpload) return; window.__zpAiUpload = true;

  var AI_PATHS = ['/api/ai/chat', '/api/ai/health', '/api/ai/game-advisor', '/api/ai/recommendations', '/api/public-chat/ai', '/api/admin/ai-chat', '/api/ai/admin', '/api/ai/boss', '/api/admin/ai-center/chat', '/api/admin/kelvin/chat'];
  var MAX_IMAGES = 3, MAX_SIDE = 1280;
  var pending = [];            // data URLs zinazosubiri kutumwa
  var chipsBox = null, activeAnchor = null;

  // kitambulisho cha mgeni (kumbukumbu ya AI kwa wasioingia)
  var vid = '';
  try { vid = localStorage.getItem('zpVid') || ''; if (!vid) { vid = 'v' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); localStorage.setItem('zpVid', vid); } } catch (e) { vid = 'v' + Math.random().toString(36).slice(2, 12); }
  window.ZP_VID = vid;

  // ---------- fetch patch ----------
  var origFetch = window.fetch;
  window.fetch = function (input, init) {
    try {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var path = url.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
      if (AI_PATHS.indexOf(path) > -1 && init && String(init.method || 'GET').toUpperCase() === 'POST') {
        var h = new Headers(init.headers || {}); h.set('x-zp-vid', vid);
        var next = Object.assign({}, init, { headers: h });
        if (pending.length && typeof init.body === 'string') {
          var b = JSON.parse(init.body); b.images = pending.slice(); next.body = JSON.stringify(b);
          clearPending();
        }
        return origFetch.call(this, input, next);
      }
    } catch (e) {}
    return origFetch.apply(this, arguments);
  };

  // ---------- UI ----------
  var css = document.createElement('style');
  css.textContent = '.zpu-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:40px;height:40px;padding:0 12px;border-radius:12px;border:1px solid #2a3b78;background:#0d1740;color:#cfe0ff;font:600 13px system-ui,sans-serif;cursor:pointer;flex:0 0 auto}' +
    '.zpu-btn:hover{border-color:#7c5cff;color:#fff}.zpu-btn[aria-pressed=true]{border-color:#2be879}' +
    '.zpu-chips{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 2px}.zpu-chip{position:relative;width:64px;height:64px;border-radius:10px;overflow:hidden;border:1px solid #2a3b78;background:#08102c}' +
    '.zpu-chip img{width:100%;height:100%;object-fit:cover;display:block}.zpu-chip button{position:absolute;top:2px;right:2px;width:20px;height:20px;border-radius:50%;border:0;background:rgba(0,0,0,.7);color:#fff;font-size:12px;line-height:20px;cursor:pointer;padding:0}' +
    '.zpu-note{font:12px system-ui,sans-serif;color:#9db0da;margin:4px 0 0}';
  document.head.appendChild(css);

  var fileInput = document.createElement('input'); fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.multiple = true; fileInput.style.display = 'none';
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(fileInput); });
  if (document.body) document.body.appendChild(fileInput);

  function readAndShrink(file) {
    return new Promise(function (resolve) {
      if (!/^image\//.test(file.type)) return resolve(null);
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var w = img.width, h = img.height, k = Math.min(1, MAX_SIDE / Math.max(w, h));
          var c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
          var ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = function () { resolve(null); };
        img.src = fr.result;
      };
      fr.onerror = function () { resolve(null); };
      fr.readAsDataURL(file);
    });
  }
  function renderChips() {
    if (!chipsBox) return;
    chipsBox.innerHTML = pending.map(function (u, i) { return '<div class="zpu-chip"><img alt="Picha ' + (i + 1) + '" src="' + u + '"><button type="button" data-i="' + i + '" aria-label="Ondoa picha">×</button></div>'; }).join('');
    document.querySelectorAll('.zpu-btn').forEach(function (b) { b.setAttribute('aria-pressed', pending.length ? 'true' : 'false'); b.title = pending.length ? 'Picha ' + pending.length + ' tayari kutumwa' : 'Weka picha'; });
  }
  function clearPending() { pending = []; renderChips(); }
  fileInput.addEventListener('change', function () {
    var files = Array.prototype.slice.call(fileInput.files || [], 0, MAX_IMAGES - pending.length);
    Promise.all(files.map(readAndShrink)).then(function (arr) {
      arr.forEach(function (u) { if (u && pending.length < MAX_IMAGES) pending.push(u); });
      fileInput.value = ''; renderChips();
      if (chipsBox && activeAnchor) { var inp = activeAnchor.querySelector('textarea,input[type=text],input:not([type])'); if (inp && !inp.value.trim()) inp.placeholder = 'Andika maelezo ya picha (hiari)…'; }
    });
  });

  function attach(inputEl) {
    if (!inputEl || inputEl.dataset.zpuDone) return;
    inputEl.dataset.zpuDone = '1';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'zpu-btn'; btn.title = 'Weka picha'; btn.setAttribute('aria-label', 'Weka picha'); btn.innerHTML = '📎<span class="zpu-lbl">Picha</span>';
    btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); activeAnchor = inputEl.parentElement; if (!chipsBox || !chipsBox.isConnected) { chipsBox = document.createElement('div'); chipsBox.className = 'zpu-chips'; } if (inputEl.parentElement && inputEl.parentElement.parentElement) inputEl.parentElement.parentElement.insertBefore(chipsBox, inputEl.parentElement.nextSibling); renderChips(); fileInput.click(); });
    var row = inputEl.parentElement;
    if (row && getComputedStyle(row).display.indexOf('flex') > -1) row.insertBefore(btn, inputEl); else inputEl.insertAdjacentElement('beforebegin', btn);
    // bandika picha (paste) kwenye sehemu ya kuandika
    inputEl.addEventListener('paste', function (e) {
      var items = (e.clipboardData && e.clipboardData.items) || []; var fs = [];
      for (var i = 0; i < items.length; i++) if (items[i].kind === 'file' && /^image\//.test(items[i].type)) fs.push(items[i].getAsFile());
      if (!fs.length) return; e.preventDefault(); activeAnchor = inputEl.parentElement;
      if (!chipsBox || !chipsBox.isConnected) { chipsBox = document.createElement('div'); chipsBox.className = 'zpu-chips'; inputEl.parentElement.parentElement.insertBefore(chipsBox, inputEl.parentElement.nextSibling); }
      Promise.all(fs.slice(0, MAX_IMAGES - pending.length).map(readAndShrink)).then(function (arr) { arr.forEach(function (u) { if (u && pending.length < MAX_IMAGES) pending.push(u); }); renderChips(); });
    });
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.zpu-chip button'); if (!b) return; pending.splice(+b.dataset.i, 1); renderChips(); });

  var SELECTORS = '#aiInput,#healthInput,#message,#ghChatInput,#gaIn,#acIn,#aiCommand,#ctrIn,#kgIn,[data-zp-ai-input]';
  function scan() { document.querySelectorAll(SELECTORS).forEach(attach); }
  scan();
  document.addEventListener('DOMContentLoaded', scan);
  new MutationObserver(function () { scan(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
