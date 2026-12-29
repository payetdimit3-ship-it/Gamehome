/* Sports News: viungo vya haraka na taarifa ya habari mpya */
(function(){
  var posts=document.getElementById('posts'); if(!posts) return;
  var nav=document.createElement('div'); nav.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:8px 0';
  [['livescores.html','⚽ Live Scores'],['sports-tv.html','📺 Sports TV'],['tournaments.html','🏆 Mashindano']].forEach(function(x){var a=document.createElement('a');a.href=x[0];a.className='zp-btn';a.textContent=x[1];nav.appendChild(a)});
  posts.before(nav);
  var seen=null;
  function check(){ if(document.hidden) return; fetch('/api/news?section=sports&limit=30').then(function(r){return r.json()}).then(function(d){
    var ids=(d.items||[]).map(function(n){return n.id});
    if(seen && ids.some(function(i){return seen.indexOf(i)<0}) && !document.getElementById('zpNew')){ var b=document.createElement('button'); b.id='zpNew'; b.type='button'; b.className='zp-btn'; b.textContent='🔔 Habari mpya — bonyeza kuona'; b.onclick=function(){location.reload()}; posts.before(b); }
    if(!seen) seen=ids;
  }).catch(function(){}) }
  check(); setInterval(check,180000);
})();
