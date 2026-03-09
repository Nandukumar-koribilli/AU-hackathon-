// Risk Scenario Simulation Engine

import { FarmInput, assessRisk, RiskAssessment } from './riskEngine';

export type ScenarioType = 'drought' | 'flood' | 'pest_outbreak' | 'frost' | 'heatwave' | 'rainfall_deficit';
export type Severity = 'mild' | 'moderate' | 'severe';

export interface Scenario {
  type: ScenarioType;
  severity: Severity;
  label: string;
  description: string;
  icon: string;
}

export interface ScenarioResult {
  scenario: Scenario;
  baselineAssessment: RiskAssessment;
  scenarioAssessment: RiskAssessment;
  riskDelta: number;
  factorDeltas: { name: string; delta: number; baseScore: number; newScore: number }[];
}

export const AVAILABLE_SCENARIOS: Scenario[] = [
  {
    type: 'drought',
    severity: 'mild',
    label: 'Mild Drought',
    description: '20% rainfall reduction, moderate water stress',
    icon: '☀️',
  },
  {
    type: 'drought',
    severity: 'moderate',
    label: 'Moderate Drought',
    description: '40% rainfall reduction, significant moisture deficit',
    icon: '🏜️',
  },
  {
    type: 'drought',
    severity: 'severe',
    label: 'Severe Drought',
    description: '60% rainfall reduction, critical water shortage',
    icon: '💀',
  },
  {
    type: 'flood',
    severity: 'mild',
    label: 'Light Flooding',
    description: 'Excess rainfall causing temporary waterlogging',
    icon: '🌧️',
  },
  {
    type: 'flood',
    severity: 'moderate',
    label: 'Moderate Flooding',
    description: 'Significant excess rainfall, prolonged waterlogging',
    icon: '🌊',
  },
  {
    type: 'flood',
    severity: 'severe',
    label: 'Severe Flooding',
    description: 'Extreme rainfall, widespread inundation',
    icon: '⛈️',
  },
  {
    type: 'pest_outbreak',
    severity: 'mild',
    label: 'Localized Pest Attack',
    description: 'Minor pest infestation in one area',
    icon: '🐛',
  },
  {
    type: 'pest_outbreak',
    severity: 'moderate',
    label: 'Regional Pest Outbreak',
    description: 'Widespread pest infestation requiring intervention',
    icon: '🦗',
  },
  {
    type: 'pest_outbreak',
    severity: 'severe',
    label: 'Major Pest Epidemic',
    description: 'Severe pest epidemic affecting entire crop',
    icon: '🐝',
  },
  {
    type: 'frost',
    severity: 'mild',
    label: 'Light Frost',
    description: 'Brief temperature drops below freezing',
    icon: '❄️',
  },
  {
    type: 'frost',
    severity: 'severe',
    label: 'Severe Frost',
    description: 'Extended freezing temperatures causing crop damage',
    icon: '🥶',
  },
  {
    type: 'heatwave',
    severity: 'moderate',
    label: 'Heatwave',
    description: 'Extended period of extreme heat (>40°C)',
    icon: '🔥',
  },
  {
    type: 'heatwave',
    severity: 'severe',
    label: 'Extreme Heatwave',
    description: 'Prolonged extreme heat (>45°C) causing heat stress',
    icon: '🌡️',
  },
];

const SEVERITY_MULTIPLIER: Record<Severity, number> = {
  mild: 0.3,
  moderate: 0.6,
  severe: 1.0,
};

function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

function applyScenario(farm: FarmInput, scenario: Scenario): FarmInput {
  const modified = deepClone(farm);
  const mult = SEVERITY_MULTIPLIER[scenario.severity];

  switch (scenario.type) {
    case 'drought':
      // Reduce rainfall, increase drought risk, decrease irrigation reliability
      modified.climate.rainfallMM *= (1 - 0.6 * mult);
      modified.climate.droughtRiskIndex = Math.min(100, modified.climate.droughtRiskIndex + 40 * mult);
      modified.climate.rainfallVariability = Math.min(100, modified.climate.rainfallVariability + 25 * mult);
      modified.irrigation.reliability = Math.max(0, modified.irrigation.reliability - 30 * mult);
      if (mult > 0.5) {
        modified.soil.drainage = Math.min(100, modified.soil.drainage + 10); // dry soil drains better but nutrients leach
        modified.soil.nutrientIndex = Math.max(0, modified.soil.nutrientIndex - 15 * mult);
      }
      break;

    case 'flood':
      // Increase rainfall, flood risk, reduce drainage
      modified.climate.rainfallMM *= (1 + 0.8 * mult);
      modified.climate.floodRiskIndex = Math.min(100, modified.climate.floodRiskIndex + 50 * mult);
      modified.climate.rainfallVariability = Math.min(100, modified.climate.rainfallVariability + 20 * mult);
      modified.soil.drainage = Math.max(0, modified.soil.drainage - 40 * mult);
      modified.soil.nutrientIndex = Math.max(0, modified.soil.nutrientIndex - 20 * mult);
      modified.soil.organicMatter = Math.max(0, modified.soil.organicMatter - 1.5 * mult);
      break;

    case 'pest_outbreak':
      // Increase pest susceptibility, reduce crop resilience
      modified.crop.pestSusceptibility = Math.min(100, modified.crop.pestSusceptibility + 40 * mult);
      modified.crop.resilience = Math.max(0, modified.crop.resilience - 25 * mult);
      modified.crop.marketVolatility = Math.min(100, modified.crop.marketVolatility + 15 * mult);
      break;

    case 'frost':
      // Reduce temperature, impact crop resilience
      modified.climate.avgTemperature -= 15 * mult;
      modified.crop.resilience = Math.max(0, modified.crop.resilience - 20 * mult);
      modified.soil.organicMatter = Math.max(0, modified.soil.organicMatter - 0.5 * mult);
      break;

    case 'heatwave':
      // Increase temperature, increase water demand, reduce irrigation reliability
      modified.climate.avgTemperature += 10 * mult;
      modified.irrigation.reliability = Math.max(0, modified.irrigation.reliability - 20 * mult);
      modified.crop.resilience = Math.max(0, modified.crop.resilience - 15 * mult);
      modified.climate.droughtRiskIndex = Math.min(100, modified.climate.droughtRiskIndex + 20 * mult);
      break;

    case 'rainfall_deficit':
      modified.climate.rainfallMM *= (1 - 0.4 * mult);
      modified.climate.rainfallVariability = Math.min(100, modified.climate.rainfallVariability + 30 * mult);
      modified.irrigation.reliability = Math.max(0, modified.irrigation.reliability - 15 * mult);
      break;
  }

  return modified;
}

export function simulateScenario(farm: FarmInput, scenario: Scenario): ScenarioResult {
  const baselineAssessment = assessRisk(farm);
  const modifiedFarm = applyScenario(farm, scenario);
  const scenarioAssessment = assessRisk(modifiedFarm);

  const factorDeltas = baselineAssessment.factors.map((baseFactor, i) => ({
    name: baseFactor.name,
    delta: scenarioAssessment.factors[i].score - baseFactor.score,
    baseScore: baseFactor.score,
    newScore: scenarioAssessment.factors[i].score,
  }));

  return {
    scenario,
    baselineAssessment,
    scenarioAssessment,
    riskDelta: scenarioAssessment.overallScore - baselineAssessment.overallScore,
    factorDeltas,
  };
}

export function simulateMultipleScenarios(farm: FarmInput, scenarios: Scenario[]): ScenarioResult[] {
  return scenarios.map(s => simulateScenario(farm, s));
}
