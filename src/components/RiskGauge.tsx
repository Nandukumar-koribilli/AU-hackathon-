'use client';

import { useState, useEffect } from 'react';

interface RiskGaugeProps {
  score: number;
  level: string;
  color: string;
}

export default function RiskGauge({ score, level, color }: RiskGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = score / 60; // ~60 frames
    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [score]);

  // SVG gauge calculations
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  // Color based on score
  const getGaugeColor = (s: number) => {
    if (s <= 20) return '#10b981';
    if (s <= 40) return '#34d399';
    if (s <= 60) return '#f59e0b';
    if (s <= 80) return '#f97316';
    return '#ef4444';
  };

  const gaugeColor = getGaugeColor(animatedScore);

  return (
    <div className="flex flex-col items-center justify-center py-4">
      {/* SVG Gauge */}
      <div className="relative w-52 h-52">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="12"
          />
          {/* Animated progress arc */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={gaugeColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition: 'stroke-dashoffset 0.1s ease-out, stroke 0.3s ease',
              filter: `drop-shadow(0 0 8px ${gaugeColor}80)`,
            }}
          />
          {/* Glow effect */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={gaugeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            opacity="0.3"
            style={{
              transition: 'stroke-dashoffset 0.1s ease-out',
              filter: `blur(6px)`,
            }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-black text-white" style={{ color: gaugeColor }}>
            {animatedScore}
          </span>
          <span className="text-xs text-gray-400 font-medium mt-1">out of 100</span>
        </div>
      </div>

      {/* Risk Level Badge */}
      <div
        className="mt-4 px-5 py-2 rounded-full font-bold text-sm uppercase tracking-wider"
        style={{
          background: `${gaugeColor}15`,
          color: gaugeColor,
          border: `1px solid ${gaugeColor}30`,
        }}
      >
        {level} Risk
      </div>

      {/* Score interpretation */}
      <p className="text-gray-500 text-xs mt-3 text-center max-w-[250px]">
        {score <= 30
          ? 'Farm has favorable conditions with manageable risk.'
          : score <= 60
          ? 'Moderate risk — some factors need attention.'
          : 'Elevated risk — comprehensive coverage recommended.'}
      </p>
    </div>
  );
}
