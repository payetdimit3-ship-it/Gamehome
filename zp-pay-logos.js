/* LIFEISGAMETZ — Payment logos (SVG) for home + checkout */
(function () {
  var ZP = window.ZP = window.ZP || {};

  var LOGOS = {
    mpesa: '<svg viewBox="0 0 120 36" xmlns="http://www.w3.org/2000/svg" aria-label="M-Pesa"><rect width="120" height="36" rx="8" fill="#4caf50"/><text x="60" y="23" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="800" font-size="14">M-PESA</text></svg>',
    tigo: '<svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg" aria-label="Tigo Pesa"><rect width="100" height="36" rx="8" fill="#0033a0"/><text x="50" y="23" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="800" font-size="13">Tigo</text></svg>',
    airtel: '<svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg" aria-label="Airtel Money"><rect width="100" height="36" rx="8" fill="#ed1c24"/><text x="50" y="23" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="800" font-size="13">Airtel</text></svg>',
    halo: '<svg viewBox="0 0 110 36" xmlns="http://www.w3.org/2000/svg" aria-label="HaloPesa"><rect width="110" height="36" rx="8" fill="#00a651"/><text x="55" y="23" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="800" font-size="13">HaloPesa</text></svg>',
    visa: '<svg viewBox="0 0 72 36" xmlns="http://www.w3.org/2000/svg" aria-label="Visa"><rect width="72" height="36" rx="8" fill="#1a1f71"/><text x="36" y="23" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="800" font-size="16" font-style="italic">VISA</text></svg>',
    mastercard: '<svg viewBox="0 0 72 36" xmlns="http://www.w3.org/2000/svg" aria-label="Mastercard"><rect width="72" height="36" rx="8" fill="#1a1a1a"/><circle cx="28" cy="18" r="10" fill="#eb001b"/><circle cx="44" cy="18" r="10" fill="#f79e1b"/><path d="M36 10.5a10 10 0 0 1 0 15 10 10 0 0 1 0-15z" fill="#ff5f00"/></svg>',
    paypal: '<svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg" aria-label="PayPal"><rect width="100" height="36" rx="8" fill="#003087"/><text x="50" y="23" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="700" font-size="13">PayPal</text></svg>',
    qr: '<svg viewBox="0 0 72 36" xmlns="http://www.w3.org/2000/svg" aria-label="QR Pay"><rect width="72" height="36" rx="8" fill="#7c3aed"/><text x="36" y="23" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="800" font-size="12">QR Pay</text></svg>'
  };

  var ORDER = ['mpesa', 'tigo', 'airtel', 'halo', 'visa', 'mastercard', 'paypal', 'qr'];

  ZP.payLogo = function (key) {
    return LOGOS[key] || '';
  };

  ZP.renderPayLogos = function (el) {
    if (!el) return;
    el.innerHTML = ORDER.map(function (k) {
      return '<span class="pay-logo" data-pay="' + k + '" title="' + k + '">' + LOGOS[k] + '</span>';
    }).join('');
  };

  function mount() {
    document.querySelectorAll('[data-pay-logos]').forEach(ZP.renderPayLogos);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
  // also after shell builds
  setTimeout(mount, 300);
  setTimeout(mount, 1200);
})();
