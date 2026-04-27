import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface VolumeChartProps {
  data: any[];
  name: string;
}

export const VolumeChart = ({ data, name }: VolumeChartProps) => {
  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute -left-10 -top-10 w-40 h-40 bg-indigo-600/10 blur-[100px] rounded-full" />

      <div className="flex justify-between items-center mb-8 relative z-10">
        <div>
          <h3 className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
            {name} Volume Flow
          </h3>
          <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">
            Real-time Transaction Spikes
          </p>
        </div>
      </div>

      {/* CRITICAL: Fixed height container so chart is visible */}
      <div className="h-56 w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="time" hide />
            <YAxis hide domain={['auto', 'auto']} />
            <Tooltip
              contentStyle={{ 
                backgroundColor: '#020617', 
                border: '1px solid #1e293b', 
                borderRadius: '12px', 
                fontSize: '10px',
                color: '#fff' 
              }}
              cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
            />
            <Bar dataKey="volume" radius={[4, 4, 0, 0]}>
              {data.map((_, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  // Highlights the most recent bar in bright indigo
                  fill={index === data.length - 1 ? '#6366f1' : '#1e293b'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};