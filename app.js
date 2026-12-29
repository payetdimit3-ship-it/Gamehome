// ============ LIFEISGAMETZ APP.JS (ClickPesa + Cart + Auth State) V33 ============

// 1. CART MANAGEMENT
function getCart() {
  let raw = {};
  try { raw = JSON.parse(localStorage.getItem('gamehubCart') || '{}'); } catch (e) { raw = {}; }
  const list = Array.isArray(raw) ? raw : Object.values(raw || {});
  return list.map((item, index) => ({
    id: String(item.id ?? item.productId ?? ('cart-' + index)),
    name: String(item.name || item.title || 'Bidhaa'),
    emoji: item.emoji || '🎮',
    price: item.price ?? item.num ?? 0,
    num: Number(item.num ?? item.priceNumber ?? (typeof item.price === 'number' ? item.price : String(item.price || 0).replace(/[^\d.]/g, ''))) || 0,
    qty: Math.max(1, Number(item.qty ?? item.quantity ?? 1) || 1),
    quantity: Math.max(1, Number(item.qty ?? item.quantity ?? 1) || 1),
    downloadLink: item.downloadLink || '',
    accountUser: item.accountUser || '',
    accountPassword: item.accountPassword || '',
    rentalMinutes: item.rentalMinutes || null
  }));
}

function saveCart(cart) {
  localStorage.setItem('gamehubCart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const count = cart.reduce((total, item) => total + Number(item.qty || item.quantity || 1), 0);
  const badge = document.getElementById('cartCount');
  if (badge) {
    badge.textContent = count;
    badge.hidden = count < 1;
  }
  if (window.ZP && typeof ZP.updateCartBadge === 'function') {
    try { ZP.updateCartBadge(); } catch (e) {}
  }
}

// 2. ADMIN & USER LOGIN STATE
function checkUserLoginState() {
  let user = null;
  try { user = JSON.parse(localStorage.getItem('gamehubUser') || 'null'); } catch (e) {}
  const loginBtn = document.getElementById('topLoginBtn');

  if (loginBtn) {
    if (user) {
      if (user.isAdmin || user.role === 'admin' || user.email === 'payetdimit3@gmail.com') {
        loginBtn.title = 'Admin Panel (' + (user.name || 'Admin') + ')';
        loginBtn.href = 'admin.html';
      } else {
        loginBtn.title = user.name || user.email || 'Account';
        loginBtn.href = 'profile.html';
      }
    } else {
      loginBtn.title = 'Login / Sign Up';
      loginBtn.href = 'login.html';
    }
  }
}

// 3. NETWORK DETECTION (Tanzania mobile)
function detectNetwork(phone) {
  const cleanPhone = String(phone || '').replace(/[^0-9]/g, '');
  let prefix = '';

  if (cleanPhone.startsWith('255')) {
    prefix = cleanPhone.substring(3, 5);
  } else if (cleanPhone.startsWith('0')) {
    prefix = cleanPhone.substring(1, 3);
  } else {
    prefix = cleanPhone.substring(0, 2);
  }

  if (['65', '67', '71', '68'].includes(prefix)) return 'Tigo';
  if (['74', '75', '76', '79'].includes(prefix)) return 'Mpesa';
  if (['78', '69'].includes(prefix)) return 'Airtel';
  if (['62'].includes(prefix)) return 'Halopesa';
  return 'Airtel';
}

// 4. CLICKPESA CHECKOUT
async function processClickPesaCheckout(event) {
  if (event) event.preventDefault();

  if (!document.getElementById('ckPayBtn') && !document.getElementById('checkoutPhone')) {
    window.location.href = 'checkout.html';
    return;
  }

  const phoneInput = document.getElementById('checkoutPhone') || document.getElementById('ckPhone');
  const nameInput = document.getElementById('checkoutName') || document.getElementById('ckName');
  const emailInput = document.getElementById('checkoutEmail') || document.getElementById('ckEmail');
  const errorBox = document.getElementById('checkoutError') || document.getElementById('ckMsg') || document.querySelector('.error-msg');
  const payBtn = document.getElementById('payBtn') || document.getElementById('ckPayBtn') || document.querySelector('.buy-btn');

  if (!phoneInput || !phoneInput.value.trim()) {
    showError('Tafadhali weka namba ya simu.', errorBox);
    return;
  }

  let phone = phoneInput.value.trim().replace(/\s+/g, '');
  if (phone.startsWith('0')) {
    phone = '255' + phone.substring(1);
  } else if (!phone.startsWith('255') && phone.length === 9) {
    phone = '255' + phone;
  }

  const cart = getCart();
  let amount = 0;
  let items = [];

  if (cart.length > 0) {
    amount = cart.reduce((sum, item) => sum + (Number(item.num || item.price) * (item.qty || item.quantity || 1)), 0);
    items = cart;
  } else {
    amount = window.currentProductPrice || 0;
    items = [{ name: window.currentProductName || 'Purchase', price: amount }];
  }

  if (amount <= 0) {
    showError('Hakuna bidhaa za kulipia.', errorBox);
    return;
  }

  const provider = detectNetwork(phone);

  if (payBtn) {
    payBtn.disabled = true;
    payBtn.textContent = '⏳ Inatuma ombi la PIN...';
  }
  if (errorBox) {
    errorBox.style.display = 'none';
    errorBox.textContent = '';
  }

  try {
    const token = localStorage.getItem('gamehubToken') || '';
    const response = await fetch('/api/clickpesa/pay', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: 'Bearer ' + token } : {})
      },
      body: JSON.stringify({
        amount: amount,
        phone: phone,
        provider: provider,
        items: items,
        name: nameInput ? nameInput.value : '',
        email: emailInput ? emailInput.value : ''
      })
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok && data.success) {
      alert('📲 Ombi la malipo limetumwa kwenye simu yako (' + phone + ')!\n\nWeka PIN yako kukamilisha muamala.');
      localStorage.removeItem('gamehubCart');
      updateCartBadge();
      const ref = data.orderReference || data.orderId || data.reference || '';
      window.location.href = ref ? ('myorders.html?ref=' + encodeURIComponent(ref)) : 'myorders.html';
    } else {
      showError(data.error || data.message || 'Hitilafu imetokea kwenye server.', errorBox);
    }
  } catch (err) {
    console.error('Payment Error:', err);
    showError('Hitilafu ya mtandao. Hakikisha backend ina /api/clickpesa/pay route.', errorBox);
  } finally {
    if (payBtn) {
      payBtn.disabled = false;
      payBtn.textContent = '💳 Lipa Hapa';
    }
  }
}

