# DEPLOY — Docker na Kubernetes (LIFEISGAMETZ)

## 1. Tatizo lilikuwa nini (na nimelirekebisha)
Server iliendelea kuzidiwa kwa sababu ya mambo haya, kwenye code ya V26–V28:
1. **Usomaji wa disk usiokoma:** `readJson` husoma na kuchambua file kutoka disk kila inapoitwa. Orodha ya bidhaa ilikuwa inasoma `settings.json` na `ads.json` kwa KILA game, kwa kila ombi → mamia ya usomaji kwa ombi moja. Sasa kuna `readJsonShared` (cache inayojisasisha file likibadilika) na bendera zinahifadhiwa kwa sekunde chache. `sessions.json` na `users.json` (zinazosomwa kila ombi la mtu aliyeingia) nazo zinatumia cache.
2. **Uandishi mwingi:** kila ujumbe wa AI uliandika `ai_memory.json` yote, na kila view ya tangazo iliandika `ads.json` yote (pamoja na Supabase). Sasa kumbukumbu na takwimu za matangazo zinakaa kwenye RAM na kuandikwa kila sekunde 15–20 (na server ikizimwa).
3. **Server kuzimika kwa hitilafu moja:** Node 15+ huzima process kwa `unhandledRejection`. Nimeongeza ulinzi (hitilafu inarekodiwa, server inaendelea).
4. **Mzigo wa wateja:** notifications zinapigiwa kila dakika 2.5 (zilikuwa 1), zinahifadhiwa kwenye cache ya browser sekunde 30, na orodha ya bidhaa kwa wageni sekunde 10. Majibu yanabanwa (gzip) kupitia `compression`.
5. **Vipimo:** `/healthz` inaonyesha memory na "event loop lag" (kipimo cha server kuzidiwa). `/readyz` inarudisha 503 server ikizidiwa sana.

> Pia: Render free tier inalala/inazimwa baada ya muda bila wageni na ina RAM 512MB — ikiwa bado unaona "inafungwa", hiyo mara nyingi ndiyo sababu. Angalia Logs za Render kwa "Out of memory".

## 2. Docker (rahisi zaidi — VPS yoyote)
```bash
cp .env.example .env        # jaza keys zako
docker compose up -d --build
curl http://localhost:3000/healthz
```
Data (`/data`) na uploads (`/media`) zinakaa kwenye volumes, hazipotei container ikizimwa. Supabase backup inaendelea kama kawaida.

## 3. Kubernetes
```bash
docker build -t REGISTRY/lifeisgametz:v29 .  &&  docker push REGISTRY/lifeisgametz:v29
# hariri: k8s/30-deployment.yaml (image), k8s/40-service-ingress.yaml (domain), k8s/10-config-and-secret.yaml (siri)
kubectl apply -k k8s/
kubectl -n lifeisgametz get pods
kubectl -n lifeisgametz logs deploy/gh-web -f
```
Unapata: kuwasha upya kiotomatiki server ikikwama, health checks, kikomo cha memory/CPU, update bila kupoteza data, HTTPS ya bure (cert-manager) na kikomo cha maombi kwa IP (limit-rps).

## 4. Kwa nini `replicas: 1`? (muhimu)
Kuongeza pod nyingi ("scale") **hakuna usalama kwa mfumo huu kama ulivyo**, kwa sababu:
- Data yote (oda, salio la wallet, users, bidhaa, sessions) iko kwenye faili za `.json` kwenye disk ya pod. Pod 2 zingekuwa na data tofauti na zingeandikiana juu — **oda na salio vingepotea au kurudiwa**.
- Sessions za login, vipindi vya matangazo, rate limits na kumbukumbu za AI vimo kwenye RAM ya pod moja.

Kwa hiyo Kubernetes hapa inatumika kwa **uthabiti** (kurudi juu haraka, kutozimika), si kwa kuzidisha pod.

### Njia za kweli za kukabiliana na wageni wengi
1. **Server kubwa (vertical):** ongeza CPU/RAM kwenye `resources` (mf. 2 CPU / 1Gi). Node ni single-thread, kwa hiyo CPU 1–2 inatosha mara nyingi.
2. **Cloudflare (bure) mbele ya website:** inabeba picha, JS/CSS, na video, na kupunguza mzigo wa server kwa 70–90%.
3. **Hamisha media kwenye storage ya nje** (Supabase Storage / S3 — `s3sign.js` ipo tayari) ili video/games kubwa zisipite kwenye server.
4. **Kuongeza pod kwa kweli (hatua kubwa ya baadaye):** hamisha state yote kwenda database moja (Supabase Postgres kwa data, Redis kwa sessions/ads/rate-limit), kisha `replicas: 3` + HPA. Hii ni mabadiliko makubwa ya code (kila `readJson/writeJson`) — niambie nikufanyie kama trafiki inaanza kuzidi server moja kubwa.

## 5. Kuangalia kama server imezidiwa
`GET /healthz` → `eventLoopLagMs` ikizidi ~200ms mara kwa mara, au `rssMB` ikikaribia kikomo → ongeza resources au tumia Cloudflare.
