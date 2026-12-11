/* LIFEISGAMETZ — Meneja wa Faili kwenye Supabase Storage.
 * Upload inafanyika MOJA KWA MOJA kutoka browser kwenda Supabase (signed upload URL) — server haipitishi file, kwa hiyo
 * haizidiwi na haina kikomo cha memory. Inasaidia aina yoyote ya file (zip, apk, iso, pdf, picha, video).
 * Kikomo cha ukubwa kinatoka kwa mpango wako wa Supabase (bure = 50MB kwa file; Pro = hadi 50GB). Weka SUPABASE_MAX_UPLOAD_MB kuhakikisha ujumbe mzuri. */
module.exports = function init(ctx) {
  const { app, crypto, supabase, bucket, getUserByToken, canDo } = ctx;
  const FOLDERS = ['files', 'games', 'apk', 'images', 'videos', 'news', 'ads'];
  const maxMB = () => Number(process.env.SUPABASE_MAX_UPLOAD_MB || 50);
  const who = (req, admin) => { const u = getUserByToken(req); if (!u) return null; if (admin) return u.isAdmin ? u : null; return (u.isAdmin || canDo(u, 'products')) ? u : null; };
  const safeName = (n) => { const s = String(n || 'file').replace(/[^\w.\-() ]+/g, '-').replace(/\s+/g, '-').replace(/-+/g, '-'); return s.slice(-90) || 'file'; };
  const folderOf = (f) => FOLDERS.includes(String(f)) ? String(f) : 'files';
  const off = (res) => res.status(503).json({ error: 'Supabase haijaunganishwa. Weka SUPABASE_URL na SUPABASE_SERVICE_ROLE_KEY kwenye Render.' });

  app.get('/api/admin/storage/status', (req, res) => {
    if (!who(req)) return res.status(403).json({ error: 'Huna ruhusa' });
    res.json({ success: true, connected: !!supabase, bucket, folders: FOLDERS, maxMB: maxMB() });
  });
  app.get('/api/admin/storage/list', async (req, res) => {
    if (!who(req, true)) return res.status(403).json({ error: 'Wewe si admin' });
    if (!supabase) return off(res);
    const folder = folderOf(req.query.folder);
    try {
      const { data, error } = await supabase.storage.from(bucket).list(folder, { limit: 300, sortBy: { column: 'created_at', order: 'desc' } });
      if (error) throw error;
      const items = (data || []).filter(x => x && x.name && x.name !== '.emptyFolderPlaceholder').map(x => {
        const p = folder + '/' + x.name, pub = supabase.storage.from(bucket).getPublicUrl(p);
        return { name: x.name, path: p, size: (x.metadata && x.metadata.size) || 0, type: (x.metadata && x.metadata.mimetype) || '', updated: x.updated_at || x.created_at || '', url: pub && pub.data && pub.data.publicUrl };
      });
      res.json({ success: true, folder, items });
    } catch (e) { res.status(502).json({ error: 'Imeshindwa kusoma faili: ' + String(e.message || e).slice(0, 160) }); }
  });
  app.post('/api/admin/storage/sign', async (req, res) => {
    const user = who(req); if (!user) return res.status(403).json({ error: 'Huna ruhusa' });
    if (!supabase) return off(res);
    const b = req.body || {}, size = Number(b.size) || 0;
    if (size > maxMB() * 1024 * 1024) return res.status(413).json({ error: 'File ni kubwa (' + (size / 1048576).toFixed(1) + 'MB). Kikomo ni ' + maxMB() + 'MB — Supabase ya bure inaruhusu 50MB kwa file; Pro inaruhusu zaidi (weka SUPABASE_MAX_UPLOAD_MB).' });
    const p = folderOf(b.folder) + '/' + Date.now() + '-' + crypto.randomBytes(3).toString('hex') + '-' + safeName(b.name);
    try {
      const { data, error } = await supabase.storage.from(bucket).createSignedUploadUrl(p);
      if (error || !data) throw error || new Error('Hakuna URL');
      const pub = supabase.storage.from(bucket).getPublicUrl(p);
      res.json({ success: true, path: p, uploadUrl: data.signedUrl, token: data.token, publicUrl: pub && pub.data && pub.data.publicUrl });
    } catch (e) { res.status(502).json({ error: 'Supabase imekataa: ' + String(e.message || e).slice(0, 160) + '. Hakikisha bucket "' + bucket + '" ipo.' }); }
  });
  app.delete('/api/admin/storage', async (req, res) => {
    if (!who(req, true)) return res.status(403).json({ error: 'Wewe si admin' });
    if (!supabase) return off(res);
    const p = String(req.query.path || '');
    if (!FOLDERS.some(f => p.startsWith(f + '/')) || p.includes('..')) return res.status(400).json({ error: 'Path si sahihi' });
    try { const { error } = await supabase.storage.from(bucket).remove([p]); if (error) throw error; res.json({ success: true }); }
    catch (e) { res.status(502).json({ error: 'Imeshindwa kufuta: ' + String(e.message || e).slice(0, 140) }); }
  });
  return {};
};
