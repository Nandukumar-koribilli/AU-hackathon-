// Insurance Recommendation Module — Coverage Strategy Engine

import { RiskAssessment, FactorScore } from './riskEngine';

export type InsuranceTier = 'Basic' | 'Standard' | 'Premium' | 'Comprehensive';

export interface InsurancePlan {
  tier: InsuranceTier;
  name: string;
  description: string;
  premiumPerAcre: number;
  coveragePercent: number;
  deductiblePercent: number;
  maxPayout: number;
  coveredRisks: string[];
  addOns: string[];
  recommended: boolean;
  matchScore: number;
}

export interface CoverageStrategy {
  id: string;
  title: string;
  description: string;
  icon: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  estimatedImpact: string;
  actions: string[];
  relatedFactors: string[];
}

export interface CoverageGap {
  riskName: string;
  severity: 'high' | 'medium' | 'low';
  currentCoverage: string;
  recommendedCoverage: string;
  explanation: string;
}

export interface SeasonalAdvice {
  season: string;
  advice: string;
  urgency: 'immediate' | 'upcoming' | 'plan-ahead';
}

export interface InsuranceRecommendation {
  plans: InsurancePlan[];
  bestPlan: InsurancePlan;
  estimatedAnnualPremium: number;
  riskLevel: string;
  keyInsights: string[];
  coverageStrategies: CoverageStrategy[];
  coverageGaps: CoverageGap[];
  seasonalAdvice: SeasonalAdvice[];
  premiumBreakdown: { factor: string; contribution: number; amount: number }[];
}

const BASE_PLANS: Omit<InsurancePlan, 'premiumPerAcre' | 'recommended' | 'matchScore'>[] = [
  {
    tier: 'Basic',
    name: 'Kisan Shield Basic',
    description: 'Essential coverage against major natural disasters only. Ideal for low-risk farms.',
    coveragePercent: 50,
    deductiblePercent: 25,
    maxPayout: 25000,
    coveredRisks: ['Drought', 'Flood', 'Cyclone'],
    addOns: [],
  },
  {
    tier: 'Standard',
    name: 'Kisan Shield Standard',
    description: 'Balanced coverage for common agricultural risks with moderate premiums.',
    coveragePercent: 70,
    deductiblePercent: 15,
    maxPayout: 50000,
    coveredRisks: ['Drought', 'Flood', 'Cyclone', 'Pest Damage', 'Frost'],
    addOns: ['Revenue Protection'],
  },
  {
    tier: 'Premium',
    name: 'Kisan Shield Premium',
    description: 'Comprehensive coverage for farms with elevated risk profiles or high-value crops.',
    coveragePercent: 85,
    deductiblePercent: 10,
    maxPayout: 100000,
    coveredRisks: ['Drought', 'Flood', 'Cyclone', 'Pest Damage', 'Frost', 'Heatwave', 'Hail'],
    addOns: ['Revenue Protection', 'Replanting Cost', 'Equipment Coverage'],
  },
  {
    tier: 'Comprehensive',
    name: 'Kisan Shield Comprehensive',
    description: 'Maximum protection with lowest deductibles. For critical-risk farms or premium crops.',
    coveragePercent: 95,
    deductiblePercent: 5,
    maxPayout: 200000,
    coveredRisks: ['Drought', 'Flood', 'Cyclone', 'Pest Damage', 'Frost', 'Heatwave', 'Hail', 'Disease', 'Market Crash'],
    addOns: ['Revenue Protection', 'Replanting Cost', 'Equipment Coverage', 'Livelihood Support', 'Preventive Spraying'],
  },
];

function calculatePremium(basePremium: number, riskScore: number, tier: InsuranceTier): number {
  const tierMultipliers: Record<InsuranceTier, number> = {
    Basic: 1.0, Standard: 1.8, Premium: 3.0, Comprehensive: 4.5,
  };
  const riskMultiplier = 0.6 + (riskScore / 100) * 1.4;
  return Math.round(basePremium * tierMultipliers[tier] * riskMultiplier);
}

