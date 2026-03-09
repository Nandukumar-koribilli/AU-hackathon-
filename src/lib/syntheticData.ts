// Synthetic Farm Data for Demo/Testing

import { FarmInput } from './riskEngine';

export const CROP_OPTIONS = [
  { name: 'Rice (Paddy)', resilience: 55, pestSusceptibility: 60, marketVolatility: 35, waterRequirement: 'high' as const },
  { name: 'Wheat', resilience: 70, pestSusceptibility: 40, marketVolatility: 25, waterRequirement: 'medium' as const },
  { name: 'Cotton', resilience: 45, pestSusceptibility: 75, marketVolatility: 55, waterRequirement: 'high' as const },
  { name: 'Groundnut', resilience: 65, pestSusceptibility: 45, marketVolatility: 40, waterRequirement: 'low' as const },
  { name: 'Sugarcane', resilience: 60, pestSusceptibility: 50, marketVolatility: 30, waterRequirement: 'high' as const },
  { name: 'Maize', resilience: 65, pestSusceptibility: 50, marketVolatility: 35, waterRequirement: 'medium' as const },
  { name: 'Soybean', resilience: 60, pestSusceptibility: 55, marketVolatility: 45, waterRequirement: 'medium' as const },
  { name: 'Tomato', resilience: 40, pestSusceptibility: 70, marketVolatility: 65, waterRequirement: 'high' as const },
  { name: 'Chilli', resilience: 50, pestSusceptibility: 65, marketVolatility: 55, waterRequirement: 'medium' as const },
  { name: 'Millets (Jowar/Bajra)', resilience: 85, pestSusceptibility: 25, marketVolatility: 20, waterRequirement: 'low' as const },
  { name: 'Pulses (Tur/Moong)', resilience: 70, pestSusceptibility: 40, marketVolatility: 35, waterRequirement: 'low' as const },
  { name: 'Turmeric', resilience: 55, pestSusceptibility: 45, marketVolatility: 50, waterRequirement: 'medium' as const },
];

