
import React from 'react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { PricePoint, TechnicalAnalysisResult } from '../types';
import { Info, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

interface TechnicalChartProps {
  data: TechnicalAnalysisResult;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass p-4 rounded-xl border border-white/10 shadow-2xl backdrop-blur-xl">
        <p className="text-[10px] text-slate-500 font-black uppercase mb-2">{new Date(label).toLocaleDateString()}</p>
        <div className="space-y-1">
          <p className="text-xs font-mono"><span className="text-slate-500">Close:</span> <span className="text-white">${payload[0].value.toFixed(2)}</span></p>
          {payload.slice(1).map((p: any, i: number) => (
            <p key={i} className="text-[10px] font-mono" style={{ color: p.color }}>
              <span className="opacity-70">{p.name}:</span> {p.value.toFixed(2)}
            </p>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const TechnicalChart: React.FC<TechnicalChartProps> = ({ data }) => {
  // Filter history to last 100 points for better visibility on chart
  const displayHistory = data.history.slice(-120);

  return (
    <div className="space-y-8">
      <div className="glass p-8 rounded-3xl shadow-xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Price Action & Multi-MA Overlays</h3>
            <p className="text-[10px] text-slate-600 mt-1 uppercase tracking-widest">Timeframe: {data.timeframe.toUpperCase()}</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2"><div className="w-2 h-0.5 bg-cyan-400"></div><span className="text-[9px] font-bold text-slate-500 uppercase">MA20</span></div>
            <div className="flex items-center gap-2"><div className="w-2 h-0.5 bg-blue-500"></div><span className="text-[9px] font-bold text-slate-500 uppercase">MA40</span></div>
            <div className="flex items-center gap-2"><div className="w-2 h-0.5 bg-amber-500"></div><span className="text-[9px] font-bold text-slate-500 uppercase">MA100</span></div>
            <div className="flex items-center gap-2"><div className="w-2 h-0.5 bg-rose-500"></div><span className="text-[9px] font-bold text-slate-500 uppercase">MA200</span></div>
          </div>
        </div>

        <div className="w-full h-[450px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={displayHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis 
                dataKey="date" 
                tick={{ fill: '#475569', fontSize: 9 }} 
                axisLine={false}
                tickFormatter={(str) => new Date(str).toLocaleDateString([], { month: 'short', day: 'numeric' })}
              />
              <YAxis 
                domain={['auto', 'auto']} 
                orientation="right" 
                tick={{ fill: '#475569', fontSize: 9 }} 
                axisLine={false} 
                tickFormatter={(val) => `$${val.toFixed(0)}`}
              />
              <Tooltip content={<CustomTooltip />} />
              
              {/* Simplified Candlesticks using Bar */}
              <Bar dataKey="close" name="Price" radius={[2, 2, 0, 0]}>
                {displayHistory.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.close >= entry.open ? '#10b981' : '#ef4444'} 
                    fillOpacity={0.6}
                  />
                ))}
              </Bar>

              <Line type="monotone" dataKey="ma20" name="MA20" stroke="#22d3ee" strokeWidth={1.5} dot={false} strokeDasharray="5 5" />
              <Line type="monotone" dataKey="ma40" name="MA40" stroke="#3b82f6" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="ma100" name="MA100" stroke="#f59e0b" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="ma200" name="MA200" stroke="#f43f5e" strokeWidth={2.5} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <InsightCard 
          label="Short-term Trend" 
          value={data.interpretation.shortTerm} 
          icon={data.interpretation.shortTerm.includes('Bullish') ? TrendingUp : TrendingDown}
          color={data.interpretation.shortTerm.includes('Bullish') ? 'text-emerald-400' : 'text-rose-400'}
        />
        <InsightCard 
          label="Macro Structure" 
          value={data.interpretation.longTerm} 
          icon={data.interpretation.longTerm.includes('Bullish') ? TrendingUp : TrendingDown}
          color={data.interpretation.longTerm.includes('Bullish') ? 'text-sky-400' : 'text-rose-400'}
        />
        <InsightCard 
          label="Trend Health" 
          value={data.interpretation.health} 
          icon={ShieldCheckIcon}
          color="text-amber-400"
        />
        <InsightCard 
          label="Convergence / Spread" 
          value={data.interpretation.spread} 
          icon={AlertTriangle}
          color="text-slate-400"
        />
      </div>
    </div>
  );
};

const ShieldCheckIcon = (props: any) => <TrendingUp {...props} />; // Placeholder

const InsightCard = ({ label, value, icon: Icon, color }: any) => (
  <div className="glass p-5 rounded-2xl border border-white/5 shadow-lg">
    <div className="flex items-center gap-3 mb-2">
      <div className={`p-2 rounded-lg bg-slate-800/50 ${color.replace('text', 'bg').replace('400', '400/10')}`}>
        <Icon className={color} size={16} />
      </div>
      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{label}</p>
    </div>
    <p className="text-sm font-bold text-white tracking-tight">{value}</p>
  </div>
);

export default TechnicalChart;
