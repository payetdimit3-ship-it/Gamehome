# V37 — Modern Dark + Real Live Scores

## Design
- Muundo wa **Modern Dark Gaming** (style ya kwanza uliyochagua)
- Theme: deep black + cyan/violet neon accents
- zp-gaming-theme.css inaendelea + polish

## Zilizofutwa
- Health Assistant (`health.html`, `health-assistant.html`)
- AI Assistant (`ai.html`, `ai-assistant.html`)
- Links zao zimeondolewa kwenye menu (sidebar)

## Live Scores (mpya kabisa)
- Matokeo ya **kweli** kutoka API-Football (api-sports.io)
- Endpoints:
  - `GET /api/football/live` — mechi live sasa
  - `GET /api/football/fixtures?date=YYYY-MM-DD` — ratiba ya siku
  - `GET /api/football/status` — je key imewekwa?
- Auto-refresh kila sekunde 30
- Logos za timu + ligi
- Filter: Live / Ratiba / Zimekwisha + ligi

## Jinsi ya kuweka key (Render)
1. Jisajili: https://dashboard.api-sports.io
2. Copy API key
3. Render → Service → Environment → `FOOTBALL_API_KEY` = key yako
4. Redeploy

## Nyingine
- Game Advisor bado ipo (si "AI Assistant" ya zamani)
- Admin live-streams (manual) bado ipo kwa streams za TV
