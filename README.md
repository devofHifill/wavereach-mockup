# WaveReach — WhatsApp Marketing Platform (Mockup)

A static, clickable front-end prototype of a WhatsApp marketing / lead-gen SaaS, built for **Fill Design Group**.

WhatsApp-native green theme. Pure HTML/CSS/JS — no build step, no dependencies.

## Screens (all 10 MVP features)

- **Agency Overview** — multi-client dashboard (per-client KPIs, MRR, tier/quality status)
- **Dashboard** — sends, delivery donut, conversation funnel, recent campaigns
- **Contacts** — segments, opt-in status, import/export, add-contact modal
- **Broadcasts** — 4-step campaign builder with live phone preview + warm-up throttle
- **Team Inbox** — threads, filters, working composer, AI contact summary
- **Lead Capture** — wa.me link + QR, capture widgets, lead routing
- **Click-to-WhatsApp** — trackable ad-link builder + cost-per-lead
- **Integrations** — CRM / Sheets / n8n / payments connectors + webhook & API panel
- **Templates** — Meta approval states with rendered previews
- **Chatbot Builder** — visual flow canvas
- **Analytics** — performance, read/reply rates, per-campaign table

## Run locally

Just open `index.html` in a browser, or:

```bash
python3 -m http.server 8080
# visit http://localhost:8080
```

## Files

| File | Purpose |
|------|---------|
| `index.html` | All views + markup |
| `styles.css` | WhatsApp-native green theme |
| `app.js` | Routing, mock data, interactions |

> Prototype only — uses mock data, no live WhatsApp Business API connection.
