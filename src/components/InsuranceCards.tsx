'use client';

import { useState } from 'react';
import { InsuranceRecommendation, CoverageStrategy } from '@/lib/insuranceEngine';

interface InsuranceCardsProps {
  recommendation: InsuranceRecommendation;
  acreage: number;
}

export default function InsuranceCards({ recommendation, acreage }: InsuranceCardsProps) {
  const { plans, bestPlan, keyInsights, coverageStrategies, coverageGaps, seasonalAdvice, premiumBreakdown } = recommendation;
  const [expandedStrategy, setExpandedStrategy] = useState<string | null>(null);

  const priorityStyles = {
    critical: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', badge: 'bg-red-500/20 text-red-400' },
    high: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', badge: 'bg-amber-500/20 text-amber-400' },
    medium: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', badge: 'bg-blue-500/20 text-blue-400' },
    low: { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', badge: 'bg-green-500/20 text-green-400' },
  };

  const urgencyStyles = {
    immediate: 'bg-red-500/15 text-red-400 border-red-500/20',
    upcoming: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    'plan-ahead': 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  };

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
            <span className="text-lg">🛡️</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Insurance Recommendation Module</h3>
            <p className="text-sm text-gray-500">Coverage strategies tailored to your risk profile</p>
          </div>
        </div>
      </div>

      {/* Key Insights Banner & Graph */}
      <div className="glass-card rounded-2xl p-6 border-l-4 border-brand-500">
        <h4 className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-6">💡 Assessment Summary & Risk Graph</h4>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          {/* SVG Donut Chart for Premium Risk Breakdown */}
          <div className="lg:col-span-1 flex flex-col items-center justify-center bg-white/5 rounded-2xl p-6 border border-white/10 relative">
            <h5 className="text-xs font-bold text-gray-500 uppercase tracking-widest absolute top-4 left-4">Risk Share</h5>
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full drop-shadow-lg">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#1f2937" strokeWidth="12" />
                {(() => {
                  let cumulativePercent = 0;
                  const radius = 40;
                  const circumference = 2 * Math.PI * radius;
                  const colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6'];
                  
                  return premiumBreakdown.map((item, i) => {
                    const strokeDasharray = `${(item.contribution / 100) * circumference} ${circumference}`;
                    const offset = (cumulativePercent / 100) * circumference;
                    cumulativePercent += item.contribution;
                    
                    return (
                      <circle
                        key={i}
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="transparent"
                        stroke={colors[i % colors.length]}
                        strokeWidth="12"
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={-offset}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out hover:stroke-width-[14px]"
                        style={{ transformOrigin: '50% 50%', animation: 'fade-in 1s ease-out forwards' }}
                      />
                    );
                  });
                })()}
              </svg>
              {/* Center text for Donut Chart */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-white">{bestPlan.matchScore}%</span>
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">Match</span>
              </div>
            </div>
            
            {/* Chart Legend */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              {premiumBreakdown.map((item, i) => {
                const colors = ['bg-red-500', 'bg-amber-500', 'bg-green-500', 'bg-blue-500'];
                return (
                  <div key={i} className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/20">
                    <div className={`w-2 h-2 rounded-full ${colors[i % colors.length]}`}></div>
                    <span className="text-[10px] text-gray-400 font-medium truncate max-w-[50px]">{item.factor}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Insight Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3">
            {keyInsights.map((insight, i) => {
              let icon = 'ℹ️';
              let colorClass = 'border-white/10 bg-white/5 text-gray-300';
              
              if (insight.includes('weakest factor') || insight.includes('elevated risk')) {
                icon = '📉';
                colorClass = 'border-orange-500/30 bg-orange-500/10 text-orange-200';
              } else if (insight.includes('strong') || insight.includes('favorable')) {
                icon = '✨';
                colorClass = 'border-green-500/30 bg-green-500/10 text-green-200';
              } else if (insight.includes('overall risk score')) {
                icon = '📊';
                colorClass = 'border-brand-500/30 bg-brand-500/10 text-brand-200';
              }

              return (
                <div key={i} className={`flex gap-3 p-4 rounded-xl border ${colorClass} transition-all hover:scale-[1.02] shadow-sm`}>
                  <span className="text-lg flex-shrink-0 mt-0.5">{icon}</span>
                  <span className="text-sm font-medium leading-relaxed">{insight}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recommended Coverage Summary */}
      <div className="glass-card rounded-2xl p-6">
        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">📋 Recommended Coverage</h4>
        <div className="glass rounded-xl p-6 mb-5">
          <div className="flex items-center gap-2 mb-6">
            <span className="px-2.5 py-1 bg-brand-500/20 text-brand-400 text-[10px] font-bold rounded-full uppercase tracking-wider">
              Best Match
            </span>
            <h4 className="text-xl font-bold text-white">{bestPlan.name}</h4>
            <span className="ml-auto text-xs text-gray-500 font-medium bg-white/5 px-3 py-1.5 rounded-full">Match Score: {bestPlan.matchScore}%</span>
          </div>
          
          <div className="grid grid-cols-2 gap-8 lg:gap-12 mb-2">
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-semibold text-gray-300">Coverage Level</span>
                <span className="text-3xl font-black text-brand-400">{bestPlan.coveragePercent}%</span>
              </div>
              <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand-500 rounded-full transition-all duration-1000 ease-out relative" 
                  style={{ width: `${bestPlan.coveragePercent}%` }}
                >
                  <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-r from-transparent to-white/20"></div>
                </div>
              </div>
              <p className="text-[10px] text-gray-500 mt-2">Percentage of crop value protected against loss.</p>
            </div>
            
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-semibold text-gray-300">Deductible</span>
                <span className="text-3xl font-black text-amber-400">{bestPlan.deductiblePercent}%</span>
              </div>
              <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 rounded-full transition-all duration-1000 ease-out relative" 
                  style={{ width: `${bestPlan.deductiblePercent}%` }}
                >
                  <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-r from-transparent to-white/20"></div>
                </div>
              </div>
              <p className="text-[10px] text-gray-500 mt-2">Loss threshold before the insurance payout begins.</p>
            </div>
          </div>

          {/* Total Estimated Premium */}
          <div className="mt-6 pt-5 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-1">Total Estimated Premium</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-white">₹{(bestPlan.premiumPerAcre * acreage).toLocaleString('en-IN')}</span>
                <span className="text-xs text-gray-500 font-medium">/ season for {acreage} acres</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-brand-400 bg-brand-500/10 px-4 py-2 rounded-xl border border-brand-500/20 font-bold shadow-[0_0_15px_rgba(16,185,129,0.05)]">
                ≈ ₹{bestPlan.premiumPerAcre.toLocaleString('en-IN')} / acre
              </span>
            </div>
          </div>
        </div>

        {/* Covered Risks Visualization */}
        <div>
          <h5 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">🛡️ Risks Actively Covered By This Plan</h5>
          <div className="flex flex-wrap gap-3">
            {bestPlan.coveredRisks.map((risk, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 bg-brand-500/10 border border-brand-500/20 text-brand-300 rounded-xl font-medium text-sm shadow-[0_0_15px_rgba(16,185,129,0.05)] transition-all hover:bg-brand-500/20 hover:scale-105">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse"></div>
                {risk}
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* Coverage Gaps */}
      {coverageGaps.length > 0 && (
        <div className="glass-card rounded-2xl p-6">
          <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">⚠️ Coverage Gaps Identified</h4>
          <p className="text-xs text-gray-500 mb-5">Risks that are not adequately covered under your current recommended plan</p>

          <div className="space-y-3">
            {coverageGaps.map((gap, i) => {
              const sevStyles = {
                high: { dot: 'bg-red-500', text: 'text-red-400' },
                medium: { dot: 'bg-amber-500', text: 'text-amber-400' },
                low: { dot: 'bg-blue-500', text: 'text-blue-400' },
              };
              const s = sevStyles[gap.severity];

              return (
                <div key={i} className="glass rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`w-2 h-2 rounded-full ${s.dot}`}></span>
                    <h5 className="text-sm font-bold text-white">{gap.riskName}</h5>
                    <span className={`text-[10px] ${s.text} font-semibold uppercase`}>{gap.severity} severity</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">{gap.explanation}</p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-red-500/5 rounded-lg p-2.5 border border-red-500/10">
                      <span className="text-[10px] text-red-400 font-semibold uppercase block mb-1">Current</span>
                      <span className="text-xs text-gray-300">{gap.currentCoverage}</span>
                    </div>
                    <div className="bg-green-500/5 rounded-lg p-2.5 border border-green-500/10">
                      <span className="text-[10px] text-green-400 font-semibold uppercase block mb-1">Recommended</span>
                      <span className="text-xs text-gray-300">{gap.recommendedCoverage}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Premium Breakdown */}
      <div className="glass-card rounded-2xl p-6">
        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">💰 Premium Breakdown by Risk Factor</h4>
        <p className="text-xs text-gray-500 mb-5">How each risk factor contributes to your insurance premium</p>

        <div className="space-y-3">
          {premiumBreakdown.map((item, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-semibold text-gray-300">{item.factor}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">{item.contribution}%</span>
                  <span className="text-sm font-bold text-white">₹{item.amount.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bar-grow"
                  style={{
                    width: `${item.contribution}%`,
                    background: item.contribution > 35 ? '#ef4444' : item.contribution > 25 ? '#f59e0b' : '#10b981',
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
          <span className="text-xs text-gray-500">Total estimated premium ({acreage} acres)</span>
          <span className="text-lg font-black text-amber-400">₹{(bestPlan.premiumPerAcre * acreage).toLocaleString('en-IN')}/season</span>
        </div>
      </div>

      {/* Seasonal Advice */}
      <div className="glass-card rounded-2xl p-6">
        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">📅 Seasonal Enrollment Advice</h4>

        <div className="grid md:grid-cols-3 gap-3">
          {seasonalAdvice.map((sa, i) => (
            <div key={i} className={`rounded-xl p-4 border ${urgencyStyles[sa.urgency]}`}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  {sa.urgency === 'immediate' ? '🔴' : sa.urgency === 'upcoming' ? '🟡' : '🔵'} {sa.urgency}
                </span>
              </div>
              <h5 className="text-sm font-bold text-white mb-2">{sa.season}</h5>
              <p className="text-xs text-gray-300 leading-relaxed">{sa.advice}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Full Plan Comparison Table */}
      <div className="glass-card rounded-2xl p-6">
        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">📊 All Available Plans</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs text-gray-500 font-semibold py-3 px-3">Plan</th>
                <th className="text-center text-xs text-gray-500 font-semibold py-3 px-3">Coverage</th>
                <th className="text-center text-xs text-gray-500 font-semibold py-3 px-3">Deductible</th>
                <th className="text-center text-xs text-gray-500 font-semibold py-3 px-3">Match</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr
                  key={plan.tier}
                  className={`border-b border-white/5 transition-colors ${
                    plan.recommended ? 'bg-brand-500/5' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-xs">{plan.name}</span>
                      {plan.recommended && (
                        <span className="px-1.5 py-0.5 bg-brand-500/20 text-brand-400 text-[9px] font-bold rounded uppercase">Best</span>
                      )}
                    </div>
                  </td>
                  <td className="text-center py-3 px-3 text-white font-semibold text-xs">{plan.coveragePercent}%</td>
                  <td className="text-center py-3 px-3 text-gray-400 text-xs">{plan.deductiblePercent}%</td>
                  <td className="text-center py-3 px-3">
                    <div className="flex items-center justify-center">
                      <div className="w-12 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${plan.matchScore}%`,
                            background: plan.matchScore >= 80 ? '#10b981' : plan.matchScore >= 50 ? '#f59e0b' : '#6b7280',
                          }}
                        />
                      </div>
                      <span className="text-[10px] text-gray-500 ml-1.5">{plan.matchScore}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
