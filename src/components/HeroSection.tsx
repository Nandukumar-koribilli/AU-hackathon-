'use client';

import { SAMPLE_FARMS } from '@/lib/syntheticData';
import { FarmInput } from '@/lib/riskEngine';

interface HeroSectionProps {
  onGetStarted: () => void;
  onSampleFarm: (farm: FarmInput) => void;
}

export default function HeroSection({ onGetStarted, onSampleFarm }: HeroSectionProps) {
  return (
    <section className="hero-gradient min-h-screen flex flex-col">
      {/* Hero Content */}
      <div className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse"></span>
            <span className="text-sm text-gray-300 font-medium">AI-Powered Agricultural Risk Assessment</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight animate-slide-up">
            <span className="text-white">Smart </span>
            <span className="gradient-text">Crop Insurance</span>
            <br />
            <span className="text-white">Risk Assessment</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Evaluate agricultural risk using multi-factor analysis. Get explainable risk scores,
            scenario simulations, and personalized insurance recommendations — all in real-time.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={onGetStarted}
              className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-brand-500/30 hover:-translate-y-1"
            >
              Assess Your Farm →
            </button>
            <button
              onClick={() => onSampleFarm(SAMPLE_FARMS[0])}
              className="px-8 py-4 glass hover:bg-white/10 text-gray-300 hover:text-white font-semibold rounded-xl text-lg transition-all duration-300"
            >
              Try Demo Farm
            </button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {[
              { value: '4', label: 'Risk Factors', icon: '📊' },
              { value: '13', label: 'Scenarios', icon: '🌦️' },
              { value: '4', label: 'Insurance Tiers', icon: '🛡️' },
              { value: '100%', label: 'Explainable', icon: '🔍' },
            ].map((stat, i) => (
              <div key={i} className="glass-card rounded-xl p-4 text-center">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sample Farms Carousel */}
      <div className="pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
            Quick Demo — Select a Sample Farm
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SAMPLE_FARMS.slice(0, 4).map((farm, i) => (
              <button
                key={i}
                onClick={() => onSampleFarm(farm)}
                className="glass-card rounded-xl p-4 text-left group"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-white text-sm group-hover:text-brand-400 transition-colors">
                    {farm.farmName}
                  </h4>
                  <span className="text-xs text-gray-500">{farm.acreage}ac</span>
                </div>
                <p className="text-xs text-gray-500 mb-2">{farm.location}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 font-medium">
                    {farm.crop.cropType}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-medium">
                    {farm.irrigation.sourceType}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
