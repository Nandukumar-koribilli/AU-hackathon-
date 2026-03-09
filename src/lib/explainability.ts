// Explainability Engine - Natural Language Risk Explanations

import { RiskAssessment, FactorScore } from './riskEngine';

export interface Explanation {
  summary: string;
  factorExplanations: FactorExplanation[];
  riskDrivers: RiskDriver[];
  recommendations: string[];
}

export interface FactorExplanation {
  factorName: string;
  score: number;
  contribution: number; // percentage contribution to overall risk
  explanation: string;
  impact: 'positive' | 'neutral' | 'negative';
}

export interface RiskDriver {
  rank: number;
  factor: string;
  impact: string;
  description: string;
}

function getContribution(factor: FactorScore, factors: FactorScore[]): number {
  const totalWeightedRisk = factors.reduce((sum, f) => sum + (100 - f.score) * f.weight, 0);
  if (totalWeightedRisk === 0) return 0;
  const factorRisk = (100 - factor.score) * factor.weight;
  return Math.round((factorRisk / totalWeightedRisk) * 100);
}

function explainSoil(score: number): string {
  if (score >= 80) return 'Soil conditions are excellent with good pH balance, adequate organic matter, and proper drainage. This significantly reduces crop failure risk.';
  if (score >= 60) return 'Soil health is reasonable but could be improved. Consider adding organic amendments or checking nutrient levels for optimization.';
  if (score >= 40) return 'Soil conditions are a moderate concern. Issues with pH, nutrient depletion, or drainage may lead to reduced crop yield under stress.';
  if (score >= 20) return 'Soil health is poor with significant deficiencies. Poor soil combined with adverse weather could lead to substantial crop loss.';
  return 'Soil conditions are critically deficient. Immediate intervention is needed — consider comprehensive soil testing and remediation before the next planting season.';
}

function explainClimate(score: number): string {
  if (score >= 80) return 'Climate conditions are highly favorable with predictable rainfall and low drought/flood risk. The farm is well-positioned for stable yields.';
  if (score >= 60) return 'Climate exposure is manageable but shows some variability. Monitoring seasonal forecasts is recommended to prepare for weather anomalies.';
  if (score >= 40) return 'Climate exposure is elevated. Rainfall variability and drought/flood risk create uncertainty that could impact crop production in challenging years.';
  if (score >= 20) return 'The farm faces significant climate risks. High variability in temperature and rainfall patterns makes consistent crop production difficult.';
  return 'Climate exposure is at critical levels. Extreme weather events are highly likely to impact this farm, making robust insurance coverage essential.';
}

function explainIrrigation(score: number): string {
  if (score >= 80) return 'Irrigation infrastructure is strong with reliable water sources and good coverage. This provides excellent resilience against dry spells.';
  if (score >= 60) return 'Irrigation is adequate but may face challenges during extended dry periods. Consider backup water sources for added security.';
  if (score >= 40) return 'Irrigation reliability is a concern. Limited water access or coverage gaps mean drought conditions could significantly impact crops.';
  if (score >= 20) return 'Irrigation infrastructure is weak. Heavy dependence on rainfall makes the farm vulnerable to any precipitation deficits.';
  return 'The farm has critical irrigation deficiencies. Rainfed or unreliable systems leave crops highly exposed to water stress.';
}

function explainCrop(score: number): string {
  if (score >= 80) return 'Selected crop is highly resilient with low pest susceptibility and stable market conditions. Excellent choice for risk management.';
  if (score >= 60) return 'Crop selection is reasonable. The crop has moderate resilience, though pest management and market monitoring are advisable.';
  if (score >= 40) return 'The chosen crop has notable vulnerabilities — either pest susceptibility, water demands, or market volatility increase overall farm risk.';
  if (score >= 20) return 'Crop selection significantly elevates risk. Consider diversifying or switching to more resilient varieties to reduce exposure.';
  return 'The crop choice is extremely high-risk due to combined pest vulnerability, high water needs, and volatile market conditions.';
}

const FACTOR_EXPLAINERS: Record<string, (score: number) => string> = {
  'Soil Health': explainSoil,
  'Climate Exposure': explainClimate,
  'Irrigation': explainIrrigation,
  'Crop Selection': explainCrop,
};