function calculateMatchScore(riskScore: number, tier: InsuranceTier): number {
  const idealRanges: Record<InsuranceTier, [number, number]> = {
    Basic: [0, 25], Standard: [20, 50], Premium: [45, 75], Comprehensive: [70, 100],
  };
  const [low, high] = idealRanges[tier];
  if (riskScore >= low && riskScore <= high) return 95;
  const dist = riskScore < low ? low - riskScore : riskScore - high;
  return Math.max(10, 95 - dist * 3);
}

// Generate coverage strategies based on risk profile
function generateCoverageStrategies(assessment: RiskAssessment): CoverageStrategy[] {
  const strategies: CoverageStrategy[] = [];
  const sortedFactors = [...assessment.factors].sort((a, b) => a.score - b.score);
  const weakest = sortedFactors[0];
  const secondWeakest = sortedFactors[1];

  // Strategy 1: Address the weakest factor
  if (weakest && weakest.score < 50) {
    const strategyMap: Record<string, CoverageStrategy> = {
      'Soil Health': {
        id: 'soil-shield',
        title: 'Soil Degradation Shield',
        description: `Your soil health score (${weakest.score}/100) is a primary risk driver. Protect against crop failures caused by nutrient depletion, pH imbalance, or poor drainage.`,
        icon: '🌱',
        priority: weakest.score < 25 ? 'critical' : 'high',
        estimatedImpact: `Could reduce crop loss risk by ${Math.round(30 + (50 - weakest.score) * 0.5)}%`,
        actions: [
          'Add soil degradation rider to your insurance policy',
          'Opt for coverage that includes yield-based triggers rather than weather-only triggers',
          'Consider micro-insurance for nutrient deficiency losses',
        ],
        relatedFactors: ['Soil Health'],
      },
      'Climate Exposure': {
        id: 'climate-resilience',
        title: 'Climate Resilience Coverage',
        description: `Climate exposure (${weakest.score}/100) substantially elevates your risk. Adopt a weather-indexed insurance strategy to cover drought, excess rainfall, and temperature anomalies.`,
        icon: '🌦️',
        priority: weakest.score < 25 ? 'critical' : 'high',
        estimatedImpact: `Weather-indexed plans could provide ${Math.round(20 + (50 - weakest.score) * 0.6)}% faster claim settlements`,
        actions: [
          'Select a weather-indexed insurance plan with automatic payout triggers',
          'Add parametric coverage tied to local weather station data',
          'Bundle drought and flood coverage for comprehensive climate protection',
        ],
        relatedFactors: ['Climate Exposure'],
      },
      'Irrigation': {
        id: 'water-security',
        title: 'Water Security Strategy',
        description: `Irrigation reliability (${weakest.score}/100) is low, leaving your crops vulnerable during dry spells. Secure coverage against irrigation failure and water shortage.`,
        icon: '💧',
        priority: weakest.score < 25 ? 'critical' : 'high',
        estimatedImpact: `Irrigation failure coverage could protect up to ₹${Math.round((50 - weakest.score) * 1000).toLocaleString('en-IN')}/acre in losses`,
        actions: [
          'Add irrigation failure rider to protect against borewell dry-ups or canal disruption',
          'Consider rainfed crop insurance variants optimized for low-irrigation farms',
          'Bundle with water-deficit triggered parametric insurance',
        ],
        relatedFactors: ['Irrigation'],
      },
      'Crop Selection': {
        id: 'crop-protection',
        title: 'Crop-Specific Protection Plan',
        description: `Your crop selection score (${weakest.score}/100) indicates vulnerability from pest susceptibility, market volatility, or high water demand. Tailor your coverage accordingly.`,
        icon: '🌾',
        priority: weakest.score < 25 ? 'critical' : 'high',
        estimatedImpact: `Crop-specific coverage could offset ${Math.round(25 + (50 - weakest.score) * 0.4)}% of potential revenue loss`,
        actions: [
          'Add pest and disease-specific coverage for your crop type',
          'Consider revenue protection insurance to guard against market price crashes',
          'Evaluate replanting cost coverage for high-investment crops',
        ],
        relatedFactors: ['Crop Selection'],
      },
    };
    if (strategyMap[weakest.name]) {
      strategies.push(strategyMap[weakest.name]);
    }
  }

  // Strategy 2: Multi-factor interaction strategy
  if (secondWeakest && secondWeakest.score < 60) {
    strategies.push({
      id: 'multi-risk',
      title: 'Multi-Risk Layered Coverage',
      description: `Both ${weakest?.name} and ${secondWeakest.name} show weaknesses. When multiple risk factors interact — for instance, poor soil + drought — losses can compound exponentially. A layered approach is essential.`,
      icon: '🛡️',
      priority: 'high',
      estimatedImpact: 'Layered coverage prevents catastrophic uninsured losses from compound events',
      actions: [
        'Combine base crop insurance with a top-up parametric policy',
        'Add a catastrophe cover layer for extreme compound events',
        `Ensure both ${weakest?.name} and ${secondWeakest.name} risks are explicitly covered`,
        'Consider area-yield indexed policy as a safety net alongside individual coverage',
      ],
      relatedFactors: [weakest?.name || '', secondWeakest.name],
    });
  }

  // Strategy 3: Seasonal timing strategy
  strategies.push({
    id: 'seasonal-timing',
    title: 'Seasonal Coverage Optimization',
    description: 'Align your insurance enrollment with crop cycles to maximize coverage efficiency and avoid gaps during critical growth stages.',
    icon: '📅',
    priority: 'medium',
    estimatedImpact: 'Proper timing ensures zero coverage gaps during peak vulnerability windows',
    actions: [
      'Enroll at least 2 weeks before sowing season begins',
      'Ensure policy covers the full crop cycle from sowing to post-harvest',
      'Verify claim window deadlines — most policies require reporting within 72 hours of loss event',
      'Consider separate pre-sowing and post-harvest coverage if available',
    ],
    relatedFactors: [],
  });

  // Strategy 4: Premium optimization
  if (assessment.overallScore <= 50) {
    strategies.push({
      id: 'premium-optimize',
      title: 'Premium Reduction Strategy',
      description: 'Your moderate-to-low risk profile opens opportunities to reduce insurance costs while maintaining adequate coverage.',
      icon: '💰',
      priority: 'low',
      estimatedImpact: 'Could save 10-25% on annual premiums through optimization',
      actions: [
        'Bundle multiple coverage types with the same insurer for multi-policy discounts',
        'Increase deductible slightly to lower premium costs — your risk profile supports it',
        'Provide documented proof of irrigation backup or soil improvement for no-claim bonuses',
        'Join a farmer cooperative for group insurance rates',
      ],
      relatedFactors: [],
    });
  }

  // Strategy 5: High-value protection for critical risk
  if (assessment.overallScore > 65) {
    strategies.push({
      id: 'max-protection',
      title: 'Maximum Protection Protocol',
      description: 'Your farm is in the high-risk zone. Prioritize maximizing coverage to prevent devastating financial losses from crop failure.',
      icon: '🚨',
      priority: 'critical',
      estimatedImpact: 'Prevents potential uninsured losses exceeding ₹1,00,000/acre',
      actions: [
        'Select the highest coverage tier your budget allows — at minimum 85% coverage',
        'Add livelihood protection insurance for income continuity during crop failures',
        'Consider credit-linked insurance if your farm has outstanding agricultural loans',
        'Maintain an emergency reserve fund alongside insurance for deductible payments',
        'Explore government subsidy schemes (PMFBY) to offset high premium costs',
      ],
      relatedFactors: [],
    });
  }

  return strategies;
}