const processAzamPayCheckout = processClickPesaCheckout;

function showError(msg, element) {
  if (element) {
    element.textContent = '❌ ' + msg;
    element.style.display = 'block';
    element.classList.add('err');
  } else {
    alert('❌ ' + msg);
  }
}

// 5. INITIALIZE
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  checkUserLoginState();

  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.menu a, .zp-nav-item').forEach(link => {
    const href = (link.getAttribute('href') || '').split('?')[0].toLowerCase();
    if (href === current) link.classList.add('active');
  });

  const checkoutForm = document.getElementById('checkoutForm');
  const paymentForm = document.getElementById('paymentForm');
  if (checkoutForm && checkoutForm.tagName === 'FORM') {
    checkoutForm.addEventListener('submit', processClickPesaCheckout);
  }
  if (paymentForm) {
    paymentForm.addEventListener('submit', processClickPesaCheckout);
  }

  const checkoutBtn = document.getElementById('payBtn');
  if (checkoutBtn && !/checkout(\.html)?$/.test(location.pathname) && !document.getElementById('ckPayBtn') && !paymentForm) {
    if (!checkoutBtn.closest('a[href="checkout.html"]')) {
      checkoutBtn.addEventListener('click', processClickPesaCheckout);
    }
  }
});

window.ZPFiles = function (item) {
  var out = [];
  function ok(u) { return /^(https?:\/\/|\/uploads\/)/i.test(String(u || '').trim()); }
  if (item && ok(item.downloadLink)) out.push({ label: String(item.downloadLabel || '').trim(), url: String(item.downloadLink).trim() });
  ((item && item.links) || []).forEach(function (l) {
    if (l && ok(l.url) && !out.some(function (x) { return x.url === l.url; })) out.push({ label: String(l.label || '').trim(), url: String(l.url).trim() });
  });
  out.forEach(function (f, i) { if (!f.label || f.label === 'Download') f.label = out.length > 1 ? 'Faili ' + (i + 1) : 'Download'; });
  return out;
};
