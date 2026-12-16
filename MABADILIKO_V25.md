# MABADILIKO V25

## AI zote
- 📎 Upload ya picha kwenye AI chat zote (wateja + admin): `zp-ai-upload.js` (picha hupunguzwa kabla ya kutuma). Inahitaji key yenye vision (GOOGLE_GENERATIVE_AI_API_KEY, GROQ_API_KEY, OPENAI_API_KEY, OPENROUTER_API_KEY au ANTHROPIC_API_KEY).
- 🧠 Kumbukumbu: kila AI inakumbuka mazungumzo (`ai_memory.json`, inahifadhiwa Supabase).
- 🤖 Admin → **AI Center**: ongea na AI 5 (Boss, Game Expert, News Editor, Marketing, Automation), hali ya AI/keys, jaribio la AI zote, vitendo vinavyosubiri idhini yako, tuma notification.
- AI zinazofanya kazi zenyewe (ON/OFF): **Trend Scout** (Steam trending), **News Reporter** (RSS → Kiswahili → Sports News), **TV Keeper** (inakagua Sports TV). Zote zimezimwa mwanzoni.

## Duka
- Punguzo halisi: weka "Bei ya awali" kwenye game → wateja wanaona "Umepunguzwa X%" (kadi + ukurasa wa bidhaa).
- Hali ya game: live / inakuja / rasimu. Rasimu hazionekani; "inakuja" haiuzwi (server inazuia).
- Kila game: BURE au kununua; pia swichi ya "Games ZOTE bure".
- 🔔 Kengele ya notification kwenye header: game mpya, punguzo, habari, ujumbe wa admin.
- Home: trailers za games zote, slider haikatwi tena.

## Admin
- **Timu**: ongeza admin msaidizi na uchague kazi zake (bidhaa, habari, TV, requests, orders, kuponi); mtoe wakati wowote.
- **Mafunzo**: video 6 + maelezo (folda `guides/`).

## Zilizofutwa
Gift Cards, eFootball Top Up/Coins, Content, Live TV / Sports (live.html). Sports TV na Sports News zimebaki.

## Zilizoboreshwa
My Orders (muhtasari, picha), My Games (picha, tafuta), Free Games (kitufe kikubwa cha Pakua).

## V27 — Video kwenye habari za AI + Matangazo
- News Reporter sasa inapost **video**: YouTube/mp4 kutoka kwenye RSS (ongeza YouTube channel RSS kwenye vyanzo), na **habari ya trailer** kwa kila game mpya ya Trend Scout. AI Center pia inaweza kupost habari yenye videoUrl/imageUrl (kwa idhini yako).
- **Matangazo (Admin → 💰 Matangazo):** games za BURE zinahitaji mteja atazame tangazo (sekunde unazopanga) kabla ya kupata link. Muda unahesabiwa na server; links hazitolewi hadharani tena ukiwasha. Code ya ad network (iframe salama) + matangazo ya watangazaji wako (picha/video/link), takwimu za views/clicks/siku na makadirio ya mapato (eCPM).

## V29 — Uthabiti na Docker/Kubernetes
- Marekebisho ya mzigo: cache ya usomaji (`readJsonShared`), kumbukumbu ya AI na takwimu za matangazo zinaandikwa kwa makundi, ulinzi dhidi ya server kuzimika, gzip, `/healthz` na `/readyz`.
- Docker: `Dockerfile`, `docker-compose.yml`, `.env.example`. Kubernetes: folda `k8s/`. Mwongozo: `DEPLOY.md` (soma "Kwa nini replicas: 1").

## V30 — Dashboard ya Staff + Matangazo salama
- Staff wana ukurasa wao: "🏠 Dashboard Yangu" (`/staff`) wenye kazi walizoruhusiwa, takwimu zao na bidhaa walizoongeza. Ruhusa zinazoweza kutolewa sasa ni 4 zinazotekelezwa kweli: bidhaa, habari, Sports TV, maombi ya games.
- Matangazo: chaguo-msingi sasa ni **banner kando ya download** (salama). Mode ya "lazima atazame tangazo" imebaki lakini ina onyo (incentivized traffic). Admin → Matangazo ina mwongozo wa malipo na kikokotoo.

## V31 — Wageni (Live)
- Admin → 👀 Wageni (Live): nani yupo sasa (jina kwa waliojiandikisha, "Mgeni #XXXX" kwa wengine), ukurasa anaotazama, kifaa, nchi, muda, kurasa; waliokuwepo dakika 30 zilizopita; historia ya vipindi; grafu ya saa; kurasa maarufu; siku 7. Inajisasisha kila sekunde 10. Wewe na staff hamhesabiwi; bots wanachujwa.

## V32 — Kupakua kunahitaji kujisajili
- Links za games za bure hazitolewi tena kwa wageni: server inazificha hadi mtu aingie. Mgeni anaona "🔐 Jisajili / Ingia ili kupakua" (anarudi kwenye game baada ya kuingia). Pia `/api/ads/start` inakataa wasioingia.
- Admin → Products: swichi ya "Lazima ajisajili ili kupakua" (imewashwa chaguo-msingi).
- Marekebisho: `zp-catalog.js` sasa inatuma token ya mteja kwenye `/api/products` na inapitisha `adGated/loginRequired`.

