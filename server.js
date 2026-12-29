/**
 * LIFEISGAMETZ — server.js (V33 full)
 * Express API + static frontend
 *
 * ENV (Render):
 *   PORT, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
 *   CLICKPESA_API_KEY, CLICKPESA_SECRET, CLICKPESA_CHECKSUM_KEY, CLICKPESA_BASE_URL
 *   PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, PAYPAL_MODE (sandbox|live)
 *   LIVESCORE_API_KEY (API-Football), LIVESCORE_API_HOST
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_BUCKET
 *   S3_ENDPOINT, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, S3_BUCKET, S3_PUBLIC_BASE_URL  (Tigris/R2)
 *   DATA_DIR, MEDIA_DIR, PUBLIC_BASE_URL
 */
'use strict';

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const MEDIA_DIR = process.env.MEDIA_DIR || path.join(__dirname, 'media');
const JWT_SECRET = process.env.JWT_SECRET || 'change-me-lifeisgametz-secret';
const PUBLIC_BASE = (process.env.PUBLIC_BASE_URL || '').replace(/\/$/, '');

for (const d of [DATA_DIR, MEDIA_DIR, path.join(MEDIA_DIR, 'uploads')]) {
  try { fs.mkdirSync(d, { recursive: true }); } catch (e) {}
}

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// ---------- JSON store ----------
function dbPath(name) { return path.join(DATA_DIR, name + '.json'); }
function readDB(name, fallback) {
  try {
    const p = dbPath(name);
    if (!fs.existsSync(p)) return fallback;
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) { return fallback; }
}
function writeDB(name, data) {
  const p = dbPath(name);
  const tmp = p + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, p);
}

function getProducts() { return readDB('products', { products: [] }); }
function saveProducts(d) { writeDB('products', d); }
function getOrders() { return readDB('orders', { orders: [] }); }
function saveOrders(d) { writeDB('orders', d); }
function getUsers() { return readDB('users', { users: [] }); }
function saveUsers(d) { writeDB('users', d); }
function getMovies() { return readDB('movies', { movies: [] }); }
function saveMovies(d) { writeDB('movies', d); }
function getAds() {
  return readDB('ads', {
    settings: { enabled: true, mode: 'gate', minSeconds: 5 },
    ads: [],
    stats: {}
  });
}
function saveAds(d) { writeDB('ads', d); }

// Seed admin user
(function seedAdmin() {
  const email = (process.env.ADMIN_EMAIL || 'payetdimit3@gmail.com').toLowerCase();
  const pass = process.env.ADMIN_PASSWORD || 'admin123';
  const db = getUsers();
  if (!db.users.find(u => u.email === email)) {
    db.users.push({
      id: uuidv4(),
      email,
      name: 'Admin',
      passwordHash: hashPass(pass),
      isAdmin: true,
      role: 'admin',
      createdAt: new Date().toISOString()
    });
    saveUsers(db);
    console.log('[seed] admin user:', email);
  }
})();

function hashPass(p) {
  return crypto.createHash('sha256').update(String(p) + JWT_SECRET).digest('hex');
}

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, isAdmin: !!user.isAdmin, role: user.role || (user.isAdmin ? 'admin' : 'user'), name: user.name },
    JWT_SECRET,
    { expiresIn: '30d' }
  );
}

function authOptional(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : h;
  if (!token) { req.user = null; return next(); }
  try { req.user = jwt.verify(token, JWT_SECRET); } catch (e) { req.user = null; }
  next();
}

function authRequired(req, res, next) {
  authOptional(req, res, () => {
    if (!req.user) return res.status(401).json({ success: false, error: 'Ingia kwanza' });
    next();
  });
}

function adminRequired(req, res, next) {
  authRequired(req, res, () => {
    if (!req.user.isAdmin && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Admin only' });
    }
    next();
  });
}

// ---------- Health ----------
app.get('/healthz', (req, res) => res.json({ ok: true, ts: Date.now() }));
app.get('/api/health', (req, res) => res.json({ success: true, version: '33.1' }));

// ---------- Auth ----------
app.post('/api/auth/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const db = getUsers();
  let user = db.users.find(u => u.email === email);
  if (!user) {
    // auto-register on first login if not exists (simple store)
    user = {
      id: uuidv4(),
      email,
      name: email.split('@')[0],
      passwordHash: hashPass(password),
      isAdmin: false,
      role: 'user',
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    saveUsers(db);
  } else if (user.passwordHash !== hashPass(password)) {
    return res.status(401).json({ success: false, error: 'Email au password si sahihi' });
  }
  const token = signToken(user);
  res.json({
    success: true,
    token,
    user: { id: user.id, email: user.email, name: user.name, isAdmin: !!user.isAdmin, role: user.role, phone: user.phone || '' }
  });
});

app.get('/api/auth/me', authRequired, (req, res) => {
  const db = getUsers();
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(401).json({ success: false, error: 'User not found' });
  res.json({
    success: true,
    user: { id: user.id, email: user.email, name: user.name, isAdmin: !!user.isAdmin, role: user.role, phone: user.phone || '' }
  });
});

app.post('/api/auth/logout', (req, res) => res.json({ success: true }));

app.get('/api/auth/social/config', (req, res) => {
  res.json({ success: true, providers: [] });
});

// ---------- Products ----------
app.get('/api/products', authOptional, (req, res) => {
  const db = getProducts();
  let list = db.products || [];
  if (req.query.section) list = list.filter(p => p.section === req.query.section);
  res.json({ success: true, products: list });
});

app.get('/api/products/:id', (req, res) => {
  const db = getProducts();
  const p = (db.products || []).find(x => String(x.id) === String(req.params.id));
  if (!p) return res.status(404).json({ success: false, error: 'Not found' });
  res.json({ success: true, product: p });
});

app.post('/api/admin/products', adminRequired, (req, res) => {
  const db = getProducts();
  const p = Object.assign({ id: uuidv4(), createdAt: new Date().toISOString(), status: 'live' }, req.body);
  db.products = db.products || [];
  db.products.push(p);
  saveProducts(db);
  res.json({ success: true, product: p });
});

app.put('/api/admin/products/:id', adminRequired, (req, res) => {
  const db = getProducts();
  const i = (db.products || []).findIndex(x => String(x.id) === String(req.params.id));
  if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
  db.products[i] = Object.assign({}, db.products[i], req.body, { id: db.products[i].id });
  saveProducts(db);
  res.json({ success: true, product: db.products[i] });
});

app.delete('/api/admin/products/:id', adminRequired, (req, res) => {
  const db = getProducts();
  db.products = (db.products || []).filter(x => String(x.id) !== String(req.params.id));
  saveProducts(db);
  res.json({ success: true });
});

// Many admin pages use generic product save via /api/products POST with auth
app.post('/api/products', authRequired, (req, res) => {
  if (!req.user.isAdmin && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, error: 'Admin only' });
  }
  const db = getProducts();
  const body = req.body || {};
  if (body.id) {
    const i = (db.products || []).findIndex(x => String(x.id) === String(body.id));
    if (i >= 0) {
      db.products[i] = Object.assign({}, db.products[i], body);
      saveProducts(db);
      return res.json({ success: true, product: db.products[i] });
    }
  }
  const p = Object.assign({ id: uuidv4(), createdAt: new Date().toISOString(), status: 'live', section: 'shop' }, body);
  db.products = db.products || [];
  db.products.push(p);
  saveProducts(db);
  res.json({ success: true, product: p });
});

// ---------- Movies ----------
app.get('/api/movies', (req, res) => {
  const db = getMovies();
  res.json({ success: true, movies: db.movies || [] });
});

