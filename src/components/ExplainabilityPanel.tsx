'use client';

import { Explanation } from '@/lib/explainability';

interface ExplainabilityPanelProps {
  explanation: Explanation;
}

export default function ExplainabilityPanel({ explanation }: ExplainabilityPanelProps) {
  const { summary, factorExplanations, riskDrivers, recommendations } = explanation;

  const impactColors = {
    positive: { bg: 'bg-green-500/10', text: 'text-green-400', icon: '✓' },
    neutral: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', icon: '~' },
    negative: { bg: 'bg-red-500/10', text: 'text-red-400', icon: '!' },
  };

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white mb-1">Risk Explainability</h3>
        <p className="text-sm text-gray-500">Understanding how different factors contribute to your risk score</p>
      </div>

      {/* Summary */}
      <div className="glass rounded-xl p-4 mb-6 border-l-4 border-brand-500">
        <h4 className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2">📋 Summary</h4>
        <p className="text-sm text-gray-300 leading-relaxed">{summary}</p>
      </div>

      {/* Risk Drivers */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-300 mb-3">🎯 Top Risk Drivers</h4>
        <div className="grid md:grid-cols-3 gap-3">
          {riskDrivers.map((driver) => (
            <div key={driver.rank} className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 text-xs font-bold">
                  {driver.rank}
                </span>
                <span className="text-sm font-semibold text-white">{driver.factor}</span>
              </div>
              <span className="text-[10px] text-brand-400 font-bold uppercase">{driver.impact}</span>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{driver.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Factor Breakdown */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-300 mb-3">📊 Factor Breakdown</h4>
        <div className="space-y-3">
          {factorExplanations.map((fe) => {
            const colors = impactColors[fe.impact];
            return (
              <div key={fe.factorName} className="glass rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-5 h-5 rounded-full ${colors.bg} flex items-center justify-center text-[10px] font-bold ${colors.text}`}>
                      {colors.icon}
                    </span>
                    <span className="text-sm font-semibold text-white">{fe.factorName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">
                      Contribution: <span className="text-white font-bold">{fe.contribution}%</span>
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} font-semibold`}>
                      {fe.score}/100
                    </span>
                  </div>
                </div>
                {/* Contribution bar */}
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full rounded-full bar-grow"
                    style={{
                      width: `${fe.contribution}%`,
                      background: fe.impact === 'negative' ? '#ef4444' : fe.impact === 'neutral' ? '#f59e0b' : '#10b981',
                    }}
                  />
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{fe.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <h4 className="text-sm font-semibold text-gray-300 mb-3">💡 Recommendations</h4>
        <div className="glass rounded-xl p-4">
          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <div key={i} className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 text-[10px] font-bold flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-gray-300 leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
