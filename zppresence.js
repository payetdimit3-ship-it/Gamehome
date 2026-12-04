/* LIFEISGAMETZ — Wageni (Live): nani yupo kwenye website sasa na nani alikuja zamani.
 * Kila ukurasa unatuma "heartbeat" nyepesi kila sekunde ~45 (tab ikiwa wazi). Data iko kwenye RAM na inahifadhiwa kwenye
 * visitors.json kila dakika 3 — kwa hiyo haileti mzigo kwenye server. IP haihifadhiwi kamili (sehemu ya mwisho inafichwa).
 */
module.exports = function init(ctx) {
  const { app, crypto, readJson, writeJson, getUserByToken, getIP } = ctx;
  const FILE = 'visitors.json';
  const ONLINE_MS = 90 * 1000;            // aliyetuma heartbeat ndani ya sekunde 90 = yupo sasa
  const SESSION_MS = 30 * 60 * 1000;      // baada ya dakika 30 bila shughuli, kipindi kinaisha na kuingia kwenye historia
  const day = (t) => new Date(t || Date.now()).toISOString().slice(0, 10);
  const isAdmin = (req) => { const u = getUserByToken(req); return u && u.isAdmin ? u : null; };

  const saved = readJson(FILE, {}) || {};
  const live = new Map();                                        // vid -> kipindi kinachoendelea
  let recent = Array.isArray(saved.recent) ? saved.recent : [];  // vipindi vilivyokwisha (vya karibuni mwanzoni mwa array = vya zamani)
  const daily = saved.daily && typeof saved.daily === 'object' ? saved.daily : {};
  const todayVids = new Set(saved.todayDate === day() && Array.isArray(saved.todayVids) ? saved.todayVids : []);
  let dirty = false;

  const maskIp = (ip) => { ip = String(ip || ''); if (ip.includes(':')) return ip.split(':').slice(0, 3).join(':') + ':…'; const p = ip.split('.'); return p.length === 4 ? p[0] + '.' + p[1] + '.' + p[2] + '.•' : '—'; };
  function parseUa(ua) {
    ua = String(ua || '');
    const bot = /bot|crawl|spider|slurp|facebookexternalhit|preview|monitor|uptime|headless|lighthouse|curl|wget|python|axios/i.test(ua);
    const device = /iPad|Tablet/i.test(ua) ? 'Tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'Simu' : 'Kompyuta';
    const os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iOS/i.test(ua) ? 'iOS' : /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'Mac' : /Linux/i.test(ua) ? 'Linux' : '';
    const br = /Edg\//i.test(ua) ? 'Edge' : /OPR\/|Opera/i.test(ua) ? 'Opera' : /SamsungBrowser/i.test(ua) ? 'Samsung' : /Chrome\//i.test(ua) ? 'Chrome' : /Firefox\//i.test(ua) ? 'Firefox' : /Safari\//i.test(ua) ? 'Safari' : '';
    return { bot, device, label: [device, os, br].filter(Boolean).join(' • ') };
  }
  const cleanPath = (p) => { p = String(p || '/').split('?')[0].split('#')[0].slice(0, 80); return /^\/[\w\-./]*$/.test(p) ? p : '/'; };
  const cleanTitle = (t) => String(t || '').replace(/<[^>]*>/g, '').slice(0, 70);
  const countryOf = (req) => String(req.headers['cf-ipcountry'] || req.headers['x-vercel-ip-country'] || req.headers['x-country-code'] || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2) || '';
  const guestName = (vid) => 'Mgeni #' + crypto.createHash('sha1').update(vid).digest('hex').slice(0, 4).toUpperCase();

  function bumpDaily(path, isNewVisitor) {
    const d = day(), h = new Date().getUTCHours();
    const r = daily[d] || (daily[d] = { visitors: 0, views: 0, hours: new Array(24).fill(0), pages: {} });
    r.views++; r.hours[h]++; if (isNewVisitor) r.visitors++;
    if (r.pages[path] !== undefined || Object.keys(r.pages).length < 60) r.pages[path] = (r.pages[path] || 0) + 1;
    const keys = Object.keys(daily).sort(); while (keys.length > 60) delete daily[keys.shift()];
    dirty = true;
  }
  function archive(s) { if (s.views > 0) { recent.push({ vid: s.vid, name: s.name, email: s.email, ip: s.ip, country: s.country, device: s.device, first: s.first, last: s.last, views: s.views, pages: s.pages.slice(-12) }); if (recent.length > 800) recent = recent.slice(-800); dirty = true; } }

  const rate = new Map();
  app.post('/api/presence', (req, res) => {
    res.status(204).end();
    try {
      const b = req.body || {}, vid = String(b.vid || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
      if (vid.length < 8) return;
      const ip = getIP(req), ua = parseUa(req.headers['user-agent']);
      if (ua.bot) return;
      const now = Date.now(), r = rate.get(ip) || { t: now, n: 0 }; if (now - r.t > 60000) { r.t = now; r.n = 0; } r.n++; rate.set(ip, r); if (r.n > 40) return;
      const user = getUserByToken(req);
      if (user && (user.isAdmin || user.isStaff)) return;            // wewe na staff wako hamhesabiwi
      const path = cleanPath(b.path);
      if (/^\/(admin|staff)/i.test(path)) return;
      let s = live.get(vid);
      if (s && now - s.last > SESSION_MS) { archive(s); live.delete(vid); s = null; }
      const newVisitor = !todayVids.has(vid);
      if (newVisitor) { todayVids.add(vid); if (todayVids.size > 30000) todayVids.clear(); }
      if (!s) { s = { vid, first: now, last: now, views: 0, pages: [] }; live.set(vid, s); }
      s.last = now; s.ip = maskIp(ip); s.country = countryOf(req) || s.country || ''; s.device = ua.label;
      s.name = user ? user.name : guestName(vid); s.email = user ? user.email : ''; s.logged = !!user;
      if (b.hit || s.page !== path) { s.views++; s.pages.push({ p: path, t: cleanTitle(b.title), at: now }); if (s.pages.length > 30) s.pages.shift(); bumpDaily(path, newVisitor); }
      s.page = path; s.title = cleanTitle(b.title) || s.title || '';
    } catch (e) {}
  });

  let curDay = day();
  setInterval(() => {
    const now = Date.now();
    for (const [k, s] of live) if (now - s.last > SESSION_MS) { archive(s); live.delete(k); }
    for (const [k, v] of rate) if (now - v.t > 120000) rate.delete(k);
    if (day() !== curDay) { curDay = day(); todayVids.clear(); dirty = true; }
  }, 60 * 1000).unref();

  function flush() {
    if (!dirty) return Promise.resolve(); dirty = false;
    return writeJson(FILE, { recent: recent.slice(-800), daily, todayDate: day(), todayVids: [...todayVids] }).catch(() => {});
  }
  setInterval(flush, 3 * 60 * 1000).unref();
  ['SIGTERM', 'SIGINT'].forEach(sg => process.once(sg, () => { try { for (const s of live.values()) archive(s); dirty = true; flush(); } catch (e) {} }));

  app.get('/api/admin/visitors', (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const now = Date.now();
    const view = (s) => ({ vid: s.vid, name: s.name, email: s.email, logged: !!s.logged, ip: s.ip, country: s.country, device: s.device, page: s.page, title: s.title, first: s.first, last: s.last, views: s.views, pages: s.pages.slice(-6) });
    const all = [...live.values()].sort((a, b) => b.last - a.last);
    const online = all.filter(s => now - s.last <= ONLINE_MS).map(view);
    const idle = all.filter(s => now - s.last > ONLINE_MS).slice(0, 40).map(view);
    const days = Object.keys(daily).sort().slice(-7).map(k => ({ day: k, visitors: daily[k].visitors, views: daily[k].views }));
    const t = daily[day()] || { visitors: 0, views: 0, hours: new Array(24).fill(0), pages: {} };
    const topPages = Object.entries(t.pages).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([p, n]) => ({ page: p, views: n }));
    res.set('Cache-Control', 'no-store');
    res.json({ success: true, now, online, idle, recent: recent.slice(-120).reverse(), today: { visitors: t.visitors, views: t.views, hours: t.hours }, days, topPages, loggedOnline: online.filter(o => o.logged).length });
  });

  return { onlineCount: () => [...live.values()].filter(s => Date.now() - s.last <= ONLINE_MS).length };
};