// Generate coverage gaps
function generateCoverageGaps(assessment: RiskAssessment, bestPlan: InsurancePlan): CoverageGap[] {
  const gaps: CoverageGap[] = [];
  const factors = assessment.factors;

  const climateScore = factors.find(f => f.name === 'Climate Exposure')?.score ?? 50;
  const irrigationScore = factors.find(f => f.name === 'Irrigation')?.score ?? 50;
  const cropScore = factors.find(f => f.name === 'Crop Selection')?.score ?? 50;
  const soilScore = factors.find(f => f.name === 'Soil Health')?.score ?? 50;

  if (climateScore < 40 && !bestPlan.coveredRisks.includes('Heatwave')) {
    gaps.push({
      riskName: 'Heatwave / Temperature Stress',
      severity: 'high',
      currentCoverage: 'Not covered in current plan',
      recommendedCoverage: 'Add temperature-triggered parametric coverage',
      explanation: `With a climate exposure score of ${climateScore}/100, temperature extremes pose a real threat that isn't covered under basic plans.`,
    });
  }

  if (irrigationScore < 50) {
    gaps.push({
      riskName: 'Irrigation / Water Supply Failure',
      severity: irrigationScore < 25 ? 'high' : 'medium',
      currentCoverage: 'Partially covered via drought clause',
      recommendedCoverage: 'Add dedicated irrigation failure rider',
      explanation: `Irrigation score of ${irrigationScore}/100 means water supply disruption is likely. Standard drought coverage may not trigger if rainfall is normal but local water sources fail.`,
    });
  }

  if (cropScore < 45 && !bestPlan.coveredRisks.includes('Disease')) {
    gaps.push({
      riskName: 'Crop Disease / Pest Epidemic',
      severity: 'medium',
      currentCoverage: bestPlan.coveredRisks.includes('Pest Damage') ? 'Basic pest coverage included' : 'Not covered',
      recommendedCoverage: 'Upgrade to include disease-specific and epidemic-level pest coverage',
      explanation: `Your crop selection score (${cropScore}/100) suggests high pest susceptibility. Basic pest coverage may not be sufficient for epidemic-level outbreaks.`,
    });
  }

  if (soilScore < 40) {
    gaps.push({
      riskName: 'Soil Degradation / Yield Loss',
      severity: 'medium',
      currentCoverage: 'Not explicitly covered',
      recommendedCoverage: 'Add yield-based trigger coverage alongside weather triggers',
      explanation: `Soil health at ${soilScore}/100 can silently reduce yields even in normal weather. Weather-only triggered policies may not compensate for soil-driven losses.`,
    });
  }

  if (assessment.overallScore > 60 && bestPlan.coveragePercent < 85) {
    gaps.push({
      riskName: 'Overall Coverage Shortfall',
      severity: 'high',
      currentCoverage: `${bestPlan.coveragePercent}% coverage`,
      recommendedCoverage: 'Upgrade to 85-95% coverage for high-risk profile',
      explanation: `Your risk score of ${assessment.overallScore}/100 warrants higher coverage than ${bestPlan.coveragePercent}%. Consider upgrading to premium or comprehensive tier.`,
    });
  }

  return gaps;
}

