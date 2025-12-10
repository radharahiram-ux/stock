import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { LockClosedIcon, TrendingUpIcon, ExclamationTriangleIcon, ShoppingCartIcon, HomeIcon, ChartBarIcon, LogoutIcon, SparklesIcon, CurrencyDollarIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/solid';
import * as tf from '@tensorflow/tfjs';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// Enhanced Login Component
function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${BACKEND_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (response.ok && data.token) {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userEmail', email);
        setUser({ email });
        navigate('/dashboard');
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Failed to connect to backend. Make sure server is running on ' + BACKEND_URL);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative w-full max-w-md z-10">
        {/* Main Card */}
        <div className="rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20 hover:border-white/40 transition-all duration-300">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full mix-blend-multiply filter blur-2xl opacity-20"></div>
            </div>
            <div className="relative flex justify-center mb-4">
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-md border border-white/30">
                <SparklesIcon className="h-8 w-8 text-white animate-pulse-scale" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-white drop-shadow-lg">StockTrader</h2>
            <p className="text-white/90 text-sm mt-2 font-medium">🚀 AI-Powered Stock Trading</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 bg-gradient-to-b from-transparent to-slate-900/50">
            {/* Email Input */}
            <div className="mb-6 group">
              <label className="block text-white/80 text-sm font-bold mb-3 group-hover:text-white transition-colors">📧 Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-5 py-3 rounded-xl bg-white/10 border-2 text-white placeholder-white/50 focus:outline-none transition-all duration-300 backdrop-blur-sm font-medium ${
                    focusedField === 'email' 
                      ? 'border-cyan-400 shadow-lg shadow-cyan-500/50 bg-white/15' 
                      : 'border-white/20 hover:border-white/30'
                  }`}
                  required
                />
                {focusedField === 'email' && (
                  <div className="absolute right-3 top-3 text-cyan-400">
                    <div className="animate-spin">✨</div>
                  </div>
                )}
              </div>
            </div>

            {/* Password Input */}
            <div className="mb-8 group">
              <label className="block text-white/80 text-sm font-bold mb-3 group-hover:text-white transition-colors">🔐 Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-5 py-3 rounded-xl bg-white/10 border-2 text-white placeholder-white/50 focus:outline-none transition-all duration-300 backdrop-blur-sm font-medium ${
                    focusedField === 'password' 
                      ? 'border-purple-400 shadow-lg shadow-purple-500/50 bg-white/15' 
                      : 'border-white/20 hover:border-white/30'
                  }`}
                  required
                />
                {focusedField === 'password' && (
                  <div className="absolute right-3 top-3 text-purple-400">
                    <div className="animate-spin">🔒</div>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-30 transition-opacity"></div>
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  <span>Logging in...</span>
                </>
              ) : (
                <>
                  <LockClosedIcon className="h-5 w-5" />
                  <span>Enter Trading Platform</span>
                </>
              )}
            </button>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg">
                <p className="text-center text-red-300 text-xs font-medium">{error}</p>
              </div>
            )}

            {/* Info Text */}
            <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
              <p className="text-center text-white/70 text-xs font-medium">
                ✨ Demo Mode Active • Any email works
              </p>
              <p className="text-center text-white/50 text-xs mt-2">
                Starting Balance: $10,000 | Portfolio: 10 AAPL @ $150
              </p>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center space-y-2">
          <div className="flex justify-center space-x-2 text-white/60 text-sm">
            <span>🔐</span>
            <p>Secure & Private Trading</p>
            <span>🚀</span>
          </div>
          <p className="text-white/40 text-xs">Powered by AI • Real-time Data • Professional Charts</p>
        </div>
      </div>
    </div>
  );
}

