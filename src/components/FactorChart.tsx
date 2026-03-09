'use client';

import { FactorScore } from '@/lib/riskEngine';

interface FactorChartProps {
  factors: FactorScore[];
}

export default function FactorChart({ factors }: FactorChartProps) {
  return (
    <div className="space-y-5">
      {/* Radar-style visual */}
      <div className="flex justify-center mb-4">
        <RadarViz factors={factors} />
      </div>

      {/* Factor bars */}
      <div className="space-y-3">
        {factors.map((factor, i) => (
          <div key={factor.name} className="group">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-300">{factor.name}</span>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{
                    background: `${factor.color}15`,
                    color: factor.color,
                  }}
                >
                  {factor.rating}
                </span>
              </div>
              <span className="text-sm font-bold text-white">{factor.score}/100</span>
            </div>
            <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bar-grow"
                style={{
                  width: `${factor.score}%`,
                  background: `linear-gradient(90deg, ${factor.color}80, ${factor.color})`,
                  animationDelay: `${i * 0.15}s`,
                  boxShadow: `0 0 8px ${factor.color}40`,
                }}
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-gray-600">Weight: {(factor.weight * 100).toFixed(0)}%</span>
              <span className="text-[10px] text-gray-500">Weighted: {factor.weightedScore.toFixed(1)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Simple SVG radar/diamond chart
function RadarViz({ factors }: { factors: FactorScore[] }) {
  const size = 160;
  const center = size / 2;
  const maxRadius = 60;

  // 4 axes at 90° intervals
  const angles = factors.map((_, i) => (i * 360) / factors.length - 90);

  const getPoint = (angle: number, value: number) => {
    const rad = (angle * Math.PI) / 180;
    const r = (value / 100) * maxRadius;
    return {
      x: center + r * Math.cos(rad),
      y: center + r * Math.sin(rad),
    };
  };

  // Grid lines
  const gridLevels = [25, 50, 75, 100];

  // Data polygon points
  const dataPoints = factors.map((f, i) => getPoint(angles[i], f.score));
  const dataPath = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Grid */}
      {gridLevels.map((level) => {
        const pts = angles.map(a => getPoint(a, level));
        const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
        return (
          <path key={level} d={path} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        );
      })}

      {/* Axes */}
      {angles.map((angle, i) => {
        const end = getPoint(angle, 100);
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={end.x}
            y2={end.y}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
        );
      })}

      {/* Data shape */}
      <path d={dataPath} fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="2" />

      {/* Data points */}
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill={factors[i].color} stroke="#0a0f1a" strokeWidth="2" />
      ))}

      {/* Labels */}
      {factors.map((f, i) => {
        const labelPoint = getPoint(angles[i], 125);
        return (
          <text
            key={i}
            x={labelPoint.x}
            y={labelPoint.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#9ca3af"
            fontSize="8"
            fontWeight="600"
          >
            {f.name.split(' ')[0]}
          </text>
        );
      })}
    </svg>
  );
}