## V33 — Historia ya Wageni (muda mrefu)
- Admin → Wageni (Live) → "📚 Historia / Ripoti": chagua kipindi (Leo, Jana, Siku 7/30/90, Mwaka, Zote au tarehe zako) uone wageni, kurasa, wapya vs wanaorudi, walioingia akaunti, siku bora, saa yenye shughuli, kurasa maarufu, vifaa, nchi na wateja wanaorudi mara nyingi. Tafuta vipindi vya zamani (jina/email/ukurasa/nchi) na upakue CSV.
- Takwimu za siku zinahifadhiwa hadi siku 800; vipindi 4,000 vya karibuni. Siku zinahesabiwa kwa saa za Tanzania. Faili: `visitors_history.json` (huandikwa kila dakika 15).

## V34 — Kelvin Gaming Agent
- Admin → 🤵 Kelvin Gaming Agent: msimamizi mkuu. Anajua mauzo (leo/7/30 siku, bidhaa, wateja, njia za malipo), wageni, bidhaa, matangazo, AI, malipo yaliyokwama, usalama na hitilafu za server; anaeleza kipi SAWA na kipi HAKIKO SAWA (alama ya afya + hatua ya kurekebisha).
- Sauti: bonyeza 🎙️ kuongea, au 🔴 Ongea Live (mazungumzo ya sauti yanayoendelea; sema "acha" kumaliza); majibu yanasomwa kwa sauti. Picha: 📎.
- Ripoti: Kamili/Mauzo/Afya/Bidhaa kwa kipindi chochote → pakua Word (.doc), PDF (print), CSV. Kila jibu la Kelvin pia linaweza kupakuliwa kama Word.
- AI Zangu: AI zote za AI Center zinatumika; ongeza AI mpya (jina, kazi, provider au AI ya nje ya OpenAI-compatible yenye key). Kelvin anaweza kuwauliza AI hizi na kutumia majibu yao.
- Vitendo (kuongeza game, punguzo, habari, notification, kuendesha agent) vinasubiri idhini yako.

## V35 — Sauti ya Kelvin + Upakuaji bila kujisajili
- Kelvin anaongea kwa sauti halisi: server inatengeneza sauti (Azure Speech sw-TZ Daudi/Rehema, au Google Gemini-TTS sw-KE, au OpenAI) — weka `AZURE_SPEECH_KEY` + `AZURE_SPEECH_REGION` kwenye Render. Bila key, anatumia sauti ya browser (mara nyingi haina Kiswahili) na ukurasa unakuonya.
- "Ongea Live" sasa ni skrini ya simu: orb yenye hali (inasikiliza / anafikiria / anaongea), muda wa simu, 🔇 zima mic, ⏭️ mkatishe, 📞 maliza; sema "acha" kumaliza. Majibu ya sauti ni mafupi na ya mazungumzo.
- Marekebisho: sauti ya simu inafunguliwa kwa kubonyeza (simu zinazuia vinginevyo), vipande vya sauti vinapakuliwa mbele, kinga dhidi ya Chrome kukata sauti, kurudia kusikiliza mtandao ukikatika, na kubadili lugha ya kusikiliza isipopatikana.
- Upakuaji wa games za bure **hauhitaji tena kujisajili** (kama mwanzo). Swichi bado ipo: Admin → Products → "Lazima ajisajili…" (imezimwa).

## V36 — Fomu ya "Ongeza AI" (key na value)
- Kelvin Gaming Agent → AI Zangu → Ongeza AI: chagua mtoa huduma (OpenAI, Groq, Gemini, OpenRouter, DeepSeek, Mistral, Together au nyingine) — link na model vinajazwa; weka **API key** (kitufe cha 👁️), **model**, na **vigezo vya ziada** `jina = thamani` (temperature, max_tokens, header.Jina…).
- 🧪 **Jaribu muunganisho** kabla ya kuhifadhi; kitufe cha ✏️ kubadilisha key/model baadaye (key haionyeshwi, tarakimu 4 za mwisho tu).
- Marekebisho: jaribio la AI ya nje sasa ni la kweli (zamani lilionekana kufanya kazi hata key ikiwa mbaya, kwa kuwa lilirudi kwenye AI za website).

