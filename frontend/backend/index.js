const express = require('express');
const axios = require('axios');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;
const ALPHA_KEY = process.env.ALPHA_VANTAGE_KEY || process.env.REACT_APP_ALPHA_VANTAGE_KEY || process.env.ALPHA_VANTAGE_KEY || '';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret';

app.use(cors());
app.use(express.json());

// Simple in-memory cache for Alpha Vantage responses
const cache = {}; // key => { data, expiresAt }
function getCached(key) {
  const c = cache[key];
  if (c && c.expiresAt > Date.now()) return c.data;
  return null;
}
function setCached(key, data, ttl = 60 * 1000) {
  cache[key] = { data, expiresAt: Date.now() + ttl };
}

const DB_PATH = path.join(__dirname, 'db.json');

async function loadDb() {
  try {
    const raw = await fs.readFile(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    const initial = { balance: 10000, portfolio: [{ symbol: 'AAPL', quantity: 10, avgPrice: 150 }], transactions: [] };
    await saveDb(initial);
    return initial;
  }
}

async function saveDb(db) {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}

app.get('/api/ping', (req, res) => {
  res.json({ ok: true, time: Date.now() });
});

// JWT authenticate middleware for protected routes
function authenticate(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Unauthorized' });
  const parts = auth.split(' ');
  if (parts.length !== 2) return res.status(401).json({ error: 'Invalid Authorization header' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token', detail: err.message });
  }
}

// Login - returns a signed JWT (demo)
app.post('/api/login', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });
  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ user: { email }, token });
});

// Get current quote via Alpha Vantage (cached)
app.get('/api/quote/:symbol', async (req, res) => {
  const symbol = req.params.symbol;
  if (!symbol) return res.status(400).json({ error: 'Symbol required' });
  try {
    if (!ALPHA_KEY) return res.status(500).json({ error: 'Alpha Vantage API key not configured on server (see backend/.env.example)' });
    const cacheKey = `quote:${symbol}`;
    const cached = getCached(cacheKey);
    if (cached) return res.json({ ok: true, data: cached });
    const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(symbol)}&apikey=${ALPHA_KEY}`;
    const resp = await axios.get(url, { timeout: 10000 });
    const data = resp.data || {};
    setCached(cacheKey, data, 60 * 1000); // cache 60s
    res.json({ ok: true, data });
  } catch (err) {
    console.error('Quote fetch error', err.message);
    res.status(500).json({ error: 'Failed to fetch quote', detail: err.message });
  }
});

// Get daily history (compact) (cached)
app.get('/api/history/:symbol', async (req, res) => {
  const symbol = req.params.symbol;
  if (!symbol) return res.status(400).json({ error: 'Symbol required' });
  try {
    if (!ALPHA_KEY) return res.status(500).json({ error: 'Alpha Vantage API key not configured on server' });
    const cacheKey = `history:${symbol}`;
    const cached = getCached(cacheKey);
    if (cached) return res.json({ ok: true, data: cached });
    const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${encodeURIComponent(symbol)}&apikey=${ALPHA_KEY}&outputsize=compact`;
    const resp = await axios.get(url, { timeout: 15000 });
    const data = resp.data || {};
    setCached(cacheKey, data, 5 * 60 * 1000); // cache 5 minutes
    res.json({ ok: true, data });
  } catch (err) {
    console.error('History fetch error', err.message);
    res.status(500).json({ error: 'Failed to fetch history', detail: err.message });
  }
});

// Get portfolio + balance (protected)
app.get('/api/portfolio', authenticate, async (req, res) => {
  const db = await loadDb();
  res.json({ ok: true, balance: db.balance, portfolio: db.portfolio, transactions: db.transactions });
});

// Perform a trade (buy/sell). Body: { symbol, quantity, side } (protected)
app.post('/api/trade', authenticate, async (req, res) => {
  const { symbol, quantity, side } = req.body;
  if (!symbol || !quantity || !side) return res.status(400).json({ error: 'symbol, quantity and side are required' });
  const qty = parseInt(quantity, 10);
  if (isNaN(qty) || qty <= 0) return res.status(400).json({ error: 'quantity must be a positive integer' });
  if (!['buy', 'sell'].includes(side)) return res.status(400).json({ error: 'side must be buy or sell' });

  try {
    const db = await loadDb();
    // Fetch current price (cached)
    if (!ALPHA_KEY) return res.status(500).json({ error: 'Alpha Vantage API key not configured on server' });
    const quoteUrl = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(symbol)}&apikey=${ALPHA_KEY}`;
    const resp = await axios.get(quoteUrl, { timeout: 10000 });
    const raw = resp.data || {};
    const priceStr = raw['Global Quote'] ? raw['Global Quote']['05. price'] : null;
    const price = priceStr ? parseFloat(priceStr) : null;
    if (!price) return res.status(500).json({ error: 'Unable to determine current price for symbol' });

    if (side === 'buy') {
      const cost = price * qty;
      if (db.balance < cost) return res.status(400).json({ error: 'Insufficient balance' });
      db.balance -= cost;
      // update or add holding
      const existing = db.portfolio.find(p => p.symbol === symbol);
      if (existing) {
        const newQty = existing.quantity + qty;
        existing.avgPrice = ((existing.avgPrice * existing.quantity) + (price * qty)) / newQty;
        existing.quantity = newQty;
      } else {
        db.portfolio.push({ symbol, quantity: qty, avgPrice: price });
      }
      db.transactions.push({ type: 'buy', symbol, quantity: qty, price, date: new Date().toISOString() });
      await saveDb(db);
      return res.json({ ok: true, balance: db.balance, portfolio: db.portfolio });
    } else {
      // sell
      const existing = db.portfolio.find(p => p.symbol === symbol);
      if (!existing || existing.quantity < qty) return res.status(400).json({ error: 'Insufficient shares to sell' });
      const revenue = price * qty;
      existing.quantity -= qty;
      if (existing.quantity === 0) {
        db.portfolio = db.portfolio.filter(p => p.symbol !== symbol);
      }
      db.balance += revenue;
      db.transactions.push({ type: 'sell', symbol, quantity: qty, price, date: new Date().toISOString() });
      await saveDb(db);
      return res.json({ ok: true, balance: db.balance, portfolio: db.portfolio });
    }
  } catch (err) {
    console.error('Trade error', err.message);
    res.status(500).json({ error: 'Trade failed', detail: err.message });
  }
});

// Simple status endpoint (protected)
app.get('/api/status', authenticate, async (req, res) => {
  const db = await loadDb();
  res.json({ ok: true, balance: db.balance, holdings: db.portfolio.length });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
  if (!ALPHA_KEY) console.warn('ALPHA_VANTAGE_KEY not set. Add it to backend/.env or environment variables. See backend/.env.example');
  if (!process.env.JWT_SECRET) console.warn('JWT_SECRET not set. Add it to backend/.env for production. See backend/.env.example');
});
