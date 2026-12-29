/* TV: channel iliyopita/inayofuata, na kuendelea na channel ya mwisho */
(function(){
  var grid=document.getElementById('tvGrid'), player=document.getElementById('tvPlayer'); if(!grid||!player) return;
  function list(){return Array.prototype.slice.call(grid.querySelectorAll('.tv-ch:not(.off)'))}
  function step(d){var l=list(); if(!l.length) return; var i=l.findIndex(function(b){return b.classList.contains('on')}); l[i<0?0:(i+d+l.length)%l.length].click()}
  var bar=document.createElement('div'); bar.style.cssText='display:flex;gap:8px;margin:10px 0';
  [['⏮ Iliyopita',-1],['Inayofuata ⏭',1]].forEach(function(x){var b=document.createElement('button');b.type='button';b.className='zp-btn';b.style.flex='1';b.textContent=x[0];b.onclick=function(){step(x[1])};bar.appendChild(b)});
  player.after(bar);
  grid.addEventListener('click',function(e){var b=e.target.closest('.tv-ch'); if(b){try{localStorage.setItem('zpTvLast',b.dataset.id)}catch(x){}}});
  var o=new MutationObserver(function(){var l=list(); if(!l.length) return; o.disconnect(); if(location.hash) return; var id; try{id=localStorage.getItem('zpTvLast')}catch(x){} var b=l.find(function(n){return n.dataset.id===id}); if(b) b.click()});
  o.observe(grid,{childList:true});
})();
