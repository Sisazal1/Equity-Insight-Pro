
import React from 'react';
import { InvestorProfile } from '../types';
import { Target } from 'lucide-react';

interface ProfileMatchProps {
  profiles: InvestorProfile[];
}

const ProfileMatch: React.FC<ProfileMatchProps> = ({ profiles }) => {
  return (
    <div className="glass p-8 rounded-3xl shadow-xl border border-white/5 bg-white/2 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-[0.05] pointer-events-none">
        <Target size={120} />
      </div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-amber-500/10 rounded-lg">
          <Target className="text-amber-500" size={18} />
        </div>
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Strategic Investor Profile Match</h3>
      </div>

      <div className="space-y-6 relative z-10">
        <div className="flex flex-wrap gap-2">
          {profiles.map((p, i) => (
            <div key={i} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${p.color}`}>
              <span>{p.icon}</span>
              {p.label}
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {profiles.map((p, i) => (
            <div key={i} className="group transition-all">
              <div className="flex items-start gap-4">
                <div className="text-2xl mt-1">{p.icon}</div>
                <div>
                  <h4 className="text-xs font-bold text-white mb-1 uppercase tracking-wider">{p.label} Fit</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {p.description}
                  </p>
                </div>
              </div>
              {i < profiles.length - 1 && <div className="h-px w-full bg-white/5 my-4"></div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileMatch;