// Enhanced Navbar
function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    setUser(null);
    navigate('/');
  };

  const navItems = [
    { icon: HomeIcon, label: 'Dashboard', href: '/dashboard' },
    { icon: ChartBarIcon, label: 'Portfolio', href: '/portfolio' },
    { icon: ShoppingCartIcon, label: 'Buy/Sell', href: '/buy-sell' },
  ];

  return (
    <nav className="glass-dark border-b border-slate-700">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <SparklesIcon className="h-6 w-6 text-blue-500" />
            <h1 className="text-xl font-bold gradient-text">StockTrader</h1>
          </div>

          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-1 px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700 rounded-lg transition-all duration-200"
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <button
            onClick={logout}
            className="flex items-center space-x-2 px-4 py-2 text-slate-300 hover:text-red-400 hover:bg-red-950/20 rounded-lg transition-all duration-200"
          >
            <LogoutIcon className="h-5 w-5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

// Enhanced Dashboard Component
function Dashboard({ user, stocks, model }) {
  const [predictions, setPredictions] = useState({});
  const [chartData, setChartData] = useState({});

  useEffect(() => {
    setChartData({
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Portfolio Value',
        data: [10000, 10500, 10200, 10800, 11200, 11500],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: 'rgb(34, 197, 94)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
      }],
    });
  }, []);

  useEffect(() => {
    if (!model) return;
    const predictPrices = async () => {
      const preds = {};
      for (const symbol of Object.keys(stocks)) {
        const currentPrice = stocks[symbol].price || 0;
        if (!currentPrice) {
          preds[symbol] = 0;
          continue;
        }
        try {
          const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';
          const histResponse = await fetch(`${BACKEND_URL}/api/history/${symbol}`);
          const histData = await histResponse.json();
          const timeSeries = histData.data['Time Series (Daily)'] || {};
          const prices = Object.values(timeSeries).slice(0, 30).map(d => parseFloat(d['4. close'])).filter(p => !isNaN(p));
          if (prices.length === 0) {
            preds[symbol] = currentPrice * 1.05;
            continue;
          }
          const input = tf.tensor2d([prices.slice(0, 1)], [1, 1]);
          const pred = model.predict(input);
          const predictedPrice = pred.dataSync()[0] * (currentPrice / (prices[0] || currentPrice));
          preds[symbol] = predictedPrice;
          input.dispose();
          pred.dispose();
        } catch (err) {
          console.error(`Prediction failed for ${symbol}:`, err);
          preds[symbol] = currentPrice * 1.05;
        }
      }
      setPredictions(preds);
    };
    predictPrices();
  }, [stocks, model]);

  const getPredictionColor = (current, predicted) => predicted > current ? 'text-emerald-400' : 'text-red-400';
  const getTrendEmoji = (current, predicted) => predicted > current ? '📈' : '📉';
  const getTrendSymbol = (current, predicted) => predicted > current ? '▲' : '▼';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 py-8 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8 animate-slide-in-left">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
              <TrendingUpIcon className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Market Dashboard
            </h1>
          </div>
          <p className="text-slate-400 font-medium">🤖 Real-time stock analysis with AI predictions</p>
        </div>

        {/* Stock Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {Object.entries(stocks).map(([symbol, data], idx) => {
            const current = parseFloat(data['05. price']) || 0;
            const predicted = predictions[symbol] || current;
            const isUp = predicted > current;
            
            return (
              <div
                key={symbol}
                className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Card glow effect */}
                <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10 ${
                  isUp ? 'bg-gradient-to-br from-emerald-500 to-cyan-500' : 'bg-gradient-to-br from-red-500 to-orange-500'
                }`}></div>

                {/* Content */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      {symbol}
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">📊 Stock Quote</p>
                  </div>
                  <div className={`p-3 rounded-full backdrop-blur-md border border-white/20 ${
                    isUp ? 'bg-emerald-500/20' : 'bg-red-500/20'
                  }`}>
                    <SparklesIcon className={`h-6 w-6 ${isUp ? 'text-emerald-400 animate-pulse-scale' : 'text-red-400 animate-pulse-scale'}`} />
                  </div>
                </div>

                {/* Price Display */}
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-slate-400 text-xs font-semibold uppercase mb-1">Current Price</p>
                    <p className="text-3xl font-bold text-white">${current.toFixed(2)}</p>
                  </div>

                  {/* Gradient separator */}
                  <div className="h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"></div>

                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-slate-400 text-xs font-semibold uppercase mb-1">AI Prediction</p>
                        <p className={`text-2xl font-bold flex items-center space-x-2 ${getPredictionColor(current, predicted)}`}>
                          <span>${predicted.toFixed(2)}</span>
                          <span className="text-xl">{getTrendSymbol(current, predicted)}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Trend Badge */}
                  <div className={`rounded-lg p-3 flex items-center space-x-3 border ${
                    isUp 
                      ? 'bg-emerald-500/10 border-emerald-500/30' 
                      : 'bg-red-500/10 border-red-500/30'
                  }`}>
                    <div className={`w-3 h-3 rounded-full animate-pulse ${isUp ? 'bg-emerald-400' : 'bg-red-400'}`}></div>
                    <span className={`text-sm font-semibold ${isUp ? 'text-emerald-300' : 'text-red-300'}`}>
                      {isUp ? '▲ Bullish Trend' : '▼ Bearish Trend'}
                    </span>
                    <span className={`text-sm font-bold ml-auto ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
                      {Math.abs(((predicted - current) / current * 100).toFixed(1))}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Chart Section */}
        <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 border border-white/20 animate-fade-in">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Portfolio Performance</h2>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <Line
              data={chartData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    labels: { color: 'rgb(148, 163, 184)', font: { size: 13, weight: 'bold' } },
                  },
                  tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'rgb(34, 197, 94)',
                    bodyColor: 'white',
                    borderColor: 'rgb(34, 197, 94)',
                    borderWidth: 2,
                  },
                },
                scales: {
                  y: {
                    ticks: { color: 'rgb(148, 163, 184)', font: { size: 11 } },
                    grid: { color: 'rgba(148, 163, 184, 0.1)' },
                    beginAtZero: false,
                  },
                  x: {
                    ticks: { color: 'rgb(148, 163, 184)', font: { size: 11 } },
                    grid: { color: 'rgba(148, 163, 184, 0.05)' },
                  },
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Portfolio Component
function Portfolio({ user, portfolio, balance, model }) {
  const [predictions, setPredictions] = useState({});

  useEffect(() => {
    if (!model || portfolio.length === 0) return;
    const predictPortfolio = async () => {
      const preds = {};
      for (const stock of portfolio) {
        try {
          const input = tf.tensor2d([[stock.avgPrice]], [1, 1]);
          const pred = model.predict(input);
          preds[stock.stockSymbol] = pred.dataSync()[0];
          input.dispose();
          pred.dispose();
        } catch (err) {
          console.error(`Prediction failed for ${stock.stockSymbol}:`, err);
          preds[stock.stockSymbol] = stock.avgPrice * 1.05;
        }
      }
      setPredictions(preds);
    };
    predictPortfolio();
  }, [portfolio, model]);

  const totalValue = portfolio.reduce((sum, stock) => sum + (stock.quantity * stock.avgPrice), 0);
  const totalGain = totalValue - balance;
  const gainPercentage = ((totalGain / balance) * 100).toFixed(2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 animate-slide-in-left">Your Portfolio</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-dark card-shadow rounded-xl p-6 border border-slate-700 animate-fade-in">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-400 text-sm mb-2">Available Balance</p>
                <h3 className="text-3xl font-bold text-white">${balance.toFixed(2)}</h3>
              </div>
              <CurrencyDollarIcon className="h-8 w-8 text-blue-500" />
            </div>
          </div>

          <div className="glass-dark card-shadow rounded-xl p-6 border border-slate-700 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-400 text-sm mb-2">Portfolio Value</p>
                <h3 className="text-3xl font-bold text-blue-400">${totalValue.toFixed(2)}</h3>
              </div>
              <ChartBarIcon className="h-8 w-8 text-purple-500" />
            </div>
          </div>

          <div className="glass-dark card-shadow rounded-xl p-6 border border-slate-700 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-400 text-sm mb-2">Total Gain/Loss</p>
                <h3 className={`text-3xl font-bold ${totalGain >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {totalGain >= 0 ? '+' : ''}{totalGain.toFixed(2)} ({gainPercentage}%)
                </h3>
              </div>
              <span className="text-4xl">{totalGain >= 0 ? '📈' : '📉'}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolio.length > 0 ? (
            portfolio.map((stock, idx) => (
              <div
                key={idx}
                className="glass-dark card-hover card-shadow rounded-xl p-6 border border-slate-700 animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold gradient-text">{stock.stockSymbol}</h3>
                    <p className="text-slate-400 text-sm">Holdings</p>
                  </div>
                  <SparklesIcon className="h-6 w-6 text-blue-400" />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Quantity</span>
                    <span className="text-white font-semibold">{stock.quantity} shares</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">Avg Price</span>
                    <span className="text-white font-semibold">${stock.avgPrice.toFixed(2)}</span>
                  </div>

                  <div className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">AI Prediction</span>
                    <span className="text-blue-400 font-semibold">${predictions[stock.stockSymbol]?.toFixed(2) || 'Loading...'}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Value</span>
                    <span className="text-green-400 font-bold">${(stock.quantity * stock.avgPrice).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 glass-dark rounded-xl p-12 border border-slate-700 text-center">
              <ShoppingCartIcon className="h-16 w-16 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">No stocks in portfolio</p>
              <p className="text-slate-500 text-sm">Go to Buy/Sell to add stocks</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Enhanced BuySell Component
function BuySell({ user, portfolio, setPortfolio, balance, setBalance }) {
  const [symbol, setSymbol] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [type, setType] = useState('buy');
  const [focusedField, setFocusedField] = useState(null);
  const [loading, setLoading] = useState(false);
  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symbol.trim() || !quantity || parseInt(quantity) <= 0) {
      alert('Please enter valid symbol and quantity');
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${BACKEND_URL}/api/trade`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          symbol: symbol.toUpperCase(),
          quantity: parseInt(quantity),
          side: type
        })
      });
      const data = await response.json();
      if (response.ok) {
        setBalance(data.balance);
        setPortfolio(data.portfolio?.map(p => ({
          stockSymbol: p.symbol,
          quantity: p.quantity,
          avgPrice: p.avgPrice
        })) || []);
        alert(`✅ ${type === 'buy' ? 'Bought' : 'Sold'} ${quantity} shares of ${symbol.toUpperCase()} successfully!`);
        setSymbol('');
        setQuantity('1');
      } else {
        alert('❌ ' + (data.error || 'Trade failed'));
      }
    } catch (err) {
      alert('❌ Failed to execute trade: ' + err.message);
    }
    setLoading(false);
  };

  const totalCost = 150 * (parseInt(quantity) || 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <div className="container mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold text-white mb-8 flex items-center space-x-3 animate-slide-in-left">
          <ShoppingCartIcon className="h-10 w-10 text-blue-500" />
          <span>Trade Stocks</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="glass-dark card-shadow rounded-xl p-6 border border-slate-700">
            <div className="flex items-center space-x-2 mb-2">
              <CurrencyDollarIcon className="h-5 w-5 text-blue-500" />
              <p className="text-slate-400">Current Balance</p>
            </div>
            <h3 className="text-3xl font-bold text-white">${balance.toFixed(2)}</h3>
          </div>

          <div className="glass-dark card-shadow rounded-xl p-6 border border-slate-700">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUpIcon className="h-5 w-5 text-blue-500" />
              <p className="text-slate-400">Mock Price</p>
            </div>
            <h3 className="text-3xl font-bold text-white">$150.00</h3>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass-dark card-shadow rounded-xl p-8 border border-slate-700 animate-fade-in">
          <div className="mb-6">
            <label className="block text-slate-300 text-sm font-semibold mb-3">Transaction Type</label>
            <div className="flex space-x-4">
              {['buy', 'sell'].map((txType) => (
                <button
                  key={txType}
                  type="button"
                  onClick={() => setType(txType)}
                  className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                    type === txType
                      ? 'gradient-button text-white'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  {txType === 'buy' ? <PlusIcon className="h-5 w-5" /> : <MinusIcon className="h-5 w-5" />}
                  <span className="capitalize">{txType}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-slate-300 text-sm font-semibold mb-3">Stock Symbol</label>
            <input
              type="text"
              placeholder="e.g., AAPL, GOOGL, TSLA"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              onFocus={() => setFocusedField('symbol')}
              onBlur={() => setFocusedField(null)}
              className={`w-full px-4 py-3 rounded-lg bg-slate-700 border-2 text-white placeholder-slate-400 focus:outline-none transition-all duration-300 uppercase tracking-wider ${
                focusedField === 'symbol' ? 'border-blue-500 shadow-lg shadow-blue-500/50' : 'border-slate-600'
              }`}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-slate-300 text-sm font-semibold mb-3">Quantity</label>
            <input
              type="number"
              placeholder="Number of shares"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              onFocus={() => setFocusedField('quantity')}
              onBlur={() => setFocusedField(null)}
              className={`w-full px-4 py-3 rounded-lg bg-slate-700 border-2 text-white placeholder-slate-400 focus:outline-none transition-all duration-300 ${
                focusedField === 'quantity' ? 'border-blue-500 shadow-lg shadow-blue-500/50' : 'border-slate-600'
              }`}
              min="1"
              required
            />
          </div>

          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg p-4 mb-6 border border-blue-500/30">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Total Cost</span>
              <span className="text-2xl font-bold gradient-text">${totalCost.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full gradient-button text-white font-bold py-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 text-lg disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>Processing...</span>
              </>
            ) : type === 'buy' ? (
              <>
                <PlusIcon className="h-6 w-6" />
                <span>Buy Stock</span>
              </>
            ) : (
              <>
                <MinusIcon className="h-6 w-6" />
                <span>Sell Stock</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  const [user, setUser] = useState(() => {
    const savedEmail = localStorage.getItem('userEmail');
    return savedEmail ? { email: savedEmail } : null;
  });
  const [stocks, setStocks] = useState({});
  const [model, setModel] = useState(null);
  const [portfolio, setPortfolio] = useState([]);
  const [balance, setBalance] = useState(10000);
  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';

  useEffect(() => {
    const loadModel = async () => {
      try {
        const loadedModel = await tf.loadLayersModel('/tfjs_model/model.json');
        setModel(loadedModel);
      } catch (err) {
        console.error('Model loading failed (using mock):', err);
        setModel(true);
      }
    };
    loadModel();
  }, []);

  useEffect(() => {
    if (!user) return;
    const fetchPortfolio = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(`${BACKEND_URL}/api/portfolio`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setBalance(data.balance || 10000);
          setPortfolio(data.portfolio?.map(p => ({
            stockSymbol: p.symbol,
            quantity: p.quantity,
            avgPrice: p.avgPrice
          })) || []);
        } else {
          console.error('Failed to fetch portfolio');
        }
      } catch (err) {
        console.error('Portfolio fetch error:', err);
      }
    };
    fetchPortfolio();
  }, [user]);

  useEffect(() => {
    const fetchStocks = async () => {
      const symbols = ['AAPL', 'GOOGL', 'TSLA'];
      const data = {};
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';
      for (const sym of symbols) {
        try {
          const response = await fetch(`${BACKEND_URL}/api/quote/${sym}`);
          const result = await response.json();
          const price = result.data['Global Quote']?.['05. price'] ? parseFloat(result.data['Global Quote']['05. price']) : Math.random() * 300 + 50;
          data[sym] = { price };
        } catch (err) {
          console.error(`Failed to fetch ${sym}:`, err);
          data[sym] = { price: Math.random() * 300 + 50 };
        }
      }
      setStocks(data);
    };
    fetchStocks();
    const interval = setInterval(fetchStocks, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-slate-900">
        {user && <Navbar user={user} setUser={setUser} />}
        <Routes>
          <Route path="/" element={<Login setUser={setUser} />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} stocks={stocks} model={model} /> : <Login setUser={setUser} />} />
          <Route path="/portfolio" element={user ? <Portfolio user={user} portfolio={portfolio} balance={balance} model={model} /> : <Login setUser={setUser} />} />
          <Route path="/buy-sell" element={user ? <BuySell user={user} portfolio={portfolio} setPortfolio={setPortfolio} balance={balance} setBalance={setBalance} /> : <Login setUser={setUser} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
