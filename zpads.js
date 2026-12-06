/* LIFEISGAMETZ — Matangazo (Ads) kwa downloads za games za BURE.
 * Mteja anatazama tangazo kwa sekunde N → server inathibitisha muda (hawezi kuruka kwa JS) → ndipo links zinatolewa.
 * Matangazo: (1) code ya ad network (Adsterra, Monetag, AdSense n.k.) inayoonyeshwa ndani ya iframe iliyotengwa (sandbox),
 *            (2) matangazo yako mwenyewe (picha/video + link) ya watangazaji unaowauzia moja kwa moja.
 */
module.exports = function init(ctx) {
  const { app, crypto, readJson, writeJson, getUserByToken, getIP, cleanPublicText } = ctx;
  const resolve = ctx.resolveFileUrl || (u => u);
  const readShared = ctx.readJsonShared || readJson;
  const FILE = 'ads.json';
  const DEFAULTS = { enabled: false, mode: 'display', seconds: 15, grantMinutes: 30, networkHtml: "<script>\n  atOptions = {\n    'key' : 'b7c2269e09736640cb88f97627ba134e',\n    'format' : 'iframe',\n    'height' : 600,\n    'width' : 160,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bellnewyork.org/22/b7c2269e09736640cb88f97627ba134e\"></script>", networkName: 'Adsterra', ecpm: 0, currency: 'USD', minGapSec: 3 };
  const isAdmin = req => { const u = getUserByToken(req); return u && u.isAdmin ? u : null; };
  const day = () => new Date().toISOString().slice(0, 10);
  // State inakaa kwenye RAM; takwimu zinaandikwa kila sekunde 15 (si kila view) ili server isizidiwe
  let _st = null, _dirty = false, _tm = null;
  const load = () => { if (!_st) { const d = readJson(FILE, {}) || {}; _st = { settings: { ...DEFAULTS, ...(d.settings || {}) }, ads: Array.isArray(d.ads) ? d.ads : [], stats: d.stats || {} }; } return _st; };
  function flush() { if (!_dirty || !_st) return Promise.resolve(); _dirty = false; return writeJson(FILE, _st).catch(() => {}); }
  function save(d, now) { _dirty = true; if (now) return flush(); if (!_tm) _tm = setTimeout(() => { _tm = null; flush(); }, 15000); return Promise.resolve(); }
  ['SIGTERM', 'SIGINT'].forEach(sg => process.once(sg, () => { try { flush(); } catch (e) {} }));
  function bump(d, field, n, adId) {
    const k = day(); d.stats[k] = d.stats[k] || { starts: 0, completes: 0, clicks: 0 }; d.stats[k][field] = (d.stats[k][field] || 0) + (n || 1);
    const keys = Object.keys(d.stats).sort(); while (keys.length > 120) delete d.stats[keys.shift()];
    if (adId) { const a = d.ads.find(x => x.id === adId); if (a) a[field === 'starts' ? 'views' : field === 'clicks' ? 'clicks' : 'completes'] = (a[field === 'starts' ? 'views' : field === 'clicks' ? 'clicks' : 'completes'] || 0) + (n || 1); }
  }
  function gateOn() { const s = load().settings; return !!s.enabled && s.mode === 'gate'; }
  function linksOf(p) {
    const out = []; (p.links || []).forEach(l => { const u = l && resolve(l.url); if (u && /^(https?:\/\/|\/uploads\/)/i.test(u)) out.push({ label: String(l.label || 'Download').slice(0, 60), url: u }); });
    const dl = p.downloadLink && resolve(p.downloadLink);
    if (dl && /^(https?:\/\/|\/uploads\/)/i.test(dl) && !out.some(l => l.url === dl)) out.unshift({ label: p.downloadLabel || 'Download', url: dl });
    return out;
  }
  const isFreeProduct = (p, freeAll) => p && (p.status || 'live') === 'live' && (p.free || (freeAll && (!p.section || p.section === 'shop') && linksOf(p).length));

  const sessions = new Map();   // token -> {ip, pid, adId, t0, seconds, done}
  const grants = new Map();     // ip|pid -> expiry
  const rate = new Map();
  setInterval(() => { const n = Date.now(); for (const [k, v] of sessions) if (n - v.t0 > 3600e3) sessions.delete(k); for (const [k, v] of grants) if (v < n) grants.delete(k); for (const [k, v] of rate) if (n - v.t > 3600e3) rate.delete(k); }, 10 * 60 * 1000).unref();

  function pickAd(d) {
    const pool = d.ads.filter(a => a.active !== false && (a.type === 'html' || a.mediaUrl || a.html));
    if (d.settings.networkHtml) { for (let i = 0; i < Math.max(1, Math.ceil(pool.length / 2) || 1); i++) pool.push({ id: 'network', type: 'html', title: d.settings.networkName || 'Tangazo', html: d.settings.networkHtml, link: '' }); }
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
  }
  const dim = h => { const w = /['"]width['"]\s*:\s*(\d{2,4})/.exec(h || ''), t = /['"]height['"]\s*:\s*(\d{2,4})/.exec(h || ''); return { w: w ? +w[1] : 0, h: t ? +t[1] : 0 }; };
  const publicAd = a => a ? { id: a.id, type: a.type, title: a.title || 'Tangazo', mediaUrl: a.type === 'html' ? '' : a.mediaUrl, html: a.type === 'html' ? String(a.html || '') : '', hasLink: !!a.link, ...(a.type === 'html' ? dim(a.html) : {}) } : null;

  app.get('/api/ads/config', (req, res) => { const s = load().settings; res.json({ success: true, enabled: !!s.enabled, mode: s.mode, seconds: s.seconds }); });
  // Tangazo la kawaida (banner) kando ya download — mteja habanwi, hakuna kusubiri
  const slotRate = new Map();
  app.get('/api/ads/slot', (req, res) => {
    const d = load(); if (!d.settings.enabled) return res.json({ success: true, ad: null });
    const ip = getIP(req), n = (slotRate.get(ip) || 0) + 1; slotRate.set(ip, n); if (n > 200) return res.json({ success: true, ad: null });
    const ad = pickAd(d); if (!ad) return res.json({ success: true, ad: null });
    bump(d, 'slots', 1, null); save(d);
    res.set('Cache-Control', 'no-store'); res.json({ success: true, ad: publicAd(ad) });
  });
  setInterval(() => slotRate.clear(), 60 * 60 * 1000).unref();

  app.post('/api/ads/start', (req, res) => {
    const ip = getIP(req), pid = String((req.body || {}).productId || '').slice(0, 80);
    const r = rate.get(ip) || { t: Date.now(), n: 0 }; r.n++; rate.set(ip, r);
    if (r.n > 120) return res.status(429).json({ error: 'Maombi mengi. Jaribu baadaye.' });
    const prods = readShared('products.json', {}), p = prods[pid];
    const freeAll = !!(((readShared('settings.json', {}) || {}).store || {}).freeAll);
    if (!isFreeProduct(p, freeAll)) return res.status(404).json({ error: 'Game hii haipo kwenye Free Games' });
    if (ctx.requireLogin && ctx.requireLogin() && !getUserByToken(req)) return res.status(401).json({ needLogin: true, error: 'Jisajili au ingia kwanza ili kupakua.' });
    const d = load();
    if (!d.settings.enabled || d.settings.mode !== 'gate') return res.json({ success: true, skip: true, links: linksOf(p) });
    if ((grants.get(ip + '|' + pid) || 0) > Date.now()) return res.json({ success: true, skip: true, links: linksOf(p) });
    if (!linksOf(p).length) return res.status(404).json({ error: 'Link bado haijawekwa' });
    const ad = pickAd(d);
    if (!ad) return res.json({ success: true, skip: true, links: linksOf(p) });   // hakuna tangazo → usimzuie mteja
    const token = crypto.randomBytes(16).toString('hex');
    sessions.set(token, { ip, pid, adId: ad.id, t0: Date.now(), seconds: d.settings.seconds, done: false });
    bump(d, 'starts', 1, ad.id); save(d);
    res.json({ success: true, token, seconds: d.settings.seconds, ad: publicAd(ad), name: p.name });
  });

  app.post('/api/ads/click', (req, res) => {
    const s = sessions.get(String((req.body || {}).token || ''));
    if (!s || s.ip !== getIP(req) || s.clicked) return res.json({ success: true });
    s.clicked = true; const d = load(); bump(d, 'clicks', 1, s.adId); save(d);
    const ad = d.ads.find(a => a.id === s.adId);
    res.json({ success: true, url: ad && /^https?:\/\//i.test(ad.link || '') ? ad.link : '' });
  });

  app.post('/api/ads/complete', (req, res) => {
    const token = String((req.body || {}).token || ''), s = sessions.get(token);
    if (!s || s.ip !== getIP(req)) return res.status(400).json({ error: 'Kipindi cha tangazo kimeisha. Anza tena.' });
    const wait = s.seconds * 1000 - (Date.now() - s.t0);
    if (wait > 800) return res.status(425).json({ error: 'Bado sekunde ' + Math.ceil(wait / 1000) + ' za tangazo.', wait: Math.ceil(wait / 1000) });
    if (s.done) return res.status(409).json({ error: 'Tayari imekamilika' });
    s.done = true;
    const p = readShared('products.json', {})[s.pid]; if (!p) return res.status(404).json({ error: 'Game haipatikani' });
    const d = load(); bump(d, 'completes', 1, s.adId); save(d);
    grants.set(s.ip + '|' + s.pid, Date.now() + Math.max(1, d.settings.grantMinutes) * 60000);
    sessions.delete(token);
    res.json({ success: true, links: linksOf(p) });
  });

  /* ---- Admin ---- */
  const sum = (st, from) => Object.entries(st).filter(([k]) => k >= from).reduce((a, [, v]) => ({ starts: a.starts + (v.starts || 0), completes: a.completes + (v.completes || 0), clicks: a.clicks + (v.clicks || 0), slots: a.slots + (v.slots || 0) }), { starts: 0, completes: 0, clicks: 0, slots: 0 });
  app.get('/api/admin/ads', (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const d = load(), now = Date.now(), iso = n => new Date(now - n * 86400000).toISOString().slice(0, 10);
    const t = sum(d.stats, day()), w = sum(d.stats, iso(6)), m = sum(d.stats, iso(29)), all = sum(d.stats, '0');
    const est = x => +((x.completes + x.slots) * (Number(d.settings.ecpm) || 0) / 1000).toFixed(2);
    res.json({ success: true, settings: d.settings, ads: d.ads, stats: { today: t, week: w, month: m, all, est: { today: est(t), week: est(w), month: est(m), all: est(all) } }, daily: Object.entries(d.stats).sort().slice(-14).map(([k, v]) => ({ day: k, ...v })) });
  });
  app.put('/api/admin/ads/settings', async (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const b = req.body || {}, d = load(), s = d.settings;
    if (b.enabled !== undefined) s.enabled = !!b.enabled;
    if (b.mode !== undefined) s.mode = b.mode === 'gate' ? 'gate' : 'display';
    if (b.seconds !== undefined) s.seconds = Math.max(5, Math.min(60, Number(b.seconds) || 15));
    if (b.grantMinutes !== undefined) s.grantMinutes = Math.max(1, Math.min(1440, Number(b.grantMinutes) || 30));
    if (b.ecpm !== undefined) s.ecpm = Math.max(0, Math.min(1000, Number(b.ecpm) || 0));
    if (b.currency !== undefined) s.currency = cleanPublicText(b.currency, 5) || 'USD';
    if (b.networkName !== undefined) s.networkName = cleanPublicText(b.networkName, 40);
    if (b.networkHtml !== undefined) s.networkHtml = String(b.networkHtml || '').slice(0, 8000);
    await save(d, true); res.json({ success: true, settings: s });
  });
  app.post('/api/admin/ads', async (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const b = req.body || {}, type = ['image', 'video', 'html'].includes(b.type) ? b.type : 'image';
    const media = String(b.mediaUrl || '').trim().slice(0, 1500), link = String(b.link || '').trim().slice(0, 1500);
    if (type !== 'html' && !/^(https?:\/\/|\/uploads\/)/i.test(media)) return res.status(400).json({ error: 'Weka link ya picha/video (au upload kwanza)' });
    if (type === 'html' && !String(b.html || '').trim()) return res.status(400).json({ error: 'Weka code ya tangazo' });
    if (link && !/^https?:\/\//i.test(link)) return res.status(400).json({ error: 'Link ya tangazo lazima ianze na https://' });
    const d = load();
    d.ads.push({ id: 'ad' + Date.now().toString(36) + crypto.randomBytes(2).toString('hex'), type, title: cleanPublicText(b.title, 80) || 'Tangazo', advertiser: cleanPublicText(b.advertiser, 80), mediaUrl: type === 'html' ? '' : media, html: type === 'html' ? String(b.html).slice(0, 8000) : '', link, active: true, views: 0, completes: 0, clicks: 0, created: new Date().toISOString() });
    await save(d, true); res.json({ success: true });
  });
  app.put('/api/admin/ads/:id', async (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const d = load(), a = d.ads.find(x => x.id === req.params.id); if (!a) return res.status(404).json({ error: 'Tangazo halipo' });
    if ((req.body || {}).active !== undefined) a.active = !!req.body.active;
    await save(d, true); res.json({ success: true });
  });
  app.delete('/api/admin/ads/:id', async (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const d = load(); d.ads = d.ads.filter(x => x.id !== req.params.id); await save(d, true); res.json({ success: true });
  });

  const state = () => { const d = load(); return { enabled: !!d.settings.enabled, mode: d.settings.mode, hasAd: !!(d.settings.networkHtml || d.ads.some(x => x.active !== false)) }; };
  return { gateOn, linksOf, state };
};
