// frontend/src/components/ModelResultsChart.js
import React from 'react';
import { getModelDisplayName } from '../utils/formatters';
import { CheckCircle, XCircle } from 'lucide-react';

const ModelResultsChart = ({ modelResults }) => {

  const getConfidenceLabel = (prob) => {
    const confidence = prob > 0.5 ? prob : 1 - prob;

    if (confidence > 0.8) return "High";
    if (confidence > 0.6) return "Medium";
    return "Low";
  };

  const data = Object.entries(modelResults)
    .filter(([_, result]) => !result.error && result.probability !== undefined)
    .map(([modelId, result]) => ({
      name: getModelDisplayName(modelId),
      verdict: result.class,
      confidenceLabel: getConfidenceLabel(result.probability)
    }));

  return (
    <div className="bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-800 dark:to-neutral-700 p-6 rounded-xl shadow-sm">

      <h3 className="text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-6">
        Model Predictions Analysis
      </h3>

      {/* CARD GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

        {data.map((item, index) => {
          const isFake = item.verdict === 'fake';

          return (
            <div
              key={index}
              className={`
                p-4 rounded-xl border transition-all duration-300 transform hover:scale-105 hover:shadow-lg
                ${isFake
                  ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700'
                  : 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700'}
              `}
            >
              {/* Model Name */}
              <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100 mb-3">
                {item.name}
              </h4>

              {/* Verdict */}
              <div className="flex items-center mb-2">
                {isFake ? (
                  <XCircle className="text-red-500 mr-2" size={18} />
                ) : (
                  <CheckCircle className="text-green-500 mr-2" size={18} />
                )}

                <span className={`font-semibold ${
                  isFake ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
                }`}>
                  {item.verdict?.toUpperCase()}
                </span>
              </div>

              {/* Confidence */}
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Confidence: <span className="font-medium">{item.confidenceLabel}</span>
              </p>
            </div>
          );
        })}

      </div>

      {/* SUMMARY CARDS */}
      <div className="mt-6 grid grid-cols-2 gap-4">

        <div className="p-4 rounded-xl bg-red-100 dark:bg-red-900/30 text-center">
          <p className="text-xs text-neutral-600 dark:text-neutral-300">Fake Models</p>
          <p className="text-2xl font-bold text-red-600">
            {data.filter(d => d.verdict === 'fake').length}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-green-100 dark:bg-green-900/30 text-center">
          <p className="text-xs text-neutral-600 dark:text-neutral-300">Real Models</p>
          <p className="text-2xl font-bold text-green-600">
            {data.filter(d => d.verdict === 'real').length}
          </p>
        </div>

      </div>

    </div>
  );
};

export default ModelResultsChart;