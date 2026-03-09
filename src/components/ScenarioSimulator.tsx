'use client';

import { Scenario, ScenarioResult } from '@/lib/scenarioEngine';

interface ScenarioSimulatorProps {
  scenarios: Scenario[];
  results: ScenarioResult[];
  onToggleScenario: (scenario: Scenario) => void;
  baselineScore: number;
}

export default function ScenarioSimulator({ scenarios, results, onToggleScenario, baselineScore }: ScenarioSimulatorProps) {
  // Group scenarios by type
  const grouped = scenarios.reduce((acc, s) => {
    if (!acc[s.type]) acc[s.type] = [];
    acc[s.type].push(s);
    return acc;
  }, {} as Record<string, Scenario[]>);

  const isActive = (s: Scenario) => results.some(r => r.scenario.type === s.type && r.scenario.severity === s.severity);

  const typeLabels: Record<string, string> = {
    drought: '☀️ Drought',
    flood: '🌊 Flood',
    pest_outbreak: '🐛 Pest Outbreak',
    frost: '❄️ Frost',
    heatwave: '🔥 Heatwave',
    rainfall_deficit: '🌧️ Rainfall Deficit',
  };

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white">Scenario Simulator</h3>
          <p className="text-sm text-gray-500 mt-1">Toggle scenarios to see how risk changes under different conditions</p>
        </div>
        {results.length > 0 && (
          <div className="text-right">
            <span className="text-xs text-gray-500">Active Scenarios</span>
            <div className="text-2xl font-bold text-brand-400">{results.length}</div>
          </div>
        )}
      </div>

      {/* Scenario Groups */}
      <div className="space-y-4 mb-6">
        {Object.entries(grouped).map(([type, scs]) => (
          <div key={type}>
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              {typeLabels[type] || type}
            </h4>
            <div className="flex flex-wrap gap-2">
              {scs.map((s, i) => {
                const active = isActive(s);
                return (
                  <button
                    key={i}
                    onClick={() => onToggleScenario(s)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      active
                        ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30 shadow-lg shadow-brand-500/10'
                        : 'glass text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="mr-1">{s.icon}</span>
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="border-t border-white/5 pt-6">
          <h4 className="text-sm font-semibold text-gray-300 mb-4">Simulation Results</h4>

          {/* Overall Impact */}
          <div className="glass rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-500">Baseline Risk</span>
                <div className="text-lg font-bold text-white">{baselineScore}/100</div>
              </div>
              <div className="text-2xl text-gray-600">→</div>
              {results.map((r, i) => (
                <div key={i} className="text-center">
                  <span className="text-[10px] text-gray-500 block">{r.scenario.label}</span>
                  <div className="text-lg font-bold" style={{ color: r.scenarioAssessment.riskColor }}>
                    {r.scenarioAssessment.overallScore}/100
                  </div>
                  <span className={`text-xs font-bold ${r.riskDelta > 0 ? 'text-red-400' : 'text-green-400'}`}>
                    {r.riskDelta > 0 ? '+' : ''}{r.riskDelta}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Factor Deltas */}
          {results.map((result, ri) => (
            <div key={ri} className="mb-4 last:mb-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm">{result.scenario.icon}</span>
                <h5 className="text-xs font-semibold text-gray-400">{result.scenario.label} — Factor Impact</h5>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {result.factorDeltas.map((fd, fi) => (
                  <div key={fi} className="glass rounded-lg p-3">
                    <div className="text-[10px] text-gray-500 mb-1 font-medium">{fd.name}</div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{fd.newScore}</span>
                      <span className={`text-xs font-bold ${fd.delta < 0 ? 'text-red-400' : fd.delta > 0 ? 'text-green-400' : 'text-gray-500'}`}>
                        {fd.delta > 0 ? '+' : ''}{fd.delta}
                      </span>
                    </div>
                    {/* Mini bar */}
                    <div className="h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${fd.newScore}%`,
                          background: fd.delta < -10 ? '#ef4444' : fd.delta < 0 ? '#f59e0b' : '#10b981',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
