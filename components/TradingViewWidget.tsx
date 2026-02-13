
import React, { useEffect, useRef } from 'react';

interface TradingViewWidgetProps {
  ticker: string;
}

const TradingViewWidget: React.FC<TradingViewWidgetProps> = ({ ticker }) => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Clear previous widget
    if (container.current) {
      container.current.innerHTML = '';
    }

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.type = "text/javascript";
    script.async = true;
    script.onload = () => {
      if (typeof (window as any).TradingView !== 'undefined' && container.current) {
        new (window as any).TradingView.widget({
          "width": "100%",
          "height": 600,
          "symbol": ticker.includes(':') ? ticker : `NASDAQ:${ticker}`,
          "interval": "D",
          "timezone": "Etc/UTC",
          "theme": "dark",
          "style": "1",
          "locale": "en",
          "toolbar_bg": "#0f172a",
          "enable_publishing": false,
          "hide_side_toolbar": false,
          "allow_symbol_change": true,
          "container_id": "tradingview_advanced_chart",
          "backgroundColor": "rgba(10, 15, 28, 1)",
          "gridColor": "rgba(255, 255, 255, 0.05)",
          "withdateranges": true,
          "hide_volume": false,
          "details": true,
          "hotlist": true,
          "calendar": true,
          "show_popup_button": true,
          "popup_width": "1000",
          "popup_height": "650"
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup script if necessary, though tv.js usually handles itself
    };
  }, [ticker]);

  return (
    <div className="glass rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500/50 via-transparent to-amber-500/50 opacity-30"></div>
      <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/2">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Live Market View <span className="text-slate-600 font-mono">(TradingView Real-Time)</span></h3>
        </div>
        <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest bg-slate-800/50 px-2 py-1 rounded border border-white/5">
          Advanced Terminal Interface
        </div>
      </div>
      <div id="tradingview_advanced_chart" ref={container} className="w-full" />
    </div>
  );
};

export default TradingViewWidget;
