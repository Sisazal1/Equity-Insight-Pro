
import React, { useState } from 'react';
import { FundamentalMetrics } from '../types';
import { fetchFinancialData } from '../services/marketDataService';
import { 
  BarChart4, TrendingUp, DollarSign, Percent, BarChart3, 
  Settings2, RotateCw, Fingerprint, Search, Loader2, AlertCircle, Clock
} from 'lucide-react';

interface SidebarProps {
  metrics: FundamentalMetrics;
  timeframe: '1h' | '1d' | '1wk';
  onTimeframeChange: (tf: '1h' | '1d' | '1wk') => void;
  onChange: (metrics: FundamentalMetrics) => void;
  onReset: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ metrics, timeframe, onTimeframeChange, onChange, onReset }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tickerInput, setTickerInput] = useState(metrics.ticker);

  const handleFetch = async () => {
    if (!tickerInput) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchFinancialData(tickerInput);
      onChange({ ...metrics, ...data } as FundamentalMetrics);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof FundamentalMetrics, value: string | number) => {
    onChange({ ...metrics, [field]: value, dataSource: 'MANUAL' });
  };

  const InputRow = ({ label, icon: Icon, value, field, type = "number", step = "0.01" }: { label: string, icon: any, value: any, field: keyof FundamentalMetrics, type?: string, step?: string }) => (
    <div className="mb-5">
      <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2.5">
        <Icon size={12} className="text-slate-400" />
        {label}
      </label>
      <input
        type={type}
        step={step}
        value={value}
        onChange={(e) => handleChange(field, type === "number" ? parseFloat(e.target.value) : e.target.value)}
        className="w-full bg-slate-900/50 border border-white/5 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all shadow-inner"
      />
    </div>
  );

  return (
    <aside className="w-full lg:w-[22rem] glass-sidebar h-screen flex flex-col overflow-y-auto">
      <div className="p-8 border-b border-white/5">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20">
            <Fingerprint className="text-amber-500" size={24} />
          </div>
          <div>
            <h1 className="text-lg font-serif font-bold text-white leading-none">
              EquityInsight<span className="text-amber-500">Pro</span>
            </h1>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Terminal Core v3.3</p>
          </div>
        </div>
      </div>

      <div className="p-8 flex-1">
        <div className="flex items-center gap-2 mb-6 pb-2 border-b border-white/5">
          <Search size={14} className="text-slate-500" />
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.15em]">Data Acquisition</h2>
        </div>

        <div className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="ENTER TICKER..."
              value={tickerInput}
              onChange={(e) => setTickerInput(e.target.value.toUpperCase())}
              className="flex-1 bg-slate-800 border border-white/10 rounded-lg px-4 py-3 text-xs font-mono text-white focus:outline-none focus:border-amber-500 transition-all"
            />
            <button
              onClick={handleFetch}
              disabled={loading}
              className="bg-amber-500 text-slate-900 px-4 py-3 rounded-lg hover:bg-amber-400 transition-all flex items-center justify-center disabled:opacity-50 shadow-lg shadow-amber-500/20"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
            </button>
          </div>
          {error && (
            <div className="mt-3 flex items-start gap-2 p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg">
              <AlertCircle size={14} className="text-rose-500 shrink-0 mt-0.5" />
              <p className="text-[10px] text-rose-400 leading-tight font-medium">{error}</p>
            </div>
          )}
        </div>

        <div className="mb-8">
          <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2.5">
            <Clock size={12} className="text-slate-400" />
            Chart Timeframe
          </label>
          <div className="flex gap-1 p-1 bg-slate-900/50 rounded-xl border border-white/5">
            {(['1h', '1d', '1wk'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => onTimeframeChange(tf)}
                className={`flex-1 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${
                  timeframe === tf 
                    ? 'bg-white/10 text-white shadow-lg' 
                    : 'text-slate-600 hover:text-slate-400'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6 pb-2 border-b border-white/5">
          <Settings2 size={14} className="text-slate-500" />
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.15em]">Metric Overrides</h2>
        </div>
        
        <InputRow label="Revenue Growth" icon={TrendingUp} value={metrics.revenueGrowth} field="revenueGrowth" />
        <InputRow label="EPS Expansion" icon={BarChart3} value={metrics.epsGrowth} field="epsGrowth" />
        <InputRow label="Operating Margin" icon={Percent} value={metrics.operatingMargin} field="operatingMargin" />
        <InputRow label="Efficiency (ROIC)" icon={DollarSign} value={metrics.roic} field="roic" />
        <InputRow label="Valuation (EV/EBITDA)" icon={BarChart3} value={metrics.evEbitda} field="evEbitda" step="0.5" />
      </div>

      <div className="p-8 border-t border-white/5">
        <button
          onClick={() => { setTickerInput('AAPL'); onReset(); }}
          className="w-full flex items-center justify-center gap-3 bg-white/5 text-slate-300 py-3.5 rounded-xl hover:bg-white/10 hover:text-white transition-all text-xs font-bold uppercase tracking-widest border border-white/10 shadow-lg"
        >
          <RotateCw size={14} />
          Reset Calibration
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
