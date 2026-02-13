
export const SCORING_CONFIG = {
  REVENUE_GROWTH: { 
    weight: 0.25, 
    min: 0, 
    max: 0.30, 
    unit: '%', 
    desc: "Measures top-line expansion. 30%+ growth is considered world-class." 
  },
  EPS_GROWTH: { 
    weight: 0.20, 
    min: 0, 
    max: 0.25, 
    unit: '%', 
    desc: "Diluted Earnings Per Share growth. Indicates profitability scalability." 
  },
  OPERATING_MARGIN: { 
    weight: 0.20, 
    min: 0, 
    max: 0.25, 
    unit: '%', 
    desc: "Operational efficiency. 25%+ indicates a high-moat business model." 
  },
  ROIC: { 
    weight: 0.20, 
    min: 0.05, 
    max: 0.20, 
    unit: '%', 
    desc: "Return on Invested Capital. The gold standard for capital allocation efficiency." 
  },
  EV_EBITDA: { 
    weight: 0.15, 
    min: 15, 
    max: 40, 
    unit: 'x', 
    inverse: true, 
    desc: "Valuation multiple. Lower multiples relative to growth suggest undervaluation." 
  }
};

export const INITIAL_METRICS = {
  ticker: 'AAPL',
  revenueGrowth: 0.12,
  epsGrowth: 0.15,
  operatingMargin: 0.22,
  roic: 0.18,
  evEbitda: 28
};