app.post('/api/admin/movies', adminRequired, (req, res) => {
  const db = getMovies();
  const m = Object.assign({ id: uuidv4(), createdAt: new Date().toISOString() }, req.body);
  db.movies = db.movies || [];
  db.movies.push(m);
  saveMovies(db);
  res.json({ success: true, movie: m });
});

// ---------- ClickPesa ----------
const CP_BASE = process.env.CLICKPESA_BASE_URL || 'https://api.clickpesa.com';
const CP_KEY = process.env.CLICKPESA_API_KEY || '';
const CP_SECRET = process.env.CLICKPESA_SECRET || process.env.CLICKPESA_CHECKSUM_KEY || '';

async function clickpesaRequest(method, pathName, body) {
  if (!CP_KEY) {
    return { ok: false, error: 'CLICKPESA_API_KEY haijawekwa kwenye Render' };
  }
  const url = CP_BASE.replace(/\/$/, '') + pathName;
  const headers = {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + CP_KEY,
    'X-API-KEY': CP_KEY
  };
  if (CP_SECRET) headers['X-Checksum-Key'] = CP_SECRET;
  try {
    const r = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });
    const text = await r.text();
    let data = {};
    try { data = JSON.parse(text); } catch (e) { data = { raw: text }; }
    return { ok: r.ok, status: r.status, data };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

function createLocalOrder(payload, user) {
  const db = getOrders();
  const order = {
    id: uuidv4(),
    tx_ref: 'ZP-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    userId: user ? user.id : null,
    email: payload.email || (user && user.email) || '',
    name: payload.name || (user && user.name) || '',
    phone: payload.phone || '',
    amount: Number(payload.amount) || 0,
    provider: payload.provider || payload.method || 'Mpesa',
    method: payload.method || 'mpesa',
    items: payload.items || [],
    status: 'pending_clickpesa',
    date: new Date().toISOString(),
    providerStatus: 'PENDING'
  };
  db.orders = db.orders || [];
  db.orders.unshift(order);
  saveOrders(db);
  return order;
}

app.post('/api/clickpesa/pay', authOptional, async (req, res) => {
  const { amount, phone, provider, method, name, email, items } = req.body || {};
  if (!amount || Number(amount) <= 0) {
    return res.status(400).json({ success: false, error: 'Kiasi si sahihi' });
  }
  if (!phone && method !== 'card' && method !== 'paypal') {
    return res.status(400).json({ success: false, error: 'Namba ya simu inahitajika' });
  }

  const order = createLocalOrder(req.body, req.user);

  // Try real ClickPesa USSD push
  if (CP_KEY && method !== 'card') {
    const result = await clickpesaRequest('POST', '/v1/payments', {
      amount: Number(amount),
      currency: 'TZS',
      phone: String(phone).replace(/\D/g, ''),
      provider: provider || 'Mpesa',
      orderReference: order.tx_ref,
      description: 'LIFEISGAMETZ order ' + order.tx_ref,
      customerName: name,
      customerEmail: email
    });
    if (result.ok || (result.data && (result.data.success || result.data.id))) {
      order.providerRef = result.data.id || result.data.paymentId || result.data.reference;
      order.providerStatus = 'PENDING';
      const db = getOrders();
      const i = db.orders.findIndex(o => o.id === order.id);
      if (i >= 0) db.orders[i] = order;
      saveOrders(db);
      return res.json({
        success: true,
        orderReference: order.tx_ref,
        orderId: order.id,
        message: 'Ombi limetumwa kwenye simu'
      });
    }
    // If ClickPesa fails but we have no key issues, still keep order pending for manual
    if (!result.ok && result.error && result.error.includes('haijawekwa')) {
      // Demo mode: auto-succeed after note
      order.status = 'pending_manual';
      order.note = 'ClickPesa keys hazijawekwa — admin athibitishe';
      const db = getOrders();
      const i = db.orders.findIndex(o => o.id === order.id);
      if (i >= 0) db.orders[i] = order;
      saveOrders(db);
      return res.json({
        success: true,
        orderReference: order.tx_ref,
        orderId: order.id,
        message: 'Order imeundwa (manual confirm — weka CLICKPESA keys)'
      });
    }
  } else if (!CP_KEY) {
    order.status = 'pending_manual';
    order.note = 'ClickPesa keys hazijawekwa';
    const db = getOrders();
    const i = db.orders.findIndex(o => o.id === order.id);
    if (i >= 0) db.orders[i] = order;
    saveOrders(db);
    return res.json({
      success: true,
      orderReference: order.tx_ref,
      orderId: order.id,
      message: 'Order imeundwa (manual — weka CLICKPESA_API_KEY)'
    });
  }

  res.json({
    success: true,
    orderReference: order.tx_ref,
    orderId: order.id
  });
});

async function queryClickPesaStatus(ref) {
  if (!CP_KEY) return { status: 'PENDING', note: 'no key' };
  const result = await clickpesaRequest('GET', '/v1/payments/' + encodeURIComponent(ref));
  if (!result.ok) {
    // try by order reference query
    const r2 = await clickpesaRequest('GET', '/v1/payments?orderReference=' + encodeURIComponent(ref));
    if (r2.ok && r2.data) {
      const list = Array.isArray(r2.data) ? r2.data : (r2.data.data || [r2.data]);
      const last = list[list.length - 1] || {};
      return { status: last.status || last.paymentStatus || 'PENDING', raw: last };
    }
    return { status: 'PENDING', error: result.error || result.data };
  }
  const d = result.data || {};
  return { status: d.status || d.paymentStatus || 'PENDING', raw: d };
}

function mapProviderStatus(st) {
  const s = String(st || '').toUpperCase();
  if (['SUCCESS', 'SETTLED', 'SUCCESSFUL', 'COMPLETED', 'PAID'].includes(s)) return 'successful';
  if (['FAILED', 'CANCELLED', 'CANCELED', 'REJECTED'].includes(s)) return 'failed';
  return 'pending_clickpesa';
}

function fulfillOrder(order) {
  order.status = 'successful';
  order.paidAt = new Date().toISOString();
  // Attach download links from products if missing
  const pdb = getProducts();
  (order.items || []).forEach(it => {
    const prod = (pdb.products || []).find(p => String(p.id) === String(it.id));
    if (prod) {
      if (!it.downloadLink && prod.downloadLink) it.downloadLink = prod.downloadLink;
      if (!it.links && prod.links) it.links = prod.links;
      if (!it.accountUser && prod.accountUser) it.accountUser = prod.accountUser;
      if (!it.accountPassword && prod.accountPassword) it.accountPassword = prod.accountPassword;
      if (!it.imageUrl && prod.imageUrl) it.imageUrl = prod.imageUrl;
    }
  });
  return order;
}

app.get('/api/clickpesa/status', authOptional, async (req, res) => {
  const ref = req.query.ref || req.query.orderReference;
  if (!ref) return res.status(400).json({ success: false, error: 'ref required' });
  const db = getOrders();
  let order = (db.orders || []).find(o => o.tx_ref === ref || o.id === ref);
  const q = await queryClickPesaStatus(ref);
  const mapped = mapProviderStatus(q.status);
  if (order) {
    order.providerStatus = q.status;
    if (mapped === 'successful' && order.status !== 'successful') {
      order = fulfillOrder(order);
    } else if (mapped === 'failed' && order.status === 'pending_clickpesa') {
      order.status = 'failed';
    }
    const i = db.orders.findIndex(o => o.id === order.id);
    if (i >= 0) db.orders[i] = order;
    saveOrders(db);
    return res.json({
      success: order.status === 'successful',
      status: order.status === 'successful' ? 'SUCCESS' : (order.status === 'failed' ? 'FAILED' : q.status),
      orderReference: order.tx_ref,
      order
    });
  }
  res.json({ success: mapped === 'successful', status: q.status, orderReference: ref });
});

