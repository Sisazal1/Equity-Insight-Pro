
import React from 'react';
import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from 'recharts';
import { MetricScore } from '../types';

interface RadarChartProps {
  data: MetricScore[];
}

const RadarChart: React.FC<RadarChartProps> = ({ data }) => {
  const chartData = data.map(m => ({
    subject: m.name,
    A: m.score,
    fullMark: 100,
  }));

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600, letterSpacing: '0.05em' }} 
          />
          <PolarRadiusAxis 
            angle={30} 
            domain={[0, 100]} 
            axisLine={false} 
            tick={false} 
          />
          <Radar
            name="Analysis"
            dataKey="A"
            stroke="#fbbf24"
            fill="#fbbf24"
            fillOpacity={0.15}
            strokeWidth={2}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RadarChart;
