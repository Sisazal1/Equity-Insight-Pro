
import React, { useState, useMemo, useEffect } from 'react';
import { FundamentalMetrics, TechnicalAnalysisResult, NewsArticle } from './types';
import { INITIAL_METRICS } from './constants';
import { runAnalysis } from './utils/scoring';
import { calculateMAs, interpretTrend } from './utils/technical';
import Sidebar from './components/Sidebar';
import GaugeChart from './components/GaugeChart';
import RadarChart from './components/RadarChart';
import ScorecardTable from './components/ScorecardTable';
import ExecutiveSummary from './components/ExecutiveSummary';
import TechnicalChart from './components/TechnicalChart';
import TradingViewWidget from './components/TradingViewWidget';
import ProfileMatch from './components/ProfileMatch';
import SocialPulse from './components/SocialPulse';
import NewsSentiment from './components/NewsSentiment';
import { fetchTechnicalHistory, fetchNewsWithSentiment } from './services/marketDataService';
import { 
  ShieldAlert, ShieldCheck, Zap, Crosshair, Cpu, Database, 
  Clock, BarChart, Loader2, AlertCircle, Activity, UserCircle, Share2,
  Newspaper
} from 'lucide-react';

const App: React.FC = () => {
  const [metrics, setMetrics] = useState<FundamentalMetrics>(INITIAL_METRICS);
  const [timeframe, setTimeframe] = useState<'1h' | '1d' | '1wk'>('1d');
  const [technicalData, setTechnicalData] = useState<TechnicalAnalysisResult | null>(null);
  const [newsData, setNewsData] = useState<NewsArticle[]>([]);
  const [techLoading, setTechLoading] = useState(false);
  const [newsLoading, setNewsLoading] = useState(false);
  const [techError, setTechError] = useState<string | null>(null);

  const analysis = useMemo(() => runAnalysis(metrics), [metrics]);

  const loadTechnicalData = async () => {
    setTechLoading(true);
    setTechError(null);
    try {
      const history = await fetchTechnicalHistory(metrics.ticker, timeframe);
      const enrichedHistory = calculateMAs(history);
      const interpretation = interpretTrend(enrichedHistory);
      setTechnicalData({
        history: enrichedHistory,
        interpretation,
        timeframe
      });
    } catch (err: any) {
      setTechError("Structural data retrieval failed.");
    } finally {
      setTechLoading(false);
    }
  };

  const loadNewsData = async () => {
    setNewsLoading(true);
    try {
      const news = await fetchNewsWithSentiment(metrics.ticker);
      setNewsData(news);
    } catch (err) {
      console.error("News retrieval failed");
    } finally {
      setNewsLoading(false);
    }
  };

  useEffect(() => {
    loadTechnicalData();
    loadNewsData();
  }, [metrics.ticker, timeframe]);

  const handleReset = () => {
    setMetrics(INITIAL_METRICS);
    setTimeframe('1d');
  };

  const ClassificationIcon = () => {
    switch(analysis.classification) {
      case 'Top-tier Compounder': return <ShieldCheck className="text-emerald-500" size={32} strokeWidth={1.5} />;
      case 'High-quality Growth': return <Zap className="text-sky-500" size={32} strokeWidth={1.5} />;
      case 'Selective / Watchlist': return <Crosshair className="text-slate-500" size={32} strokeWidth={1.5} />;
      case 'Fundamentally Weak': return <ShieldAlert className="text-rose-500" size={32} strokeWidth={1.5} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#070b14] text-slate-200 selection:bg-amber-500/30">
      <Sidebar 
        metrics={metrics} 
        timeframe={timeframe}
        onTimeframeChange={setTimeframe}
        onChange={setMetrics} 
        onReset={handleReset} 
      />

      <main className="flex-1 overflow-y-auto p-4 lg:p-12 relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-500/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto space-y-10 relative z-10">
          <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 bg-amber-500/10 text-amber-500 text-[10px] font-black px-3 py-1 rounded border border-amber-500/20 uppercase tracking-widest">
                  <Cpu size={12} />
                  Equity Profile
                </span>
                <div className="h-px w-12 bg-white/10"></div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                    <Database size={10} />
                    Source: {metrics.dataSource || 'DEFAULT'}
                  </div>
                  {metrics.lastUpdated && (
                    <div className="flex items-center gap-1.5 text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                      <Clock size={10} />
                      Synced: {metrics.lastUpdated}
                    </div>
                  )}
                </div>
              </div>
              <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white tracking-tighter leading-none">
                {metrics.ticker} <span className="text-slate-700 font-light italic">Terminal</span>
              </h1>
            </div>
            
            <div className="glass px-10 py-6 rounded-3xl flex items-center gap-10 shadow-2xl border-white/5">
              <div className="flex items-center gap-6 border-r border-white/10 pr-10">
                <div className="relative">
                  <ClassificationIcon />
                  <div className={`absolute inset-0 blur-xl opacity-30 ${
                    analysis.classification === 'Top-tier Compounder' ? 'bg-emerald-500' : 
                    analysis.classification === 'High-quality Growth' ? 'bg-sky-500' : 'bg-slate-500'
                  }`}></div>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em] mb-1">Risk Classification</p>
                  <p className="text-lg font-bold text-white tracking-tight">{analysis.classification}</p>
                </div>
              </div>
              <GaugeChart score={analysis.overallScore} />
            </div>
          </header>

          <div className="flex items-center gap-4 py-4">
            <div className="h-px flex-1 bg-white/5"></div>
            <h2 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.5em] flex items-center gap-2">
              <BarChart size={14} /> Fundamental Core
            </h2>
            <div className="h-px flex-1 bg-white/5"></div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
            <div className="xl:col-span-2 space-y-8">
              <div className="glass p-8 rounded-3xl shadow-xl border border-white/5">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Fundamental Footprint</h3>
                  <div className="h-1.5 w-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(251,191,36,0.5)]"></div>
                </div>
                <RadarChart data={analysis.metrics} />
              </div>
              
              <ProfileMatch profiles={analysis.investorProfiles} />
            </div>

            <div className="xl:col-span-3 glass rounded-3xl shadow-xl overflow-hidden border border-white/5 h-fit">
              <div className="p-8 border-b border-white/5 bg-white/2 flex items-center justify-between">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Institutional Factor Attribution</h3>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] text-slate-600 font-mono text-xs">Model Weighting: 100.0%</span>
                </div>
              </div>
              <ScorecardTable metrics={analysis.metrics} />
            </div>
          </div>

          <div className="flex items-center gap-4 py-4">
            <div className="h-px flex-1 bg-white/5"></div>
            <h2 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.5em] flex items-center gap-2">
              <Activity size={14} /> Live Market Terminal
            </h2>
            <div className="h-px flex-1 bg-white/5"></div>
          </div>

          <TradingViewWidget ticker={metrics.ticker} />

          <div className="flex items-center gap-4 py-4">
            <div className="h-px flex-1 bg-white/5"></div>
            <h2 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.5em] flex items-center gap-2">
              <Newspaper size={14} /> AI News & Sentiment Analysis
            </h2>
            <div className="h-px flex-1 bg-white/5"></div>
          </div>

          {newsLoading ? (
            <div className="glass p-20 rounded-3xl flex flex-col items-center justify-center gap-4">
              <div className="relative">
                <Loader2 className="animate-spin text-amber-500" size={32} />
                <div className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full"></div>
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-500">Scanning Financial Narratives...</p>
            </div>
          ) : (
            <NewsSentiment news={newsData} />
          )}

          <div className="flex items-center gap-4 py-4">
            <div className="h-px flex-1 bg-white/5"></div>
            <h2 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.5em] flex items-center gap-2">
              <Share2 size={14} /> Social Sentiment & Sentiment Pulse
            </h2>
            <div className="h-px flex-1 bg-white/5"></div>
          </div>

          <SocialPulse ticker={metrics.ticker} />

          <div className="flex items-center gap-4 py-4">
            <div className="h-px flex-1 bg-white/5"></div>
            <h2 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.5em] flex items-center gap-2">
              <BarChart size={14} /> Structural Trend Analysis
            </h2>
            <div className="h-px flex-1 bg-white/5"></div>
          </div>

          {techLoading ? (
            <div className="glass p-20 rounded-3xl flex flex-col items-center justify-center gap-4">
              <div className="relative">
                <Loader2 className="animate-spin text-amber-500" size={32} />
                <div className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full"></div>
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-500">Retrieving Technical History...</p>
            </div>
          ) : techError ? (
            <div className="glass p-10 rounded-3xl flex items-center justify-center gap-4 text-rose-500 border-rose-500/20 shadow-xl shadow-rose-500/5">
              <AlertCircle size={24} />
              <p className="text-sm font-bold uppercase tracking-widest">{techError}</p>
            </div>
          ) : technicalData && (
            <TechnicalChart data={technicalData} />
          )}

          <ExecutiveSummary metrics={metrics} analysis={analysis} />

          <footer className="flex flex-col items-center gap-4 text-slate-600 text-[10px] font-bold uppercase tracking-[0.3em] pt-10 pb-16">
            <div className="h-px w-24 bg-white/5 mb-4"></div>
            <p>© {new Date().getFullYear()} Advanced Fundamental Scoring Engine</p>
            <p className="text-slate-800">Precision Equity Terminal v3.60 • AI News & Social Integration</p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