app.get('/api/clickpesa-check/:ref', authOptional, async (req, res) => {
  const ref = req.params.ref;
  const db = getOrders();
  let order = (db.orders || []).find(o => o.tx_ref === ref || o.id === ref);
  const q = await queryClickPesaStatus(ref);
  const mapped = mapProviderStatus(q.status);
  if (order && mapped === 'successful') {
    order = fulfillOrder(order);
    const i = db.orders.findIndex(o => o.id === order.id);
    if (i >= 0) db.orders[i] = order;
    saveOrders(db);
  }
  res.json({ success: mapped === 'successful', status: mapped === 'successful' ? 'successful' : mapped, orderReference: ref });
});

app.post('/api/clickpesa/webhook', express.json(), (req, res) => {
  const body = req.body || {};
  const ref = body.orderReference || body.order_reference || body.reference || body.tx_ref;
  const status = body.status || body.paymentStatus || '';
  if (!ref) return res.status(400).json({ success: false });
  const db = getOrders();
  const i = (db.orders || []).findIndex(o => o.tx_ref === ref || o.providerRef === ref);
  if (i >= 0) {
    const mapped = mapProviderStatus(status);
    if (mapped === 'successful') db.orders[i] = fulfillOrder(db.orders[i]);
    else if (mapped === 'failed') db.orders[i].status = 'failed';
    db.orders[i].providerStatus = status;
    saveOrders(db);
  }
  res.json({ success: true });
});

// Reconciler
setInterval(async () => {
  try {
    const db = getOrders();
    const pending = (db.orders || []).filter(o => o.status === 'pending_clickpesa');
    for (const o of pending.slice(0, 10)) {
      const q = await queryClickPesaStatus(o.tx_ref);
      const mapped = mapProviderStatus(q.status);
      if (mapped === 'successful') {
        const i = db.orders.findIndex(x => x.id === o.id);
        if (i >= 0) db.orders[i] = fulfillOrder(db.orders[i]);
        saveOrders(db);
      } else if (mapped === 'failed') {
        const i = db.orders.findIndex(x => x.id === o.id);
        if (i >= 0) { db.orders[i].status = 'failed'; db.orders[i].providerStatus = q.status; }
        saveOrders(db);
      }
    }
  } catch (e) {
    console.error('[reconciler]', e.message);
  }
}, 40000);

// ---------- PayPal ----------
const PP_ID = process.env.PAYPAL_CLIENT_ID || '';
const PP_SECRET = process.env.PAYPAL_CLIENT_SECRET || '';
const PP_MODE = (process.env.PAYPAL_MODE || 'sandbox').toLowerCase();
const PP_BASE = PP_MODE === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';

