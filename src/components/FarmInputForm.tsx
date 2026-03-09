'use client';

import { useState } from 'react';
import { FarmInput } from '@/lib/riskEngine';
import { CROP_OPTIONS, IRRIGATION_TYPES, REGIONS, SAMPLE_FARMS } from '@/lib/syntheticData';

interface FarmInputFormProps {
  initialData: FarmInput;
  onSubmit: (data: FarmInput) => void;
  isLoading: boolean;
  onBack: () => void;
}

export default function FarmInputForm({ initialData, onSubmit, isLoading, onBack }: FarmInputFormProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FarmInput>(initialData);

  const steps = ['Basic Info', 'Soil Health', 'Climate', 'Irrigation', 'Crop Selection'];

  const updateData = (path: string, value: unknown) => {
    setData(prev => {
      const newData = JSON.parse(JSON.stringify(prev));
      const keys = path.split('.');
      let obj = newData;
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return newData;
    });
  };

  const handleCropSelect = (cropName: string) => {
    const crop = CROP_OPTIONS.find(c => c.name === cropName);
    if (crop) {
      updateData('crop.cropType', crop.name);
      updateData('crop.resilience', crop.resilience);
      updateData('crop.pestSusceptibility', crop.pestSusceptibility);
      updateData('crop.marketVolatility', crop.marketVolatility);
      updateData('crop.waterRequirement', crop.waterRequirement);
    }
  };

  const handlePreset = (farm: FarmInput) => {
    setData(farm);
    setStep(0);
  };

  const handleSubmit = () => {
    onSubmit(data);
  };

  return (
    <div className="max-w-3xl mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-8 animate-fade-in">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-300 text-sm mb-4 inline-flex items-center gap-1 transition-colors">
          ← Back to Home
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Farm Risk Assessment</h2>
        <p className="text-gray-400">Enter your farm details to generate a comprehensive risk analysis</p>
      </div>

      {/* Quick Presets */}
      <div className="mb-6 animate-slide-up">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Start — Load Sample Farm</p>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_FARMS.slice(0, 5).map((farm, i) => (
            <button
              key={i}
              onClick={() => handlePreset(farm)}
              className="px-3 py-1.5 glass rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              {farm.farmName}
            </button>
          ))}
        </div>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-8 glass-card rounded-xl p-3 animate-slide-up">
        {steps.map((s, i) => (
          <button
            key={i}
            onClick={() => setStep(i)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all flex-1 justify-center ${
              i === step
                ? 'bg-brand-500/20 text-brand-400'
                : i < step
                ? 'text-brand-600'
                : 'text-gray-600'
            }`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
              i === step ? 'bg-brand-500 text-white' : i < step ? 'bg-brand-800 text-brand-400' : 'bg-white/5 text-gray-600'
            }`}>
              {i < step ? '✓' : i + 1}
            </span>
            <span className="hidden sm:inline">{s}</span>
          </button>
        ))}
      </div>

      {/* Form Content */}
      <div className="glass-card rounded-2xl p-6 md:p-8 animate-scale-in">
        {step === 0 && (
          <div className="space-y-5">
            <h3 className="text-xl font-bold text-white mb-4">Basic Information</h3>
            <FormField label="Farm Name">
              <input
                type="text"
                value={data.farmName}
                onChange={e => updateData('farmName', e.target.value)}
                placeholder="e.g. Green Valley Farm"
                className="w-full"
              />
            </FormField>
            <FormField label="Location / Region">
              <select value={data.location} onChange={e => updateData('location', e.target.value)} className="w-full">
                <option value="">Select Region</option>
                {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </FormField>
            <FormField label={`Farm Size: ${data.acreage} acres`}>
              <input type="range" min="1" max="100" value={data.acreage} onChange={e => updateData('acreage', Number(e.target.value))} className="w-full" />
              <div className="flex justify-between text-[10px] text-gray-600 mt-1"><span>1 acre</span><span>100 acres</span></div>
            </FormField>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h3 className="text-xl font-bold text-white mb-4">Soil Health Parameters</h3>
            <SliderField label="Soil pH" value={data.soil.ph} min={4} max={10} step={0.1} onChange={v => updateData('soil.ph', v)} hint="Optimal: 6.0–7.5" />
            <SliderField label="Organic Matter (%)" value={data.soil.organicMatter} min={0} max={8} step={0.1} onChange={v => updateData('soil.organicMatter', v)} hint="Higher is better (>3% ideal)" />
            <SliderField label="Nutrient Index" value={data.soil.nutrientIndex} min={0} max={100} step={1} onChange={v => updateData('soil.nutrientIndex', v)} hint="Composite NPK score" />
            <SliderField label="Drainage Quality" value={data.soil.drainage} min={0} max={100} step={1} onChange={v => updateData('soil.drainage', v)} hint="0=waterlogged, 100=excellent" />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h3 className="text-xl font-bold text-white mb-4">Climate Exposure</h3>
            <SliderField label="Avg. Temperature (°C)" value={data.climate.avgTemperature} min={10} max={45} step={1} onChange={v => updateData('climate.avgTemperature', v)} hint="Annual average" />
            <SliderField label="Annual Rainfall (mm)" value={data.climate.rainfallMM} min={100} max={3000} step={10} onChange={v => updateData('climate.rainfallMM', v)} hint="600–1200mm optimal for most crops" />
            <SliderField label="Rainfall Variability" value={data.climate.rainfallVariability} min={0} max={100} step={1} onChange={v => updateData('climate.rainfallVariability', v)} hint="Higher = more unpredictable" />
            <SliderField label="Drought Risk Index" value={data.climate.droughtRiskIndex} min={0} max={100} step={1} onChange={v => updateData('climate.droughtRiskIndex', v)} hint="Historical drought probability" />
            <SliderField label="Flood Risk Index" value={data.climate.floodRiskIndex} min={0} max={100} step={1} onChange={v => updateData('climate.floodRiskIndex', v)} hint="Historical flood probability" />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h3 className="text-xl font-bold text-white mb-4">Irrigation System</h3>
            <FormField label="Irrigation Source">
              <select value={data.irrigation.sourceType} onChange={e => updateData('irrigation.sourceType', e.target.value)} className="w-full">
                {IRRIGATION_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </FormField>
            <SliderField label="Reliability" value={data.irrigation.reliability} min={0} max={100} step={1} onChange={v => updateData('irrigation.reliability', v)} hint="Water supply consistency" />
            <SliderField label="Coverage (%)" value={data.irrigation.coveragePercent} min={0} max={100} step={1} onChange={v => updateData('irrigation.coveragePercent', v)} hint="% of farm irrigated" />
            <FormField label="Backup Water Source">
              <div className="flex gap-3">
                <button
                  onClick={() => updateData('irrigation.backupAvailable', true)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    data.irrigation.backupAvailable ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30' : 'glass text-gray-500'
                  }`}
                >
                  ✓ Available
                </button>
                <button
                  onClick={() => updateData('irrigation.backupAvailable', false)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    !data.irrigation.backupAvailable ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'glass text-gray-500'
                  }`}
                >
                  ✗ Not Available
                </button>
              </div>
            </FormField>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h3 className="text-xl font-bold text-white mb-4">Crop Selection</h3>
            <FormField label="Select Crop">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {CROP_OPTIONS.map(crop => (
                  <button
                    key={crop.name}
                    onClick={() => handleCropSelect(crop.name)}
                    className={`p-3 rounded-lg text-xs font-medium transition-all text-left ${
                      data.crop.cropType === crop.name
                        ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30'
                        : 'glass text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <div className="font-semibold mb-1">{crop.name}</div>
                    <div className="text-[10px] text-gray-500">
                      Water: {crop.waterRequirement} • Res: {crop.resilience}
                    </div>
                  </button>
                ))}
              </div>
            </FormField>

            {data.crop.cropType && (
              <div className="glass rounded-xl p-4 mt-4">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Crop Profile: {data.crop.cropType}</h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-500">Resilience:</span>
                    <span className="text-white font-semibold ml-2">{data.crop.resilience}/100</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Pest Risk:</span>
                    <span className="text-white font-semibold ml-2">{data.crop.pestSusceptibility}/100</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Market Vol.:</span>
                    <span className="text-white font-semibold ml-2">{data.crop.marketVolatility}/100</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Water Need:</span>
                    <span className="text-white font-semibold ml-2 capitalize">{data.crop.waterRequirement}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
          <button
            onClick={() => step > 0 ? setStep(step - 1) : onBack()}
            className="px-5 py-2.5 glass rounded-lg text-sm font-medium text-gray-400 hover:text-white transition-all"
          >
            ← {step === 0 ? 'Home' : 'Back'}
          </button>
          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 rounded-lg text-sm font-semibold text-white transition-all shadow-lg hover:shadow-brand-500/25"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="px-8 py-2.5 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 rounded-lg text-sm font-bold text-white transition-all shadow-lg hover:shadow-brand-500/30 disabled:opacity-50"
            >
              {isLoading ? 'Analyzing...' : '🔍 Assess Risk'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-400 mb-2">{label}</label>
      {children}
    </div>
  );
}

function SliderField({ label, value, min, max, step, onChange, hint }: {
  label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; hint?: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-semibold text-gray-400">{label}</label>
        <span className="text-sm font-bold text-white bg-white/5 px-2.5 py-0.5 rounded-md">{value}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} className="w-full" />
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-gray-600">{min}</span>
        {hint && <span className="text-[10px] text-gray-600">{hint}</span>}
        <span className="text-[10px] text-gray-600">{max}</span>
      </div>
    </div>
  );
}
