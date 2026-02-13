
import React from 'react';

interface GaugeChartProps {
  score: number;
}

const GaugeChart: React.FC<GaugeChartProps> = ({ score }) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (val: number) => {
    if (val >= 85) return '#fbbf24'; // Gold / Yellow 400
    if (val >= 70) return '#0ea5e9'; // Sky 500
    if (val >= 55) return '#94a3b8'; // Slate 400
    return '#ef4444'; // Red 500
  };

  return (
    <div className="flex flex-col items-center justify-center relative scale-90">
      <svg className="w-40 h-40 transform -rotate-90">
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="10"
          fill="transparent"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke={getColor(score)}
          strokeWidth="10"
          strokeDasharray={circumference}
          style={{ 
            strokeDashoffset: offset, 
            transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
            filter: `drop-shadow(0 0 8px ${getColor(score)}55)`
          }}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-0">
        <span className="text-3xl font-bold text-white tracking-tighter">{score.toFixed(0)}</span>
        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Score</span>
      </div>
    </div>
  );
};

export default GaugeChart;
