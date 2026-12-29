/* ============================================================
   LIFEISGAMETZ — zoneplay-shell.js (V33)
   Sidebar, header, bottom nav, icons, language, cart badge
   ============================================================ */
(function () {
  'use strict';

  const ZP = window.ZP = window.ZP || {};

  /* ---- Icons (inline SVG) ---- */
  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 7h12l1 14H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
    game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M5 6H3a2 2 0 0 0 2 4h2M19 6h2a2 2 0 0 1-2 4h-2"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.5 11h11l2-7H7"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20M16 14h2"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.5 7.2L3 21l1.8-5.4A8 8 0 1 1 21 12z"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 4 5v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5l-8-3z"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 19h14"/></svg>',
    live: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    football: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/><path d="M6 14h12v2a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-2z"/><circle cx="9" cy="16" r="1"/><circle cx="15" cy="16" r="1"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>',
    chevr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
    bot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 2v4M8 14h.01M16 14h.01"/><path d="M9 18h6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/></svg>'
  };

  ZP.icon = function (name) {
    return ICONS[name] || ICONS.box;
  };

  ZP.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---- Page aliases (for active state) ---- */
  const ALIAS = {
    'index.html': 'index.html',
    'home.html': 'index.html',
    'shop.html': 'games.html',
    'store.html': 'games.html',
    'categories.html': 'games.html',
    'my-orders.html': 'myorders.html',
    'psp-gaming.html': 'games.html',
    'ps3-gaming.html': 'games.html',
    'pc-gaming.html': 'games.html',
    'android-gaming.html': 'games.html',
    'nintendo-switch.html': 'games.html',
    'courses.html': 'courses.html',
    'refund.html': 'faq-help.html'
  };
  /*GEN-ALIAS*/Object.assign(ALIAS,{});/*END-GEN-ALIAS*/

  function currentPage() {
    return (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  }

  function resolvePage(p) {
    return ALIAS[p] || p;
  }

  /* ---- Navigation structure ---- */
  const NAV = [
    { section: 'Kuu', items: [
      { href: 'index.html', icon: 'home', label: 'Home', i18n: 'nav.home' },
      { href: 'games.html', icon: 'game', label: 'Games Store', i18n: 'nav.games' },
      { href: 'free-games.html', icon: 'download', label: 'Free Games', i18n: 'nav.free' },
      { href: 'cloudgaming.html', icon: 'cloud', label: 'Cloud Gaming', i18n: 'nav.cloud' }
    ]},
    { section: 'Burudani', items: [
      { href: 'livescores.html', icon: 'football', label: 'Live Scores', i18n: 'nav.scores' },
      { href: 'movies.html', icon: 'film', label: 'Movies', i18n: 'nav.movies' },
      { href: 'trailers.html', icon: 'live', label: 'Trailers', i18n: 'nav.trailers' },
      { href: 'tournaments.html', icon: 'trophy', label: 'Tournaments', i18n: 'nav.tournaments' }
    ]},
    { section: 'Akaunti', items: [
      { href: 'myorders.html', icon: 'box', label: 'My Orders', i18n: 'nav.orders' },
      { href: 'wallet.html', icon: 'wallet', label: 'Wallet', i18n: 'nav.wallet' },
      { href: 'wishlist.html', icon: 'heart', label: 'Wishlist', i18n: 'nav.wishlist' },
      { href: 'profile.html', icon: 'user', label: 'Profile', i18n: 'nav.profile' }
    ]},
    { section: 'Zaidi', items: [
      { href: 'courses.html', icon: 'book', label: 'Academy', i18n: 'nav.academy' },
      { href: 'ai-assistant.html', icon: 'ai', label: 'AI Assistant', i18n: 'nav.ai' },
      { href: 'community.html', icon: 'chat', label: 'Community', i18n: 'nav.community' },
      { href: 'faq-help.html', icon: 'shield', label: 'Help & FAQ', i18n: 'nav.help' }
    ]}
  ];

  const BOTTOM = [
    { href: 'index.html', icon: 'home', label: 'Home' },
    { href: 'games.html', icon: 'game', label: 'Store' },
    { href: 'livescores.html', icon: 'football', label: 'Scores' },
    { href: 'cart.html', icon: 'cart', label: 'Cart' },
    { href: 'profile.html', icon: 'user', label: 'Profile' }
  ];

  /* ---- Build shell ---- */
  function buildShell() {
    // Skip if already built or on pages that manage their own layout
    if (document.querySelector('.zp-sidebar')) return;
    if (document.body.classList.contains('no-shell')) return;

    const page = currentPage();
    const resolved = resolvePage(page);

    // Ensure body class
    document.body.classList.add('zp-body');

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'zp-overlay';
    overlay.id = 'zpOverlay';
    document.body.prepend(overlay);

    // Sidebar
    const sidebar = document.createElement('aside');
    sidebar.className = 'zp-sidebar';
    sidebar.id = 'zpSidebar';
    let navHtml = `
      <a class="zp-side-brand" href="index.html">
        <svg width="36" height="36" viewBox="0 0 48 48"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#19d8ff"/><stop offset="1" stop-color="#7c3aff"/></linearGradient></defs>
        <path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="#0a1236" stroke="url(#sg)" stroke-width="2.4"/>
        <path d="M24 12 34 18v12l-10 6-10-6V18z" fill="none" stroke="url(#sg)" stroke-width="2"/></svg>
        <span><b>LIFEIS<span>GAME</span>TZ</b><small>PLAY • LEARN • EARN</small></span>
      </a>
      <nav class="zp-nav">`;
    NAV.forEach(sec => {
      navHtml += `<div class="zp-nav-section" data-i18n="sec.${sec.section.toLowerCase()}">${sec.section}</div>`;
      sec.items.forEach(it => {
        const active = resolvePage(it.href) === resolved || it.href === page ? ' active' : '';
        navHtml += `<a class="zp-nav-item${active}" href="${it.href}" data-i18n="${it.i18n}">${ICONS[it.icon] || ''}<span>${it.label}</span></a>`;
      });
    });
    navHtml += `</nav>`;
    sidebar.innerHTML = navHtml;
    document.body.prepend(sidebar);

    // Wrap existing .main content
    let mainEl = document.querySelector('.main') || document.querySelector('.zp-content');
    if (!mainEl) {
      // wrap body children
      const wrap = document.createElement('div');
      wrap.className = 'main';
      while (document.body.children.length > 2) { // sidebar + overlay already prepended
        const child = document.body.children[2];
        if (child.tagName === 'SCRIPT') break;
        wrap.appendChild(child);
      }
      document.body.appendChild(wrap);
      mainEl = wrap;
    }

    // Create zp-main wrapper if needed
    if (!document.querySelector('.zp-main')) {
      const zpMain = document.createElement('div');
      zpMain.className = 'zp-main';
      mainEl.parentNode.insertBefore(zpMain, mainEl);
      zpMain.appendChild(mainEl);
    }

    // Header
    const header = document.createElement('header');
    header.className = 'zp-header';
    header.innerHTML = `
      <button class="zp-menu-btn" id="zpMenuBtn" aria-label="Menu">${ICONS.menu}</button>
      <div class="zp-search">
        <input type="search" id="zpSearch" placeholder="Tafuta games, movies..." data-i18n-placeholder="search.placeholder" autocomplete="off">
      </div>
      <div class="zp-header-actions">
        <div class="zp-lang" id="zpLang">
          <button type="button" data-lang="sw" class="on">SW</button>
          <button type="button" data-lang="en">EN</button>
        </div>
        <a class="zp-ibtn" href="wishlist.html" title="Wishlist">${ICONS.heart}</a>
        <a class="zp-ibtn" href="cart.html" title="Cart" id="cartBtn">
          ${ICONS.cart}
          <span class="badge" id="cartCount" hidden>0</span>
        </a>
        <a class="zp-ibtn" href="login.html" id="topLoginBtn" title="Account">${ICONS.user}</a>
      </div>`;
    const zpMain = document.querySelector('.zp-main');
    zpMain.insertBefore(header, zpMain.firstChild);

    // Bottom nav
    const bottom = document.createElement('nav');
    bottom.className = 'zp-bottom-nav';
    bottom.innerHTML = BOTTOM.map(it => {
      const active = resolvePage(it.href) === resolved || it.href === page ? ' active' : '';
      return `<a class="${active}" href="${it.href}">${ICONS[it.icon]}<span>${it.label}</span></a>`;
    }).join('');
    document.body.appendChild(bottom);

    // Events
    document.getElementById('zpMenuBtn').addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('show');
    });
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
    });

    // Language
    const langBox = document.getElementById('zpLang');
    const savedLang = localStorage.getItem('zp_lang') || 'sw';
    langBox.querySelectorAll('button').forEach(btn => {
      btn.classList.toggle('on', btn.dataset.lang === savedLang);
      btn.addEventListener('click', () => {
        localStorage.setItem('zp_lang', btn.dataset.lang);
        langBox.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
        if (window.ZPi18n) window.ZPi18n.apply(btn.dataset.lang);
        // bottom nav labels
        const tr = window.ZPi18n && window.ZPi18n.t;
        if (tr) {
          document.querySelectorAll('.zp-bottom-nav a').forEach(a => {
            const href = (a.getAttribute('href') || '').toLowerCase();
            const span = a.querySelector('span');
            if (!span) return;
            if (href.includes('index')) span.textContent = tr('nav.home');
            else if (href.includes('games') || href.includes('shop')) span.textContent = tr('common.shop');
            else if (href.includes('livescore')) span.textContent = tr('nav.scores');
            else if (href.includes('cart')) span.textContent = tr('nav.cart');
            else if (href.includes('profile') || href.includes('login')) span.textContent = tr('nav.profile');
          });
        }
      });
    });
    if (window.ZPi18n) window.ZPi18n.apply(savedLang);

    // Search
    const searchInput = document.getElementById('zpSearch');
    if (searchInput) {
      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          const q = searchInput.value.trim();
          if (q) location.href = 'games.html?q=' + encodeURIComponent(q);
        }
      });
    }

    // Cart badge + login state
    updateCartBadge();
    updateLoginBtn();
  }

  function updateCartBadge() {
    try {
      const raw = JSON.parse(localStorage.getItem('gamehubCart') || '{}');
      const list = Array.isArray(raw) ? raw : Object.values(raw || {});
      const count = list.reduce((t, i) => t + (Number(i.qty || i.quantity || 1) || 1), 0);
      const badge = document.getElementById('cartCount');
      if (badge) {
        badge.textContent = count;
        badge.hidden = count < 1;
      }
    } catch (e) {}
  }

  function updateLoginBtn() {
    try {
      const user = JSON.parse(localStorage.getItem('gamehubUser') || 'null');
      const btn = document.getElementById('topLoginBtn');
      if (!btn) return;
      if (user) {
        btn.title = user.name || user.email || 'Account';
        if (user.isAdmin || user.role === 'admin') {
          btn.href = 'admin.html';
        } else {
          btn.href = 'profile.html';
        }
      } else {
        btn.href = 'login.html';
      }
    } catch (e) {}
  }

  ZP.updateCartBadge = updateCartBadge;
  ZP.updateLoginBtn = updateLoginBtn;

  /* ---- Load theme CSS if not already ---- */
  function ensureI18n() {
    if (!window.ZPi18n && !document.querySelector('script[src*="zp-i18n"]')) {
      var s = document.createElement('script');
      s.src = 'zp-i18n.js';
      s.onload = function () {
        var lang = localStorage.getItem('zp_lang') || 'sw';
        if (window.ZPi18n) window.ZPi18n.apply(lang);
      };
      document.head.appendChild(s);
    }
  }

  function ensureTheme() {
    if (!document.querySelector('link[href*="zp-gaming-theme"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'zp-gaming-theme.css';
      document.head.appendChild(link);
    }
  }

  /* ---- Init ---- */
  function init() {
    ensureI18n();
    ensureTheme();
    buildShell();
    // data-ic icons
    document.querySelectorAll('[data-ic]').forEach(el => {
      const name = el.getAttribute('data-ic');
      if (ICONS[name] && !el.innerHTML.trim()) el.innerHTML = ICONS[name];
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