## V37 — Muundo mpya wa 3D, Faili za Supabase, Skills za Agent
- **Muundo wa 3D ("Neon Depth")** kwa website nzima: `zp-3d.css` + `zp-3d.js` + `zp-art.js` (zinapakiwa na shell kwenye kila ukurasa, admin ikiwemo). Kadi za kioo zenye kina na tilt ya 3D kwa kipanya, vitufe vya 3D vinavyobonyezeka, mandhari ya sakafu ya neon inayosogea, hero mpya ya 3D ya Home (kidhibiti cha michezo kinachoelea, posters za games zako, sarafu/nyota/umeme), michoro mpya ya SVG kwenye sehemu tupu. Inajizima/kupunguzwa kwenye simu dhaifu na "reduce motion".
- **📁 Admin → Faili:** upload ya faili yoyote moja kwa moja kwenda Supabase Storage (signed URL, progress bar, buruta-uachie), orodha, nakili link, futa. Kikomo cha file kinategemea mpango wa Supabase (bure = 50MB).
- **🧩 Skills za Agent:** skills 11 zilizotengenezwa kwa duka la games (matangazo, maudhui, maoni, majibu kwa wateja, pesa, stock, SEO, wateja wapya, muhtasari, bei, maelezo ya game) zinaamshwa kiotomatiki swali likilingana; ongeza yako au **leta skill kwa kubandika SKILL.md**; skills zinaweza kuambatishwa kwa AI maalum.

## V38 — Marekebisho ya muundo
- Ukurasa wa bidhaa umepewa muundo wa 3D (picha kuu inainama, bei haivunjiki mstari, vitufe vya Nunua/Ongeza kwenye kikapu vya 3D, tabs za neon, bidhaa zinazohusiana).
- Beji ya punguzo kwenye kadi sasa inaonekana wazi (haifichwi na gradient).

## V39 — Trailers (muundo wa sinema)
- Sehemu ya Trailers kwenye Home imebadilishwa kuwa kicheza kikubwa cha sinema + orodha ya kucheza upande (`zp-trailers.js`), vichujio vya platform, "Cheza inayofuata", hover-preview ya trailers za mp4, kibodi (← → na F), kitufe cha Shiriki, na Nunua/Pakua pamoja na bei na punguzo.
- Ukurasa mpya `trailers.html` (kwenye menyu: Trailers) wenye tafuta, na link ya kushiriki trailer moja (`trailers.html?id=…`).

## V40 — Slider ya zamani imeondolewa, Roboti wa agent, BURE bila shida
- **Home:** slider ya zamani (yenye dots nyingi) imeondolewa. Hero ya 3D, kicheza cha Trailers na promos (Cloud/Free Games) vimebaki; matangazo ya Hero Studio yanaonekana kama kadi.
- **Agent ni roboti (KELVIN-BOT):** `zp-robot.js` — macho yanapepesa, mdomo unaongea akisoma jibu, masikio ya kijani akisikiliza, antena ya njano akifikiria. Yupo kwenye kichwa cha ukurasa wa agent na kwenye skrini ya simu ya "Ongea Live".
- **Games za BURE:** chaguo kubwa "💰 Wanunue | 🎁 BURE" kwenye fomu ya bidhaa (bei inazimwa), onyo ukiweka BURE bila link ya download, kitufe cha haraka cha "🎁 Fanya BURE / 💰 Weka bei" kwenye orodha ya bidhaa, na swichi ya "Games mpya ziwe BURE kwa chaguo-msingi". Server: game ya BURE sasa inafuta bei na punguzo la zamani.

## V41 — Zana (Kifurushi Kikuu) + skills 7 mpya za agent
- **Admin → 🧰 Zana** (`zana.html`): takwimu za CSV, CRM, utafiti wa mada, risiti ya PDF, kikao, picha WEBP, Reels. Vitufe vya 🤖 vinaita agent (Kelvin) kwa mawazo 10/20 halisi, muhtasari wa kikao, ushauri wa CSV na ujumbe wa follow-up.
- **Skills 7 mpya** kwenye maktaba ya agent: Takwimu za maudhui, CRM, Utafiti na mawazo 10, Risiti, Kikao, Picha kwa mitandao, Reels (jumla 18).
- Marekebisho kwenye zana: hati ya Python ilikuwa na hitilafu mbili (backslash zilipotea ndani ya template ya JS; manukuu yote yalipewa sekunde 0–5) — zimerekebishwa; data ya CSV/CRM sasa inasafishwa dhidi ya HTML; maandishi ya kujaza nafasi yameondolewa.

## V42 — Marekebisho ya Home + Timu ya AI
- **Muhimu:** Home ilikuwa inakwama kwenye "Inapakia…" (platform, games, trailers) kwa sababu ya hitilafu ya JavaScript iliyobaki baada ya kuondoa slider. Imerekebishwa.
- **Trailers kando kwa kando** kama mwanzo (kadi za safu, 2 kwa safu kwenye simu); kubonyeza kunafungua kicheza cha dirisha chenye ‹ › na Nunua/Pakua. Ukurasa wa Trailers (sinema) bado upo.
- **⚡ Timu ya AI (Kelvin):** AI zote zenye key (za website + ulizoongeza) zinaonekana na kujaribiwa; zikishindwa zote za website, agent anajaribu AI ulizoongeza. **🏛️ Baraza la AI:** swali zito linaulizwa AI 2–4 kwa pamoja kisha jibu bora moja linaundwa. Fomu ya "Ongeza AI mpya" sasa iko wazi.
