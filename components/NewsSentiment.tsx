
import React from 'react';
import { NewsArticle } from '../types';
import { Newspaper, ExternalLink, MessageCircle, AlertCircle, CircleDot } from 'lucide-react';

interface NewsSentimentProps {
  news: NewsArticle[];
}

const NewsSentiment: React.FC<NewsSentimentProps> = ({ news }) => {
  const getSentimentStyles = (sentiment: string) => {
    switch (sentiment) {
      case 'Bullish': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Bearish': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'Bullish': return <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />;
      case 'Bearish': return <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" />;
      default: return <div className="w-2 h-2 rounded-full bg-slate-500" />;
    }
  };

  if (news.length === 0) {
    return (
      <div className="glass p-12 rounded-3xl flex flex-col items-center justify-center text-center gap-4 border-white/5">
        <div className="p-4 bg-slate-800/50 rounded-2xl border border-white/5">
          <AlertCircle size={32} className="text-slate-600" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">No Narrative Detected</p>
          <p className="text-xs text-slate-600">No recent institutional or financial news found for this asset.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl overflow-hidden border border-white/5 shadow-2xl bg-white/2">
      <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/2">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-lg">
            <Newspaper className="text-amber-500" size={18} />
          </div>
          <div>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">AI News & Sentiment Analysis</h3>
            <p className="text-[10px] text-slate-600 mt-1 uppercase tracking-widest">Natural Language Processing of Financial Narratives</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
          <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest">Live News Feed</span>
        </div>
      </div>

      <div className="p-10">
        <div className="relative border-l border-white/5 ml-4 pl-10 space-y-12">
          {news.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline Indicator */}
              <div className="absolute -left-[51px] top-1.5 p-1 bg-[#070b14] rounded-full z-10 transition-transform group-hover:scale-125">
                <CircleDot size={14} className="text-amber-500/40 group-hover:text-amber-500 transition-colors" />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-4">
                  <span className={`px-2.5 py-0.5 rounded-md border text-[8px] font-black uppercase tracking-widest flex items-center gap-2 ${getSentimentStyles(item.sentiment)}`}>
                    {getSentimentIcon(item.sentiment)}
                    {item.sentiment}
                  </span>
                  <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest flex items-center gap-1.5">
                    {item.source} • {item.time}
                  </span>
                </div>

                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group/link block max-w-2xl"
                >
                  <h4 className="text-lg font-serif font-bold text-slate-200 group-hover/link:text-white transition-colors leading-snug flex items-start gap-2">
                    {item.title}
                    <ExternalLink size={14} className="mt-1 opacity-0 group-hover/link:opacity-100 text-slate-500 transition-all -translate-y-1 group-hover/link:translate-y-0" />
                  </h4>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-10 py-6 bg-slate-900/40 border-t border-white/5 text-[9px] text-slate-700 font-bold uppercase tracking-[0.3em]">
        Analysis methodology: Gemini NLP Engine with Real-Time Google Search Retrieval
      </div>
    </div>
  );
};

export default NewsSentiment;
