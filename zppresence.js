/* LIFEISGAMETZ — Wageni (Live) + Historia ya muda mrefu.
 * • Live: nani yupo sasa (heartbeat kila ~45s kutoka kila ukurasa).
 * • Historia: takwimu za kila siku (hadi siku 800), vipindi vya wageni (hadi 4000 vya karibuni), na wateja wanaotembelea mara kwa mara.
 * Data ya live iko RAM; historia inahifadhiwa kwenye visitors_history.json kila dakika 15 (si kila ombi) ili server isizidiwe.
 * Siku zinahesabiwa kwa saa za Tanzania (UTC+3). IP haihifadhiwi kamili.
 */
module.exports = function init(ctx) {
  const { app, crypto, readJson, writeJson, getUserByToken, getIP } = ctx;
  const FILE = 'visitors.json', HFILE = 'visitors_history.json';
  const TZ = 3 * 3600 * 1000;                      // Tanzania = UTC+3
  const ONLINE_MS = 90 * 1000, SESSION_MS = 30 * 60 * 1000;
  const MAX_DAYS = 800, MAX_SESS = 4000, MAX_USERS = 4000;
  const dayOf = (t) => new Date((t || Date.now()) + TZ).toISOString().slice(0, 10);
  const hourOf = (t) => new Date((t || Date.now()) + TZ).getUTCHours();
  const isAdmin = (req) => { const u = getUserByToken(req); return u && u.isAdmin ? u : null; };

  function compact(s) { return { n: s.name, e: s.email || '', ip: s.ip, c: s.country || '', d: s.device || '', f: s.first, l: s.last, v: s.views, p: (s.pages || []).map(x => x.p || x).slice(-8), g: s.logged ? 1 : 0 }; }
  const saved = readJson(FILE, {}) || {};
  const hist = readJson(HFILE, null) || {};
  const live = new Map();
  const daily = hist.daily && typeof hist.daily === 'object' ? hist.daily : (saved.daily && typeof saved.daily === 'object' ? saved.daily : {});
  let sessions = Array.isArray(hist.sessions) ? hist.sessions : (Array.isArray(saved.recent) ? saved.recent.map(compact) : []);
  const users = hist.users && typeof hist.users === 'object' ? hist.users : {};
  const todayVids = new Set(saved.todayDate === dayOf() && Array.isArray(saved.todayVids) ? saved.todayVids : []);
  let dirtyLive = false, dirtyHist = false, curDay = dayOf();

  const maskIp = (ip) => { ip = String(ip || ''); if (ip.includes(':')) return ip.split(':').slice(0, 3).join(':') + ':…'; const p = ip.split('.'); return p.length === 4 ? p[0] + '.' + p[1] + '.' + p[2] + '.•' : '—'; };
  function parseUa(ua) {
    ua = String(ua || '');
    const bot = /bot|crawl|spider|slurp|facebookexternalhit|preview|monitor|uptime|headless|lighthouse|curl|wget|python|axios/i.test(ua);
    const kind = /iPad|Tablet/i.test(ua) ? 'Tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'Simu' : 'Kompyuta';
    const os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iOS/i.test(ua) ? 'iOS' : /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'Mac' : /Linux/i.test(ua) ? 'Linux' : '';
    const br = /Edg\//i.test(ua) ? 'Edge' : /OPR\/|Opera/i.test(ua) ? 'Opera' : /SamsungBrowser/i.test(ua) ? 'Samsung' : /Chrome\//i.test(ua) ? 'Chrome' : /Firefox\//i.test(ua) ? 'Firefox' : /Safari\//i.test(ua) ? 'Safari' : '';
    return { bot, kind, label: [kind, os, br].filter(Boolean).join(' • ') };
  }
  const cleanPath = (p) => { p = String(p || '/').split('?')[0].split('#')[0].slice(0, 80); return /^\/[\w\-./]*$/.test(p) ? p : '/'; };
  const cleanTitle = (t) => String(t || '').replace(/<[^>]*>/g, '').slice(0, 70);
  const countryOf = (req) => String(req.headers['cf-ipcountry'] || req.headers['x-vercel-ip-country'] || req.headers['x-country-code'] || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2) || '';
  const guestName = (vid) => 'Mgeni #' + crypto.createHash('sha1').update(vid).digest('hex').slice(0, 4).toUpperCase();
  const inc = (o, k, n) => { if (o[k] !== undefined || Object.keys(o).length < 40) o[k] = (o[k] || 0) + (n || 1); };

  function dayRec(d) { return daily[d] || (daily[d] = { visitors: 0, views: 0, newV: 0, retV: 0, logged: 0, hours: new Array(24).fill(0), pages: {}, devices: {}, countries: {} }); }
  function trimDays() { const keys = Object.keys(daily).sort(); while (keys.length > MAX_DAYS) delete daily[keys.shift()]; }
  function bumpView(path) {
    const r = dayRec(dayOf()); r.views++; r.hours[hourOf()]++;
    if (r.pages[path] !== undefined || Object.keys(r.pages).length < 60) r.pages[path] = (r.pages[path] || 0) + 1;
    dirtyHist = true;
  }
  function bumpVisitor(ua, country, user, returning) {
    const r = dayRec(dayOf()); r.visitors++; returning ? (r.retV = (r.retV || 0) + 1) : (r.newV = (r.newV || 0) + 1);
    if (user) r.logged = (r.logged || 0) + 1;
    r.devices = r.devices || {}; r.countries = r.countries || {};
    inc(r.devices, ua.kind); if (country) inc(r.countries, country);
    trimDays(); dirtyHist = true;
  }
  function archive(s) {
    if (!(s.views > 0)) return;
    sessions.push(compact(s)); if (sessions.length > MAX_SESS) sessions = sessions.slice(-MAX_SESS);
    if (s.logged && s.email) {
      const u = users[s.email] || (users[s.email] = { name: s.name, visits: 0, views: 0, first: s.first, last: s.last });
      u.name = s.name; u.visits++; u.views += s.views; u.last = Math.max(u.last || 0, s.last);
      const ks = Object.keys(users); if (ks.length > MAX_USERS) ks.sort((a, b) => (users[a].last || 0) - (users[b].last || 0)).slice(0, ks.length - MAX_USERS).forEach(k => delete users[k]);
    }
    dirtyHist = true; dirtyLive = true;
  }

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
      if (user && (user.isAdmin || user.isStaff)) return;
      const path = cleanPath(b.path);
      if (/^\/(admin|staff)/i.test(path)) return;
      let s = live.get(vid);
      if (s && now - s.last > SESSION_MS) { archive(s); live.delete(vid); s = null; }
      const today = dayOf(), newToday = !todayVids.has(vid);
      const country = countryOf(req) || (s && s.country) || '';
      if (newToday) {
        todayVids.add(vid); if (todayVids.size > 30000) todayVids.clear();
        const fd = /^\d{4}-\d{2}-\d{2}$/.test(String(b.fd || '')) ? b.fd : today;   // siku ya kwanza kifaa hiki kilipotembelea
        bumpVisitor(ua, country, !!user, fd < today); dirtyLive = true;
      }
      if (!s) { s = { vid, first: now, last: now, views: 0, pages: [] }; live.set(vid, s); }
      s.last = now; s.ip = maskIp(ip); s.country = country; s.device = ua.label;
      s.name = user ? user.name : guestName(vid); s.email = user ? user.email : ''; s.logged = !!user;
      if (b.hit || s.page !== path) { s.views++; s.pages.push({ p: path, t: cleanTitle(b.title), at: now }); if (s.pages.length > 30) s.pages.shift(); bumpView(path); }
      s.page = path; s.title = cleanTitle(b.title) || s.title || '';
    } catch (e) {}
  });

  setInterval(() => {
    const now = Date.now();
    for (const [k, s] of live) if (now - s.last > SESSION_MS) { archive(s); live.delete(k); }
    for (const [k, v] of rate) if (now - v.t > 120000) rate.delete(k);
    if (dayOf() !== curDay) { curDay = dayOf(); todayVids.clear(); dirtyLive = true; }
  }, 60 * 1000).unref();

  function flushLive() { if (!dirtyLive) return; dirtyLive = false; writeJson(FILE, { todayDate: dayOf(), todayVids: [...todayVids] }).catch(() => {}); }
  function flushHist() { if (!dirtyHist) return; dirtyHist = false; writeJson(HFILE, { daily, sessions, users }).catch(() => {}); }
  setInterval(flushLive, 3 * 60 * 1000).unref();
  setInterval(flushHist, 15 * 60 * 1000).unref();
  ['SIGTERM', 'SIGINT'].forEach(sg => process.once(sg, () => { try { for (const s of live.values()) archive(s); dirtyLive = dirtyHist = true; flushLive(); flushHist(); } catch (e) {} }));

  /* ───────── Admin: live ───────── */
  app.get('/api/admin/visitors', (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const now = Date.now();
    const view = (s) => ({ vid: s.vid, name: s.name, email: s.email, logged: !!s.logged, ip: s.ip, country: s.country, device: s.device, page: s.page, title: s.title, first: s.first, last: s.last, views: s.views, pages: s.pages.slice(-6) });
    const all = [...live.values()].sort((a, b) => b.last - a.last);
    const online = all.filter(s => now - s.last <= ONLINE_MS).map(view);
    const idle = all.filter(s => now - s.last > ONLINE_MS).slice(0, 40).map(view);
    const days = Object.keys(daily).sort().slice(-7).map(k => ({ day: k, visitors: daily[k].visitors, views: daily[k].views }));
    const t = daily[dayOf()] || { visitors: 0, views: 0, hours: new Array(24).fill(0), pages: {} };
    const topPages = Object.entries(t.pages).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([p, n]) => ({ page: p, views: n }));
    const recent = sessions.slice(-120).reverse().map(x => ({ name: x.n, email: x.e, device: x.d, country: x.c, first: x.f, last: x.l, views: x.v, pages: (x.p || []).map(p => ({ p })) }));
    res.set('Cache-Control', 'no-store');
    res.json({ success: true, now, online, idle, recent, today: { visitors: t.visitors, views: t.views, hours: t.hours }, days, topPages, loggedOnline: online.filter(o => o.logged).length });
  });

  /* ───────── Admin: ripoti ya muda mrefu ───────── */
  const okDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ''));
  app.get('/api/admin/visitors/report', (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const to = okDay(req.query.to) ? req.query.to : dayOf();
    let from = okDay(req.query.from) ? req.query.from : dayOf(Date.now() - 29 * 86400000);
    if (from > to) from = to;
    const keys = Object.keys(daily).filter(k => k >= from && k <= to).sort();
    const tot = { visitors: 0, views: 0, newV: 0, retV: 0, logged: 0 }, pages = {}, devices = {}, countries = {}, hours = new Array(24).fill(0);
    const rows = keys.map(k => {
      const r = daily[k]; tot.visitors += r.visitors; tot.views += r.views; tot.newV += r.newV || 0; tot.retV += r.retV || 0; tot.logged += r.logged || 0;
      Object.entries(r.pages || {}).forEach(([p, n]) => { pages[p] = (pages[p] || 0) + n; });
      Object.entries(r.devices || {}).forEach(([p, n]) => { devices[p] = (devices[p] || 0) + n; });
      Object.entries(r.countries || {}).forEach(([p, n]) => { countries[p] = (countries[p] || 0) + n; });
      (r.hours || []).forEach((n, h) => { hours[h] += n; });
      return { day: k, visitors: r.visitors, views: r.views, newV: r.newV || 0, retV: r.retV || 0, logged: r.logged || 0 };
    });
    const best = rows.slice().sort((a, b) => b.visitors - a.visitors)[0] || null;
    const peakHour = hours.indexOf(Math.max(...hours));
    const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => ({ k, v }));
    const topUsers = Object.entries(users).filter(([, u]) => (u.last || 0) >= Date.parse(from + 'T00:00:00+03:00')).sort((a, b) => b[1].visits - a[1].visits).slice(0, 15).map(([e, u]) => ({ email: e, name: u.name, visits: u.visits, views: u.views, last: u.last }));
    res.set('Cache-Control', 'no-store');
    res.json({ success: true, from, to, firstData: Object.keys(daily).sort()[0] || null, rows, totals: tot, avgViews: tot.visitors ? +(tot.views / tot.visitors).toFixed(1) : 0, best, peakHour: tot.views ? peakHour : null, hours, topPages: top(pages, 12), devices: top(devices, 5), countries: top(countries, 10), topUsers });
  });

  app.get('/api/admin/visitors/sessions', (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const to = okDay(req.query.to) ? Date.parse(req.query.to + 'T23:59:59.999+03:00') : Date.now() + 1;
    const from = okDay(req.query.from) ? Date.parse(req.query.from + 'T00:00:00+03:00') : 0;
    const q = String(req.query.q || '').toLowerCase().trim().slice(0, 60);
    const onlyLogged = req.query.logged === '1';
    const size = Math.max(10, Math.min(100, Number(req.query.size) || 50)), page = Math.max(1, Number(req.query.page) || 1);
    const list = sessions.filter(x => x.f >= from && x.f <= to && (!onlyLogged || x.g) && (!q || String(x.n).toLowerCase().includes(q) || String(x.e).toLowerCase().includes(q) || (x.p || []).some(p => p.toLowerCase().includes(q)) || String(x.c).toLowerCase() === q)).reverse();
    res.set('Cache-Control', 'no-store');
    res.json({ success: true, total: list.length, page, size, items: list.slice((page - 1) * size, page * size), oldest: sessions.length ? sessions[0].f : null });
  });

  const summary = () => { const t = daily[dayOf()] || { visitors: 0, views: 0 }; return { online: [...live.values()].filter(s => Date.now() - s.last <= ONLINE_MS).length, todayVisitors: t.visitors, todayViews: t.views }; };
  return { summary, onlineCount: () => [...live.values()].filter(s => Date.now() - s.last <= ONLINE_MS).length };
};
