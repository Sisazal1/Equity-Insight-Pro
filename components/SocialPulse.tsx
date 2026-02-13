
import React from 'react';
import { MessageSquare, Share2, ExternalLink, AlertCircle, TrendingUp, Users } from 'lucide-react';

interface SocialPulseProps {
  ticker: string;
}

const SocialPulse: React.FC<SocialPulseProps> = ({ ticker }) => {
  const twitterSearchUrl = `https://twitter.com/search?q=%24${ticker}&src=typed_query&f=live`;
  const stocktwitsUrl = `https://stocktwits.com/symbol/${ticker}`;

  return (
    <div className="glass rounded-3xl overflow-hidden border border-white/5 shadow-2xl bg-white/2">
      <div className="p-8 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-sky-500/10 rounded-lg">
            <Share2 className="text-sky-400" size={18} />
          </div>
          <div>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Social Pulse & Community</h3>
            <p className="text-[10px] text-slate-600 mt-1 uppercase tracking-widest">Real-Time Market Sentiment Monitoring</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Live Feed Active</span>
        </div>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* X (Twitter) Portal */}
        <a 
          href={twitterSearchUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative flex flex-col p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-sky-500/30 transition-all hover:shadow-[0_0_30px_rgba(14,165,233,0.05)]"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-black rounded-xl border border-white/10 group-hover:border-sky-500/50 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </div>
              <h4 className="text-sm font-bold text-white tracking-tight">X (Twitter) Feed</h4>
            </div>
            <ExternalLink size={14} className="text-slate-600 group-hover:text-sky-400 transition-colors" />
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-4">
            Monitor real-time conversations, breaking news, and institutional chatter specifically for <span className="text-white font-mono">${ticker}</span>.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-black text-sky-400 uppercase tracking-widest mt-auto">
            Launch Sentiment Terminal
          </div>
        </a>

        {/* Stocktwits Portal */}
        <a 
          href={stocktwitsUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative flex flex-col p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-emerald-500/30 transition-all hover:shadow-[0_0_30px_rgba(16,185,129,0.05)]"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-[#4051b5] rounded-xl border border-white/10 group-hover:border-emerald-500/50 transition-colors">
                <TrendingUp size={20} className="text-white" />
              </div>
              <h4 className="text-sm font-bold text-white tracking-tight">Stocktwits Stream</h4>
            </div>
            <ExternalLink size={14} className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-4">
            Access the largest social network for investors. Track retail momentum, message volume spikes, and specialized board activity.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-black text-emerald-400 uppercase tracking-widest mt-auto">
            Check Retail Momentum
          </div>
        </a>
      </div>

      <div className="px-8 py-6 bg-slate-900/60 border-t border-white/5">
        <div className="flex items-start gap-3 p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl">
          <AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
          <p className="text-[10px] text-amber-500/80 leading-relaxed font-medium">
            <span className="font-black uppercase tracking-widest">Psychological Risk Factor:</span> Social sentiment is highly speculative and subject to manipulation. These feeds should be utilized as secondary indicators for market momentum and volatility tracking, not as a primary source of fundamental truth.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SocialPulse;
