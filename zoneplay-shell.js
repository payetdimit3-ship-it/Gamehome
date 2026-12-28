(function(){ try{
  document.documentElement.style.backgroundColor='#030712';
  document.documentElement.style.colorScheme='dark';
  if(document.body){ document.body.classList.add('zp-body'); document.body.style.backgroundColor='#030712'; }
}catch(e){} })();
/* 🎨 Muundo wa 3D (v37): CSS + michoro + athari */
(function(){ try{ var h=document.head;
  function css(href){ if(document.querySelector('link[href*="'+href.split('?')[0]+'"]')) return; var l=document.createElement('link'); l.rel='stylesheet'; l.href=href; h.appendChild(l); }
  var V='45';
  /* Design tokens + component CSS (sambazwa) */
  css('css/tokens.css?v='+V);
  ['layout','grid','nav','buttons','cards','forms','payments','home'].forEach(function(c){ css('css/components/'+c+'.css?v='+V); });
  css('zp-3d.css?v='+V); css('zp-gaming-theme.css?v='+V);
  ['zp-i18n.js','zp-art.js','zp-3d.js','zp-trailers.js','zp-robot.js','zp-pay-logos.js'].forEach(function(src){ if(document.querySelector('script[src*="'+src+'"]')) return; var s=document.createElement('script'); s.src=src+(src.indexOf('?')>=0?'':'?v='+V); s.defer=true; s.async=false; h.appendChild(s); });
}catch(e){} })();
/* LIFEISGAMETZ — ZonePlay shell: sidebar + topbar + bottom navigation for every page. */
(function(){
  var ZP = window.ZP = window.ZP || {};

  /* ---------- Icons (24px line icons) ---------- */
  var P = {
    home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    bag:'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z M3 6h18 M16 10a4 4 0 0 1-8 0',
    grid:'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
    gamepad:'M6 12h4 M8 10v4 M15 13h.01 M18 11h.01 M17.32 5H6.68a4 4 0 0 0-3.98 3.59C2.6 9.4 2 14.5 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.4-1.4a2 2 0 0 1 1.4-.6h4.4a2 2 0 0 1 1.4.6L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.5-.6-6.6-.7-7.3A4 4 0 0 0 17.32 5z',
    phone:'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z M12 18h.01',
    monitor:'M3 4h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M8 21h8 M12 17v4',
    film:'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M7 3v18 M17 3v18 M3 8h4 M3 12h18 M3 16h4 M17 8h4 M17 16h4',
    tv:'M3 7h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M17 2l-5 5-5-5',
    trophy:'M6 9H4.5a2.5 2.5 0 0 1 0-5H6 M18 9h1.5a2.5 2.5 0 0 0 0-5H18 M4 22h16 M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22 M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8 M18 2H6v7a6 6 0 0 0 12 0z',
    cap:'M22 10 12 5 2 10l10 5z M6 12v5c3 3 9 3 12 0v-5',
    cloud:'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z',
    ball:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 7l4 3-1.5 5h-5L8 10z M12 2v5 M16 10l5-1.5 M14.5 15l3 4 M9.5 15l-3 4 M8 10 3 8.5',
    gift:'M20 12v10H4V12 M2 7h20v5H2z M12 22V7 M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z',
    chat:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
    heart:'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z',
    pulse:'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z M3.2 12h4l1.5-3 3 6 1.5-3h4',
    bot:'M12 8V4H8 M4 8h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z M2 14h2 M20 14h2 M15 13v2 M9 13v2',
    shop:'M3 9l1.5-5h15L21 9 M3 9v11h18V9 M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0 M9 20v-6h6v6',
    cart:'M8 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M19 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M2 2h2l2.7 12.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6L22 7H5.1',
    book:'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20',
    user:'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.3-4.3',
    menu:'M4 6h16 M4 12h16 M4 18h16',
    wallet:'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2 M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4',
    bolt:'M13 2 3 14h9l-1 8 10-12h-9z',
    shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4',
    headset:'M3 14v-2a9 9 0 0 1 18 0v2 M21 15a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2z M3 15a2 2 0 0 0 2 2h1v-5H5a2 2 0 0 0-2 2z M21 17v1a3 3 0 0 1-3 3h-4',
    download:'M12 3v12 M7 10l5 5 5-5 M4 21h16',
    settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    logout:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9',
    box:'M21 8 12 3 3 8v8l9 5 9-5z M3 8l9 5 9-5 M12 13v8',
    life:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4.9 4.9l4.3 4.3 M14.8 14.8l4.3 4.3 M14.8 9.2l4.3-4.3 M9.2 14.8l-4.3 4.3',
    users:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8',
    briefcase:'M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M8 7V4h8v3 M3 13h18',
    mail:'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M22 6l-10 7L2 6',
    file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h8',
    help:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3 M12 17h.01',
    wifi:'M5 12.55a11 11 0 0 1 14.08 0 M1.42 9a16 16 0 0 1 21.16 0 M8.53 16.11a6 6 0 0 1 6.95 0 M12 20h.01',
    check:'M20 6 9 17l-5-5',
    alert:'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z M12 9v4 M12 17h.01',
    eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    eyeoff:'M17.9 17.9A10.9 10.9 0 0 1 12 19c-6.5 0-10-7-10-7a17.8 17.8 0 0 1 4.1-4.9 M9.9 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.8 17.8 0 0 1-2.2 3.2 M1 1l22 22 M14.1 14.1a3 3 0 1 1-4.2-4.2',
    chevr:'M9 6l6 6-6 6', chevl:'M15 6l-6 6 6 6', arrow:'M5 12h14 M13 6l6 6-6 6', play:'M7 4l13 8-13 8z',
    bell:'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9z M13.7 21a2 2 0 0 1-3.4 0',
    x:'M18 6 6 18 M6 6l12 12', star:'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z'
  };
  ZP.icon = function(n, cls){
    var d = P[n] || P.grid;
    return '<svg class="ic'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+d.split(' M').map(function(s,i){return '<path d="'+(i?'M':'')+s+'"/>';}).join('')+'</svg>';
  };
  ZP.esc = function(x){ var d=document.createElement('div'); d.textContent = x==null?'':String(x); return d.innerHTML; };

  /* ---------- Navigation ---------- */
  var NAV = [
    ['Home','index.html','home'], ['Store','shop.html','bag'], ['Games','categories.html','grid'],
    ['PSP Gaming','shop.html?cat=psp','gamepad'], ['PS2 Gaming','shop.html?cat=ps2','gamepad'], ['PS3 Gaming','shop.html?cat=ps3','gamepad'],
    ['Nintendo Switch','shop.html?cat=switch','gamepad'], ['Android Gaming','shop.html?cat=android','phone'], ['PC Gaming','shop.html?cat=pc','monitor'],
    ['Winlator & GameHub','winlator-gamehub.html','phone'], ['Free Games','free-games.html','download'], ['Sports News','sports-news.html','chat'], ['Sports TV','sports-tv.html','tv'], ['Trailers','trailers.html','film'],
    ['Movies','movies.html','film'], ['Live Scores','livescores.html','trophy'],
    ['Academy / Courses','academy.html','cap'], ['Cloud Gaming','cloudgaming.html','cloud'],
    ['Community / Chat','chat.html','chat'],
    ['Game Advisor','game-advisor.html','bot'], ['Wallet / Mpila','wallet.html','wallet'], ['Marketplace','marketplace.html','shop'], ['Wishlist','wishlist.html','heart'],
    ['Cart','cart.html','cart'], ['My Games / Library','mygames.html','book'], ['Profile','profile.html','user']
  ];
  var ADMIN_NAV = [
    ['Dashboard','overview','grid'], ['Command Center','command','bot'], ['Mauzo','orders','box'],
    ['Payments','payments','wallet'], ['Public Chat','publicchat','chat'], ['Wateja','customers','users'],
    ['Bidhaa','products','gamepad'], ['Hero Studio','hero','film'], ['Requests','requests','search'],
    ['Marketplace','marketplace','shop'], ['Coupons','coupons','gift'], ['Usalama','security','shield'],
    ['Web Content','webcontent','tv'], ['Withdraw','withdrawals','wallet'], ['Habari','news','chat'], ['Sports TV','tvchannels','tv'], ['Kelvin Gaming Agent','kelvin','bot'], ['AI Center','aicenter','bot'], ['Wageni (Live)','visitors','users'], ['Zana (Tools)','zana','grid'], ['Faili (Storage)','storage','download'], ['Matangazo (Ads)','ads','wallet'], ['Timu / Admins','team','users'], ['Mafunzo (Video)','guides','film'], ['Media & Live','media','tv'], ['AI Builder','ai','bot']
  ];
  var MORE = [
    ['Steam Accounts','steamaccounts.html','user'], ['Tournaments','tournaments.html','trophy'],
    ['Youth Opportunities','opportunities.html','briefcase'], ['Community Help','community.html','users'],
    ['Community Fund','community-fund.html','heart'], ['Recovery Support','recovery.html','life'],
    ['My Orders','myorders.html','box'], ['Game Requests','requests.html','file'], ['Recommendations','recommendations.html','star'],
    ['Contact','contact.html','mail'], ['FAQ','faq.html','help'], ['Terms & Refund','terms.html','file'], ['Settings','settings.html','settings']
  ];
  /* Pages that belong to a sidebar item without being one */
  var ALIAS = {'product.html':'shop.html','checkout.html':'cart.html','success.html':'mygames.html',
    'courses.html':'academy.html','refund.html':'terms.html'};
  /*GEN-ALIAS*/Object.assign(ALIAS,{'android-gaming.html':'shop.html','betting.html':'livescores.html','cloud-gaming.html':'cloudgaming.html','community-chat.html':'chat.html','contact-support.html':'contact.html','faq-help.html':'faq.html','game-trailer.html':'movies.html','games.html':'categories.html','home.html':'index.html','live-movies-player.html':'movies.html','live-scores.html':'livescores.html','my-games-library.html':'mygames.html','my-orders.html':'myorders.html','nintendo-switch.html':'shop.html','pc-gaming.html':'shop.html','product-details.html':'product.html','ps2-gaming.html':'shop.html','ps3-gaming.html':'shop.html','psp-gaming.html':'shop.html','requests-transactions.html':'myorders.html','store.html':'shop.html','tournament.html':'tournaments.html'});/*END-GEN-ALIAS*/
  var here = (location.pathname.split('/').pop()||'index.html').toLowerCase();
  var qs = new URLSearchParams(location.search);
  function isActive(href, strict){
    var parts = href.split('#')[0].split('?'), file = parts[0], q = new URLSearchParams(parts[1]||'');
    if (href.indexOf('#')>-1) return false;
    var cur = strict ? here : (ALIAS[here] || here);
    if (file !== cur) return false;
    if (q.has('cat')) return qs.get('cat') === q.get('cat');
    if (file === 'shop.html') return !qs.get('cat');
    return true;
  }
  function item(n,h,i,badge){
    return '<a class="zp-nav-item'+(isActive(h,false)?' active':'')+'" href="'+h+'">'+ZP.icon(i)+'<span>'+n+'</span>'+(badge?'<em data-zpcart data-n="0">0</em>':'')+'</a>';
  }

  function getUser(){ try{ return JSON.parse(localStorage.getItem('gamehubUser')||'null'); }catch(e){ return null; } }
  function cartCount(){
    try{
      var raw = JSON.parse(localStorage.getItem('gamehubCart')||'{}');
      var list = Array.isArray(raw) ? raw : Object.values(raw||{});
      return list.reduce(function(s,x){ return s + (Number(x.qty||x.quantity)||1); },0);
    }catch(e){ return 0; }
  }
  ZP.updateCart = function(){
    var n = cartCount();
    document.querySelectorAll('[data-zpcart]').forEach(function(el){ el.textContent = n; el.dataset.n = n; });
  };

  function logoSvg(){
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="zpg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>'+
      '<path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="#030712" stroke="url(#zpg)" stroke-width="2.4"/>'+
      '<path d="M24 12 34 18v12l-10 6-10-6V18z" fill="none" stroke="url(#zpg)" stroke-width="2"/>'+
      '<path d="M24 12v24 M14 18l20 12 M34 18 14 30" stroke="url(#zpg)" stroke-width="1.3" opacity=".7"/></svg>';
  }

  function build(){
    if (document.getElementById('zp-shell')) return;

    /* fonts */
    if (!document.getElementById('zpFonts')){
      var l = document.createElement('link'); l.id='zpFonts'; l.rel='stylesheet';
      l.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Rajdhani:wght@500;600;700&display=swap';
      document.head.appendChild(l);
    }
    var tc = document.querySelector('meta[name=theme-color]');
    if (!tc){ tc=document.createElement('meta'); tc.name='theme-color'; document.head.appendChild(tc); }
    tc.content = '#030712';

    /* remove the old per-page chrome */
    document.querySelectorAll('body > .sidebar, body > .navbar, body > .topbar, body > header.navbar').forEach(function(e){ e.remove(); });
    var host = document.querySelector('body > .main') || document.querySelector('body > .admin-page');

    var user = getUser();
    var isAdmin = !!(user && (user.isAdmin || user.role==='admin'));
    var name = user ? (user.name || (user.email||'').split('@')[0] || 'Mteja') : '';

    var shell = document.createElement('div'); shell.id='zp-shell'; shell.className='zp-shell';
    var isAdminPage = here==='admin.html' || !!document.querySelector('body > .admin-page');
    var side = document.createElement('aside'); side.className='zp-sidebar'; side.setAttribute('aria-label','Menu kuu');
    if (isAdminPage){
      function adminHash(){ return (location.hash||'#tab-overview').replace('#tab-',''); }
      function adminItem(x){ return '<a class="zp-nav-item" data-tab-link="'+x[1]+'" href="#tab-'+x[1]+'">'+ZP.icon(x[2])+'<span>'+x[0]+'</span></a>'; }
      side.innerHTML =
        '<a class="zp-brand" href="admin.html">'+logoSvg()+'<span><b>LIFEIS<span>GAME</span>TZ</b><small>ADMIN OS</small></span></a>'+
        '<nav class="zp-nav">'+ADMIN_NAV.map(adminItem).join('')+'</nav>'+
        '<div class="zp-side-foot"><a href="index.html">'+ZP.icon('chevl')+'Rudi Dukani</a><a href="contact.html">'+ZP.icon('headset')+'Msaada</a></div>';
      function paintAdminActive(){
        var cur=adminHash();
        side.querySelectorAll('[data-tab-link]').forEach(function(a){ a.classList.toggle('active', a.dataset.tabLink===cur); });
      }
      paintAdminActive();
      window.addEventListener('hashchange', paintAdminActive);
      /* deep-link: open the matching admin tab (admin.html's own script owns .tab-btn switching) */
      function openAdminTab(){
        var name=adminHash(), btn=document.querySelector('.tab-btn[data-tab="'+name+'"]');
        if (btn && !btn.classList.contains('active')) btn.click();
      }
      if (location.hash) setTimeout(openAdminTab, 300);   // after admin.html's own script has bound the tab buttons
      window.addEventListener('hashchange', openAdminTab);
      side.addEventListener('click', function(e){
        var a=e.target.closest('[data-tab-link]'); if(!a) return;
        setTimeout(openAdminTab, 0);   // hash already changed by the browser; switch the tab now
      });
    } else {
      side.innerHTML =
        '<a class="zp-brand" href="index.html">'+logoSvg()+'<span><b>LIFEIS<span>GAME</span>TZ</b><small>PLAY • LEARN • EARN</small></span></a>'+
        '<nav class="zp-nav">'+NAV.map(function(x){ return item(x[0],x[1],x[2], x[0]==='Cart'); }).join('')+
        '<details class="zp-more"'+(MORE.some(function(m){return isActive(m[1],true);})?' open':'')+'><summary>ZAIDI</summary>'+MORE.map(function(x){ return item(x[0],x[1],x[2]); }).join('')+'</details></nav>'+
        '<div class="zp-side-foot">'+(isAdmin?'<a href="admin.html">'+ZP.icon('settings')+'Admin Dashboard</a>':'')+'<a href="contact.html">'+ZP.icon('headset')+'Msaada</a></div>';
    }

    var main = document.createElement('div'); main.className='zp-main';
    var header = document.createElement('header'); header.className='zp-header';
    header.innerHTML =
      '<button class="zp-ibtn zp-mobile-menu" id="zpMenuBtn" aria-label="Fungua menu">'+ZP.icon('menu')+'</button>'+
      '<a class="zp-mobile-brand" href="index.html">LIFEIS<span>GAME</span>TZ</a>'+
      '<label class="zp-search">'+ZP.icon('search')+'<input id="zpGlobalSearch" type="search" placeholder="Tafuta game, gift card, top-up..." autocomplete="off" aria-label="Tafuta"></label>'+
      '<div class="zp-head-actions">'+
        '<button class="zp-ibtn zp-mobile-search" id="zpSearchBtn" aria-label="Tafuta" style="display:none">'+ZP.icon('search')+'</button>'+
        '<button class="zp-ibtn hide-m" id="zpAiBtn" title="Uliza AI">'+ZP.icon('bot')+'<span>AI</span></button>'+
        '<div class=\"zp-notif\" id=\"zpNotif\"><button class=\"zp-ibtn\" id=\"zpNotifBtn\" aria-label=\"Taarifa\" aria-haspopup=\"true\">'+ZP.icon('bell')+'<b id=\"zpNotifN\" hidden>0</b></button><div class=\"zp-notif-pop\" id=\"zpNotifPop\" hidden></div></div>'+
        '<a class="zp-ibtn" href="cart.html" aria-label="Kikapu">'+ZP.icon('cart')+'<b data-zpcart data-n="0">0</b></a>'+
        (user && user.wallet!=null ? '<a class="zp-ibtn zp-wallet hide-m" href="profile.html">'+ZP.icon('wallet')+'<strong>TSh '+Number(user.wallet).toLocaleString()+'</strong></a>' : '')+
        (user
          ? '<div class="zp-acct" id="zpAcct"><button class="zp-ibtn zp-acct-btn" id="zpAcctBtn" aria-haspopup="true"><span class="zp-avatar">'+ZP.esc(name.charAt(0).toUpperCase())+'</span><span class="who"><strong>'+ZP.esc(name)+'</strong><small>'+(isAdmin?'Admin':'Mteja')+'</small></span></button>'+
            '<div class="zp-menu" role="menu"><a href="profile.html">'+ZP.icon('user')+'Profile</a><a href="myorders.html">'+ZP.icon('box')+'My Orders</a><a href="mygames.html">'+ZP.icon('book')+'My Games</a><a href="wishlist.html">'+ZP.icon('heart')+'Wishlist</a>'+
            '<a href="settings.html">'+ZP.icon('settings')+'Mipangilio</a>'+(isAdmin?'<a href="admin.html">'+ZP.icon('settings')+'Admin Dashboard</a>':'')+'<button id="zpLogout">'+ZP.icon('logout')+'Toka</button></div></div>'
          : '<a class="zp-btn sm" href="login.html" aria-label="Ingia">'+ZP.icon('user')+'<span class="lbl">Ingia</span></a>')+
      '</div>';
    main.appendChild(header);
    // Language switch SW|EN at top header (not settings)
    (function(){
      function putLang(){
        var actions = header.querySelector('.zp-head-actions');
        if (!actions) return;
        if (window.ZPi18n && ZPi18n.mountInHeader) { ZPi18n.mountInHeader(actions); ZPi18n.apply(document); }
        else if (!actions.querySelector('.zp-lang-switch')) {
          // fallback inline if zp-i18n not ready yet
          var box=document.createElement('div'); box.className='zp-lang-switch'; box.setAttribute('role','group');
          var cur=(function(){try{return localStorage.getItem('zp_lang')||'sw';}catch(e){return 'sw';}})();
          box.innerHTML='<button type="button" class="zp-lang-btn'+(cur==='sw'?' on':'')+'" data-lang="sw">SW</button><button type="button" class="zp-lang-btn'+(cur==='en'?' on':'')+'" data-lang="en">EN</button>';
          if(!document.getElementById('zp-i18n-css')){var st=document.createElement('style');st.id='zp-i18n-css';st.textContent='.zp-lang-switch{display:inline-flex;gap:2px;background:rgba(12,14,28,.9);border:1px solid #2f3358;border-radius:999px;padding:2px}.zp-lang-btn{border:0;background:transparent;color:#9db0da;font:800 11px/1 Inter,system-ui,sans-serif;padding:7px 11px;border-radius:999px;cursor:pointer}.zp-lang-btn.on{background:linear-gradient(135deg,#7b2ff7,#4f46e5);color:#fff}';document.head.appendChild(st);}
          box.onclick=function(e){var b=e.target.closest('[data-lang]');if(!b)return;var L=b.getAttribute('data-lang');try{localStorage.setItem('zp_lang',L);}catch(x){} if(window.ZPi18n) ZPi18n.setLang(L); else location.reload();};
          actions.insertBefore(box, actions.firstChild);
        }
      }
      putLang();
      // retry once zp-i18n loads
      var n=0;(function wait(){ if(window.ZPi18n){ putLang(); } else if(n++<40) setTimeout(wait,50); })();
    })();

    var area = document.createElement('main'); area.className='zp-content'; area.id='zpContent';
    if (host){ host.querySelectorAll(':scope > .topbar').forEach(function(e){ e.remove(); }); area.appendChild(host); }
    else {
      Array.prototype.slice.call(document.body.children).forEach(function(e){
        if (e.tagName!=='SCRIPT' && e.id!=='zp-shell' && e.id!=='ghChatBtn' && e.id!=='ghChatBox' && e.tagName!=='STYLE' && e.tagName!=='LINK') area.appendChild(e);
      });
    }
    main.appendChild(area);
    var scrim = document.createElement('div'); scrim.className='zp-scrim';
    shell.appendChild(side); shell.appendChild(scrim); shell.appendChild(main);
    document.body.prepend(shell);
    // Apply language to nav after shell mounts
    setTimeout(function(){ if(window.ZPi18n){ ZPi18n.apply(document); } }, 30);
    setTimeout(function(){ if(window.ZPi18n){ ZPi18n.apply(document); } }, 200);

    document.body.classList.add('zp-body');
    if (!document.getElementById('zpV44Global')) {
      var gs = document.createElement('style'); gs.id = 'zpV44Global';
      gs.textContent = [
        'body.zp-body,.zp-body{background-color:#030712!important}',
        '.zp-content,.main{position:relative;z-index:1}',
        'input,select,textarea{caret-color:#22d3ee}',
        'table{border-collapse:collapse;width:100%}',
        'table th,table td{border-bottom:1px solid rgba(99,120,180,.15);padding:10px 12px}',
        'table th{color:#94a3b8;font-size:12px;text-align:left}',
        '.card,.panel,.box{background:rgba(17,24,39,.7);border:1px solid rgba(99,120,180,.18);border-radius:16px}',
        'a.btn,button.btn{border-radius:12px}'
      ].join('');
      document.head.appendChild(gs);
    }


    /* bottom nav (phones) */
    var bottom = document.createElement('nav'); bottom.className='zp-bottom-nav'; bottom.setAttribute('aria-label','Menu ya chini');
    [['Home','index.html','home'],['Store','shop.html','bag'],['Cart','cart.html','cart'],['Library','mygames.html','book'],['Profile','profile.html','user']].forEach(function(x){
      var a=document.createElement('a'); a.href=x[1]; if(isActive(x[1],false) && (x[1]!=='shop.html'||true)) a.className='active';
      a.innerHTML = ZP.icon(x[2])+'<span>'+x[0]+'</span>'+(x[0]==='Cart'?'<b data-zpcart data-n="0">0</b>':'');
      bottom.appendChild(a);
    });
    document.body.appendChild(bottom);

    /* interactions */
    function closeMenu(){ shell.classList.remove('open'); }
    document.getElementById('zpMenuBtn').addEventListener('click', function(){ shell.classList.toggle('open'); });
    scrim.addEventListener('click', closeMenu);
    side.addEventListener('click', function(e){ if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closeMenu(); var a=document.getElementById('zpAcct'); a&&a.classList.remove('open'); header.classList.remove('search-open'); } });

    var search = document.getElementById('zpGlobalSearch');
    search.addEventListener('keydown', function(e){ if(e.key==='Enter'){ var q=search.value.trim(); if(q) location.href='shop.html?search='+encodeURIComponent(q); } });
    if (window.matchMedia('(max-width:820px)').matches){
      var sb=document.getElementById('zpSearchBtn'); sb.style.display='inline-flex';
      sb.addEventListener('click', function(){ header.classList.toggle('search-open'); if(header.classList.contains('search-open')) search.focus(); });
    }
    var ai = document.getElementById('zpAiBtn');
    ai && ai.addEventListener('click', function(){ var f=document.getElementById('aiInput'); if(f){ f.focus(); return; } var b=document.getElementById('ghChatBtn'); if(b) b.click(); });

    var acct = document.getElementById('zpAcctBtn');
    if (acct){
      acct.addEventListener('click', function(e){ e.stopPropagation(); document.getElementById('zpAcct').classList.toggle('open'); });
      document.addEventListener('click', function(){ document.getElementById('zpAcct').classList.remove('open'); });
      document.getElementById('zpLogout').addEventListener('click', function(){
        var t = localStorage.getItem('gamehubToken');
        try{ fetch('/api/auth/logout',{method:'POST',headers:{'Authorization':t||''}}); }catch(e){}
        localStorage.removeItem('gamehubToken'); localStorage.removeItem('gamehubUser');
        location.href='login.html';
      });
    }

    ZP.updateCart();
    window.addEventListener('storage', ZP.updateCart);
    /* keep in sync when app.js saves the cart */
    if (typeof window.updateCartBadge === 'function'){
      var orig = window.updateCartBadge;
      window.updateCartBadge = function(){ var r = orig.apply(this, arguments); ZP.updateCart(); return r; };
    }
    var active = side.querySelector('.zp-nav-item.active');
    if (active && active.scrollIntoView) active.scrollIntoView({block:'nearest'});
    if (isAdminPage) bottom.style.display='none';   // the 5-item shopper bottom nav doesn't apply inside Admin OS

    /* ---- Notifications: game mpya, punguzo, habari, ujumbe wa admin ---- */
    (function(){
      var btn=document.getElementById('zpNotifBtn'), pop=document.getElementById('zpNotifPop'), badge=document.getElementById('zpNotifN');
      if(!btn||!pop) return;
      var KEY='zpNotifSeen', items=[], first=true;
      function seen(){ try{ return Number(localStorage.getItem(KEY))||0; }catch(e){ return 0; } }
      function ago(ts){ var m=Math.max(1,Math.round((Date.now()-ts)/60000)); if(m<60) return 'dk '+m+' zilizopita'; var h=Math.round(m/60); if(h<24) return 'saa '+h+' zilizopita'; return Math.round(h/24)+' siku zilizopita'; }
      var ICON={newgame:'🎮',soon:'🔥',discount:'🏷️',promo:'🎁',news:'📰',admin:'📢'};
      function safe(u){ u=String(u||''); return /^(https?:\/\/|\/|[a-z0-9-]+\.html)/i.test(u)?u:''; }
      function render(){
        var s=seen(), unread=items.filter(function(x){return x.ts>s;}).length;
        badge.hidden=!unread; badge.textContent=unread>9?'9+':unread;
        pop.innerHTML='<div class="zp-np-head"><b>Taarifa</b>'+(unread?'<button type="button" id="zpNotifRead">Weka zote zimesomwa</button>':'')+'</div>'+
          (items.length? items.slice(0,15).map(function(x){
            var u=safe(x.url); var tag=u?'a':'div';
            return '<'+tag+' class="zp-np-item'+(x.ts>s?' new':'')+'"'+(u?' href="'+ZP.esc(u)+'"':'')+'>'+
              (x.img?'<img src="'+ZP.esc(x.img)+'" alt="" loading="lazy" onerror="this.remove()">':'<span class="zp-np-ic">'+(ICON[x.type]||'🔔')+'</span>')+
              '<span class="zp-np-tx"><b>'+ZP.esc(x.title)+'</b>'+(x.body?'<small>'+ZP.esc(x.body)+'</small>':'')+'<em>'+ago(x.ts)+'</em></span></'+tag+'>';
          }).join('') : '<p class="zp-np-empty">Hakuna taarifa mpya bado.</p>');
        var r=document.getElementById('zpNotifRead'); if(r) r.addEventListener('click',function(e){ e.stopPropagation(); try{ localStorage.setItem(KEY,String(Date.now())); }catch(x){} render(); });
      }
      function toast(x){
        var t=document.createElement('a'); t.className='zp-toast'; var u=safe(x.url); if(u) t.href=u;
        t.innerHTML='<span>'+(ICON[x.type]||'🔔')+'</span><span><b>'+ZP.esc(x.title)+'</b><small>'+ZP.esc(x.body||'')+'</small></span>';
        document.body.appendChild(t); setTimeout(function(){ t.classList.add('out'); setTimeout(function(){ t.remove(); },400); },6000);
      }
      function load(){
        fetch('/api/notifications').then(function(r){return r.json();}).then(function(d){
          var list=(d&&d.items)||[]; var known=items.length?items[0].ts:0;
          if(!first){ list.filter(function(x){return x.ts>known && x.ts>seen();}).slice(0,2).forEach(toast); }
          if(first){ first=false; if(!seen()){ try{ localStorage.setItem(KEY,String(Date.now()-3*86400000)); }catch(e){} } }
          items=list; render();
        }).catch(function(){});
      }
      btn.addEventListener('click',function(e){ e.stopPropagation(); pop.hidden=!pop.hidden; if(!pop.hidden){ setTimeout(function(){ try{ localStorage.setItem(KEY,String(Date.now())); }catch(x){} render(); },2500); } });
      document.addEventListener('click',function(e){ if(!pop.hidden && !e.target.closest('#zpNotif')) pop.hidden=true; });
      document.addEventListener('keydown',function(e){ if(e.key==='Escape') pop.hidden=true; });
      load(); setInterval(function(){ if(!document.hidden) load(); },150000);
    })();

    /* ---- 👀 Presence: heartbeat nyepesi ili admin ajue nani yupo sasa ---- */
    (function(){
      var vid=''; try{ vid=localStorage.getItem('zpVid')||''; if(!vid){ vid='v'+Math.random().toString(36).slice(2,10)+Date.now().toString(36); localStorage.setItem('zpVid',vid); } }catch(e){ vid='v'+Math.random().toString(36).slice(2,14); }
      var lastPath='', fd=''; try{ fd=localStorage.getItem('zpFirstDay')||''; if(!fd){ fd=new Date(Date.now()+10800000).toISOString().slice(0,10); localStorage.setItem('zpFirstDay',fd); } }catch(e){}
      function beat(){
        if(document.hidden) return;
        var p=location.pathname, hit=(p!==lastPath); lastPath=p;
        var t=''; try{ t=localStorage.getItem('gamehubToken')||''; }catch(e){}
        try{ fetch('/api/presence',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json','Authorization':t},body:JSON.stringify({vid:vid,path:p,title:document.title,hit:hit,fd:fd})}).catch(function(){}); }catch(e){}
      }
      beat(); setInterval(beat,45000);
      document.addEventListener('visibilitychange',function(){ if(!document.hidden) beat(); });
    })();
    applySite();
    document.dispatchEvent(new CustomEvent('zp:ready'));
  }

  /* ---- Maudhui ya website (Web Content): tangazo la juu, mawasiliano, mitandao, footer ---- */
  function safeHref(u){ u=String(u||'').trim(); return /^(https?:\/\/|\/|[a-z0-9-]+\.html)/i.test(u) ? u : ''; }
  function applySite(){
    function apply(site){
      var Z = window.ZP = window.ZP || {};
      var c = site.contact || {};
      Z.CONTACT = Z.CONTACT || {};
      if (c.whatsapp) Z.CONTACT.wa = c.whatsapp;
      if (c.phone) Z.CONTACT.phone = c.phone;
      if (c.email) Z.CONTACT.email = c.email;
      Z.SITE = site;
      var main = document.querySelector('.zp-shell .main') || document.querySelector('body > .main') || document.querySelector('.main');
      if (!main) return;
      var a = site.announcement || {};
      if (a.enabled && a.text && !document.getElementById('zpAnnc') && !sessionStorage.getItem('zpAnncClosed')){
        var bar = document.createElement('div'); bar.id='zpAnnc'; bar.setAttribute('role','status');
        bar.style.cssText='display:flex;align-items:center;justify-content:center;gap:10px;padding:9px 14px;margin:0 0 12px;border-radius:12px;background:linear-gradient(90deg,#6a2cff,#0ea5c6);color:#fff;font:600 13px Inter,system-ui,sans-serif;text-align:center';
        var span = document.createElement('span'); span.textContent = a.text; bar.appendChild(span);
        var href = safeHref(a.link);
        if (href){ var l = document.createElement('a'); l.href=href; l.textContent='Angalia →'; l.style.cssText='color:#fff;text-decoration:underline;white-space:nowrap'; bar.appendChild(l); }
        var x = document.createElement('button'); x.type='button'; x.setAttribute('aria-label','Funga tangazo'); x.textContent='×'; x.style.cssText='background:none;border:0;color:#fff;font-size:20px;line-height:1;cursor:pointer';
        x.onclick=function(){ bar.remove(); try{ sessionStorage.setItem('zpAnncClosed','1'); }catch(e){} };
        bar.appendChild(x);
        main.insertBefore(bar, main.firstChild);
      }
      var so = site.social || {}, labels = {instagram:'Instagram',facebook:'Facebook',tiktok:'TikTok',youtube:'YouTube',x:'X'};
      var links = Object.keys(labels).filter(function(k){ return safeHref(so[k]); });
      if ((site.footerText || links.length) && !document.getElementById('zpSiteFooter') && here!=='admin.html' && !document.querySelector('body > .admin-page')){
        var f = document.createElement('footer'); f.id='zpSiteFooter';
        f.style.cssText='margin:30px 0 90px;padding:16px;border-top:1px solid #1d2c63;text-align:center;color:#93a3c7;font:500 13px Inter,system-ui,sans-serif';
        if (site.footerText){ var p = document.createElement('p'); p.style.margin='0 0 8px'; p.textContent = site.footerText; f.appendChild(p); }
        links.forEach(function(k){ var l=document.createElement('a'); l.href=safeHref(so[k]); l.target='_blank'; l.rel='noopener noreferrer'; l.textContent=labels[k]; l.style.cssText='color:#19d8ff;margin:0 8px;text-decoration:none;font-weight:600'; f.appendChild(l); });
        main.appendChild(f);
      }
    }
    var cached = null; try { cached = JSON.parse(sessionStorage.getItem('zpSite') || 'null'); } catch(e){}
    if (cached && Date.now() - cached.t < 300000) { apply(cached.s); return; }
    fetch('/api/site-content').then(function(r){ return r.json(); }).then(function(d){
      if (d && d.site){ try { sessionStorage.setItem('zpSite', JSON.stringify({t:Date.now(), s:d.site})); } catch(e){} apply(d.site); }
    }).catch(function(){});
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
