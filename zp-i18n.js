/* ============================================================
   LIFEISGAMETZ — zp-i18n.js (V33.1)
   Language switcher SW | EN — kamili kwa pages muhimu
   ============================================================ */
(function () {
  'use strict';

  const DICT = {
    sw: {
      'trl.empty': 'Hakuna trailers bado', 'trl.empty.hint': 'Zikiongezwa zitaonekana hapa.', 'trl.cinema': 'Sinema',
      /* Nav */
      'nav.home': 'Home',
      'nav.games': 'Duka la Games',
      'nav.free': 'Games za Bure',
      'nav.cloud': 'Cloud Gaming',
      'nav.scores': 'Live Scores',
      'nav.movies': 'Movies',
      'nav.trailers': 'Trailers',
      'nav.tournaments': 'Mashindano',
      'nav.orders': 'Oda Zangu',
      'nav.wallet': 'Wallet',
      'nav.wishlist': 'Wishlist',
      'nav.profile': 'Wasifu',
      'nav.academy': 'Academy',
      'nav.ai': 'AI Assistant',
      'nav.community': 'Jumuiya',
      'nav.help': 'Msaada & FAQ',
      'nav.cart': 'Kikapu',
      'sec.kuu': 'Kuu',
      'sec.burudani': 'Burudani',
      'sec.akaunti': 'Akaunti',
      'sec.zaidi': 'Zaidi',
      'search.placeholder': 'Tafuta games, movies...',

      /* Cart */
      'cart.title': 'Kikapu Chako',
      'cart.subtitle': 'Angalia bidhaa kisha uendelee kulipa.',
      'cart.checkout': 'Endelea Kulipa',
      'cart.empty': 'Kikapu chako ni tupu',
      'cart.empty.hint': 'Ongeza games, top-up au muda wa kucheza, kisha urudi hapa kulipa.',
      'cart.shop': 'Nenda Dukani',
      'cart.continue': 'Endelea kununua',
      'cart.summary': 'Muhtasari',
      'cart.total': 'Jumla',
      'cart.secure': 'Malipo Salama • SSL Encryption',
      'cart.methods': 'Njia za Kulipa',
      'cart.back': 'Rudi Cart',

      /* Checkout / Pay */
      'pay.title': 'Malipo Salama',
      'pay.subtitle': 'ClickPesa • M-Pesa, Airtel, Mix by YAS, Halo & Card + PayPal',
      'pay.step1': '1. Chagua Njia ya Malipo',
      'pay.step2': '2. Taarifa Zako',
      'pay.phone': 'Namba ya Simu',
      'pay.phone.hint': 'Tumia namba iliyosajiliwa kwenye mtandao uliochagua',
      'pay.phone.paypal': 'Si lazima kwa PayPal — email inatosha',
      'pay.name': 'Jina Kamili',
      'pay.email': 'Email',
      'pay.method': 'Njia ya Malipo',
      'pay.now': 'Lipa Sasa',
      'pay.processing': 'Inatuma ombi...',
      'pay.paypal.opening': 'Inafungua PayPal...',
      'pay.success': 'Malipo yamefanikiwa!',
      'pay.pending': 'Subiri uthibitisho...',
      'pay.failed': 'Malipo yameshindikana',
      'pay.secure.clickpesa': 'Malipo yanalindwa na ClickPesa • SSL Encryption',
      'pay.secure.paypal': 'Malipo yanalindwa na PayPal • SSL Encryption',
      'pay.secure.card': 'Malipo ya kadi kupitia ClickPesa • SSL Encryption',
      'pay.summary': 'Muhtasari wa Oda',
      'pay.total': 'Jumla',
      'pay.benefits': 'Unachopata',
      'pay.benefit1': 'Delivery ya papo hapo baada ya malipo',
      'pay.benefit2': 'Download links / Account credentials',
      'pay.benefit3': 'Oda inaonekana kwenye My Orders',
      'pay.benefit4': 'Support 24/7 kama kuna tatizo',
      'pay.sent': 'Ombi limetumwa kwenye simu yako',
      'pay.pin': 'Weka PIN yako kwenye simu kukamilisha malipo.',
      'pay.card.follow': 'Fuata maelekezo ya malipo ya kadi.',
      'pay.view.orders': 'Angalia Oda Zangu',
      'pay.retry': 'Jaribu Tena',
      'pay.empty.cart': 'Kikapu ni tupu.',
      'pay.need.phone': 'Weka namba ya simu sahihi (mf. 07XX XXX XXX).',
      'pay.need.name': 'Weka jina lako kamili.',
      'pay.need.email': 'Weka email sahihi kwa malipo ya PayPal.',
      'pay.network.error': 'Hitilafu ya mtandao. Hakikisha una internet na jaribu tena.',

      /* Orders */
      'orders.title': 'My Orders',
      'orders.subtitle': 'Bidhaa ulizonunua, hali ya malipo, download na credentials.',
      'orders.all': 'Zote',
      'orders.ok': 'Zilizothibitishwa',
      'orders.wait': 'Zinazosubiri',
      'orders.bad': 'Zenye tatizo',
      'orders.total.orders': 'Oda zote',
      'orders.confirmed': 'Zilizothibitishwa',
      'orders.pending': 'Zinazosubiri',
      'orders.spent': 'Jumla uliyolipa',
      'orders.login': 'Ingia kwanza',
      'orders.login.hint': 'Oda na download zinaonekana baada ya kuingia.',
      'orders.empty': 'Hujawahi kununua bado',
      'orders.empty.hint': 'Bidhaa ulizonunua zitaonekana hapa baada ya malipo.',
      'orders.go.shop': 'Nenda Dukani',
      'orders.refresh': 'Refresh',
      'orders.show.account': 'Onyesha Account',
      'orders.download': 'Download',
      'orders.copy': 'Nakili',
      'orders.copied': 'Imenakiliwa',
      'orders.show': 'Onyesha',
      'orders.hide': 'Ficha',
      'orders.note.wait': 'Malipo bado yanathibitishwa. Ukurasa unasasisha kiotomatiki — usilipie tena.',
      'orders.note.manual': 'Admin anathibitisha malipo yako. Subiri kidogo.',
      'orders.note.fail': 'Malipo hayakufanikiwa. Unaweza kujaribu tena dukani.',

      /* Success */
      'success.checking': 'Tunahakiki malipo yako...',
      'success.checking.hint': 'Subiri kidogo — usifunge ukurasa.',
      'success.ok': 'Malipo yamefanikiwa!',
      'success.ok.hint': 'Asante. Bidhaa zako ziko tayari kwenye My Orders.',
      'success.fail': 'Malipo hayajakamilika',
      'success.fail.hint': 'Jaribu tena au chagua njia nyingine ya malipo.',
      'success.wait.long': 'Bado tunangoja uthibitisho',
      'success.wait.long.hint': 'Angalia My Orders baadaye — oda itaonekana automatic ikithibitishwa.',
      'success.open.orders': 'Fungua My Orders',
      'success.continue': 'Endelea kununua',
      'success.retry': 'Jaribu tena',
      'success.step.next': 'Hatua zinazofuata',

      /* Movies */
      'movies.title': 'Movies',
      'movies.subtitle': 'Video library — chagua movie na uangalie hapa hapa.',
      'movies.search': 'Tafuta movie...',
      'movies.all': 'Zote',
      'movies.sort.new': 'Mpya kwanza',
      'movies.sort.az': 'A – Z',
      'movies.sort.year': 'Mwaka',
      'movies.watch': 'Tazama Sasa',
      'movies.new': 'MPYA',
      'movies.empty': 'Hakuna movie bado',
      'movies.empty.search': 'Hakuna movie iliyopatikana',
      'movies.error': 'Imeshindikana kupakia movies',
      'movies.retry': 'Jaribu tena',
      'movies.none.video': 'Video haipatikani',

      /* Scores */
      'scores.title': 'Live Scores',
      'scores.subtitle': 'Matokeo ya mechi kwa wakati halisi',
      'scores.live': 'Live',
      'scores.today': 'Leo',
      'scores.upcoming': 'Zinazokuja',
      'scores.ended': 'Zimeisha',
      'scores.loading': 'Inapakia matokeo...',
      'scores.empty': 'Hakuna mechi',
      'scores.empty.hint': 'Hakuna mechi zinazolingana na chaguo lako sasa hivi.',
      'scores.refresh': 'Refresh',
      'scores.all.leagues': 'Ligi Zote',
      'scores.updated': 'Imesasishwa',

      /* Common */
      'common.home': 'Home',
      'common.login': 'Ingia',
      'common.shop': 'Duka',
      'common.loading': 'Inapakia...',
      'common.error.network': 'Hitilafu ya mtandao',
      'common.back': 'Rudi'
    },

    en: {
      'trl.empty': 'No trailers yet', 'trl.empty.hint': 'They will appear here once added.', 'trl.cinema': 'Cinema',
      /* Nav */
      'nav.home': 'Home',
      'nav.games': 'Games Store',
      'nav.free': 'Free Games',
      'nav.cloud': 'Cloud Gaming',
      'nav.scores': 'Live Scores',
      'nav.movies': 'Movies',
      'nav.trailers': 'Trailers',
      'nav.tournaments': 'Tournaments',
      'nav.orders': 'My Orders',
      'nav.wallet': 'Wallet',
      'nav.wishlist': 'Wishlist',
      'nav.profile': 'Profile',
      'nav.academy': 'Academy',
      'nav.ai': 'AI Assistant',
      'nav.community': 'Community',
      'nav.help': 'Help & FAQ',
      'nav.cart': 'Cart',
      'sec.kuu': 'Main',
      'sec.burudani': 'Entertainment',
      'sec.akaunti': 'Account',
      'sec.zaidi': 'More',
      'search.placeholder': 'Search games, movies...',

      /* Cart */
      'cart.title': 'Your Cart',
      'cart.subtitle': 'Review items then proceed to pay.',
      'cart.checkout': 'Proceed to Pay',
      'cart.empty': 'Your cart is empty',
      'cart.empty.hint': 'Add games, top-ups or playtime, then come back to pay.',
      'cart.shop': 'Go to Store',
      'cart.continue': 'Continue shopping',
      'cart.summary': 'Summary',
      'cart.total': 'Total',
      'cart.secure': 'Secure Payment • SSL Encryption',
      'cart.methods': 'Payment methods',
      'cart.back': 'Back to Cart',

      /* Checkout / Pay */
      'pay.title': 'Secure Payment',
      'pay.subtitle': 'ClickPesa • M-Pesa, Airtel, Mix by YAS, Halo & Card + PayPal',
      'pay.step1': '1. Choose Payment Method',
      'pay.step2': '2. Your Details',
      'pay.phone': 'Phone Number',
      'pay.phone.hint': 'Use the number registered on the selected network',
      'pay.phone.paypal': 'Optional for PayPal — email is enough',
      'pay.name': 'Full Name',
      'pay.email': 'Email',
      'pay.method': 'Payment Method',
      'pay.now': 'Pay Now',
      'pay.processing': 'Sending request...',
      'pay.paypal.opening': 'Opening PayPal...',
      'pay.success': 'Payment successful!',
      'pay.pending': 'Waiting for confirmation...',
      'pay.failed': 'Payment failed',
      'pay.secure.clickpesa': 'Secured by ClickPesa • SSL Encryption',
      'pay.secure.paypal': 'Secured by PayPal • SSL Encryption',
      'pay.secure.card': 'Card payment via ClickPesa • SSL Encryption',
      'pay.summary': 'Order Summary',
      'pay.total': 'Total',
      'pay.benefits': 'What you get',
      'pay.benefit1': 'Instant delivery after payment',
      'pay.benefit2': 'Download links / Account credentials',
      'pay.benefit3': 'Order appears in My Orders',
      'pay.benefit4': '24/7 support if anything goes wrong',
      'pay.sent': 'Request sent to your phone',
      'pay.pin': 'Enter your PIN on the phone to complete payment.',
      'pay.card.follow': 'Follow the card payment instructions.',
      'pay.view.orders': 'View My Orders',
      'pay.retry': 'Try Again',
      'pay.empty.cart': 'Cart is empty.',
      'pay.need.phone': 'Enter a valid phone number (e.g. 07XX XXX XXX).',
      'pay.need.name': 'Enter your full name.',
      'pay.need.email': 'Enter a valid email for PayPal.',
      'pay.network.error': 'Network error. Check your connection and try again.',

      /* Orders */
      'orders.title': 'My Orders',
      'orders.subtitle': 'Purchases, payment status, downloads and credentials.',
      'orders.all': 'All',
      'orders.ok': 'Confirmed',
      'orders.wait': 'Pending',
      'orders.bad': 'Issues',
      'orders.total.orders': 'All orders',
      'orders.confirmed': 'Confirmed',
      'orders.pending': 'Pending',
      'orders.spent': 'Total paid',
      'orders.login': 'Sign in first',
      'orders.login.hint': 'Orders and downloads appear after you sign in.',
      'orders.empty': 'No purchases yet',
      'orders.empty.hint': 'Items you buy will show up here after payment.',
      'orders.go.shop': 'Go to Store',
      'orders.refresh': 'Refresh',
      'orders.show.account': 'Show Account',
      'orders.download': 'Download',
      'orders.copy': 'Copy',
      'orders.copied': 'Copied',
      'orders.show': 'Show',
      'orders.hide': 'Hide',
      'orders.note.wait': 'Payment is still being confirmed. This page auto-refreshes — do not pay again.',
      'orders.note.manual': 'An admin is confirming your payment. Please wait.',
      'orders.note.fail': 'Payment did not succeed. You can try again in the store.',

      /* Success */
      'success.checking': 'Verifying your payment...',
      'success.checking.hint': 'Please wait — do not close this page.',
      'success.ok': 'Payment successful!',
      'success.ok.hint': 'Thank you. Your items are ready in My Orders.',
      'success.fail': 'Payment not completed',
      'success.fail.hint': 'Try again or choose another payment method.',
      'success.wait.long': 'Still waiting for confirmation',
      'success.wait.long.hint': 'Check My Orders later — the order will appear automatically when confirmed.',
      'success.open.orders': 'Open My Orders',
      'success.continue': 'Continue shopping',
      'success.retry': 'Try again',
      'success.step.next': 'Next steps',

      /* Movies */
      'movies.title': 'Movies',
      'movies.subtitle': 'Video library — pick a movie and watch here.',
      'movies.search': 'Search movies...',
      'movies.all': 'All',
      'movies.sort.new': 'Newest first',
      'movies.sort.az': 'A – Z',
      'movies.sort.year': 'Year',
      'movies.watch': 'Watch Now',
      'movies.new': 'NEW',
      'movies.empty': 'No movies yet',
      'movies.empty.search': 'No movies found',
      'movies.error': 'Failed to load movies',
      'movies.retry': 'Try again',
      'movies.none.video': 'Video not available',

      /* Scores */
      'scores.title': 'Live Scores',
      'scores.subtitle': 'Live football results in real time',
      'scores.live': 'Live',
      'scores.today': 'Today',
      'scores.upcoming': 'Upcoming',
      'scores.ended': 'Finished',
      'scores.loading': 'Loading scores...',
      'scores.empty': 'No matches',
      'scores.empty.hint': 'No matches match your current filters.',
      'scores.refresh': 'Refresh',
      'scores.all.leagues': 'All leagues',
      'scores.updated': 'Updated',

      /* Common */
      'common.home': 'Home',
      'common.login': 'Sign in',
      'common.shop': 'Store',
      'common.loading': 'Loading...',
      'common.error.network': 'Network error',
      'common.back': 'Back'
    }
  };

  function t(key, lang) {
    const L = lang || localStorage.getItem('zp_lang') || (/admin|management|staff/i.test(location.pathname)?'sw':'en');
    const dict = DICT[L] || DICT.sw;
    return dict[key] != null ? dict[key] : (DICT.sw[key] != null ? DICT.sw[key] : key);
  }

  function apply(lang) {
    const L = lang || localStorage.getItem('zp_lang') || (/admin|management|staff/i.test(location.pathname)?'sw':'en');
    const dict = DICT[L] || DICT.sw;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] != null) el.placeholder = dict[key];
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] != null) el.title = dict[key];
    });
    // option elements
    document.querySelectorAll('option[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.documentElement.lang = L;
    try { localStorage.setItem('zp_lang', L); } catch (e) {}
    document.dispatchEvent(new CustomEvent('zp:lang', { detail: { lang: L } }));
  }

  window.ZPi18n = { apply, t, DICT };
})();