export function generateExplanation(assessment: RiskAssessment): Explanation {
  const { factors, overallScore, riskLevel } = assessment;

  // Summary
  const summary = generateSummary(overallScore, riskLevel, factors);

  // Factor explanations
  const factorExplanations: FactorExplanation[] = factors.map(f => ({
    factorName: f.name,
    score: f.score,
    contribution: getContribution(f, factors),
    explanation: FACTOR_EXPLAINERS[f.name]?.(f.score) || `${f.name} scored ${f.score}/100.`,
    impact: f.score >= 60 ? 'positive' : f.score >= 40 ? 'neutral' : 'negative',
  }));

  // Risk drivers (sorted by contribution, highest first)
  const riskDrivers: RiskDriver[] = [...factorExplanations]
    .sort((a, b) => b.contribution - a.contribution)
    .slice(0, 3)
    .map((fe, i) => ({
      rank: i + 1,
      factor: fe.factorName,
      impact: `${fe.contribution}% of total risk`,
      description: fe.score < 40
        ? `${fe.factorName} is a major risk driver that significantly increases your insurance risk.`
        : fe.score < 60
        ? `${fe.factorName} contributes moderately to your overall risk profile.`
        : `${fe.factorName} has a relatively positive impact on your risk assessment.`,
    }));

  // Recommendations
  const recommendations = generateRecommendations(factors, overallScore);

  return { summary, factorExplanations, riskDrivers, recommendations };
}

function generateSummary(score: number, level: string, factors: FactorScore[]): string {
  const weakest = [...factors].sort((a, b) => a.score - b.score)[0];
  
  let recStrategy = '';
  if (score <= 30) recStrategy = 'Yield Protection (Basic)';
  else if (score <= 65) recStrategy = 'Revenue Protection (Enhanced)';
  else recStrategy = 'Custom Risk Mitigation (Aggressive)';

  const primaryDriverText = weakest?.name || 'Unknown';
  
  let advice = '';
  if (weakest?.name === 'Soil Health') advice = 'Suggesting integrated coverage that includes soil improvement incentives alongside standard yield protection.';
  else if (weakest?.name === 'Climate Exposure') advice = 'Suggesting parametric coverage for specific climate triggers (e.g., specific rainfall drops), alongside standard yield protection.';
  else if (weakest?.name === 'Irrigation') advice = 'Suggesting water-deficit triggered insurance with incentives for irrigation upgrades or alternative water sourcing.';
  else if (weakest?.name === 'Crop Selection') advice = 'Suggesting crop-specific revenue protection to protect against BOTH yield loss and market price fluctuations.';
  
  return `Recommendation: ${recStrategy}. Primary Driver: ${primaryDriverText} deficiency. ${advice}`;
}

function generateRecommendations(factors: FactorScore[], overallScore: number): string[] {
  const recs: string[] = [];
  const sorted = [...factors].sort((a, b) => a.score - b.score);

  // Specific recommendations per weak factor
  sorted.forEach(f => {
    if (f.score < 40) {
      switch (f.name) {
        case 'Soil Health':
          recs.push('Conduct comprehensive soil testing and consider organic amendments, cover crops, or pH correction to improve soil health.');
          break;
        case 'Climate Exposure':
          recs.push('Diversify crop planning based on seasonal weather forecasts. Consider climate-resilient varieties adapted to your region.');
          break;
        case 'Irrigation':
          recs.push('Invest in irrigation infrastructure upgrades — drip or sprinkler systems can significantly reduce water stress risk.');
          break;
        case 'Crop Selection':
          recs.push('Consider switching to more resilient crop varieties with lower pest susceptibility and water requirements.');
          break;
      }
    }
  });

  if (overallScore > 50) {
    recs.push('Given the elevated risk, maintain adequate insurance coverage and review your policy annually as conditions change.');
  }

  if (recs.length === 0) {
    recs.push('Your farm is well-managed. Continue current practices and review risk factors seasonally to maintain your favorable profile.');
  }

  return recs;
}
