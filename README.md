# Stock Market Dashboard (prototype)

A small full-stack demo: React (Vite) + Tailwind + Chart.js on the front, Node/Express on the back. The server proxies [Finnhub](https://finnhub.io/) (primary) and optionally [Alpha Vantage](https://www.alphavantage.co/) so API keys stay off the client.

## Features

- Ticker search with company name, price, and day change
- Line chart with **1D / 1W / 1M / 1Y** ranges (cached responses on the server)
- Watchlist with **localStorage** persistence
- Headlines with source and external links
- Loading and empty states, plus friendly errors for invalid symbols, outages, and rate limits

## Prerequisites

- Node.js 18+ recommended
- Free API keys: at minimum **Finnhub**; **Alpha Vantage** improves resilience when Finnhub fails or returns no candles

## API keys

1. Copy `.env.example` to `server/.env`.
2. Set `FINNHUB_API_KEY` (required for the best experience).
3. Set `ALPHA_VANTAGE_API_KEY` (optional but used as fallback for quote, history, and news).

```bash
# macOS / Linux
cp .env.example server/.env

# Windows (PowerShell)
Copy-Item .env.example server/.env
```

Edit `server/.env` and paste your keys.

## Run the backend

```bash
cd server
npm install
npm run dev
```

The API listens on **http://localhost:3001** by default.

### Endpoints

- `GET /api/health` — liveness check
- `GET /api/stock/:symbol` — quote + display name
- `GET /api/history/:symbol?range=1D|1W|1M|1Y` — candle series for charts
- `GET /api/news/:symbol` — recent articles

Responses are cached in memory for about **50 seconds** to reduce rate-limit pressure.

## Run the frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173**. Vite proxies `/api` to `http://localhost:3001` during development.

### Production build / custom API URL

```bash
cd client
npm run build
npm run preview
```

To point the SPA at a remote API, set `VITE_API_URL` (for example `https://your-host.com`) when building; leave it empty when using the dev proxy.

## Project layout

```
server/src
  index.js
  routes/
  controllers/
  services/        # Finnhub + Alpha Vantage + cache

client/src
  components/
  pages/
  hooks/
  services/api.js
```

## Disclaimer

Market data can be delayed or incomplete on free tiers. This project is for learning and portfolio demos only — not trading or investment advice.