async function paypalToken() {
  if (!PP_ID || !PP_SECRET) throw new Error('PAYPAL_CLIENT_ID / SECRET hazijawekwa');
  const creds = Buffer.from(PP_ID + ':' + PP_SECRET).toString('base64');
  const r = await fetch(PP_BASE + '/v1/oauth2/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + creds,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });
  const d = await r.json();
  if (!d.access_token) throw new Error(d.error_description || 'PayPal token failed');
  return d.access_token;
}

app.post('/api/paypal/pay', authOptional, async (req, res) => {
  try {
    const { amount, name, email, items, returnUrl, cancelUrl } = req.body || {};
    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ success: false, error: 'Kiasi si sahihi' });
    }
    const order = createLocalOrder(Object.assign({}, req.body, { method: 'paypal', provider: 'PayPal' }), req.user);
    order.status = 'pending_paypal';
    const db = getOrders();
    const idx = db.orders.findIndex(o => o.id === order.id);
    if (idx >= 0) db.orders[idx] = order;
    saveOrders(db);

    if (!PP_ID || !PP_SECRET) {
      return res.json({
        success: true,
        orderReference: order.tx_ref,
        orderId: order.id,
        approveUrl: (returnUrl || PUBLIC_BASE + '/success.html') + '?ref=' + encodeURIComponent(order.tx_ref) + '&demo=1',
        message: 'PayPal keys hazijawekwa — demo redirect'
      });
    }

    const token = await paypalToken();
    // Convert TZS roughly for PayPal demo — better store USD; use amount as TZS / 2500 approx or send TZS if supported
    const valueUsd = Math.max(0.01, Number(amount) / 2500).toFixed(2);
    const r = await fetch(PP_BASE + '/v2/checkout/orders', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          reference_id: order.tx_ref,
          description: 'LIFEISGAMETZ ' + order.tx_ref,
          amount: { currency_code: 'USD', value: valueUsd }
        }],
        application_context: {
          brand_name: 'LIFEISGAMETZ',
          return_url: returnUrl || (PUBLIC_BASE + '/success.html?ref=' + encodeURIComponent(order.tx_ref)),
          cancel_url: cancelUrl || (PUBLIC_BASE + '/checkout.html')
        }
      })
    });
    const data = await r.json();
    if (!r.ok) {
      return res.status(400).json({ success: false, error: data.message || JSON.stringify(data), details: data });
    }
    order.providerRef = data.id;
    const i = db.orders.findIndex(o => o.id === order.id);
    if (i >= 0) db.orders[i] = order;
    saveOrders(db);
    const approve = (data.links || []).find(l => l.rel === 'approve');
    res.json({
      success: true,
      orderId: data.id,
      orderReference: order.tx_ref,
      approveUrl: approve ? approve.href : null,
      links: data.links
    });
  } catch (e) {
    console.error('[paypal]', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

app.post('/api/paypal-pay', (req, res, next) => {
  req.url = '/api/paypal/pay';
  app._router.handle(req, res, next);
});

app.post('/api/paypal/create-order', (req, res, next) => {
  req.url = '/api/paypal/pay';
  app._router.handle(req, res, next);
});

app.post('/api/paypal/capture', authOptional, async (req, res) => {
  try {
    const orderId = req.body.orderId || req.body.token;
    if (!orderId) return res.status(400).json({ success: false, error: 'orderId required' });

    if (!PP_ID || !PP_SECRET) {
      // demo capture by ref
      const ref = req.body.ref || req.query.ref;
      const db = getOrders();
      const i = (db.orders || []).findIndex(o => o.tx_ref === ref || o.providerRef === orderId || o.id === orderId);
      if (i >= 0) {
        db.orders[i] = fulfillOrder(db.orders[i]);
        saveOrders(db);
        return res.json({ success: true, status: 'COMPLETED', order: db.orders[i] });
      }
      return res.json({ success: true, status: 'COMPLETED' });
    }

    const token = await paypalToken();
    const r = await fetch(PP_BASE + '/v2/checkout/orders/' + encodeURIComponent(orderId) + '/capture', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json'
      }
    });
    const data = await r.json();
    const ok = r.ok && (data.status === 'COMPLETED' || data.status === 'APPROVED');
    const db = getOrders();
    const i = (db.orders || []).findIndex(o => o.providerRef === orderId || o.tx_ref === (data.purchase_units && data.purchase_units[0] && data.purchase_units[0].reference_id));
    if (ok && i >= 0) {
      db.orders[i] = fulfillOrder(db.orders[i]);
      saveOrders(db);
    }
    res.json({ success: ok, status: data.status, data, order: i >= 0 ? db.orders[i] : null });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

// ---------- Orders ----------
app.get('/api/my-orders', authRequired, (req, res) => {
  const db = getOrders();
  const list = (db.orders || []).filter(o =>
    o.userId === req.user.id ||
    (o.email && o.email.toLowerCase() === (req.user.email || '').toLowerCase())
  );
  res.json({ success: true, orders: list });
});

app.get('/api/orders/status', authOptional, async (req, res) => {
  req.query.ref = req.query.ref || req.query.orderReference;
  // reuse clickpesa status logic
  const ref = req.query.ref;
  if (!ref) return res.status(400).json({ success: false, error: 'ref required' });
  const db = getOrders();
  const order = (db.orders || []).find(o => o.tx_ref === ref || o.id === ref);
  if (!order) return res.json({ success: false, status: 'UNKNOWN' });
  res.json({ success: order.status === 'successful', status: order.status, order });
});

app.get('/api/admin/orders', adminRequired, (req, res) => {
  res.json({ success: true, orders: getOrders().orders || [] });
});

app.post('/api/admin/orders/confirm', adminRequired, (req, res) => {
  const id = req.body.id || req.body.orderId || req.body.tx_ref;
  const db = getOrders();
  const i = (db.orders || []).findIndex(o => o.id === id || o.tx_ref === id);
  if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
  db.orders[i] = fulfillOrder(db.orders[i]);
  saveOrders(db);
  res.json({ success: true, order: db.orders[i] });
});

app.post('/api/admin/orders/reject', adminRequired, (req, res) => {
  const id = req.body.id || req.body.tx_ref;
  const db = getOrders();
  const i = (db.orders || []).findIndex(o => o.id === id || o.tx_ref === id);
  if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
  db.orders[i].status = 'rejected';
  saveOrders(db);
  res.json({ success: true, order: db.orders[i] });
});

// ---------- Live scores (API-Football) ----------
app.get('/api/livescores', async (req, res) => {
  const key = process.env.LIVESCORE_API_KEY || process.env.API_FOOTBALL_KEY || '';
  const host = process.env.LIVESCORE_API_HOST || 'v3.football.api-sports.io';
  const league = req.query.league || '';
  const filter = req.query.filter || 'live';

  if (!key) {
    // Return empty with hint — frontend shows empty state
    return res.json({
      success: true,
      matches: [],
      source: 'none',
      message: 'Weka LIVESCORE_API_KEY (API-Football) kwenye Render'
    });
  }

  try {
    let url;
    if (filter === 'live') {
      url = `https://${host}/fixtures?live=all`;
    } else if (filter === 'upcoming') {
      url = `https://${host}/fixtures?next=30`;
    } else if (filter === 'finished') {
      const today = new Date().toISOString().slice(0, 10);
      url = `https://${host}/fixtures?date=${today}&status=FT`;
    } else {
      const today = new Date().toISOString().slice(0, 10);
      url = `https://${host}/fixtures?date=${today}`;
    }
    if (league) url += (url.includes('?') ? '&' : '?') + 'league=' + encodeURIComponent(league);

    const r = await fetch(url, {
      headers: {
        'x-apisports-key': key,
        'x-rapidapi-key': key,
        'x-rapidapi-host': host
      }
    });
    const data = await r.json();
    const raw = data.response || [];
    const matches = raw.map(fx => ({
      id: fx.fixture && fx.fixture.id,
      status: fx.fixture && fx.fixture.status && fx.fixture.status.short,
      elapsed: fx.fixture && fx.fixture.status && fx.fixture.status.elapsed,
      time: fx.fixture && fx.fixture.date ? new Date(fx.fixture.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
      homeTeam: fx.teams && fx.teams.home && fx.teams.home.name,
      awayTeam: fx.teams && fx.teams.away && fx.teams.away.name,
      homeLogo: fx.teams && fx.teams.home && fx.teams.home.logo,
      awayLogo: fx.teams && fx.teams.away && fx.teams.away.logo,
      homeScore: fx.goals && fx.goals.home,
      awayScore: fx.goals && fx.goals.away,
      leagueId: fx.league && fx.league.id,
      leagueName: fx.league && fx.league.name,
      leagueLogo: fx.league && fx.league.logo,
      country: fx.league && fx.league.country
    }));
    res.json({ success: true, matches, source: 'api-football', response: raw });
  } catch (e) {
    console.error('[livescores]', e.message);
    res.status(500).json({ success: false, matches: [], error: e.message });
  }
});

app.get('/api/sports/livescores', (req, res, next) => {
  req.url = '/api/livescores' + (req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '');
  app._router.handle(req, res, next);
});

// ---------- Ads ----------
const adSessions = new Map();

app.get('/api/ads/slot', (req, res) => {
  const db = getAds();
  if (!db.settings || !db.settings.enabled) return res.json({ success: true, ad: null });
  const pool = (db.ads || []).filter(a => a.active !== false);
  if (!pool.length) return res.json({ success: true, ad: null });
  const ad = pool[Math.floor(Math.random() * pool.length)];
  res.json({
    success: true,
    ad: {
      id: ad.id,
      type: ad.type || 'image',
      mediaUrl: ad.mediaUrl,
      html: ad.html,
      w: ad.w,
      h: ad.h
    }
  });
});

app.post('/api/ads/start', (req, res) => {
  const db = getAds();
  const pool = (db.ads || []).filter(a => a.active !== false);
  const ad = pool[0] || {
    id: 'demo',
    type: 'html',
    html: '<div style="padding:40px;text-align:center;font-family:sans-serif"><h2>Tangazo</h2><p>Weka ads kwenye Admin.</p></div>',
    seconds: 5
  };
  const token = uuidv4();
  const seconds = (db.settings && db.settings.minSeconds) || ad.seconds || 5;
  adSessions.set(token, { productId: req.body.productId, adId: ad.id, t0: Date.now(), seconds, done: false });
  res.json({
    success: true,
    token,
    seconds,
    ad: {
      type: ad.type || 'html',
      mediaUrl: ad.mediaUrl,
      html: ad.html,
      hasLink: !!ad.clickUrl
    }
  });
});

app.post('/api/ads/complete', (req, res) => {
  const token = req.body.token;
  const sess = adSessions.get(token);
  if (!sess) return res.status(400).json({ success: false, error: 'Session expired' });
  const elapsed = (Date.now() - sess.t0) / 1000;
  if (elapsed < (sess.seconds || 5) - 0.5) {
    return res.status(400).json({ success: false, error: 'Subiri tangazo liishe' });
  }
  sess.done = true;
  const pdb = getProducts();
  const p = (pdb.products || []).find(x => String(x.id) === String(sess.productId));
  const links = [];
  if (p) {
    if (p.downloadLink) links.push({ label: p.downloadLabel || 'Download', url: p.downloadLink });
    (p.links || []).forEach(l => { if (l && l.url) links.push({ label: l.label || 'Download', url: l.url }); });
  }
  res.json({ success: true, links });
});

app.post('/api/ads/click', (req, res) => {
  const sess = adSessions.get(req.body.token);
  const db = getAds();
  const ad = (db.ads || []).find(a => a.id === (sess && sess.adId));
  res.json({ success: true, url: ad && ad.clickUrl ? ad.clickUrl : null });
});

app.get('/api/admin/ads', adminRequired, (req, res) => {
  res.json({ success: true, ...(getAds()) });
});

app.post('/api/admin/ads', adminRequired, (req, res) => {
  const db = getAds();
  const ad = Object.assign({ id: uuidv4(), active: true }, req.body);
  db.ads = db.ads || [];
  db.ads.push(ad);
  saveAds(db);
  res.json({ success: true, ad });
});

// ---------- Storage info ----------
app.get('/api/admin/storage-info', adminRequired, (req, res) => {
  const supabaseOk = !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  const tigrisOk = !!(process.env.S3_ENDPOINT && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY && process.env.S3_BUCKET);
  res.json({
    success: true,
    default: tigrisOk ? 'r2' : (supabaseOk ? 'supabase' : null),
    providers: {
      supabase: {
        available: supabaseOk,
        label: 'Supabase',
        note: supabaseOk ? 'Ready' : 'Weka SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY'
      },
      r2: {
        available: tigrisOk,
        label: 'Tigris (S3)',
        note: tigrisOk ? 'Ready' : 'Weka S3_ENDPOINT, keys, S3_BUCKET'
      }
    },
    message: !supabaseOk && !tigrisOk ? 'Hakuna hifadhi ya nje — files zinahifadhiwa local/media' : ''
  });
});

app.get('/api/admin/storage-status', adminRequired, (req, res) => {
  const persistent = !!(process.env.SUPABASE_URL || process.env.S3_ENDPOINT || process.env.DATA_DIR);
  res.json({
    success: true,
    persistent,
    provider: process.env.S3_ENDPOINT ? 'Tigris/S3' : (process.env.SUPABASE_URL ? 'Supabase' : 'Local disk')
  });
});

app.post('/api/admin/storage-test', adminRequired, (req, res) => {
  const provider = req.body.provider || 'supabase';
  const checks = [];
  if (provider === 'supabase') {
    checks.push({ name: 'SUPABASE_URL', ok: !!process.env.SUPABASE_URL, detail: process.env.SUPABASE_URL ? 'Set' : 'Missing' });
    checks.push({ name: 'SUPABASE_SERVICE_ROLE_KEY', ok: !!process.env.SUPABASE_SERVICE_ROLE_KEY, detail: process.env.SUPABASE_SERVICE_ROLE_KEY ? 'Set' : 'Missing' });
  } else {
    checks.push({ name: 'S3_ENDPOINT', ok: !!process.env.S3_ENDPOINT, detail: process.env.S3_ENDPOINT || 'Missing' });
    checks.push({ name: 'S3_ACCESS_KEY_ID', ok: !!process.env.S3_ACCESS_KEY_ID, detail: process.env.S3_ACCESS_KEY_ID ? 'Set' : 'Missing' });
    checks.push({ name: 'S3_SECRET_ACCESS_KEY', ok: !!process.env.S3_SECRET_ACCESS_KEY, detail: process.env.S3_SECRET_ACCESS_KEY ? 'Set' : 'Missing' });
    checks.push({ name: 'S3_BUCKET', ok: !!process.env.S3_BUCKET, detail: process.env.S3_BUCKET || 'Missing' });
  }
  const ok = checks.every(c => c.ok);
  res.json({ success: true, ok, checks });
});

app.post('/api/admin/upload/init', adminRequired, (req, res) => {
  // Local upload fallback — client can POST file to /api/admin/upload/file
  const filename = (req.body.filename || 'file').replace(/[^a-zA-Z0-9._-]/g, '_');
  const id = uuidv4();
  res.json({
    success: true,
    provider: 'local',
    label: 'Server local',
    uploadUrl: '/api/admin/upload/file?name=' + encodeURIComponent(id + '-' + filename),
    publicUrl: '/uploads/' + id + '-' + filename,
    method: 'POST'
  });
});

// Simple local file upload
const multer = require('multer');
const upload = multer({ dest: path.join(MEDIA_DIR, 'uploads') });
app.post('/api/admin/upload/file', adminRequired, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, error: 'No file' });
  const name = req.query.name || req.file.originalname;
  const dest = path.join(MEDIA_DIR, 'uploads', name);
  fs.renameSync(req.file.path, dest);
  res.json({ success: true, url: '/uploads/' + name, size: req.file.size });
});

app.use('/uploads', express.static(path.join(MEDIA_DIR, 'uploads')));

// ---------- Wallet ----------
app.get('/api/wallet', authRequired, (req, res) => {
  const db = readDB('wallets', { balances: {}, ledger: [] });
  const bal = db.balances[req.user.id] || 0;
  const ledger = (db.ledger || []).filter(l => l.userId === req.user.id).slice(0, 50);
  res.json({ success: true, balance: bal, ledger });
});

app.post('/api/wallet/withdraw', authRequired, (req, res) => {
  const { network, phone, amount } = req.body || {};
  const amt = Number(amount) || 0;
  if (amt <= 0) return res.status(400).json({ success: false, error: 'Kiasi si sahihi' });
  const db = readDB('wallets', { balances: {}, ledger: [], withdrawals: [] });
  const bal = db.balances[req.user.id] || 0;
  if (amt > bal) return res.status(400).json({ success: false, error: 'Salio haitoshi' });
  db.withdrawals = db.withdrawals || [];
  db.withdrawals.push({
    id: uuidv4(),
    userId: req.user.id,
    network, phone, amount: amt,
    status: 'pending',
    date: new Date().toISOString()
  });
  writeDB('wallets', db);
  res.json({ success: true, message: 'Ombi limetumwa' });
});

// ---------- Live streams (manual) ----------
app.get('/api/live-streams', (req, res) => {
  res.json({ success: true, streams: readDB('live_streams', { streams: [] }).streams || [] });
});

app.get('/api/admin/overview', adminRequired, (req, res) => {
  const orders = getOrders().orders || [];
  const products = getProducts().products || [];
  res.json({
    success: true,
    orders: orders.length,
    products: products.length,
    paid: orders.filter(o => o.status === 'successful').length,
    pending: orders.filter(o => String(o.status).includes('pending')).length,
    revenue: orders.filter(o => o.status === 'successful').reduce((s, o) => s + Number(o.amount || 0), 0)
  });
});

app.get('/api/admin/payment-diagnostics', adminRequired, (req, res) => {
  res.json({
    success: true,
    clickpesa: { configured: !!CP_KEY, base: CP_BASE },
    paypal: { configured: !!(PP_ID && PP_SECRET), mode: PP_MODE },
    livescores: { configured: !!(process.env.LIVESCORE_API_KEY || process.env.API_FOOTBALL_KEY) }
  });
});


// ---------- Generic collection helper ----------
function coll(name, seed) {
  return {
    get() { return readDB(name, seed); },
    save(d) { writeDB(name, d); }
  };
}

function crudList(name, key) {
  return (req, res) => {
    const d = readDB(name, { [key]: [] });
    res.json({ success: true, [key]: d[key] || [], ...d });
  };
}

function crudCreate(name, key) {
  return (req, res) => {
    const d = readDB(name, { [key]: [] });
    d[key] = d[key] || [];
    const item = Object.assign({ id: uuidv4(), createdAt: new Date().toISOString() }, req.body);
    d[key].unshift(item);
    writeDB(name, d);
    res.json({ success: true, item, [key.slice(0, -1)]: item });
  };
}

function crudUpdate(name, key) {
  return (req, res) => {
    const d = readDB(name, { [key]: [] });
    const i = (d[key] || []).findIndex(x => String(x.id) === String(req.params.id));
    if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
    d[key][i] = Object.assign({}, d[key][i], req.body, { id: d[key][i].id });
    writeDB(name, d);
    res.json({ success: true, item: d[key][i] });
  };
}

function crudDelete(name, key) {
  return (req, res) => {
    const d = readDB(name, { [key]: [] });
    d[key] = (d[key] || []).filter(x => String(x.id) !== String(req.params.id));
    writeDB(name, d);
    res.json({ success: true });
  };
}

// ---------- News ----------
app.get('/api/admin/news', adminRequired, crudList('news', 'news'));
app.post('/api/admin/news', adminRequired, crudCreate('news', 'news'));
app.put('/api/admin/news/:id', adminRequired, crudUpdate('news', 'news'));
app.delete('/api/admin/news/:id', adminRequired, crudDelete('news', 'news'));
app.get('/api/news', crudList('news', 'news'));

// ---------- Banners ----------
app.get('/api/banners', (req, res) => {
  const d = readDB('banners', { banners: [] });
  res.json({ success: true, banners: (d.banners || []).filter(b => b.active !== false) });
});
app.get('/api/admin/banners', adminRequired, crudList('banners', 'banners'));
app.post('/api/admin/banners', adminRequired, crudCreate('banners', 'banners'));
app.put('/api/admin/banners/:id', adminRequired, crudUpdate('banners', 'banners'));
app.delete('/api/admin/banners/:id', adminRequired, crudDelete('banners', 'banners'));

// ---------- Courses ----------
app.get('/api/courses', crudList('courses', 'courses'));
app.get('/api/admin/courses', adminRequired, crudList('courses', 'courses'));
app.post('/api/admin/courses', adminRequired, crudCreate('courses', 'courses'));
app.put('/api/admin/courses/:id', adminRequired, crudUpdate('courses', 'courses'));
app.delete('/api/admin/courses/:id', adminRequired, crudDelete('courses', 'courses'));

// ---------- Live streams admin ----------
app.get('/api/admin/live-streams', adminRequired, (req, res) => {
  res.json({ success: true, streams: readDB('live_streams', { streams: [] }).streams || [] });
});
app.post('/api/admin/live-streams', adminRequired, (req, res) => {
  const d = readDB('live_streams', { streams: [] });
  d.streams = d.streams || [];
  const s = Object.assign({ id: uuidv4(), createdAt: new Date().toISOString(), live: true }, req.body);
  d.streams.unshift(s);
  writeDB('live_streams', d);
  res.json({ success: true, stream: s });
});
app.put('/api/admin/live-streams/:id', adminRequired, (req, res) => {
  const d = readDB('live_streams', { streams: [] });
  const i = (d.streams || []).findIndex(x => String(x.id) === String(req.params.id));
  if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
  d.streams[i] = Object.assign({}, d.streams[i], req.body);
  writeDB('live_streams', d);
  res.json({ success: true, stream: d.streams[i] });
});
app.delete('/api/admin/live-streams/:id', adminRequired, (req, res) => {
  const d = readDB('live_streams', { streams: [] });
  d.streams = (d.streams || []).filter(x => String(x.id) !== String(req.params.id));
  writeDB('live_streams', d);
  res.json({ success: true });
});

// ---------- TV channels ----------
app.get('/api/admin/tv/channels', adminRequired, crudList('tv_channels', 'channels'));
app.post('/api/admin/tv/channels', adminRequired, (req, res) => {
  const d = readDB('tv_channels', { channels: [] });
  d.channels = d.channels || [];
  const ch = Object.assign({ id: uuidv4(), createdAt: new Date().toISOString() }, req.body);
  d.channels.unshift(ch);
  writeDB('tv_channels', d);
  res.json({ success: true, channel: ch });
});
app.put('/api/admin/tv/channels/:id', adminRequired, (req, res) => {
  const d = readDB('tv_channels', { channels: [] });
  const i = (d.channels || []).findIndex(x => String(x.id) === String(req.params.id));
  if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
  d.channels[i] = Object.assign({}, d.channels[i], req.body);
  writeDB('tv_channels', d);
  res.json({ success: true, channel: d.channels[i] });
});
app.delete('/api/admin/tv/channels/:id', adminRequired, (req, res) => {
  const d = readDB('tv_channels', { channels: [] });
  d.channels = (d.channels || []).filter(x => String(x.id) !== String(req.params.id));
  writeDB('tv_channels', d);
  res.json({ success: true });
});

// ---------- Coupons ----------
app.get('/api/admin/coupons', adminRequired, crudList('coupons', 'coupons'));
app.post('/api/admin/coupons', adminRequired, crudCreate('coupons', 'coupons'));
app.put('/api/admin/coupons/:id', adminRequired, crudUpdate('coupons', 'coupons'));
app.delete('/api/admin/coupons/:id', adminRequired, crudDelete('coupons', 'coupons'));

// ---------- Users / team / staff ----------
app.get('/api/admin/users', adminRequired, (req, res) => {
  const users = (getUsers().users || []).map(u => ({
    id: u.id, email: u.email, name: u.name, isAdmin: !!u.isAdmin, role: u.role, createdAt: u.createdAt
  }));
  res.json({ success: true, users });
});
app.get('/api/admin/users/staff', adminRequired, (req, res) => {
  const users = (getUsers().users || []).filter(u => u.isAdmin || u.role === 'staff' || u.role === 'admin');
  res.json({ success: true, staff: users.map(u => ({ id: u.id, email: u.email, name: u.name, role: u.role })) });
});
app.get('/api/admin/team', adminRequired, (req, res) => {
  res.json({ success: true, team: readDB('team', { team: [] }).team || [] });
});
app.post('/api/admin/team', adminRequired, crudCreate('team', 'team'));
app.put('/api/admin/team/:id', adminRequired, crudUpdate('team', 'team'));
app.delete('/api/admin/team/:id', adminRequired, crudDelete('team', 'team'));

// ---------- Withdrawals admin ----------
app.get('/api/admin/withdrawals', adminRequired, (req, res) => {
  const w = readDB('wallets', { withdrawals: [] });
  res.json({ success: true, withdrawals: w.withdrawals || [] });
});
app.post('/api/admin/withdrawals/:id', adminRequired, (req, res) => {
  const w = readDB('wallets', { balances: {}, ledger: [], withdrawals: [] });
  const i = (w.withdrawals || []).findIndex(x => String(x.id) === String(req.params.id));
  if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
  const status = req.body.status || 'paid';
  w.withdrawals[i].status = status;
  if (status === 'paid') {
    const uid = w.withdrawals[i].userId;
    const amt = Number(w.withdrawals[i].amount) || 0;
    w.balances[uid] = Math.max(0, (w.balances[uid] || 0) - amt);
    w.ledger = w.ledger || [];
    w.ledger.unshift({ id: uuidv4(), userId: uid, type: 'withdraw', amount: -amt, date: new Date().toISOString() });
  }
  writeDB('wallets', w);
  res.json({ success: true, withdrawal: w.withdrawals[i] });
});

// ---------- Visitors ----------
app.get('/api/admin/visitors', adminRequired, (req, res) => {
  res.json({ success: true, visitors: readDB('visitors', { visitors: [] }).visitors || [] });
});
app.get('/api/admin/visitors/sessions', adminRequired, (req, res) => {
  res.json({ success: true, sessions: readDB('visitors', { sessions: [] }).sessions || [] });
});
app.get('/api/admin/visitors/report', adminRequired, (req, res) => {
  const v = readDB('visitors', { visitors: [], sessions: [] });
  res.json({ success: true, total: (v.visitors || []).length, sessions: (v.sessions || []).length });
});

// ---------- Store mode / site content ----------
app.get('/api/admin/store-mode', adminRequired, (req, res) => {
  res.json({ success: true, ...(readDB('store_mode', { mode: 'live', message: '' })) });
});
app.post('/api/admin/store-mode', adminRequired, (req, res) => {
  const d = Object.assign(readDB('store_mode', { mode: 'live' }), req.body);
  writeDB('store_mode', d);
  res.json({ success: true, ...d });
});
app.get('/api/store-mode', (req, res) => {
  res.json({ success: true, ...(readDB('store_mode', { mode: 'live', message: '' })) });
});
app.get('/api/admin/site-content', adminRequired, (req, res) => {
  res.json({ success: true, content: readDB('site_content', { content: {} }).content || {} });
});
app.post('/api/admin/site-content', adminRequired, (req, res) => {
  writeDB('site_content', { content: req.body || {} });
  res.json({ success: true });
});
app.get('/api/site-content', (req, res) => {
  res.json({ success: true, content: readDB('site_content', { content: {} }).content || {} });
});

// ---------- Marketplace & requests ----------
app.get('/api/marketplace', (req, res) => {
  res.json({ success: true, items: readDB('marketplace', { items: [] }).items || [] });
});
app.post('/api/marketplace', authRequired, (req, res) => {
  const d = readDB('marketplace', { items: [] });
  d.items = d.items || [];
  const item = Object.assign({ id: uuidv4(), userId: req.user.id, createdAt: new Date().toISOString() }, req.body);
  d.items.unshift(item);
  writeDB('marketplace', d);
  res.json({ success: true, item });
});
app.get('/api/requests', authRequired, (req, res) => {
  const d = readDB('requests', { requests: [] });
  const list = (d.requests || []).filter(r => r.userId === req.user.id || req.user.isAdmin);
  res.json({ success: true, requests: list });
});
app.post('/api/requests', authRequired, (req, res) => {
  const d = readDB('requests', { requests: [] });
  d.requests = d.requests || [];
  const item = Object.assign({ id: uuidv4(), userId: req.user.id, status: 'open', createdAt: new Date().toISOString() }, req.body);
  d.requests.unshift(item);
  writeDB('requests', d);
  res.json({ success: true, request: item });
});

// ---------- Public chat ----------
app.get('/api/public-chat/messages', (req, res) => {
  const d = readDB('public_chat', { messages: [] });
  res.json({ success: true, messages: (d.messages || []).slice(0, 100) });
});
app.post('/api/public-chat/messages', authOptional, (req, res) => {
  const d = readDB('public_chat', { messages: [] });
  d.messages = d.messages || [];
  const msg = {
    id: uuidv4(),
    text: String(req.body.text || '').slice(0, 1000),
    name: (req.user && req.user.name) || req.body.name || 'Guest',
    userId: req.user && req.user.id,
    date: new Date().toISOString()
  };
  d.messages.unshift(msg);
  d.messages = d.messages.slice(0, 500);
  writeDB('public_chat', d);
  res.json({ success: true, message: msg });
});
app.post('/api/public-chat/ai', authOptional, (req, res) => {
  const q = String(req.body.message || req.body.text || '');
  res.json({
    success: true,
    reply: 'Asante kwa ujumbe wako kuhusu: "' + q.slice(0, 80) + '". Support atakujibu hivi karibuni, au angalia FAQ.'
  });
});

// ---------- AI stubs (Kelvin / AI center) ----------
app.get('/api/admin/kelvin/ais', adminRequired, (req, res) => {
  res.json({ success: true, ais: readDB('kelvin_ais', { ais: [] }).ais || [] });
});
app.post('/api/admin/kelvin/ais', adminRequired, crudCreate('kelvin_ais', 'ais'));
app.put('/api/admin/kelvin/ais/:id', adminRequired, crudUpdate('kelvin_ais', 'ais'));
app.delete('/api/admin/kelvin/ais/:id', adminRequired, crudDelete('kelvin_ais', 'ais'));
app.post('/api/admin/kelvin/ais/probe', adminRequired, (req, res) => {
  res.json({ success: true, ok: true, message: 'Probe OK (stub)' });
});
app.get('/api/admin/kelvin/skills', adminRequired, (req, res) => {
  res.json({ success: true, skills: readDB('kelvin_skills', { skills: [] }).skills || [] });
});
app.post('/api/admin/kelvin/skills', adminRequired, crudCreate('kelvin_skills', 'skills'));
app.delete('/api/admin/kelvin/skills/:id', adminRequired, crudDelete('kelvin_skills', 'skills'));
app.post('/api/admin/kelvin/skills/import', adminRequired, (req, res) => {
  res.json({ success: true, imported: 0 });
});
app.get('/api/admin/kelvin/history', adminRequired, (req, res) => {
  res.json({ success: true, history: readDB('kelvin_history', { history: [] }).history || [] });
});
app.post('/api/admin/kelvin/chat', adminRequired, (req, res) => {
  const msg = String(req.body.message || '');
  res.json({ success: true, reply: '[Kelvin] Nimepokea: ' + msg.slice(0, 200) + '. (AI keys zikiwekwa itajibu fuller.)' });
});
app.get('/api/admin/kelvin/health', adminRequired, (req, res) => {
  res.json({ success: true, ok: true, openai: !!process.env.OPENAI_API_KEY });
});
app.get('/api/admin/kelvin/team', adminRequired, (req, res) => {
  res.json({ success: true, team: [] });
});
app.post('/api/admin/kelvin/team/test', adminRequired, (req, res) => {
  res.json({ success: true, ok: true });
});
app.get('/api/admin/kelvin/report', adminRequired, (req, res) => {
  res.json({ success: true, report: { summary: 'No issues' } });
});
app.post('/api/admin/kelvin/council', adminRequired, (req, res) => {
  res.json({ success: true, advice: 'Endelea na core features kwanza.' });
});

app.get('/api/admin/ai-center/history', adminRequired, (req, res) => {
  res.json({ success: true, history: [] });
});
app.post('/api/admin/ai-center/chat', adminRequired, (req, res) => {
  res.json({ success: true, reply: 'AI Center: ' + String(req.body.message || '').slice(0, 100) });
});
app.post('/api/admin/ai-center/action/:action', adminRequired, (req, res) => {
  res.json({ success: true, action: req.params.action, result: 'ok' });
});
app.post('/api/admin/ai-chat', adminRequired, (req, res) => {
  res.json({ success: true, reply: String(req.body.message || '') });
});
app.post('/api/admin/ai-game-analyze', adminRequired, (req, res) => {
  res.json({ success: true, analysis: { playable: true, note: 'Stub analysis' } });
});
app.get('/api/ai/admin', adminRequired, (req, res) => res.json({ success: true }));
app.post('/api/ai/chat', authOptional, (req, res) => {
  res.json({ success: true, reply: 'AI Assistant: ' + String(req.body.message || req.body.text || '').slice(0, 120) });
});
app.post('/api/ai/game-advisor', authOptional, (req, res) => {
  res.json({ success: true, advice: 'Chagua game yenye requirements za chini kama device yako ni ya kawaida.' });
});
app.get('/api/ai/test', (req, res) => res.json({ success: true, ok: true }));
app.get('/api/ai/memory', authRequired, (req, res) => res.json({ success: true, memory: [] }));

// ---------- Agents ----------
app.get('/api/admin/agents', adminRequired, (req, res) => {
  res.json({ success: true, agents: readDB('agents', { agents: [] }).agents || [] });
});
app.post('/api/admin/agents', adminRequired, crudCreate('agents', 'agents'));
app.put('/api/admin/agents/:id', adminRequired, crudUpdate('agents', 'agents'));
app.delete('/api/admin/agents/:id', adminRequired, crudDelete('agents', 'agents'));
app.post('/api/admin/agents/news', adminRequired, (req, res) => {
  res.json({ success: true, published: 0 });
});
app.post('/api/admin/agents/trend/publish', adminRequired, (req, res) => {
  res.json({ success: true });
});

// ---------- Ads admin extras ----------
app.put('/api/admin/ads/:id', adminRequired, (req, res) => {
  const db = getAds();
  const i = (db.ads || []).findIndex(a => String(a.id) === String(req.params.id));
  if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
  db.ads[i] = Object.assign({}, db.ads[i], req.body);
  saveAds(db);
  res.json({ success: true, ad: db.ads[i] });
});
app.delete('/api/admin/ads/:id', adminRequired, (req, res) => {
  const db = getAds();
  db.ads = (db.ads || []).filter(a => String(a.id) !== String(req.params.id));
  saveAds(db);
  res.json({ success: true });
});
app.get('/api/admin/ads/settings', adminRequired, (req, res) => {
  res.json({ success: true, settings: getAds().settings || {} });
});
app.post('/api/admin/ads/settings', adminRequired, (req, res) => {
  const db = getAds();
  db.settings = Object.assign({}, db.settings, req.body);
  saveAds(db);
  res.json({ success: true, settings: db.settings });
});
app.get('/api/ads/config', (req, res) => {
  const s = getAds().settings || {};
  res.json({ success: true, enabled: !!s.enabled, mode: s.mode || 'gate' });
});

// ---------- Notifications ----------
app.get('/api/notifications', authRequired, (req, res) => {
  const d = readDB('notifications', { items: [] });
  const list = (d.items || []).filter(n => !n.userId || n.userId === req.user.id);
  res.json({ success: true, notifications: list });
});
app.get('/api/admin/notifications', adminRequired, (req, res) => {
  res.json({ success: true, notifications: readDB('notifications', { items: [] }).items || [] });
});
app.post('/api/admin/notifications', adminRequired, (req, res) => {
  const d = readDB('notifications', { items: [] });
  d.items = d.items || [];
  const n = Object.assign({ id: uuidv4(), date: new Date().toISOString() }, req.body);
  d.items.unshift(n);
  writeDB('notifications', d);
  res.json({ success: true, notification: n });
});
app.delete('/api/admin/notifications/:id', adminRequired, (req, res) => {
  const d = readDB('notifications', { items: [] });
  d.items = (d.items || []).filter(x => String(x.id) !== String(req.params.id));
  writeDB('notifications', d);
  res.json({ success: true });
});

// ---------- Analytics / stats / security ----------
app.get('/api/admin/analytics', adminRequired, (req, res) => {
  const orders = getOrders().orders || [];
  res.json({
    success: true,
    sales: orders.filter(o => o.status === 'successful').length,
    revenue: orders.filter(o => o.status === 'successful').reduce((s, o) => s + Number(o.amount || 0), 0),
    orders: orders.length
  });
});
app.get('/api/admin/stats', adminRequired, (req, res) => {
  res.json({ success: true, products: (getProducts().products || []).length, orders: (getOrders().orders || []).length });
});
app.get('/api/security/events', adminRequired, (req, res) => {
  res.json({ success: true, events: readDB('security', { events: [] }).events || [] });
});
app.post('/api/security/report', authOptional, (req, res) => {
  const d = readDB('security', { events: [] });
  d.events = d.events || [];
  d.events.unshift(Object.assign({ id: uuidv4(), date: new Date().toISOString() }, req.body));
  writeDB('security', d);
  res.json({ success: true });
});
app.post('/api/security/block', adminRequired, (req, res) => res.json({ success: true }));
app.post('/api/security/unblock', adminRequired, (req, res) => res.json({ success: true }));
app.get('/api/security/stats', adminRequired, (req, res) => res.json({ success: true, blocked: 0 }));

// ---------- TTS / presence / staff ----------
app.get('/api/admin/tts/status', adminRequired, (req, res) => {
  res.json({ success: true, enabled: !!process.env.TTS_API_KEY });
});
app.post('/api/admin/tts', adminRequired, (req, res) => {
  res.json({ success: false, error: 'TTS key haijawekwa' });
});
app.post('/api/presence', authOptional, (req, res) => res.json({ success: true }));
app.get('/api/presence', (req, res) => res.json({ success: true, online: 1 }));
app.get('/api/staff/summary', authRequired, (req, res) => {
  res.json({ success: true, openTickets: 0, pendingOrders: (getOrders().orders || []).filter(o => String(o.status).includes('pending')).length });
});

// ---------- Featured / appdetails ----------
app.get('/api/featuredcategories', (req, res) => {
  res.json({ success: true, categories: [] });
});
app.get('/api/appdetails', (req, res) => {
  res.json({ success: true, name: 'LIFEISGAMETZ', version: '33.1' });
});

// ---------- Reviews ----------
app.get('/api/reviews/:productId', (req, res) => {
  const d = readDB('reviews', { reviews: [] });
  const list = (d.reviews || []).filter(r => String(r.productId) === String(req.params.productId));
  res.json({ success: true, reviews: list });
});
app.post('/api/reviews/:productId', authRequired, (req, res) => {
  const d = readDB('reviews', { reviews: [] });
  d.reviews = d.reviews || [];
  const r = Object.assign({
    id: uuidv4(),
    productId: req.params.productId,
    userId: req.user.id,
    name: req.user.name,
    date: new Date().toISOString()
  }, req.body);
  d.reviews.unshift(r);
  writeDB('reviews', d);
  res.json({ success: true, review: r });
});

// ---------- Storage list/sign stubs ----------
app.get('/api/admin/storage', adminRequired, (req, res) => {
  res.json({ success: true, files: [] });
});
app.get('/api/admin/storage/list', adminRequired, (req, res) => {
  res.json({ success: true, files: [] });
});
app.post('/api/admin/storage/sign', adminRequired, (req, res) => {
  res.json({ success: false, error: 'Configure S3/Supabase for signed uploads' });
});
app.get('/api/admin/storage/status', adminRequired, (req, res) => {
  req.url = '/api/admin/storage-status';
  app._router.handle(req, res, () => {});
});

// ---------- Backup ----------
app.get('/api/admin/backup', adminRequired, (req, res) => {
  res.json({
    success: true,
    products: getProducts(),
    orders: getOrders(),
    movies: getMovies(),
    users: { users: (getUsers().users || []).map(u => ({ id: u.id, email: u.email, name: u.name, role: u.role })) }
  });
});

// ---------- Admin movies upload meta ----------
app.post('/api/admin/movies/upload', adminRequired, (req, res) => {
  res.json({ success: true, message: 'Tumia /api/admin/upload/init kisha upload file' });
});
app.put('/api/admin/movies/:id', adminRequired, (req, res) => {
  const db = getMovies();
  const i = (db.movies || []).findIndex(m => String(m.id) === String(req.params.id));
  if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
  db.movies[i] = Object.assign({}, db.movies[i], req.body);
  saveMovies(db);
  res.json({ success: true, movie: db.movies[i] });
});
app.delete('/api/admin/movies/:id', adminRequired, (req, res) => {
  const db = getMovies();
  db.movies = (db.movies || []).filter(m => String(m.id) !== String(req.params.id));
  saveMovies(db);
  res.json({ success: true });
});

// ---------- Orders verify ----------
app.post('/api/admin/orders/verify', adminRequired, async (req, res) => {
  const ref = req.body.ref || req.body.tx_ref || req.body.id;
  const db = getOrders();
  const i = (db.orders || []).findIndex(o => o.id === ref || o.tx_ref === ref);
  if (i < 0) return res.status(404).json({ success: false, error: 'Not found' });
  const q = await queryClickPesaStatus(db.orders[i].tx_ref);
  const mapped = mapProviderStatus(q.status);
  if (mapped === 'successful') db.orders[i] = fulfillOrder(db.orders[i]);
  db.orders[i].providerStatus = q.status;
  saveOrders(db);
  res.json({ success: true, order: db.orders[i], provider: q });
});


// ---------- Static frontend ----------
app.use(express.static(__dirname, {
  extensions: ['html'],
  setHeaders(res, filePath) {
    if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
  }
}));

// SPA-ish fallback
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    const idx = path.join(__dirname, 'index.html');
    if (fs.existsSync(idx)) return res.sendFile(idx);
  }
  next();
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, error: err.message || 'Server error' });
});

app.listen(PORT, () => {
  console.log('LIFEISGAMETZ listening on :' + PORT);
  console.log('DATA_DIR=', DATA_DIR);
  console.log('ClickPesa:', CP_KEY ? 'configured' : 'NOT set');
  console.log('PayPal:', PP_ID ? 'configured (' + PP_MODE + ')' : 'NOT set');
  console.log('Livescores:', (process.env.LIVESCORE_API_KEY || process.env.API_FOOTBALL_KEY) ? 'configured' : 'NOT set');
});
