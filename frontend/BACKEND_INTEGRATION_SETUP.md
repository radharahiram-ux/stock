# 🚀 Complete Setup & Run Guide

## Overview
Your app now has a complete backend + frontend integration with JWT authentication and API key security!

### Architecture
- **Frontend**: React + Vite (ports to backend)
- **Backend**: Node.js + Express (proxies Alpha Vantage, manages auth)
- **Authentication**: JWT tokens (secure, expires in 8h)
- **Caching**: In-memory cache for API calls (reduces rate limits)

---

## Step 1️⃣: Get Your Alpha Vantage API Key

1. Go to: https://www.alphavantage.co/
2. Click **"GET FREE API KEY"**
3. Enter your email and click the link in the confirmation email
4. Copy your API key (looks like: `ABCD123EFGH456`)
5. Keep it safe—you'll need it in the next step

**Free Tier Limits**: 5 API calls per minute (backend caching helps!)

---

## Step 2️⃣: Create Backend `.env` File

In your `backend/` folder, create a file named `.env` with:

```
PORT=4000
ALPHA_VANTAGE_KEY=YOUR_ACTUAL_API_KEY_HERE
JWT_SECRET=dev_secret_key_change_in_production
```

Replace `YOUR_ACTUAL_API_KEY_HERE` with your real key from Step 1.

---

## Step 3️⃣: Create Frontend `.env` File

In your project root (`frontend/`), create a file named `.env` with:

```
REACT_APP_BACKEND_URL=http://localhost:4000
REACT_APP_ALPHA_VANTAGE_KEY=YOUR_ACTUAL_API_KEY_HERE
```

This points the frontend to your local backend server.

---

## Step 4️⃣: Install Dependencies

Open **PowerShell** in your project folder and run:

```powershell
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

---

## Step 5️⃣: Start the Backend Server

In a new PowerShell terminal, navigate to the `backend/` folder and run:

```powershell
cd backend
npm start
```

You should see:
```
Backend server running on port 4000
```

**Keep this terminal open!** The backend must run while you use the app.

---

## Step 6️⃣: Start the Frontend

In a new PowerShell terminal (keep backend running in the first one), from project root:

```powershell
npm start
```

Your browser will automatically open to the app. If not, go to: `http://localhost:3000`

---

## Step 7️⃣: Log In & Trade!

1. **Login**: Enter any email (e.g., `test@example.com`), any password
   - Backend securely creates a JWT token for you
   - Token is saved in your browser's localStorage

2. **Dashboard**: See real-time stock quotes from Alpha Vantage (cached to save API calls)
   - Displays AAPL, GOOGL, TSLA with live prices and AI predictions
   - Caching keeps you within free-tier rate limits

3. **Portfolio**: See your holdings and overall gains/losses

4. **Buy/Sell**: Execute trades securely through the backend
   - Backend validates your balance
   - Updates persist in `backend/db.json`
   - Your JWT token is automatically sent with each request

---

## 🔍 Troubleshooting

### "Backend connection error"
- ✅ Check backend is running (you should see `Backend server running on port 4000`)
- ✅ Make sure `.env` file in backend/ has the API key
- ✅ Frontend `.env` has `REACT_APP_BACKEND_URL=http://localhost:4000`

### "API key not configured"
- ✅ Add your key to both `backend/.env` and frontend `.env`
- ✅ Format: `ALPHA_VANTAGE_KEY=ABC123DEF456` (no quotes)
- ✅ Restart backend and frontend after adding the key

### "Unable to determine current price for symbol"
- ✅ Alpha Vantage rate limit hit (5 calls/min on free tier)
- ✅ Wait a minute and try again
- ✅ Backend caching reduces this—it caches quotes for 60 seconds

### Trades not saving
- ✅ Check `backend/db.json` exists in `backend/` folder
- ✅ Backend must be running when you trade
- ✅ Check browser console (F12) for error messages

---

## 📁 File Structure

```
frontend/
├── .env                    ← You create this (frontend config)
├── .env.example            ← Template for .env
├── package.json            ← Frontend dependencies
├── src/
│   ├── App.js              ← Main React app (updated with backend calls)
│   ├── index.js
│   └── index.css
├── backend/
│   ├── .env                ← You create this (backend config)
│   ├── .env.example        ← Template for .env
│   ├── package.json        ← Backend dependencies
│   ├── index.js            ← Express server with JWT & caching
│   ├── db.json             ← Your portfolio data (auto-created)
│   └── README.md           ← Backend-specific docs
└── ...
```

---

## 🔐 Security Features

✅ **API Key Protection**: Never exposed in frontend bundle—only backend uses it
✅ **JWT Authentication**: Tokens protect portfolio/trade endpoints
✅ **Token Expiry**: JWT expires in 8 hours
✅ **CORS Enabled**: Frontend can safely talk to backend

---

## 💡 Tips

- **Development**: Keep both terminals (backend + frontend) open
- **Closing app**: Ctrl+C in each terminal to stop servers
- **Restarting**: Just restart both servers; your portfolio data persists in `db.json`
- **Production**: Use environment-specific `.env` files and real secrets

---

## 🎯 Next Steps

1. ✅ Set `ALPHA_VANTAGE_KEY` in both `.env` files
2. ✅ Run backend and frontend
3. ✅ Log in with any email
4. ✅ Trade stocks and watch the dashboard!

**Total Time to Running App**: ~5 minutes (+ API key signup if needed)

---

**Questions?** Check the `backend/README.md` for API endpoint details or review `.env.example` templates.

Happy trading! 🚀📈
