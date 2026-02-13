
import { FundamentalMetrics, MetricScore, AnalysisResults, StockClassification } from '../types';
import { SCORING_CONFIG } from '../constants';
import { classifyInvestorProfile } from './profiling';

export const calculateScore = (value: number, min: number, max: number, inverse: boolean = false): number => {
  let score: number;
  if (!inverse) {
    score = ((value - min) / (max - min)) * 100;
  } else {
    score = 100 - (((value - min) / (max - min)) * 100);
  }
  return Math.min(Math.max(score, 0), 100);
};

export const runAnalysis = (metrics: FundamentalMetrics): AnalysisResults => {
  const m = metrics;
  const cfg = SCORING_CONFIG;

  const results: MetricScore[] = [
    {
      name: 'Revenue Growth',
      rawValue: m.revenueGrowth,
      unit: cfg.REVENUE_GROWTH.unit,
      weight: cfg.REVENUE_GROWTH.weight,
      score: calculateScore(m.revenueGrowth, cfg.REVENUE_GROWTH.min, cfg.REVENUE_GROWTH.max)
    },
    {
      name: 'EPS Growth',
      rawValue: m.epsGrowth,
      unit: cfg.EPS_GROWTH.unit,
      weight: cfg.EPS_GROWTH.weight,
      score: calculateScore(m.epsGrowth, cfg.EPS_GROWTH.min, cfg.EPS_GROWTH.max)
    },
    {
      name: 'Operating Margin',
      rawValue: m.operatingMargin,
      unit: cfg.OPERATING_MARGIN.unit,
      weight: cfg.OPERATING_MARGIN.weight,
      score: calculateScore(m.operatingMargin, cfg.OPERATING_MARGIN.min, cfg.OPERATING_MARGIN.max)
    },
    {
      name: 'ROIC',
      rawValue: m.roic,
      unit: cfg.ROIC.unit,
      weight: cfg.ROIC.weight,
      score: calculateScore(m.roic, cfg.ROIC.min, cfg.ROIC.max)
    },
    {
      name: 'EV / EBITDA',
      rawValue: m.evEbitda,
      unit: cfg.EV_EBITDA.unit,
      weight: cfg.EV_EBITDA.weight,
      score: calculateScore(m.evEbitda, cfg.EV_EBITDA.min, cfg.EV_EBITDA.max, cfg.EV_EBITDA.inverse)
    }
  ].map(m => ({ ...m, contribution: m.score * m.weight }));

  const overallScore = results.reduce((acc, curr) => acc + curr.contribution, 0);

  let classification: StockClassification;
  if (overallScore >= 85) classification = StockClassification.TOP_TIER;
  else if (overallScore >= 70) classification = StockClassification.HIGH_QUALITY;
  else if (overallScore >= 55) classification = StockClassification.WATCHLIST;
  else classification = StockClassification.WEAK;

  const investorProfiles = classifyInvestorProfile(metrics);

  return { overallScore, metrics: results, classification, investorProfiles };
};
