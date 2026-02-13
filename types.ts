
export interface FundamentalMetrics {
  ticker: string;
  revenueGrowth: number;
  epsGrowth: number;
  operatingMargin: number;
  roic: number;
  evEbitda: number;
  dataSource?: 'AI-TERMINAL' | 'MANUAL';
  lastUpdated?: string;
}

export interface PricePoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  ma20?: number;
  ma40?: number;
  ma100?: number;
  ma200?: number;
}

export interface TechnicalAnalysisResult {
  history: PricePoint[];
  interpretation: {
    shortTerm: string;
    longTerm: string;
    health: string;
    spread: string;
  };
  timeframe: '1h' | '1d' | '1wk';
}

export interface NewsArticle {
  title: string;
  url: string;
  source: string;
  time: string;
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
}

export interface MetricScore {
  name: string;
  rawValue: number;
  score: number;
  weight: number;
  contribution: number;
  unit: string;
}

export interface InvestorProfile {
  type: string;
  label: string;
  icon: string;
  description: string;
  color: string;
}

export interface AnalysisResults {
  overallScore: number;
  metrics: MetricScore[];
  classification: StockClassification;
  investorProfiles: InvestorProfile[];
}

export enum StockClassification {
  TOP_TIER = 'Top-tier Compounder',
  HIGH_QUALITY = 'High-quality Growth',
  WATCHLIST = 'Selective / Watchlist',
  WEAK = 'Fundamentally Weak'
}
