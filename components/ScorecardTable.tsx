
import React from 'react';
import { MetricScore } from '../types';
import { Info } from 'lucide-react';
import { SCORING_CONFIG } from '../constants';

interface ScorecardTableProps {
  metrics: MetricScore[];
}

const ScorecardTable: React.FC<ScorecardTableProps> = ({ metrics }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5 bg-white/2">
            <th className="px-5 py-4 font-bold text-slate-400 uppercase tracking-widest">Fundamental Factor</th>
            <th className="px-5 py-4 font-bold text-slate-400 uppercase tracking-widest text-right">Value</th>
            <th className="px-5 py-4 font-bold text-slate-400 uppercase tracking-widest text-right">Factor Score</th>
            <th className="px-5 py-4 font-bold text-slate-400 uppercase tracking-widest text-right">Contribution</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {metrics.map((m) => {
            const configKey = m.name.toUpperCase().replace(/\s|\//g, '_') as keyof typeof SCORING_CONFIG;
            const description = SCORING_CONFIG[configKey]?.desc || "";
            
            return (
              <tr key={m.name} className="group hover:bg-white/5 transition-all duration-300">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-200">{m.name}</span>
                    <div className="relative group/tooltip">
                      <Info size={12} className="text-slate-600 cursor-help group-hover/tooltip:text-slate-400 transition-colors" />
                      <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-[10px] text-slate-300 rounded shadow-xl border border-white/10 opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all z-50 backdrop-blur-md">
                        {description}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-right font-mono text-slate-400">
                  {m.unit === '%' ? (m.rawValue * 100).toFixed(1) + '%' : m.rawValue.toFixed(1) + m.unit}
                </td>
                <td className="px-5 py-4 text-right">
                  <span className={`font-mono font-bold ${
                    m.score >= 80 ? 'text-emerald-400' : 
                    m.score >= 50 ? 'text-sky-400' : 
                    'text-rose-400'
                  }`}>
                    {m.score.toFixed(1)}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <span className="font-mono font-bold text-white">
                    {m.contribution.toFixed(1)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="bg-slate-900/50">
            <td colSpan={3} className="px-5 py-4 font-bold text-slate-400 uppercase tracking-widest">Aggregate Fundamental Score</td>
            <td className="px-5 py-4 text-right">
              <span className="text-xl font-mono font-bold text-white border-b-2 border-amber-500/50">
                {metrics.reduce((acc, curr) => acc + curr.contribution, 0).toFixed(1)}
              </span>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default ScorecardTable;
