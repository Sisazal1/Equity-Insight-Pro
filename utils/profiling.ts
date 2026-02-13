
import { FundamentalMetrics, InvestorProfile } from '../types';

export const classifyInvestorProfile = (m: FundamentalMetrics): InvestorProfile[] => {
  const profiles: InvestorProfile[] = [];

  // Aggressive / Growth Seeker
  if (m.revenueGrowth > 0.30 && m.epsGrowth > 0.20) {
    profiles.push({
      type: 'aggressive',
      label: 'Aggressive Growth',
      icon: '🚀',
      color: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      description: 'Ideal for those seeking explosive capital appreciation, accepting higher volatility and premium valuations.'
    });
  }

  // Quality / Compounder
  if (m.roic > 0.20 && m.operatingMargin > 0.20) {
    profiles.push({
      type: 'quality',
      label: 'Quality Compounder',
      icon: '💎',
      color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      description: 'Perfect for long-term wealth building via consistent capital efficiency and high-moat business operations.'
    });
  }

  // Conservative / Value Investor
  if (m.evEbitda < 15 && m.operatingMargin > 0.15) {
    profiles.push({
      type: 'conservative',
      label: 'Conservative Value',
      icon: '🛡️',
      color: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      description: 'Suits disciplined investors looking for fundamental stability and a significant margin of safety at current prices.'
    });
  }

  // Dividend / Income Focused
  if (m.roic > 0.15 && m.operatingMargin > 0.15 && m.revenueGrowth < 0.20) {
    profiles.push({
      type: 'income',
      label: 'Income Focused',
      icon: '💰',
      color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      description: 'Matches profiles seeking steady yield potential derived from excess cash flow and reliable operational margins.'
    });
  }

  // Speculative / Innovator
  if (m.revenueGrowth > 0.20 && m.operatingMargin < 0.05) {
    profiles.push({
      type: 'speculative',
      label: 'Speculative Innovator',
      icon: '🎯',
      color: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      description: 'For risk-tolerant portfolios targeting early-stage industry disruption before profitability scales.'
    });
  }

  // Default if no specific profile matches well
  if (profiles.length === 0) {
    profiles.push({
      type: 'neutral',
      label: 'Balanced Core',
      icon: '⚖️',
      color: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
      description: 'A standard exposure profile with moderate characteristics suitable for diversified core portfolio holding.'
    });
  }

  return profiles;
};
