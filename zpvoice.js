/* LIFEISGAMETZ — Sauti ya agent (Text-to-Speech ya server) kwa Kiswahili halisi.
 * Browsers/simu nyingi hazina sauti ya Kiswahili, kwa hiyo agent alikuwa anasoma vibaya. Hapa server inatengeneza sauti (mp3)
 * kupitia mmoja wa watoa huduma hawa (kwa mpangilio huu, au TTS_PROVIDER=azure|google|openai):
 *   1) Azure Speech  — AZURE_SPEECH_KEY + AZURE_SPEECH_REGION   (sauti za sw-TZ: Daudi/Rehema; kuna kiwango cha bure kila mwezi)
 *   2) Google Cloud TTS (Gemini-TTS, sw-KE) — GOOGLE_TTS_API_KEY (key ya Cloud yenye "Cloud Text-to-Speech API" imewashwa)
 *   3) OpenAI TTS — OPENAI_API_KEY
 * Hakuna key → server inarudisha 501 na ukurasa unatumia sauti ya browser kama mbadala.
 */
module.exports = function init(ctx) {
  const { app, crypto, getUserByToken } = ctx;
  const isAdmin = (req) => { const u = getUserByToken(req); return u && u.isAdmin ? u : null; };
  const env = (k) => String(process.env[k] || '').trim();
  const have = {
    azure: () => env('AZURE_SPEECH_KEY') && env('AZURE_SPEECH_REGION'),
    google: () => env('GOOGLE_TTS_API_KEY') || env('GOOGLE_CLOUD_TTS_KEY'),
    openai: () => env('OPENAI_API_KEY')
  };
  const VOICES = {
    azure: [{ id: 'sw-TZ-DaudiNeural', label: 'Daudi (Tanzania, kiume)' }, { id: 'sw-TZ-RehemaNeural', label: 'Rehema (Tanzania, kike)' }, { id: 'sw-KE-RafikiNeural', label: 'Rafiki (Kenya, kiume)' }, { id: 'sw-KE-ZuriNeural', label: 'Zuri (Kenya, kike)' }],
    google: [{ id: 'Kore', label: 'Kore (kike)' }, { id: 'Zephyr', label: 'Zephyr (kike)' }, { id: 'Puck', label: 'Puck (kiume)' }, { id: 'Charon', label: 'Charon (kiume)' }],
    openai: [{ id: 'nova', label: 'Nova (kike)' }, { id: 'onyx', label: 'Onyx (kiume)' }, { id: 'alloy', label: 'Alloy' }, { id: 'shimmer', label: 'Shimmer (kike)' }]
  };
  function provider() {
    const want = env('TTS_PROVIDER').toLowerCase();
    if (want && have[want] && have[want]()) return want;
    return ['azure', 'google', 'openai'].find(p => have[p]()) || '';
  }
  const clean = (t) => String(t || '').replace(/<[^>]*>/g, ' ').replace(/https?:\/\/\S+/g, 'link').replace(/[*_`#>|~]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 700);
  const xml = (t) => t.replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
  async function post(url, opts, ms) {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms || 20000);
    try { const r = await fetch(url, { ...opts, signal: ac.signal }); if (!r.ok) { const e = await r.text().catch(() => ''); throw new Error('HTTP ' + r.status + ' ' + e.slice(0, 160)); } return r; } finally { clearTimeout(t); }
  }
  async function synth(p, text, voice) {
    const list = VOICES[p], v = (list.find(x => x.id === voice) || list[0]).id;
    if (p === 'azure') {
      const r = await post('https://' + env('AZURE_SPEECH_REGION') + '.tts.speech.microsoft.com/cognitiveservices/v1', { method: 'POST', headers: { 'Ocp-Apim-Subscription-Key': env('AZURE_SPEECH_KEY'), 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'lifeisgametz' },
        body: "<speak version='1.0' xml:lang='" + v.slice(0, 5) + "'><voice name='" + v + "'><prosody rate='+0%'>" + xml(text) + '</prosody></voice></speak>' });
      return Buffer.from(await r.arrayBuffer());
    }
    if (p === 'google') {
      const r = await post('https://texttospeech.googleapis.com/v1/text:synthesize?key=' + encodeURIComponent(have.google()), { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: { text, prompt: 'Sema kwa Kiswahili sanifu cha Tanzania, kwa sauti ya kirafiki, ya kawaida na yenye kasi ya mazungumzo.' }, voice: { languageCode: 'sw-KE', name: v, modelName: 'gemini-2.5-flash-tts' }, audioConfig: { audioEncoding: 'MP3' } }) });
      const d = await r.json(); if (!d.audioContent) throw new Error('Google haikurudisha sauti'); return Buffer.from(d.audioContent, 'base64');
    }
    const r = await post('https://api.openai.com/v1/audio/speech', { method: 'POST', headers: { 'Authorization': 'Bearer ' + have.openai(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: env('OPENAI_TTS_MODEL') || 'gpt-4o-mini-tts', voice: v, input: text, instructions: 'Speak in natural, friendly Swahili (Tanzania), at a conversational pace.', response_format: 'mp3' }) });
    return Buffer.from(await r.arrayBuffer());
  }

  const cache = new Map(); let cacheBytes = 0;
  const rate = new Map();
  app.get('/api/admin/tts/status', (req, res) => {
    if (!isAdmin(req)) return res.status(403).json({ error: 'Wewe si admin' });
    const p = provider();
    res.json({ success: true, provider: p, voices: p ? VOICES[p] : [], available: Object.keys(have).filter(k => have[k]()) });
  });
  app.post('/api/admin/tts', async (req, res) => {
    const user = isAdmin(req); if (!user) return res.status(403).json({ error: 'Wewe si admin' });
    const p = provider(); if (!p) return res.status(501).json({ error: 'no_tts', message: 'Hakuna huduma ya sauti iliyounganishwa. Weka AZURE_SPEECH_KEY + AZURE_SPEECH_REGION (au GOOGLE_TTS_API_KEY au OPENAI_API_KEY) kwenye Render.' });
    const now = Date.now(), r = rate.get(user.email) || { t: now, n: 0 }; if (now - r.t > 60000) { r.t = now; r.n = 0; } r.n++; rate.set(user.email, r);
    if (r.n > 60) return res.status(429).json({ error: 'Subiri kidogo.' });
    const text = clean((req.body || {}).text); if (!text) return res.status(400).json({ error: 'Hakuna maandishi' });
    const voice = String((req.body || {}).voice || '').slice(0, 40);
    const key = crypto.createHash('sha1').update(p + '|' + voice + '|' + text).digest('hex');
    try {
      let buf = cache.get(key);
      if (!buf) {
        buf = await synth(p, text, voice);
        if (!buf || buf.length < 200) throw new Error('Sauti tupu');
        cache.set(key, buf); cacheBytes += buf.length;
        while (cacheBytes > 12e6 && cache.size) { const k = cache.keys().next().value; cacheBytes -= cache.get(k).length; cache.delete(k); }
      }
      res.set({ 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, max-age=3600', 'X-TTS-Provider': p }); res.send(buf);
    } catch (e) { console.error('TTS ' + p + ':', e.message); res.status(502).json({ error: 'tts_failed', message: 'Huduma ya sauti (' + p + ') imeshindwa: ' + String(e.message).slice(0, 140) }); }
  });
  return { provider };
};
