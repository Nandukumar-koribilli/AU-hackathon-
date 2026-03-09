// Multi-Factor Crop Insurance Risk Scoring Engine

export interface SoilHealthParams {
  ph: number;           // 0-14, optimal 6-7.5
  organicMatter: number; // 0-10% 
  nutrientIndex: number; // 0-100
  drainage: number;      // 0-100 (0=waterlogged, 100=excellent)
}

export interface ClimateParams {
  avgTemperature: number;    // °C
  rainfallMM: number;        // annual mm
  rainfallVariability: number; // 0-100 (coefficient of variation)
  droughtRiskIndex: number;   // 0-100
  floodRiskIndex: number;     // 0-100
}

export interface IrrigationParams {
  sourceType: 'canal' | 'borewell' | 'river' | 'rainfed' | 'drip' | 'sprinkler';
  reliability: number;    // 0-100
  coveragePercent: number; // 0-100
  backupAvailable: boolean;
}

export interface CropParams {
  cropType: string;
  resilience: number;         // 0-100
  pestSusceptibility: number; // 0-100
  marketVolatility: number;   // 0-100
  waterRequirement: 'low' | 'medium' | 'high';
}

export interface FarmInput {
  farmName: string;
  location: string;
  acreage: number;
  soil: SoilHealthParams;
  climate: ClimateParams;
  irrigation: IrrigationParams;
  crop: CropParams;
}

export interface FactorScore {
  name: string;
  score: number;     // 0-100 (100 = lowest risk)
  weight: number;
  weightedScore: number;
  rating: 'Excellent' | 'Good' | 'Moderate' | 'Poor' | 'Critical';
  color: string;
}

export interface RiskAssessment {
  overallScore: number;    // 0-100 (higher = MORE risk)
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Very High' | 'Critical';
  riskColor: string;
  factors: FactorScore[];
  farmInput: FarmInput;
}

// Factor weights (must sum to 1.0)
export const FACTOR_WEIGHTS = {
  soil: 0.25,
  climate: 0.30,
  irrigation: 0.25,
  crop: 0.20,
};

function getRating(score: number): { rating: FactorScore['rating']; color: string } {
  if (score >= 80) return { rating: 'Excellent', color: '#10b981' };
  if (score >= 60) return { rating: 'Good', color: '#34d399' };
  if (score >= 40) return { rating: 'Moderate', color: '#f59e0b' };
  if (score >= 20) return { rating: 'Poor', color: '#f97316' };
  return { rating: 'Critical', color: '#ef4444' };
}

function getRiskLevel(score: number): { level: RiskAssessment['riskLevel']; color: string } {
  if (score <= 20) return { level: 'Low', color: '#10b981' };
  if (score <= 40) return { level: 'Moderate', color: '#34d399' };
  if (score <= 60) return { level: 'High', color: '#f59e0b' };
  if (score <= 80) return { level: 'Very High', color: '#f97316' };
  return { level: 'Critical', color: '#ef4444' };
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, value));
}

// Calculate Soil Health Score (0-100, higher = better/less risky)
function calculateSoilScore(soil: SoilHealthParams): number {
  // pH scoring: optimal is 6.0-7.5
  const phDev = Math.abs(soil.ph - 6.75);
  const phScore = clamp(100 - (phDev * 25));

  // Organic matter: higher is better, optimal > 3%
  const omScore = clamp(soil.organicMatter * 20);

  // Nutrient index directly maps
  const nutrientScore = clamp(soil.nutrientIndex);

  // Drainage directly maps
  const drainageScore = clamp(soil.drainage);

  return Math.round(phScore * 0.25 + omScore * 0.25 + nutrientScore * 0.25 + drainageScore * 0.25);
}

