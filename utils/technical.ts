
import { PricePoint } from '../types';

export const calculateMAs = (history: PricePoint[]): PricePoint[] => {
  const calc = (data: number[], period: number) => {
    return data.map((_, idx, arr) => {
      if (idx < period - 1) return undefined;
      const subset = arr.slice(idx - period + 1, idx + 1);
      const sum = subset.reduce((a, b) => a + b, 0);
      return sum / period;
    });
  };

  const closes = history.map(p => p.close);
  const ma20 = calc(closes, 20);
  const ma40 = calc(closes, 40);
  const ma100 = calc(closes, 100);
  const ma200 = calc(closes, 200);

  return history.map((p, i) => ({
    ...p,
    ma20: ma20[i],
    ma40: ma40[i],
    ma100: ma100[i],
    ma200: ma200[i]
  }));
};

export const interpretTrend = (history: PricePoint[]) => {
  const latest = history[history.length - 1];
  if (!latest || !latest.ma200) return {
    shortTerm: "Insufficient Data",
    longTerm: "Insufficient Data",
    health: "Awaiting Calculation",
    spread: "N/A"
  };

  const { ma20, ma40, ma100, ma200 } = latest;
  
  if (!ma20 || !ma40 || !ma100 || !ma200) return {
    shortTerm: "Processing...",
    longTerm: "Processing...",
    health: "Incomplete History",
    spread: "N/A"
  };

  const shortBullish = ma20 > ma40;
  const longBullish = ma100 > ma200;

  const shortTerm = shortBullish ? "Bullish Structure" : "Bearish Structure";
  const longTerm = longBullish ? "Macro Bullish" : "Macro Bearish";
  
  const health = (shortBullish && longBullish) ? "Sustained & Healthy Trend" : 
                 (!shortBullish && !longBullish) ? "Confirmed Downtrend" : 
                 "Structural Divergence (Transition)";

  const prev = history[history.length - 10];
  let spread = "Consolidating";
  if (prev && prev.ma20 && prev.ma40) {
    const currentGap = Math.abs(ma20 - ma40);
    const prevGap = Math.abs(prev.ma20 - prev.ma40);
    spread = currentGap > prevGap ? "Gaining Strength (Widening)" : "Weakening / Consolidating";
  }

  return { shortTerm, longTerm, health, spread };
};