export const SAMPLE_FARMS: FarmInput[] = [
  {
    farmName: 'Krishna Delta Farm',
    location: 'Andhra Pradesh, Krishna District',
    acreage: 12,
    soil: { ph: 7.0, organicMatter: 3.5, nutrientIndex: 72, drainage: 65 },
    climate: { avgTemperature: 28, rainfallMM: 950, rainfallVariability: 35, droughtRiskIndex: 30, floodRiskIndex: 45 },
    irrigation: { sourceType: 'canal', reliability: 75, coveragePercent: 85, backupAvailable: true },
    crop: { cropType: 'Rice (Paddy)', resilience: 55, pestSusceptibility: 60, marketVolatility: 35, waterRequirement: 'high' },
  },
  {
    farmName: 'Deccan Plateau Plot',
    location: 'Telangana, Nalgonda',
    acreage: 8,
    soil: { ph: 6.2, organicMatter: 2.0, nutrientIndex: 45, drainage: 50 },
    climate: { avgTemperature: 32, rainfallMM: 680, rainfallVariability: 55, droughtRiskIndex: 60, floodRiskIndex: 15 },
    irrigation: { sourceType: 'borewell', reliability: 50, coveragePercent: 60, backupAvailable: false },
    crop: { cropType: 'Cotton', resilience: 45, pestSusceptibility: 75, marketVolatility: 55, waterRequirement: 'high' },
  },
  {
    farmName: 'Vidarbha Cotton Fields',
    location: 'Maharashtra, Yavatmal',
    acreage: 15,
    soil: { ph: 7.8, organicMatter: 1.5, nutrientIndex: 35, drainage: 40 },
    climate: { avgTemperature: 33, rainfallMM: 550, rainfallVariability: 65, droughtRiskIndex: 70, floodRiskIndex: 10 },
    irrigation: { sourceType: 'rainfed', reliability: 20, coveragePercent: 30, backupAvailable: false },
    crop: { cropType: 'Cotton', resilience: 45, pestSusceptibility: 75, marketVolatility: 55, waterRequirement: 'high' },
  },
  {
    farmName: 'Punjab Pride Farm',
    location: 'Punjab, Ludhiana',
    acreage: 20,
    soil: { ph: 6.8, organicMatter: 4.2, nutrientIndex: 82, drainage: 75 },
    climate: { avgTemperature: 24, rainfallMM: 750, rainfallVariability: 25, droughtRiskIndex: 20, floodRiskIndex: 20 },
    irrigation: { sourceType: 'canal', reliability: 85, coveragePercent: 95, backupAvailable: true },
    crop: { cropType: 'Wheat', resilience: 70, pestSusceptibility: 40, marketVolatility: 25, waterRequirement: 'medium' },
  },
  {
    farmName: 'Rayalaseema Dryland',
    location: 'Andhra Pradesh, Anantapur',
    acreage: 10,
    soil: { ph: 8.2, organicMatter: 1.2, nutrientIndex: 30, drainage: 70 },
    climate: { avgTemperature: 30, rainfallMM: 450, rainfallVariability: 70, droughtRiskIndex: 80, floodRiskIndex: 5 },
    irrigation: { sourceType: 'rainfed', reliability: 15, coveragePercent: 20, backupAvailable: false },
    crop: { cropType: 'Groundnut', resilience: 65, pestSusceptibility: 45, marketVolatility: 40, waterRequirement: 'low' },
  },
  {
    farmName: 'Cauvery Belt Farm',
    location: 'Tamil Nadu, Thanjavur',
    acreage: 6,
    soil: { ph: 6.5, organicMatter: 3.8, nutrientIndex: 78, drainage: 60 },
    climate: { avgTemperature: 29, rainfallMM: 1100, rainfallVariability: 30, droughtRiskIndex: 25, floodRiskIndex: 35 },
    irrigation: { sourceType: 'canal', reliability: 80, coveragePercent: 90, backupAvailable: true },
    crop: { cropType: 'Rice (Paddy)', resilience: 55, pestSusceptibility: 60, marketVolatility: 35, waterRequirement: 'high' },
  },
  {
    farmName: 'Millet Highland',
    location: 'Karnataka, Raichur',
    acreage: 14,
    soil: { ph: 7.2, organicMatter: 2.5, nutrientIndex: 55, drainage: 75 },
    climate: { avgTemperature: 27, rainfallMM: 600, rainfallVariability: 40, droughtRiskIndex: 45, floodRiskIndex: 10 },
    irrigation: { sourceType: 'borewell', reliability: 55, coveragePercent: 50, backupAvailable: false },
    crop: { cropType: 'Millets (Jowar/Bajra)', resilience: 85, pestSusceptibility: 25, marketVolatility: 20, waterRequirement: 'low' },
  },
];

export const IRRIGATION_TYPES = [
  { value: 'canal', label: 'Canal Irrigation' },
  { value: 'borewell', label: 'Borewell / Tubewell' },
  { value: 'river', label: 'River / Stream' },
  { value: 'rainfed', label: 'Rainfed (No Irrigation)' },
  { value: 'drip', label: 'Drip Irrigation' },
  { value: 'sprinkler', label: 'Sprinkler System' },
] as const;

export const REGIONS = [
  'Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Karnataka',
  'Maharashtra', 'Punjab', 'Haryana', 'Uttar Pradesh',
  'Madhya Pradesh', 'Rajasthan', 'Gujarat', 'Bihar',
  'West Bengal', 'Odisha', 'Kerala',
];

export function getDefaultFarmInput(): FarmInput {
  return {
    farmName: '',
    location: '',
    acreage: 5,
    soil: { ph: 6.5, organicMatter: 2.5, nutrientIndex: 50, drainage: 60 },
    climate: { avgTemperature: 27, rainfallMM: 800, rainfallVariability: 40, droughtRiskIndex: 35, floodRiskIndex: 25 },
    irrigation: { sourceType: 'borewell', reliability: 60, coveragePercent: 70, backupAvailable: false },
    crop: { cropType: 'Rice (Paddy)', resilience: 55, pestSusceptibility: 60, marketVolatility: 35, waterRequirement: 'high' },
  };
}
