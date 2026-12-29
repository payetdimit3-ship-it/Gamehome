// 📧 Free Cloud Email (kupokea tu)
const express = require('express'), crypto = require('crypto');
module.exports = function (app, { readJson, writeJson, getUserByToken, requireAdmin }) {
  const { simpleParser } = require('mailparser');
  const load = () => Object.assign({ cfg: { hours: 24, price: 500, unlimited: 10000, video: '', info: '' }, boxes: {}, codes: {}, redeemed: {} }, readJson('mail.json', {}));
  const save = d => writeJson('mail.json', d);
  const domain = () => String(process.env.MAIL_DOMAIN || '').toLowerCase();
  const sweep = d => { for (const a in d.boxes) if (d.boxes[a].exp < Date.now()) delete d.boxes[a].msgs; };
  function rights(d, email) {
    const items = readJson('orders.json', []).filter(o => o.customer === email && o.status === 'successful').flatMap(o => o.items || []);
    const mine = Object.values(d.boxes).filter(b => b.user === email);
    const bought = items.filter(i => i.id === 'mail-one').reduce((n, i) => n + (Number(i.qty) || 1), 0);
    const credits = bought + (d.redeemed[email] || 0) - mine.filter(b => b.src === 'credit').length;
    return { unlimited: items.some(i => i.id === 'mail-unlimited'), free: !mine.some(b => b.src === 'free'), credits: Math.max(0, credits) };
  }
  const auth = fn => (req, res) => { const u = getUserByToken(req); if (!u) return res.status(401).json({ error: 'Ingia kwanza' }); return fn(req, res, u); };

  app.get('/api/mail', auth((req, res, u) => {
    const d = load(); sweep(d);
    const boxes = Object.entries(d.boxes).filter(([, b]) => b.user === u.email && b.exp > Date.now()).map(([address, b]) => ({ address, exp: b.exp, msgs: b.msgs || [] })).sort((a, b) => b.exp - a.exp);
    res.json({ success: true, ready: !!(domain() && process.env.MAIL_WEBHOOK_SECRET), cfg: d.cfg, rights: rights(d, u.email), boxes });
  }));
  app.post('/api/mail/new', auth(async (req, res, u) => {
    if (!domain() || !process.env.MAIL_WEBHOOK_SECRET) return res.status(503).json({ error: 'Huduma ya email bado haijawashwa.' });
    const d = load(), r = rights(d, u.email);
    const src = r.unlimited ? 'unlimited' : r.free ? 'free' : r.credits > 0 ? 'credit' : null;
    if (!src) return res.status(402).json({ error: 'Umetumia email yako ya bure. Lipia au weka code.' });
    if (Object.values(d.boxes).filter(b => b.user === u.email && Date.now() - b.created < 86400000).length >= 20) return res.status(429).json({ error: 'Kikomo ni email 20 kwa siku.' });
    let a; do { a = 'c' + crypto.randomBytes(5).toString('hex') + '@' + domain(); } while (d.boxes[a]);
    d.boxes[a] = { user: u.email, src, created: Date.now(), exp: Date.now() + d.cfg.hours * 3600000, msgs: [] };
    sweep(d); await save(d); res.json({ success: true, address: a });
  }));
  app.post('/api/mail/redeem', auth(async (req, res, u) => {
    const d = load(), k = String(req.body.code || '').trim().toUpperCase(), c = Object.prototype.hasOwnProperty.call(d.codes, k) ? d.codes[k] : null;
    if (!c || c.used.length >= c.max || c.used.includes(u.email)) return res.status(400).json({ error: 'Code si sahihi au imeshatumika.' });
    c.used.push(u.email); d.redeemed[u.email] = (d.redeemed[u.email] || 0) + 1; await save(d); res.json({ success: true });
  }));
  // Barua zinazoingia kutoka Cloudflare Email Worker
  app.post('/api/mail/inbound', express.raw({ type: 'message/rfc822', limit: '2mb' }), async (req, res) => {
    const s = process.env.MAIL_WEBHOOK_SECRET, got = String(req.headers['x-mail-secret'] || '');
    if (!s || got !== s || !Buffer.isBuffer(req.body)) return res.status(403).json({ error: 'forbidden' });
    try {
      const m = await simpleParser(req.body), to = String(req.headers['x-mail-to'] || '').toLowerCase();
      const d = load(), b = d.boxes[to];
      if (!b || b.exp < Date.now()) return res.status(404).json({ error: 'no box' });
      const text = String(m.text || '').slice(0, 8000), subject = String(m.subject || '').slice(0, 200);
      const code = ((subject + ' ' + text).match(/(?:code|otp|pin|msimbo)\D{0,40}?\b(\d{4,8})\b/i) || (subject + ' ' + text).match(/\b(\d{6})\b/) || [])[1] || '';
      b.msgs = [{ from: String(m.from?.text || '').slice(0, 200), subject, text, code, at: Date.now() }, ...(b.msgs || [])].slice(0, 20);
      sweep(d); await save(d); res.json({ success: true });
    } catch (e) { console.error('mail:', e.message); res.status(500).json({ error: 'error' }); }
  });
  app.get('/api/admin/mail', requireAdmin, (req, res) => { const d = load(); res.json({ cfg: d.cfg, codes: d.codes, total: Object.keys(d.boxes).length, domain: domain() }); });
  app.post('/api/admin/mail', requireAdmin, async (req, res) => {
    const d = load(), b = req.body || {}, n = (v, def) => Number(v) > 0 ? Number(v) : def;
    d.cfg = { hours: n(b.hours, d.cfg.hours), price: n(b.price, d.cfg.price), unlimited: n(b.unlimited, d.cfg.unlimited), video: String(b.video ?? d.cfg.video).slice(0, 600), info: String(b.info ?? d.cfg.info).slice(0, 3000) };
    String(b.codes || '').split(/[\s,]+/).filter(x => /^[A-Za-z0-9-]{4,30}$/.test(x)).forEach(x => { d.codes[x.toUpperCase()] ||= { max: n(b.uses, 1), used: [] }; });
    const p = readJson('products.json', {});
    for (const [id, name, price] of [['mail-one', 'Cloud Email 1', d.cfg.price], ['mail-unlimited', 'Cloud Email Unlimited', d.cfg.unlimited]]) p[id] = { ...p[id], id, name, price, type: 'Email', section: 'mail', status: 'active' };
    await writeJson('products.json', p); await save(d); res.json({ success: true });
  });
};
