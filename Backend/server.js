const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// 1. Database Connection
// Replace with your MongoDB Atlas URI for deployment later
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cryptopulse';

mongoose.connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// 2. Updated Schema for Portfolio tracking
const WatchlistSchema = new mongoose.Schema({
  // We now store objects with the symbol name and the user's entry price
  assets: [{
    symbol: { type: String, required: true },
    buyPrice: { type: Number, default: 0 }
  }],
  lastUpdated: { type: Date, default: Date.now }
});

const Watchlist = mongoose.model('Watchlist', WatchlistSchema);

// 3. API Routes

// GET: Fetch the portfolio/watchlist
app.get('/api/watchlist', async (req, res) => {
  try {
    let list = await Watchlist.findOne();
    if (!list) {
      // Default state for new users
      list = await Watchlist.create({
        assets: [
          { symbol: 'btcusdt', buyPrice: 65000 },
          { symbol: 'ethusdt', buyPrice: 3500 }
        ]
      });
    }
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch watchlist" });
  }
});

// POST: Sync the entire watchlist and buy prices
app.post('/api/watchlist', async (req, res) => {
  try {
    const { assets } = req.body; // Expecting an array of {symbol, buyPrice}
    let list = await Watchlist.findOne();
    
    if (list) {
      list.assets = assets;
      list.lastUpdated = Date.now();
      await list.save();
    } else {
      list = await Watchlist.create({ assets });
    }
    res.json(list);
  } catch (err) {
    res.status(400).json({ error: "Failed to update watchlist" });
  }
});

// PATCH: Update a specific buyPrice for one asset
app.patch('/api/watchlist/price', async (req, res) => {
  try {
    const { symbol, buyPrice } = req.body;
    const list = await Watchlist.findOne();
    if (list) {
      const asset = list.assets.find(a => a.symbol === symbol);
      if (asset) {
        asset.buyPrice = buyPrice;
        await list.save();
        return res.json(list);
      }
    }
    res.status(404).json({ error: "Asset not found" });
  } catch (err) {
    res.status(400).json({ error: "Price update failed" });
  }
});

// 4. Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server pulsing on port ${PORT}`);
});