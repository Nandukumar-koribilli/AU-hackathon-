'use client';

import { useState } from 'react';
import { FarmInput, assessRisk, RiskAssessment } from '@/lib/riskEngine';
import { generateExplanation, Explanation } from '@/lib/explainability';
import { generateRecommendations, InsuranceRecommendation } from '@/lib/insuranceEngine';
import { simulateScenario, AVAILABLE_SCENARIOS, ScenarioResult, Scenario } from '@/lib/scenarioEngine';
import { SAMPLE_FARMS, getDefaultFarmInput } from '@/lib/syntheticData';
import HeroSection from '@/components/HeroSection';
import FarmInputForm from '@/components/FarmInputForm';
import RiskGauge from '@/components/RiskGauge';
import FactorChart from '@/components/FactorChart';
import ScenarioSimulator from '@/components/ScenarioSimulator';
import InsuranceCards from '@/components/InsuranceCards';
import ExplainabilityPanel from '@/components/ExplainabilityPanel';
import Navigation from '@/components/Navigation';

export default function Home() {
  const [farmInput, setFarmInput] = useState<FarmInput>(getDefaultFarmInput());
  const [assessment, setAssessment] = useState<RiskAssessment | null>(null);
  const [explanation, setExplanation] = useState<Explanation | null>(null);
  const [insurance, setInsurance] = useState<InsuranceRecommendation | null>(null);
  const [scenarioResults, setScenarioResults] = useState<ScenarioResult[]>([]);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isAssessing, setIsAssessing] = useState(false);

  const handleAssess = (input: FarmInput) => {
    setIsAssessing(true);
    setFarmInput(input);
    
    // Simulate a brief loading for UX
    setTimeout(() => {
      const result = assessRisk(input);
      setAssessment(result);
      setExplanation(generateExplanation(result));
      setInsurance(generateRecommendations(result, input.acreage));
      setScenarioResults([]);
      setActiveSection('dashboard');
      setIsAssessing(false);
    }, 800);
  };

  const handleScenarioToggle = (scenario: Scenario) => {
    if (!assessment) return;
    const existing = scenarioResults.find(
      r => r.scenario.type === scenario.type && r.scenario.severity === scenario.severity
    );
    if (existing) {
      setScenarioResults(scenarioResults.filter(r => r !== existing));
    } else {
      const result = simulateScenario(farmInput, scenario);
      setScenarioResults([...scenarioResults, result]);
    }
  };

  const handleSampleFarm = (farm: FarmInput) => {
    handleAssess(farm);
  };

  const handleReset = () => {
    setAssessment(null);
    setExplanation(null);
    setInsurance(null);
    setScenarioResults([]);
    setActiveSection('hero');
    setFarmInput(getDefaultFarmInput());
  };

  return (
    <main className="min-h-screen">
      <Navigation
        hasAssessment={!!assessment}
        onReset={handleReset}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {activeSection === 'hero' && !assessment && (
        <>
          <HeroSection onGetStarted={() => setActiveSection('input')} onSampleFarm={handleSampleFarm} />
        </>
      )}

      {activeSection === 'input' && !assessment && (
        <div className="pt-20 pb-16">
          <FarmInputForm
            initialData={farmInput}
            onSubmit={handleAssess}
            isLoading={isAssessing}
            onBack={() => setActiveSection('hero')}
          />
        </div>
      )}

      {assessment && activeSection === 'dashboard' && (
        <div className="pt-20 pb-16 px-4 max-w-7xl mx-auto">
          {/* Dashboard Header */}
          <div className="text-center mb-10 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Risk Assessment for <span className="gradient-text">{farmInput.farmName || 'Your Farm'}</span>
            </h2>
            <p className="text-gray-400">{farmInput.location} • {farmInput.acreage} acres • {farmInput.crop.cropType}</p>
          </div>

          {/* Risk Score + Factor Chart Row */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <div className="glass-card rounded-2xl p-6 animate-slide-up">
              <h3 className="text-lg font-semibold text-gray-300 mb-4">Overall Risk Score</h3>
              <RiskGauge score={assessment.overallScore} level={assessment.riskLevel} color={assessment.riskColor} />
            </div>
            <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-lg font-semibold text-gray-300 mb-4">Factor Analysis</h3>
              <FactorChart factors={assessment.factors} />
            </div>
          </div>

          {/* Explainability Section */}
          {explanation && (
            <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <ExplainabilityPanel explanation={explanation} />
            </div>
          )}

          {/* Scenario Simulator */}
          <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <ScenarioSimulator
              scenarios={AVAILABLE_SCENARIOS}
              results={scenarioResults}
              onToggleScenario={handleScenarioToggle}
              baselineScore={assessment.overallScore}
            />
          </div>

          {/* Insurance Recommendations */}
          {insurance && (
            <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <InsuranceCards recommendation={insurance} acreage={farmInput.acreage} />
            </div>
          )}

          {/* Quick Actions */}
          <div className="mt-10 flex flex-wrap justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <button
              onClick={() => { setAssessment(null); setActiveSection('input'); }}
              className="px-6 py-3 glass-card rounded-xl font-medium text-gray-300 hover:text-white transition-all"
            >
              ← Modify Parameters
            </button>
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-brand-600 hover:bg-brand-500 rounded-xl font-medium text-white transition-all shadow-lg hover:shadow-brand-500/25"
            >
              New Assessment
            </button>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {isAssessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="glass-strong rounded-2xl p-8 text-center max-w-sm">
            <div className="w-16 h-16 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-xl font-bold text-white mb-2">Analyzing Risk Factors</h3>
            <p className="text-gray-400 text-sm">Calculating multi-factor risk score...</p>
          </div>
        </div>
      )}
    </main>
  );
}
