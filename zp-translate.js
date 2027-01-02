/* Tafsiri SW <-> EN kwa maneno kamili. Kuongeza: "Kiswahili|English" kwenye mstari mpya. */
(function(){
if(window.zpTr) return; window.zpTr=1;
if(/admin|management|staff/i.test(location.pathname)) return;   // Admin inabaki Kiswahili
var P=`Zaidi|More
ZAIDI|MORE
Duka|Store
Games za Bure|Free Games
Za bure|Free
Bure|Free
Maarufu|Popular
Games mpya|New games
DUKA LA GAMING TANZANIA|TANZANIA GAMING STORE
Games zote.|Every game.
Bei nafuu.|Fair prices.
Papo hapo.|Instantly.
Nunua Games|Buy Games
Cheza games nzito kwenye simu yoyote — bila kupakua.|Play heavy games on any phone — no download.
Delivery ya haraka|Fast delivery
Bidhaa zinafika baada ya malipo|Items arrive after payment
100% Salama|100% Secure
Malipo yaliyolindwa|Protected payments
Kwa kila mchezaji|For every player
Msaada 24/7|24/7 Support
Chagua Platform|Choose Platform
Zote|All
Angalia|View
Games Maarufu|Popular Games
Angalia Zote|View All
Bado hakuna bidhaa|No products yet
Admin akiongeza bidhaa zitaonekana hapa.|Products will appear here once added.
Zaidi ya Gaming|Beyond Gaming
Njia za Malipo|Payment Methods
Msaidizi wa AI|AI Assistant
Tafuta game, gift card, top-up...|Search game, gift card, top-up...
Andika ujumbe wako...|Type your message...
Game keys, top-up, gift cards na Steam accounts.|Game keys, top-up, gift cards and Steam accounts.
Hakuna bidhaa|No products
Omba game unayotaka na tutaiongeza haraka.|Request a game and we will add it soon.
Omba Game|Request Game
Game Haipo Kwenye Duka?|Game not in the store?
Omba Game Sasa|Request Now
Tafuta game... (mfano: FIFA)|Search game... (e.g. FIFA)
Hakuna bidhaa bado.|No products yet.
Kikapu chako ni tupu|Your cart is empty
🛒 Kikapu chako ni tupu|🛒 Your cart is empty
Nenda Dukani|Go to Store
🛍️ Nenda Dukani|🛍️ Go to Store
Unaweza Kupenda|You may like
Kamilisha ununuzi wako kwa usalama na urahisi.|Complete your purchase safely and easily.
Ongeza bidhaa kwanza kisha urudi hapa kulipa.|Add items first, then come back to pay.
Bidhaa ulizonunua na hali ya malipo yako.|Your purchases and payment status.
Ingia kwanza kuona oda zako|Log in to see your orders
Bidhaa ulizonunua na hali ya malipo zinaonekana hapa baada ya kuingia.|Your purchases and payments appear here after login.
Ingia|Log in
Karibu Tena|Welcome Back
Ingia kuendelea kununua, kufuatilia oda zako na kucheza games zako.|Log in to shop, track orders and play your games.
Weka email na password ya akaunti yako.|Enter your account email and password.
Umesahau password?|Forgot password?
Huna account?|No account?
Jiunge hapa|Sign up here
Jiunge Nasi|Join Us
Jiunge|Sign up
Inachukua chini ya dakika moja.|Takes less than a minute.
Jina Kamili|Full Name
Namba ya Simu (hiari)|Phone number (optional)
Password (angalau herufi 8)|Password (at least 8 characters)
Una account tayari?|Already have an account?
Ingia hapa|Log in here
Hazilipiwi|No payment needed
Bado hakuna free games|No free games yet
Zikiongezwa na admin zitaonekana hapa.|They will appear here once added.
Unataka game ya kulipia?|Want a paid game?
Tafuta free game…|Search free games…`.split('\n').map(function(l){return l.split('|')});
var en={},sw={}; P.forEach(function(p){en[p[0]]=p[1]; if(!sw[p[1]]) sw[p[1]]=p[0];});
var lang='en'; try{lang=localStorage.getItem('zp_lang')||'en'}catch(e){}
var orig=new WeakMap(), done=new WeakMap(), ph=new WeakMap(), ai={sw:{},en:{}}, asked={sw:{},en:{}}, touched=false;
function tr(o,need){var k=o.trim(); if(k.length<2||!/[A-Za-z]/.test(k)) return o; var d=lang==='en'?en:sw;
  var v=Object.prototype.hasOwnProperty.call(d,k)?d[k]:ai[lang][k];
  if(v) return o.replace(k,function(){return v});
  if(touched && !asked[lang][k]) need.push(k); return o;}
function run(){
  var need=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){ if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)||n.parentNode===window.zpBtn) continue;
    if(done.get(n)!==n.nodeValue) orig.set(n,n.nodeValue);
    var v=tr(orig.get(n),need); done.set(n,v); if(v!==n.nodeValue) n.nodeValue=v; }
  document.querySelectorAll('[placeholder]').forEach(function(i){ if(!ph.has(i)) ph.set(i,i.placeholder); var v=tr(ph.get(i),need); if(v!==i.placeholder) i.placeholder=v; });
  ask(need);
}
function ask(need){
  var L=lang, list=need.filter(function(x,i){return need.indexOf(x)===i}).slice(0,40); if(!list.length) return;
  list.forEach(function(x){asked[L][x]=1});
  fetch('/api/translate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lang:L,texts:list})})
   .then(function(r){return r.json()}).then(function(d){ Object.assign(ai[L],d.map||{}); run(); }).catch(function(){});
}
touched=true;
var b=document.createElement('button'); b.type='button';
b.style.cssText='position:fixed;left:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:9999;padding:8px 12px;border-radius:20px;border:1px solid #22d3ee;background:#0b0b1a;color:#fff;font-weight:700';
function label(){b.textContent=lang==='en'?'EN → SW':'SW → EN';}
b.onclick=function(){lang=lang==='en'?'sw':'en'; touched=true; try{localStorage.setItem('zp_lang',lang)}catch(e){} if(window.ZPi18n) ZPi18n.apply(lang); label(); run();};
var t; new MutationObserver(function(){clearTimeout(t); t=setTimeout(run,150)}).observe(document.body,{childList:true,subtree:true});
window.zpBtn=b; label(); document.body.appendChild(b); run();
})();
