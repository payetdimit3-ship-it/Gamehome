/* LIFEISGAMETZ — Language switcher (Swahili / English) — WORKING, not demo
 * Loaded by zoneplay-shell.js. Toggle is in the top header on every page.
 * localStorage key: zp_lang = 'sw' | 'en'
 */
(function () {
  var KEY = 'zp_lang';
  var lang = (function () {
    try { var v = (localStorage.getItem(KEY) || 'sw').toLowerCase(); return (v === 'en' || v === 'sw') ? v : 'sw'; }
    catch (e) { return 'sw'; }
  })();

  var DICT = {
    sw: {
      'nav.home': 'Nyumbani', 'nav.store': 'Duka', 'nav.games': 'Games', 'nav.cart': 'Kikapu',
      'nav.profile': 'Wasifu', 'nav.trailers': 'Trailers', 'nav.free': 'Games za Bure',
      'nav.orders': 'Oda Zangu', 'nav.mygames': 'Games Zangu', 'nav.wishlist': 'Wishlist',
      'nav.settings': 'Mipangilio', 'nav.login': 'Ingia', 'nav.logout': 'Toka', 'nav.admin': 'Admin',
      'search.ph': 'Tafuta game, gift card, top-up...',
      'home.platforms': 'Chagua Platform', 'home.popular': 'Games Maarufu', 'home.viewAll': 'Angalia Zote',
      'home.trailers': '🎬 Trailers za Games Zote', 'home.more': 'Zaidi ya Gaming',
      'home.ai': 'Msaidizi wa AI', 'home.ai.title': 'Uliza Chochote — Jibu Papo Hapo',
      'home.ai.desc': 'AI inajua bei, bidhaa na mfumo wa malipo. Inakusaidia kununua au kutatua tatizo — Kiswahili au English.',
      'home.pay': 'Njia za Malipo',
      'home.pay.desc': 'Lipa kwa simu (ClickPesa), Visa/Mastercard, PayPal, au scan QR — malipo yanathibitishwa automatically.',
      'home.loading': 'Inapakia...', 'home.noProducts': 'Bado hakuna bidhaa',
      'trl.loading': 'Inapakia trailers…', 'trl.empty': 'Bado hakuna trailers',
      'trl.empty.hint': 'Admin akiweka Trailer URL kwenye game, zitaonekana hapa.',
      'trl.cinema': 'Sinema →', 'trl.retry': '↻ Jaribu tena',
      'pay.mpesa': 'M-Pesa', 'pay.airtel': 'Airtel Money', 'pay.tigo': 'Tigo Pesa', 'pay.halo': 'HaloPesa',
      'pay.card': 'Visa / Mastercard', 'pay.card.sub': 'Lipa kwa kadi ya benki',
      'pay.paypal': 'PayPal', 'pay.paypal.sub': 'Lipa kwa akaunti ya PayPal',
      'pay.qr': 'Scan QR', 'pay.qr.sub': 'Scan QR code kulipa',
      'pay.manual': 'Malipo Manual', 'pay.manual.sub': 'Tuma pesa kisha weka Tx Ref',
      'ck.method': 'Njia ya Malipo', 'ck.method.hint': 'Chagua njia unayokufaa.',
      'ck.pay': 'Lipa Sasa', 'ck.cart': 'Muhtasari wa Cart',
      'trust.fast': 'Delivery ya haraka', 'trust.safe': '100% Salama', 'trust.price': 'Bei nafuu', 'trust.support': 'Msaada 24/7',
      'common.loading': 'Inapakia...', 'common.error': 'Hitilafu. Jaribu tena.',
      'notif': 'Taarifa', 'ai': 'AI'
    },
    en: {
      'nav.home': 'Home', 'nav.store': 'Store', 'nav.games': 'Games', 'nav.cart': 'Cart',
      'nav.profile': 'Profile', 'nav.trailers': 'Trailers', 'nav.free': 'Free Games',
      'nav.orders': 'My Orders', 'nav.mygames': 'My Games', 'nav.wishlist': 'Wishlist',
      'nav.settings': 'Settings', 'nav.login': 'Sign in', 'nav.logout': 'Log out', 'nav.admin': 'Admin',
      'search.ph': 'Search games, gift cards, top-up...',
      'home.platforms': 'Choose Platform', 'home.popular': 'Popular Games', 'home.viewAll': 'View All',
      'home.trailers': '🎬 Game Trailers', 'home.more': 'More than Gaming',
      'home.ai': 'AI Assistant', 'home.ai.title': 'Ask Anything — Instant Answers',
      'home.ai.desc': 'AI knows prices, products and payments. It helps you buy or fix issues — in English or Swahili.',
      'home.pay': 'Payment Methods',
      'home.pay.desc': 'Pay by mobile money (ClickPesa), Visa/Mastercard, PayPal, or scan QR — payments confirm automatically.',
      'home.loading': 'Loading...', 'home.noProducts': 'No products yet',
      'trl.loading': 'Loading trailers…', 'trl.empty': 'No trailers yet',
      'trl.empty.hint': 'Trailers appear when admin adds a Trailer URL on a game.',
      'trl.cinema': 'Cinema →', 'trl.retry': '↻ Retry',
      'pay.mpesa': 'M-Pesa', 'pay.airtel': 'Airtel Money', 'pay.tigo': 'Tigo Pesa', 'pay.halo': 'HaloPesa',
      'pay.card': 'Visa / Mastercard', 'pay.card.sub': 'Pay with bank card',
      'pay.paypal': 'PayPal', 'pay.paypal.sub': 'Pay with your PayPal account',
      'pay.qr': 'Scan QR', 'pay.qr.sub': 'Scan QR code to pay',
      'pay.manual': 'Manual Payment', 'pay.manual.sub': 'Send money then enter Tx Ref',
      'ck.method': 'Payment Method', 'ck.method.hint': 'Choose the method that works for you.',
      'ck.pay': 'Pay Now', 'ck.cart': 'Cart Summary',
      'trust.fast': 'Fast delivery', 'trust.safe': '100% Secure', 'trust.price': 'Fair prices', 'trust.support': '24/7 Support',
      'common.loading': 'Loading...', 'common.error': 'Error. Please try again.',
      'notif': 'Notifications', 'ai': 'AI'
    }
  };

  function t(key) {
    var d = DICT[lang] || DICT.sw;
    if (d[key] != null) return d[key];
    if (DICT.sw[key] != null) return DICT.sw[key];
    return key;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'); if (!k) return;
      el.textContent = t(k);
    });
    root.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html'); if (k) el.innerHTML = t(k);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-placeholder'); if (k) el.setAttribute('placeholder', t(k));
    });
    root.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-title'); if (k) el.setAttribute('title', t(k));
    });
    document.documentElement.lang = lang === 'en' ? 'en' : 'sw';
    root.querySelectorAll('.zp-lang-btn').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-lang') === lang);
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    // Shell search placeholder
    var search = document.getElementById('zpGlobalSearch');
    if (search) search.setAttribute('placeholder', t('search.ph'));
  }

  function setLang(next) {
    next = (next || 'sw').toLowerCase();
    if (next !== 'en' && next !== 'sw') next = 'sw';
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(document);
    // Update shell nav labels if mapped
    try {
      document.querySelectorAll('.zp-sidebar a[data-nav-key], .zp-bottom a[data-nav-key]').forEach(function (a) {
        var k = a.getAttribute('data-nav-key');
        var span = a.querySelector('span');
        if (k && span) span.textContent = t(k);
      });
    } catch (e) {}
    window.dispatchEvent(new CustomEvent('zp:lang', { detail: { lang: lang } }));
  }

  function ensureCss() {
    if (document.getElementById('zp-i18n-css')) return;
    var s = document.createElement('style');
    s.id = 'zp-i18n-css';
    s.textContent =
      '.zp-lang-switch{display:inline-flex;align-items:center;gap:2px;background:rgba(12,14,28,.9);border:1px solid #2f3358;border-radius:999px;padding:2px;flex-shrink:0}' +
      '.zp-lang-btn{appearance:none;border:0;background:transparent;color:#9db0da;font:800 11px/1 Inter,system-ui,sans-serif;padding:7px 11px;border-radius:999px;cursor:pointer;letter-spacing:.06em}' +
      '.zp-lang-btn.on{background:linear-gradient(135deg,#7b2ff7,#4f46e5);color:#fff;box-shadow:0 2px 12px rgba(123,47,247,.4)}' +
      '.zp-lang-btn:hover:not(.on){color:#fff}';
    (document.head || document.documentElement).appendChild(s);
  }

  function makeSwitch() {
    ensureCss();
    var box = document.createElement('div');
    box.className = 'zp-lang-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Language');
    box.innerHTML =
      '<button type="button" class="zp-lang-btn' + (lang === 'sw' ? ' on' : '') + '" data-lang="sw" title="Kiswahili" aria-pressed="' + (lang === 'sw') + '">SW</button>' +
      '<button type="button" class="zp-lang-btn' + (lang === 'en' ? ' on' : '') + '" data-lang="en" title="English" aria-pressed="' + (lang === 'en') + '">EN</button>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (!b) return;
      setLang(b.getAttribute('data-lang'));
    });
    return box;
  }

  /** Insert switch into header actions (top bar) — called by shell */
  function mountInHeader(actionsEl) {
    if (!actionsEl) return;
    if (actionsEl.querySelector('.zp-lang-switch')) return;
    var sw = makeSwitch();
    // Put language first in actions so it's always visible at top
    if (actionsEl.firstChild) actionsEl.insertBefore(sw, actionsEl.firstChild);
    else actionsEl.appendChild(sw);
  }

  window.ZPi18n = {
    t: t,
    get lang() { return lang; },
    setLang: setLang,
    apply: apply,
    makeSwitch: makeSwitch,
    mountInHeader: mountInHeader
  };

  // Apply as soon as DOM is ready
  function boot() {
    ensureCss();
    apply(document);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
