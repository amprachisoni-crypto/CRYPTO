import { useState, useEffect } from 'react';
import CryptoCard from './components/CryptoCard';
import { VolumeChart } from './components/VolumeChart';
import { useCrypto } from './hooks/useCrypto';
import { Zap, Plus, Trash2, BarChart3, Globe, TrendingUp, Newspaper } from 'lucide-react';

export default function App() {
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [newSymbol, setNewSymbol] = useState('');
  const [activeSymbol, setActiveSymbol] = useState('btcusdt');
  const activeData = useCrypto(activeSymbol);

  useEffect(() => { fetchWatchlist(); }, []);

  const fetchWatchlist = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/watchlist');
      const data = await res.json();
      setWatchlist(data.assets || []);
    } catch (e) { console.error("Run 'node server.js' in backend folder!"); }
  };

  const handleAddSymbol = async () => {
    if (!newSymbol) return;
    let clean = newSymbol.toLowerCase().trim().replace('coin', '');
    if (!clean.endsWith('usdt')) clean += 'usdt';

    const updated = [...watchlist, { symbol: clean, buyPrice: 0 }];
    sync(updated);
    setNewSymbol('');
  };

  const handleDelete = (sym: string) => {
    const updated = watchlist.filter(a => a.symbol !== sym);
    sync(updated);
  };

  const sync = async (assets: any[]) => {
    setWatchlist(assets);
    await fetch('http://localhost:5000/api/watchlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assets })
    });
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-slate-200 p-6 md:p-12 font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.4)]">
            <Zap size={22} className="text-white fill-white" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter uppercase italic">Crypto_Pulse</h1>
        </div>

        <div className="flex items-center gap-4 bg-slate-900/40 p-2 rounded-2xl border border-slate-800">
          <input 
            value={newSymbol}
            onChange={(e) => setNewSymbol(e.target.value)}
            placeholder="add coin (e.g. eth)"
            className="bg-transparent border-none text-[10px] font-black uppercase text-indigo-400 focus:ring-0 px-4 w-32"
          />
          <button onClick={handleAddSymbol} className="bg-indigo-600 p-2 rounded-xl hover:bg-indigo-500 transition-all">
            <Plus size={16}/>
          </button>
        </div>
      </header>

      {/* Main Content: Grid Split 3:1 */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Section: Graphs & Cards (Occupies 3 columns) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="relative group">
            <VolumeChart data={activeData.history} name={activeSymbol.toUpperCase().replace('USDT','')} />
            <div className="absolute top-6 right-6 flex items-center gap-2 bg-slate-950 p-1 rounded-lg border border-slate-800">
              <BarChart3 size={12} className="ml-2 text-slate-500" />
              <select onChange={(e) => setActiveSymbol(e.target.value)} className="bg-transparent border-none text-[8px] font-black uppercase text-indigo-400 focus:ring-0 cursor-pointer">
                <option value="btcusdt">Focus: BTC</option>
                <option value="ethusdt">Focus: ETH</option>
                <option value="solusdt">Focus: SOL</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {watchlist.map((asset) => (
              <div key={asset.symbol} className="relative group">
                <CryptoCard name={asset.symbol.toUpperCase().replace('USDT', '')} symbol={asset.symbol} />
                <button onClick={() => handleDelete(asset.symbol)} className="absolute top-4 right-4 p-2 bg-red-500/10 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white z-20">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section: Sidebar (Occupies 1 column) */}
        <aside className="space-y-6">
          {/* Market Sentiment Card */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
            <h3 className="text-[10px] font-black uppercase text-indigo-400 tracking-widest mb-6 flex items-center gap-2">
              <TrendingUp size={14} /> Market Sentiment
            </h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-[10px] font-bold mb-2">
                  <span className="text-slate-500 uppercase">Fear & Greed Index</span>
                  <span className="text-green-500">68 / Greed</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-600 to-green-500 h-full w-[68%]" />
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-800">
                <div className="flex items-center gap-3 mb-4">
                  <Globe size={14} className="text-indigo-500 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Node Status</span>
                </div>
                <p className="text-[11px] font-mono text-green-500 bg-green-500/5 p-2 rounded-lg border border-green-500/10">
                  CONNECTED: BINANCE_WSS
                </p>
              </div>
            </div>
          </div>

          {/* Live News Feed */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
            <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-6 flex items-center gap-2">
              <Newspaper size={14} /> Live Insights
            </h3>
            <div className="space-y-5">
              {[
                { time: "Just Now", text: "BTC whales move $450M to cold storage.", type: "Bullish" },
                { time: "12m ago", text: "New regulatory framework proposed for DeFi.", type: "Neutral" },
                { time: "1h ago", text: "Solana network throughput hits new ATH.", type: "Bullish" }
              ].map((news, i) => (
                <div key={i} className="group cursor-pointer border-l-2 border-slate-800 hover:border-indigo-500 pl-4 transition-all">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[8px] font-black text-slate-600 uppercase">{news.time}</span>
                    <span className={`text-[8px] font-black uppercase ${news.type === 'Bullish' ? 'text-green-500' : 'text-slate-400'}`}>{news.type}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 group-hover:text-white transition-colors leading-relaxed">
                    {news.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>

      </main>
    </div>
  );
}