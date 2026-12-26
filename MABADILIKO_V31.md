# V31 — Lugha inayofanya kazi + Visa/PayPal/QR + Trailers

## Lugha (SW | EN) — JUU, si settings
- Kitufe **SW | EN** kiko **header ya juu** kwenye kila ukurasa (zoneplay-shell).
- Hifadhiwa `localStorage.zp_lang`.
- Faili: `zp-i18n.js` — inabadilisha maandishi yenye `data-i18n`.
- Si demo: inabadilisha placeholder ya search, sehemu za home, trailers messages, nk.

## Trailers (grid kama v40)
- Home inatumia `ZPTrailers.grid` (kadi + modal player).
- Retry + ujumbe wazi ikiwa hakuna trailers.
- **Lazima:** Admin aweke Trailer URL kwenye game.

## Malipo
Checkout sasa ina: M-Pesa, Airtel, Tigo, Halo, **Visa/Mastercard**, **PayPal**, **QR**, Manual.
API: `/api/card-pay`, `/api/paypal-pay`, `/api/paypal-return`, `/api/qr-pay`.

## Deploy
1. Badilisha faili zote kwenye server/Render.
2. Weka env keys.
3. Hard refresh (Ctrl+Shift+R).
