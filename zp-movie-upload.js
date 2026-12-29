(function(){
  var file=document.getElementById('movieFile'), url=document.getElementById('movieVideoUrl'), st=document.getElementById('movieUploadStatus');
  if(!file||!url) return;
  var sel=document.createElement('select'); sel.innerHTML='<option value="r2">Hifadhi: Tigris</option><option value="supabase">Hifadhi: Supabase</option>'; file.before(sel);
  function H(){return {Authorization:localStorage.getItem('gamehubToken')||''}}
  file.addEventListener('change',async function(){
    var f=file.files[0]; if(!f) return;
    try{
      st.textContent='⏳ Inapakia... usibonyeze hifadhi mpaka ikamilike';
      var i=await (await fetch('/api/admin/upload/init',{method:'POST',headers:Object.assign({'Content-Type':'application/json'},H()),body:JSON.stringify({kind:'movie',filename:f.name,size:f.size,provider:sel.value})})).json();
      if(!i.success) throw new Error(i.error);
      var out=i.url;
      if(i.mode==='s3'){ var r=await fetch(i.uploadUrl,{method:'PUT',body:f}); if(!r.ok) throw new Error('Tigris imekataa (angalia keys/CORS)'); }
      else { var fd=new FormData(); fd.append('file',f); fd.append('provider',i.provider); var d=await (await fetch('/api/admin/upload/video',{method:'POST',headers:H(),body:fd})).json(); if(!d.url) throw new Error(d.error); out=d.url; }
      url.value=out; file.value=''; st.textContent='✅ Imepakiwa. Sasa hifadhi movie.';
    }catch(e){ file.value=''; st.textContent='❌ '+e.message; }
  });
})();
