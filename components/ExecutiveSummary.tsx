
import React, { useState, useEffect } from 'react';
import { FundamentalMetrics, AnalysisResults } from '../types';
import { generateAnalystReport } from '../services/geminiService';
import { FileText, Loader2, RefreshCw, Award, Download, ShieldCheck } from 'lucide-react';

interface ExecutiveSummaryProps {
  metrics: FundamentalMetrics;
  analysis: AnalysisResults;
}

const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ metrics, analysis }) => {
  const [report, setReport] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchReport = async () => {
    setLoading(true);
    const content = await generateAnalystReport(metrics, analysis);
    setReport(content);
    setLoading(false);
  };

  useEffect(() => {
    fetchReport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [analysis.overallScore, metrics.ticker]);

  const classificationStyles = {
    'Top-tier Compounder': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]',
    'High-quality Growth': 'bg-sky-500/10 text-sky-400 border-sky-500/20 shadow-[0_0_20px_rgba(14,165,233,0.1)]',
    'Selective / Watchlist': 'bg-slate-500/10 text-slate-400 border-slate-500/20',
    'Fundamentally Weak': 'bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_20px_rgba(244,63,94,0.1)]',
  };

  return (
    <div className="glass rounded-2xl overflow-hidden flex flex-col min-h-[600px] shadow-2xl relative">
      <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
        <ShieldCheck size={280} />
      </div>

      <div className="p-8 border-b border-white/5 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-slate-800 rounded-xl border border-white/5 shadow-inner">
            <FileText className="text-amber-500" size={22} />
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold text-white tracking-tight">Fundamental Investment Memorandum</h3>
            <div className="flex items-center gap-3 mt-1">
              <span className={`text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md border font-black transition-all ${classificationStyles[analysis.classification]}`}>
                {analysis.classification}
              </span>
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">ID: AM-CORE-{Math.floor(Math.random()*10000)}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => window.print()}
            className="group flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-xl transition-all text-[10px] font-black uppercase tracking-[0.2em] border border-white/5 shadow-lg active:scale-95"
          >
            <Download size={14} className="group-hover:-translate-y-0.5 transition-transform" />
            Archive
          </button>
          <button 
            onClick={fetchReport}
            disabled={loading}
            className="p-2.5 text-slate-500 hover:text-white hover:bg-white/5 rounded-full transition-all disabled:opacity-50"
            title="Recalculate Narrative"
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      <div className="p-10 flex-1 z-10 overflow-y-auto custom-prose">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-6">
            <div className="relative">
              <Loader2 className="animate-spin text-amber-500" size={56} strokeWidth={1} />
              <div className="absolute inset-0 bg-amber-500/10 blur-2xl rounded-full scale-150"></div>
            </div>
            <div className="text-center">
              <p className="text-sm font-black uppercase tracking-[0.4em] text-slate-400">Analyzing Structural Fundamentals</p>
              <p className="text-[11px] text-slate-600 mt-2 font-mono italic">Calibrating narrative to proprietary scoring logic...</p>
            </div>
          </div>
        ) : (
          <div className="prose prose-invert prose-slate max-w-none">
            <div className="text-slate-300 leading-relaxed font-serif text-lg border-l-2 border-amber-500/30 pl-10 space-y-8">
              {report.split('\n').map((line, i) => {
                if (line.startsWith('##')) {
                  return <h2 key={i} className="text-white text-2xl font-serif font-bold mt-10 mb-4 tracking-tight border-b border-white/5 pb-2">{line.replace('## ', '')}</h2>;
                }
                if (line.startsWith('-')) {
                  return <li key={i} className="list-none flex gap-3 text-slate-400 text-base mb-2">
                    <span className="text-amber-500/50 mt-1.5">•</span>
                    {line.replace('- ', '')}
                  </li>;
                }
                return <p key={i} className="mb-4">{line}</p>;
              })}
            </div>
          </div>
        )}
      </div>
      
      <div className="px-10 py-5 bg-slate-900/40 border-t border-white/5 flex items-center justify-between text-[9px] text-slate-600 uppercase tracking-[0.3em] font-black">
        <span>Proprietary Methodology Output • Advanced Fundamental Scoring Model</span>
        <span className="text-slate-700">Audit Trace: {new Date().toISOString()}</span>
      </div>
    </div>
  );
};

export default ExecutiveSummary;
