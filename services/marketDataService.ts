
import { GoogleGenAI, Type } from "@google/genai";
import { FundamentalMetrics, PricePoint, NewsArticle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const fetchFinancialData = async (ticker: string): Promise<Partial<FundamentalMetrics>> => {
  const prompt = `
    Retrieve the most recent fiscal year (2023 or TTM) fundamental financial metrics for the equity ticker: ${ticker}.
    
    Required Metrics:
    1. Revenue Growth (Annual YoY)
    2. EPS Growth (Annual YoY)
    3. Operating Margin (as a decimal, e.g., 0.25 for 25%)
    4. Return on Invested Capital (ROIC) (as a decimal)
    5. EV / EBITDA (Multiple)
    
    If exact values for the last 12 months aren't available, use the most recent audited annual report data.
    Return ONLY a JSON object with these keys: 
    revenueGrowth, epsGrowth, operatingMargin, roic, evEbitda.
    Values should be numbers. Growth and margins should be decimals (0.15 for 15%).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            revenueGrowth: { type: Type.NUMBER },
            epsGrowth: { type: Type.NUMBER },
            operatingMargin: { type: Type.NUMBER },
            roic: { type: Type.NUMBER },
            evEbitda: { type: Type.NUMBER },
          },
          required: ["revenueGrowth", "epsGrowth", "operatingMargin", "roic", "evEbitda"]
        }
      },
    });

    const data = JSON.parse(response.text);
    return {
      ...data,
      ticker: ticker.toUpperCase(),
      dataSource: 'AI-TERMINAL',
      lastUpdated: new Date().toLocaleTimeString()
    };
  } catch (error) {
    console.error("Error fetching market data:", error);
    throw new Error("Ticker not found in global exchanges or data retrieval failed.");
  }
};

export const fetchTechnicalHistory = async (ticker: string, timeframe: string): Promise<PricePoint[]> => {
  const prompt = `
    Retrieve historical OHLC (Open, High, Low, Close, Volume) data for ticker ${ticker} on a ${timeframe} basis.
    I need exactly 220 data points representing the most recent periods to calculate 200-period moving averages.
    Return a JSON array of objects with keys: date (ISO string), open, high, low, close, volume.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              date: { type: Type.STRING },
              open: { type: Type.NUMBER },
              high: { type: Type.NUMBER },
              low: { type: Type.NUMBER },
              close: { type: Type.NUMBER },
              volume: { type: Type.NUMBER }
            },
            required: ["date", "open", "high", "low", "close", "volume"]
          }
        }
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching technical data:", error);
    throw new Error("Historical data could not be retrieved.");
  }
};

export const fetchNewsWithSentiment = async (ticker: string): Promise<NewsArticle[]> => {
  const prompt = `
    Search for the 8 most recent and relevant news articles for the stock ticker: ${ticker}.
    For each article, analyze the headline and classify its sentiment for the company.
    
    Required Classification Logic:
    - Bullish: Positive outlook, earnings beats, strategic acquisitions, product breakthroughs.
    - Bearish: Poor earnings, regulatory fines, executive departures, market share loss.
    - Neutral: Routine updates, minor product launches, or news with mixed implications.

    Return a JSON array of objects with keys: title, url, source, time (relative like "2 hours ago"), and sentiment.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              url: { type: Type.STRING },
              source: { type: Type.STRING },
              time: { type: Type.STRING },
              sentiment: { 
                type: Type.STRING,
                description: "Must be 'Bullish', 'Bearish', or 'Neutral'"
              }
            },
            required: ["title", "url", "source", "time", "sentiment"]
          }
        }
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching news sentiment:", error);
    return [];
  }
};
