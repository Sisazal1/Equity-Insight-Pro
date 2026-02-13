
import { GoogleGenAI } from "@google/genai";
import { FundamentalMetrics, AnalysisResults } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateAnalystReport = async (metrics: FundamentalMetrics, analysis: AnalysisResults): Promise<string> => {
  const lowMetrics = [...analysis.metrics].sort((a, b) => a.score - b.score).slice(0, 2);
  const highMetrics = [...analysis.metrics].sort((a, b) => b.score - a.score).slice(0, 2);

  const prompt = `
    Role: Expert Financial Storyteller & Senior Equity Analyst.
    Task: Refactor the executive summary and result interpretation for an institutional equity terminal.
    Methodology: Advanced Fundamental Scoring Model (System Logic).

    Data Provided:
    - Ticker: ${metrics.ticker}
    - Final Fundamental Score: ${analysis.overallScore.toFixed(1)} / 100
    - Classification: ${analysis.classification}
    - Top Factors: ${highMetrics.map(m => m.name).join(', ')}
    - Risk Factors: ${lowMetrics.map(m => m.name).join(', ')}
    - Metrics Detail:
      ${analysis.metrics.map(m => `- ${m.name}: ${m.unit === '%' ? (m.rawValue * 100).toFixed(1) + '%' : m.rawValue.toFixed(1) + m.unit} (Score: ${m.score.toFixed(1)})`).join('\n')}

    Refinement Instructions:
    1. NEVER mention J.P. Morgan, Goldman Sachs, or any specific external bank. Use terms like "Advanced Fundamental Scoring Model" or "Proprietary Analysis Engine".
    2. STANDARD LANGUAGE:
       - Instead of just saying "High ROIC", use: "The company is exceptionally efficient at converting invested capital into net profits."
       - Instead of "High EV/EBITDA", use: "The market is pricing in high future expectations, which increases the valuation risk."
    3. DYNAMIC LOGIC FOR DESCRIPTIONS:
       - If Score > 85: Characterize as a "Financial Fortress" with elite growth and operational efficiency.
       - If Score 70-84: Focus on "Growth Momentum", identifying specific bottlenecks (like Valuation or Margins) preventing a perfect score.
       - If Score < 55: Adopt a tone of "Caution", highlighting structural weaknesses in the business model or significant valuation headwinds.
    4. STRUCTURE:
       - ## Executive Summary (Balanced and objective)
       - ## Core Strengths (Bullet points on why it scored high)
       - ## Critical Risks (Bullet points on lowest scoring metrics)
       - ## Forward-Looking Stance (Insightful conclusion)

    Tone: Professional, data-driven, and insightful. Avoid fluff. Focus on the "why" behind the numbers.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.6,
        topP: 0.9,
      }
    });

    return response.text || "Report generation failed. Please try again.";
  } catch (error) {
    console.error("Error generating report:", error);
    return "The investment report could not be generated due to an API error. Please check your connection and configuration.";
  }
};
