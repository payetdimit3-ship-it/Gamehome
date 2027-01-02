(function(){
  var P='https://i.postimg.cc/';
  var L={airtel:P+'KY31yY9V/Airtel-Money-Uganda-Logo-PNG-Vector-(PDF)-Free-Download.jpg',tigo:P+'6QZpmm3F/Mixx-By-YAS-Logo-PNG-Vector-(AI)-Free-Download.jpg',halopesa:P+'bJHNzSQP/Halo-Pesa-Tanzania-Logo-PNG-Vector-(AI)-Free-Download.jpg',paypal:P+'SRkR8fys/Graphic-Designer-Replaces-Wordmarks-In-30-Famous-Logos-With-The-Fonts-They-Use.jpg',card:P+'28j3SGcG/6f1d21de-5e93-4ae0-9a4b-943de7557a9f.jpg'};
  function img(src,alt){var i=new Image();i.src=src;i.alt=alt;i.style.cssText='width:44px;height:30px;object-fit:contain;background:#fff;border-radius:6px;margin:0 6px';i.onerror=function(){i.remove()};return i}
  var first=document.querySelector('input[name="payMethod"]'); if(!first) return;
  document.querySelectorAll('input[name="payMethod"]').forEach(function(r){var k=r.value.toLowerCase(); if(L[k]) r.parentNode.insertBefore(img(L[k],r.value),r.nextSibling)});
  var box=document.createElement('div'); box.style.cssText='display:grid;gap:10px;margin:12px 0';
  var msg=document.createElement('p');
  [['paypal','Lipa kwa PayPal'],['card','Lipa kwa Mastercard / Visa']].forEach(function(m){
    var b=document.createElement('button'); b.type='button'; b.className='zp-btn'; b.append(img(L[m[0]],m[0]),m[1]);
    b.onclick=function(){
      var items=[]; try{var q=new URLSearchParams(location.search).get('quick')||new URLSearchParams(location.search).get('buy'); var one=q?JSON.parse(localStorage.getItem('gamehubQuickBuy')||'null'):null; items=one?[one]:Object.values(JSON.parse(localStorage.getItem('gamehubCart')||'{}')||{})}catch(e){}
      var c=document.getElementById('couponInput'); b.disabled=true; msg.textContent='Inafungua malipo...';
      fetch('/api/pay/'+m[0],{method:'POST',headers:{'Content-Type':'application/json',Authorization:localStorage.getItem('gamehubToken')||''},body:JSON.stringify({items:items,coupon:c?c.value:'',phone:(document.getElementById('phone')||{}).value||''})})
       .then(function(r){return r.json()}).then(function(d){if(d.url) location.href=d.url; else {msg.textContent=d.error||'Imeshindikana'; b.disabled=false}})
       .catch(function(){msg.textContent='Hitilafu ya mtandao'; b.disabled=false});
    };
    box.appendChild(b);
  });
  box.appendChild(msg);
  var label=first.closest('label')||first.parentNode; label.parentNode.appendChild(box);
})();