// Generate seasonal advice
function generateSeasonalAdvice(assessment: RiskAssessment): SeasonalAdvice[] {
  const advice: SeasonalAdvice[] = [];
  const climateScore = assessment.factors.find(f => f.name === 'Climate Exposure')?.score ?? 50;

  advice.push({
    season: 'Kharif (Monsoon: Jun–Oct)',
    advice: climateScore < 50
      ? 'HIGH PRIORITY: Enroll in crop insurance before May 31. Your climate exposure makes monsoon-season coverage critical. Opt for flood + excess rainfall riders.'
      : 'Standard enrollment recommended by May 31. Ensure flood coverage is included given monsoon variability.',
    urgency: 'immediate',
  });

  advice.push({
    season: 'Rabi (Winter: Oct–Mar)',
    advice: 'Enroll by September 30 for Rabi coverage. Add frost protection if growing wheat, chickpea, or mustard. Consider hailstorm riders for standing crops.',
    urgency: 'upcoming',
  });

  advice.push({
    season: 'Zaid (Summer: Mar–Jun)',
    advice: 'Summer crops face heat stress and water scarcity. Ensure irrigation failure coverage is active. Consider parametric heat-index triggered policies.',
    urgency: 'plan-ahead',
  });

  return advice;
}

// Premium breakdown
function generatePremiumBreakdown(assessment: RiskAssessment, totalPremium: number): { factor: string; contribution: number; amount: number }[] {
  const totalWeightedRisk = assessment.factors.reduce((sum, f) => sum + (100 - f.score) * f.weight, 0);
  
  return assessment.factors.map(f => {
    const factorRisk = (100 - f.score) * f.weight;
    const contribution = totalWeightedRisk > 0 ? Math.round((factorRisk / totalWeightedRisk) * 100) : 25;
    return {
      factor: f.name,
      contribution,
      amount: Math.round(totalPremium * (contribution / 100)),
    };
  });
}

