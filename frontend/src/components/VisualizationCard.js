// frontend/src/components/VisualizationCard.js
import React, { useState } from 'react';
import { ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';
import { Activity } from 'lucide-react';

const VisualizationCard = ({ result }) => {
  const [activeChart, setActiveChart] = useState('radial');

  if (!result || typeof result.real_votes !== 'number' || typeof result.fake_votes !== 'number') {
    return null;
  }

  const totalVotes = result.real_votes + result.fake_votes;

  const confidenceScore = result.deepfake_probability;
  const isLikelyDeepfake = result.is_likely_deepfake;

  // Data for radial bar chart
  const radialData = [{
    name: 'Confidence',
    value: (confidenceScore * 100).toFixed(1),
    fill: isLikelyDeepfake ? '#ef4444' : '#22c55e',
  }];

  const chartTypes = [
    { id: 'radial', label: 'Confidence', icon: <Activity size={16} /> },
  ];

  return (
    <div className="bg-gradient-to-br from-neutral-50 to-white dark:from-neutral-800 dark:to-neutral-700 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-600 p-6 hover:shadow-md transition-all duration-300">

      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-neutral-800 dark:text-neutral-100">
          Analysis Insights
        </h3>

        <div className="flex bg-neutral-100 dark:bg-neutral-700 rounded-lg p-1">
          {chartTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveChart(type.id)}
              className={`
                px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 flex items-center
                ${activeChart === type.id
                  ? 'bg-white dark:bg-neutral-600 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400'
                }
              `}
            >
              <span className="mr-1.5 text-primary-500">
                {type.icon}
              </span>
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* ONLY RADIAL CHART */}
      <div className="h-[280px] animate-fade-in">
        <div className="relative h-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="90%"
              startAngle={180}
              endAngle={0}
              data={radialData}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, 100]}
                angleAxisId={0}
                tick={false}
              />
              <RadialBar
                background={{ fill: '#e5e7eb' }}
                dataKey="value"
                cornerRadius={10}
              />
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-3xl font-bold fill-current text-neutral-800 dark:text-neutral-100"
              >
                {radialData[0].value}%
              </text>
              <text
                x="50%"
                y="50%"
                dy={30}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-sm fill-current text-neutral-600 dark:text-neutral-400"
              >
                {isLikelyDeepfake ? 'AI-Generated' : 'Authentic'}
              </text>
            </RadialBarChart>
          </ResponsiveContainer>

          <div className="absolute bottom-0 left-0 right-0 flex justify-center space-x-8">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-xs text-neutral-600 dark:text-neutral-400">Authentic</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-xs text-neutral-600 dark:text-neutral-400">AI-Generated</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-600 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
            Total Models
          </p>
          <p className="text-lg font-bold text-neutral-800 dark:text-neutral-100">
            {totalVotes}
          </p>
        </div>

        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
            Consensus
          </p>
          <p className="text-lg font-bold text-neutral-800 dark:text-neutral-100">
            {totalVotes > 0
              ? `${((Math.max(result.fake_votes, result.real_votes) / totalVotes) * 100).toFixed(1)}%`
              : 'N/A'}
          </p>
        </div>

        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
            Method
          </p>
          <p className="text-lg font-bold text-neutral-800 dark:text-neutral-100 capitalize">
            {result.ensemble_method_used || 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VisualizationCard;