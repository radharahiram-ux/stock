# StockTrader Backend (Demo)

This is a lightweight backend for the StockTrader React demo. It provides simple endpoints for quotes, history, demo authentication, and a file-based portfolio store.

> This is intended as a development/demo server. Do NOT use the demo login or the simple JSON store in production.

## Features

- Demo login (any email/password returns a demo token)
- Proxy to Alpha Vantage for quotes and historical data
- Simple `db.json` file used as storage for `balance`, `portfolio`, and `transactions`
- Endpoints: `/api/login`, `/api/quote/:symbol`, `/api/history/:symbol`, `/api/portfolio`, `/api/trade`

## Setup

1. Open a terminal and go to the backend folder:

```powershell
cd c:\Users\Kavya\OneDrive\Desktop\frontend\backend
```

2. Copy `.env.example` to `.env` and add your Alpha Vantage key:

```powershell
Copy-Item .env.example .env
# Edit .env and replace the key
notepad .env
```

Set the key inside `.env`:
```
ALPHA_VANTAGE_KEY=YOUR_KEY_HERE
```

3. Install dependencies and start the server:

```powershell
npm install
npm start
```

- Server default port: `4000` (see `PORT` in `.env` to change)

## Endpoints

- `GET /api/ping` — basic health check
- `POST /api/login` — body `{ email }` → returns `{ user, token }` (demo)
- `GET /api/quote/:symbol` — returns Alpha Vantage `GLOBAL_QUOTE` raw payload
- `GET /api/history/:symbol` — returns Alpha Vantage `TIME_SERIES_DAILY` raw payload
- `GET /api/portfolio` — returns local portfolio & balance
- `POST /api/trade` — body `{ symbol, quantity, side }` where `side` is `buy` or `sell`.

## Connecting from frontend

In the React app, change any direct Alpha Vantage fetches to instead call the backend. Example:

```js
// Example: fetch current quote for AAPL
const resp = await fetch('http://localhost:4000/api/quote/AAPL');
const json = await resp.json();
```

This keeps your API key on the server rather than in the client bundle.

## Notes

- Alpha Vantage free tier is rate-limited (5 calls/min). The backend does not implement caching or rate limiting — consider adding a cache for production.
- The demo `db.json` file is simple and file-based. For a real app, use a proper database.

---

If you want, I can:

- Add basic server-side caching for Alpha Vantage responses
- Add simple JWT auth instead of the demo token
- Add a small admin UI to view the `db.json`

Tell me which enhancements you want next.
