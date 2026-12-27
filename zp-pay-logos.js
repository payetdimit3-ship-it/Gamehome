/* Brand payment logos (text+color badges approximating official colors) */
(function(){
  function logo(kind, label){
    var L = label || kind;
    if (kind === 'mc' || kind === 'mastercard') {
      return '<span class="pay-logo mc" title="Mastercard"><i class="mc-c1"></i><i class="mc-c2"></i><span style="margin-left:6px">Mastercard</span></span>';
    }
    var map = {
      mpesa: ['mpesa','M-Pesa'],
      tigo: ['tigo','Tigo Pesa'],
      airtel: ['airtel','Airtel'],
      halo: ['halo','HaloPesa'],
      visa: ['visa','Visa'],
      paypal: ['paypal','PayPal'],
      qr: ['qr','QR Scan']
    };
    var m = map[kind] || [kind, L];
    return '<span class="pay-logo '+m[0]+'">'+m[1]+'</span>';
  }
  window.ZPPayLogos = {
    logo: logo,
    row: function(){
      return ['mpesa','tigo','airtel','halo','visa','mc','paypal','qr'].map(function(k){ return logo(k); }).join('');
    },
    ico: function(kind){
      return '<span class="ico brand">'+logo(kind)+'</span>';
    }
  };
  function fill(){
    document.querySelectorAll('[data-pay-logos]').forEach(function(el){
      el.innerHTML = window.ZPPayLogos.row();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill);
  else fill();
})();