// Calculate Climate Exposure Score (0-100, higher = better/less risky)
function calculateClimateScore(climate: ClimateParams): number {
  // Temperature: optimal 20-30°C for most crops
  const tempDev = Math.abs(climate.avgTemperature - 25);
  const tempScore = clamp(100 - (tempDev * 5));

  // Rainfall: optimal 600-1200mm
  let rainfallScore: number;
  if (climate.rainfallMM >= 600 && climate.rainfallMM <= 1200) {
    rainfallScore = 90;
  } else if (climate.rainfallMM < 600) {
    rainfallScore = clamp((climate.rainfallMM / 600) * 80);
  } else {
    rainfallScore = clamp(90 - ((climate.rainfallMM - 1200) / 20));
  }

  // Variability: lower is better
  const variabilityScore = clamp(100 - climate.rainfallVariability);

  // Drought and flood risk: lower is better
  const droughtScore = clamp(100 - climate.droughtRiskIndex);
  const floodScore = clamp(100 - climate.floodRiskIndex);

  return Math.round(
    tempScore * 0.15 +
    rainfallScore * 0.25 +
    variabilityScore * 0.20 +
    droughtScore * 0.25 +
    floodScore * 0.15
  );
}

// Calculate Irrigation Score (0-100, higher = better/less risky)
function calculateIrrigationScore(irrigation: IrrigationParams): number {
  const sourceScores: Record<string, number> = {
    'drip': 95,
    'sprinkler': 85,
    'canal': 75,
    'river': 70,
    'borewell': 60,
    'rainfed': 25,
  };

  const sourceScore = sourceScores[irrigation.sourceType] || 50;
  const reliabilityScore = clamp(irrigation.reliability);
  const coverageScore = clamp(irrigation.coveragePercent);
  const backupBonus = irrigation.backupAvailable ? 15 : 0;

  return Math.round(
    clamp(sourceScore * 0.30 + reliabilityScore * 0.30 + coverageScore * 0.25 + backupBonus + 10 * 0.15)
  );
}

// Calculate Crop Score (0-100, higher = better/less risky)
function calculateCropScore(crop: CropParams): number {
  const resilienceScore = clamp(crop.resilience);
  const pestScore = clamp(100 - crop.pestSusceptibility);
  const marketScore = clamp(100 - crop.marketVolatility);

  const waterPenalty = crop.waterRequirement === 'high' ? 15 : crop.waterRequirement === 'medium' ? 5 : 0;

  return Math.round(
    clamp(resilienceScore * 0.35 + pestScore * 0.30 + marketScore * 0.20 + (100 - waterPenalty) * 0.15)
  );
}

// Main risk assessment function
export function assessRisk(farm: FarmInput): RiskAssessment {
  const soilScore = calculateSoilScore(farm.soil);
  const climateScore = calculateClimateScore(farm.climate);
  const irrigationScore = calculateIrrigationScore(farm.irrigation);
  const cropScore = calculateCropScore(farm.crop);

  const factors: FactorScore[] = [
    {
      name: 'Soil Health',
      score: soilScore,
      weight: FACTOR_WEIGHTS.soil,
      weightedScore: soilScore * FACTOR_WEIGHTS.soil,
      ...getRating(soilScore),
    },
    {
      name: 'Climate Exposure',
      score: climateScore,
      weight: FACTOR_WEIGHTS.climate,
      weightedScore: climateScore * FACTOR_WEIGHTS.climate,
      ...getRating(climateScore),
    },
    {
      name: 'Irrigation',
      score: irrigationScore,
      weight: FACTOR_WEIGHTS.irrigation,
      weightedScore: irrigationScore * FACTOR_WEIGHTS.irrigation,
      ...getRating(irrigationScore),
    },
    {
      name: 'Crop Selection',
      score: cropScore,
      weight: FACTOR_WEIGHTS.crop,
      weightedScore: cropScore * FACTOR_WEIGHTS.crop,
      ...getRating(cropScore),
    },
  ];

  // Composite score: weighted average (inverted: higher composite = HIGHER risk)
  const compositeGood = factors.reduce((sum, f) => sum + f.weightedScore, 0);
  const overallRisk = Math.round(100 - compositeGood);

  const { level, color } = getRiskLevel(overallRisk);

  return {
    overallScore: overallRisk,
    riskLevel: level,
    riskColor: color,
    factors,
    farmInput: farm,
  };
}
