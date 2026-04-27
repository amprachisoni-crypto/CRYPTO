import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from 'recharts';
import { useCrypto } from '../hooks/useCrypto';

interface Props { name: string; symbol: string; }

const CryptoCard = ({ name, symbol }: Props) => {
  const data = useCrypto(symbol);
  const isPositive = data.change >= 0;

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm hover:border-indigo-500/50 transition-all group relative overflow-hidden">
      <div className="flex justify-between items-start mb-2 relative z-10">
        <div>
          <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{name}</h3>
          <p className="text-2xl font-mono font-bold text-white tracking-tighter">
            ${data.price > 0 ? data.price.toLocaleString(undefined, { minimumFractionDigits: 2 }) : "---"}
          </p>
        </div>
        <div className={`px-2 py-1 rounded-lg text-[10px] font-black ${isPositive ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
          {isPositive ? '▲' : '▼'} {Math.abs(data.change)}%
        </div>
      </div>

      {/* FIX: Parent div MUST have height for the graph to render */}
      <div className="h-24 w-full mt-4 relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.history}>
            <YAxis hide domain={['auto', 'auto']} />
            <Tooltip 
              contentStyle={{ display: 'none' }} 
              cursor={{ stroke: '#6366f1', strokeWidth: 1, strokeDasharray: '3 3' }} 
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke={isPositive ? '#22c55e' : '#ef4444'} 
              strokeWidth={2} 
              dot={false} 
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CryptoCard;