export function generateRecommendations(assessment: RiskAssessment, acreage: number): InsuranceRecommendation {
  const basePremium = 500;

  const plans: InsurancePlan[] = BASE_PLANS.map(plan => {
    const premium = calculatePremium(basePremium, assessment.overallScore, plan.tier);
    const matchScore = calculateMatchScore(assessment.overallScore, plan.tier);

    const topRiskFactors = [...assessment.factors].sort((a, b) => a.score - b.score);
    const additionalAddOns: string[] = [];

    if (topRiskFactors[0]?.name === 'Climate Exposure' && plan.tier !== 'Basic') {
      additionalAddOns.push('Weather Index Trigger');
    }
    if (topRiskFactors[0]?.name === 'Irrigation' && plan.tier !== 'Basic') {
      additionalAddOns.push('Irrigation Failure Cover');
    }

    return {
      ...plan,
      premiumPerAcre: premium,
      addOns: [...plan.addOns, ...additionalAddOns],
      recommended: false,
      matchScore,
    };
  });

  const bestPlan = plans.reduce((best, plan) =>
    plan.matchScore > best.matchScore ? plan : best, plans[0]);
  bestPlan.recommended = true;

  const estimatedAnnualPremium = bestPlan.premiumPerAcre * acreage;
  const keyInsights = generateInsights(assessment, bestPlan);
  const coverageStrategies = generateCoverageStrategies(assessment);
  const coverageGaps = generateCoverageGaps(assessment, bestPlan);
  const seasonalAdvice = generateSeasonalAdvice(assessment);
  const premiumBreakdown = generatePremiumBreakdown(assessment, estimatedAnnualPremium);

  return {
    plans,
    bestPlan,
    estimatedAnnualPremium,
    riskLevel: assessment.riskLevel,
    keyInsights,
    coverageStrategies,
    coverageGaps,
    seasonalAdvice,
    premiumBreakdown,
  };
}

function generateInsights(assessment: RiskAssessment, bestPlan: InsurancePlan): string[] {
  const insights: string[] = [];
  const weakestFactor = [...assessment.factors].sort((a, b) => a.score - b.score)[0];
  const strongestFactor = [...assessment.factors].sort((a, b) => b.score - a.score)[0];

  insights.push(
    `Your farm's overall risk score is ${assessment.overallScore}/100 (${assessment.riskLevel}), suggesting ${bestPlan.tier} coverage.`
  );

  if (weakestFactor) {
    insights.push(
      `${weakestFactor.name} (${weakestFactor.score}/100) is your weakest factor — improving this could reduce premiums by up to 20%.`
    );
  }

  if (strongestFactor && strongestFactor.score >= 70) {
    insights.push(
      `${strongestFactor.name} (${strongestFactor.score}/100) is strong — this helps keep your overall premium lower.`
    );
  }

  if (assessment.overallScore > 60) {
    insights.push(
      `Given your elevated risk profile, consider climate-resilient crop varieties to lower future premiums.`
    );
  }

  if (assessment.overallScore <= 30) {
    insights.push(
      `Your farm has a favorable risk profile! You may qualify for discounted premium rates.`
    );
  }

  return insights;
}
