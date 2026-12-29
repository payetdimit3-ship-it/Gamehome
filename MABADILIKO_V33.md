# V33 — Core Files + ClickPesa Checkout + Live Scores + Design

## Faili mpya / zilizorejeshwa (zilikosekana kwenye V32 zip)

| Faili | Kazi |
|-------|------|
| `zoneplay-full.css` | Base layout + components + gaming theme (sidebar, header, cards, forms, responsive) |
| `zoneplay-shell.js` | Sidebar, header, bottom nav, icons, cart badge, language switcher, search |
| `zp-i18n.js` | Lugha SW \| EN inayofanya kazi |
| `checkout.html` | Ukurasa kamili wa malipo (ClickPesa) |
| `livescores.html` | Live Scores halisi (API via backend) |

## Malipo — ClickPesa (si AzamPay)

- `checkout.html`: method selection (M-Pesa, Airtel, Tigo, Halo, Card)
- Form: phone, name, email + validation
- `POST /api/clickpesa/pay` → inatuma ombi
- Polling `GET /api/clickpesa/status?ref=...` kwa automatic confirmation
- Success → My Orders / success.html
- Failed → restore cart + retry
- `app.js` umesasishwa: AzamPay imeondolewa, ClickPesa ndiyo default
- Cart icons: ClickPesa branding

**Backend (Render)** unahitaji routes:
- `POST /api/clickpesa/pay`
- `GET /api/clickpesa/status?ref=`
- Webhook ya ClickPesa (kama ilivyokuwa V20/V24)

## Live Scores (halisi)

- Ukurasa mpya: `livescores.html`
- Tabs: Live / Leo / Zinazokuja / Zimeisha
- Filter ya ligi (PL, La Liga, Serie A, UCL, n.k.)
- Auto-refresh kila sekunde 45
- Inaita: `GET /api/livescores` (au `/api/sports/livescores`)
- Inasaidia format ya API-Football na format rahisi

**Backend (Render)** unahitaji:
- API key ya livescores (API-Football / Sportmonks / nyingine) kwenye env
- Route inayorudisha matches

## Design

- Background nyeusi + neon cyan/violet + grid overlay
- Font: Orbitron (vichwa) + Inter (maandishi)
- Sidebar glass, header sticky, bottom nav mobile
- Cards, buttons, forms zimeboreshwa
- Theme inapakuliwa automatically

## Deploy

1. Pakia faili zote mpya kwenye server/Render (hasa: zoneplay-full.css, zoneplay-shell.js, zp-i18n.js, checkout.html, livescores.html, app.js)
2. Hakikisha env keys za ClickPesa na Livescores zipo
3. Hard refresh (Ctrl+Shift+R)

## Kumbuka

- Backend (`server.js`) haipo kwenye zip hii — iko Render
- Admin pages bado zinategemea admin.html + build-pages.py
- Kama `/api/clickpesa/pay` au `/api/livescores` bado hazipo backend, ongeza kulingana na docs za ClickPesa na livescores API yako

## PayPal (imeongezwa)

- Checkout ina method **PayPal**
- Email inahitajika; namba ya simu si lazima
- `POST /api/paypal/pay` (au `/api/paypal-pay`)
- Backend inarudisha `approveUrl` → user anaenda PayPal
- Baada ya malipo PayPal inarudisha `returnUrl` (success.html)
- Keys: zipo kwenye Render (`PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, nk.)

**Backend routes zinazohitajika:**
- `POST /api/paypal/pay` — create order, return approve URL
- `GET /api/paypal/return` au capture kwenye success — thibitisha malipo

## V33.2 — Viewport + Ads + Store polish (100% fix pass)

- Viewport: `viewport-fit=cover` kwenye pages muhimu (product, free-games, n.k.)
- CSS safe-area (notch / home indicator) kwenye header, bottom nav, content
- `zp-ads.js`: free games unlock + `data-ad-slot` banners; inapakiwa kwenye free-games + product
- `zoneplay-v11-final.css` alias → zoneplay-full (haivunji pages za zamani)
- Shell icons: grid, play, check, search, x, bot…
- `shop.html` store + product cards CSS
- `package.json` minimal (Docker)
- Overflow-x hidden (hakuna horizontal scroll mobile)
