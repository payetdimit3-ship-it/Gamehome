/* LIFEISGAMETZ — Full working language switch (SW / EN)
 * Not a demo: changes header, search, sidebar, bottom nav, data-i18n nodes.
 * localStorage: zp_lang = 'sw' | 'en'
 */
(function () {
  var KEY = 'zp_lang';
  var lang = (function () {
    try {
      var v = (localStorage.getItem(KEY) || 'sw').toLowerCase();
      return v === 'en' || v === 'sw' ? v : 'sw';
    } catch (e) { return 'sw'; }
  })();

  var NAV_SW = {
    'Home': 'Nyumbani', 'Store': 'Duka', 'Games': 'Games',
    'PSP Gaming': 'PSP Gaming', 'PS2 Gaming': 'PS2 Gaming', 'PS3 Gaming': 'PS3 Gaming',
    'Nintendo Switch': 'Nintendo Switch', 'Android Gaming': 'Android Gaming', 'PC Gaming': 'PC Gaming',
    'Winlator & GameHub': 'Winlator & GameHub', 'Free Games': 'Games za Bure',
    'Sports News': 'Habari za Michezo', 'Sports TV': 'Sports TV', 'Trailers': 'Trailers',
    'Movies': 'Filamu', 'Live Scores': 'Matokeo Live', 'Academy / Courses': 'Academy / Kozi',
    'Cloud Gaming': 'Cloud Gaming', 'Community / Chat': 'Jamii / Chat', 'Health Assistant': 'Msaidizi wa Afya',
    'AI Assistant': 'Msaidizi AI', 'Game Advisor (AI)': 'Mshauri wa Game (AI)',
    'Wallet / Mpila': 'Pochi / Mpila', 'Marketplace': 'Marketplace', 'Wishlist': 'Wishlist',
    'Cart': 'Kikapu', 'My Games / Library': 'Games Zangu', 'Profile': 'Wasifu',
    'Steam Accounts': 'Akaunti za Steam', 'Tournaments': 'Mashindano',
    'Youth Opportunities': 'Fursa za Vijana', 'Community Help': 'Msaada wa Jamii',
    'My Orders': 'Oda Zangu', 'Game Requests': 'Maombi ya Game', 'Recommendations': 'Mapendekezo',
    'Contact': 'Wasiliana', 'FAQ': 'Maswali', 'Terms & Refund': 'Sheria & Refund', 'Settings': 'Mipangilio',
    'Ingia': 'Ingia', 'Sign in': 'Ingia', 'Toka': 'Toka', 'Log out': 'Toka',
    'Admin Dashboard': 'Dashibodi ya Admin', 'Dashboard': 'Dashibodi', 'Command Center': 'Command Center',
    'Mauzo': 'Mauzo', 'Payments': 'Malipo', 'Public Chat': 'Chat ya Umma', 'Wateja': 'Wateja',
    'Bidhaa': 'Bidhaa', 'Hero Studio': 'Hero Studio', 'Requests': 'Maombi', 'Coupons': 'Kuponi',
    'Usalama': 'Usalama', 'Web Content': 'Maudhui ya Web', 'Withdraw': 'Toa Pesa', 'Habari': 'Habari',
    'Kelvin Gaming Agent': 'Kelvin Gaming Agent', 'AI Center': 'AI Center', 'Wageni (Live)': 'Wageni (Live)',
    'Zana (Tools)': 'Zana', 'Faili (Storage)': 'Faili', 'Matangazo (Ads)': 'Matangazo',
    'Timu / Admins': 'Timu / Admins', 'Mafunzo (Video)': 'Mafunzo', 'Media & Live': 'Media & Live', 'AI Builder': 'AI Builder'
  };

  var DICT = {
    sw: {
      'search.ph': 'Tafuta game, gift card, top-up...',
      'home.platforms': 'Chagua Platform', 'home.popular': 'Games Maarufu', 'home.viewAll': 'Angalia Zote',
      'home.trailers': '🎬 Trailers za Games Zote', 'home.more': 'Zaidi ya Gaming',
      'home.ai': 'Msaidizi wa AI', 'home.ai.title': 'Uliza Chochote — Jibu Papo Hapo',
      'home.ai.desc': 'AI inajua bei, bidhaa na mfumo wa malipo. Inakusaidia kununua au kutatua tatizo.',
      'home.pay': 'Njia za Malipo',
      'home.pay.desc': 'Lipa kwa simu (ClickPesa), Visa/Mastercard, PayPal, au scan QR — malipo yanathibitishwa automatically.',
      'trl.loading': 'Inapakia trailers…', 'trl.empty': 'Bado hakuna trailers',
      'trl.empty.hint': 'Admin akiweka Trailer URL kwenye game, zitaonekana hapa.',
      'trl.cinema': 'Sinema →', 'trl.retry': '↻ Jaribu tena'
    },
    en: {
      'search.ph': 'Search games, gift cards, top-up...',
      'home.platforms': 'Choose Platform', 'home.popular': 'Popular Games', 'home.viewAll': 'View All',
      'home.trailers': '🎬 Game Trailers', 'home.more': 'More than Gaming',
      'home.ai': 'AI Assistant', 'home.ai.title': 'Ask Anything — Instant Answers',
      'home.ai.desc': 'AI knows prices, products and payments. It helps you buy or fix issues.',
      'home.pay': 'Payment Methods',
      'home.pay.desc': 'Pay by mobile money (ClickPesa), Visa/Mastercard, PayPal, or scan QR — payments confirm automatically.',
      'trl.loading': 'Loading trailers…', 'trl.empty': 'No trailers yet',
      'trl.empty.hint': 'Trailers appear when admin adds a Trailer URL on a game.',
      'trl.cinema': 'Cinema →', 'trl.retry': '↻ Retry'
    }
  };

  function t(key) {
    var d = DICT[lang] || DICT.sw;
    if (d[key] != null) return d[key];
    if (DICT.sw[key] != null) return DICT.sw[key];
    return key;
  }

  var NAV_EN = {
    'Nyumbani':'Home','Duka':'Store','Kikapu':'Cart','Wasifu':'Profile','Library':'Library',
    'Games za Bure':'Free Games','Habari za Michezo':'Sports News','Filamu':'Movies',
    'Matokeo Live':'Live Scores','Jamii / Chat':'Community / Chat','Msaidizi wa Afya':'Health Assistant',
    'Msaidizi AI':'AI Assistant','Pochi / Mpila':'Wallet / Mpila','Games Zangu':'My Games / Library',
    'Oda Zangu':'My Orders','Mipangilio':'Settings','Wasiliana':'Contact','Maswali':'FAQ'
  };
  function navLabel(englishName) {
    if (lang === 'en') return NAV_EN[englishName] != null ? NAV_EN[englishName] : (NAV_SW[englishName] ? englishName : englishName);
    return NAV_SW[englishName] != null ? NAV_SW[englishName] : englishName;
  }

  function translateNavSpans(root) {
    root = root || document;
    root.querySelectorAll('.zp-nav-item span, .zp-bottom-nav a span, .zp-side-foot a span').forEach(function (span) {
      var en = span.getAttribute('data-en') || span.textContent.trim();
      if (!span.getAttribute('data-en')) span.setAttribute('data-en', en);
      span.textContent = navLabel(en);
    });
    root.querySelectorAll('.zp-menu a').forEach(function (a) {
      var span = a.childNodes;
      // text node after icon
      a.childNodes.forEach(function (n) {
        if (n.nodeType === 3 && n.textContent.trim()) {
          var en = a.getAttribute('data-en') || n.textContent.trim();
          if (!a.getAttribute('data-en')) a.setAttribute('data-en', en);
          n.textContent = navLabel(en);
        }
      });
    });
    root.querySelectorAll('a.zp-btn span.lbl, .zp-btn .lbl').forEach(function (el) {
      var en = el.getAttribute('data-en') || el.textContent.trim();
      if (!el.getAttribute('data-en')) el.setAttribute('data-en', en);
      if (lang === 'en') el.textContent = (en === 'Ingia' ? 'Sign in' : en);
      else el.textContent = (en === 'Sign in' ? 'Ingia' : navLabel(en));
    });
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-placeholder');
      if (k) el.setAttribute('placeholder', t(k));
    });
    var search = document.getElementById('zpGlobalSearch');
    if (search) search.setAttribute('placeholder', t('search.ph'));
    translateNavSpans(root);
    document.documentElement.lang = lang === 'en' ? 'en' : 'sw';
    document.querySelectorAll('.zp-lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setLang(next) {
    next = (next || 'sw').toLowerCase();
    if (next !== 'en' && next !== 'sw') next = 'sw';
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(document);
    window.dispatchEvent(new CustomEvent('zp:lang', { detail: { lang: lang } }));
  }

  function ensureCss() {
    if (document.getElementById('zp-i18n-css')) return;
    var s = document.createElement('style');
    s.id = 'zp-i18n-css';
    s.textContent =
      '.zp-lang-switch{display:inline-flex;align-items:center;gap:2px;background:rgba(8,12,28,.95);border:1px solid rgba(0,229,255,.35);border-radius:999px;padding:3px;flex-shrink:0;box-shadow:0 0 18px rgba(0,229,255,.12)}' +
      '.zp-lang-btn{appearance:none;border:0;background:transparent;color:#9db0da;font:800 11px/1 Inter,system-ui,sans-serif;padding:8px 12px;border-radius:999px;cursor:pointer;letter-spacing:.08em;transition:all .15s}' +
      '.zp-lang-btn.on{background:linear-gradient(135deg,#7c3aff,#00e5ff);color:#06060c;box-shadow:0 2px 14px rgba(0,229,255,.35)}' +
      '.zp-lang-btn:hover:not(.on){color:#fff;background:rgba(255,255,255,.06)}';
    (document.head || document.documentElement).appendChild(s);
  }

  function makeSwitch() {
    ensureCss();
    var box = document.createElement('div');
    box.className = 'zp-lang-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Language');
    box.innerHTML =
      '<button type="button" class="zp-lang-btn' + (lang === 'sw' ? ' on' : '') + '" data-lang="sw" title="Kiswahili">SW</button>' +
      '<button type="button" class="zp-lang-btn' + (lang === 'en' ? ' on' : '') + '" data-lang="en" title="English">EN</button>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (!b) return;
      setLang(b.getAttribute('data-lang'));
    });
    return box;
  }

  function mountInHeader(actionsEl) {
    if (!actionsEl) return;
    if (actionsEl.querySelector('.zp-lang-switch')) { apply(document); return; }
    actionsEl.insertBefore(makeSwitch(), actionsEl.firstChild);
    apply(document);
  }

  window.ZPi18n = {
    t: t, navLabel: navLabel, get lang() { return lang; },
    setLang: setLang, apply: apply, makeSwitch: makeSwitch,
    mountInHeader: mountInHeader, translateNavSpans: translateNavSpans
  };

  function boot() { ensureCss(); apply(document); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
