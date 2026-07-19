import React from 'react';
import { SUSTAINABILITY_METRICS } from '../data/mockData';

const COLOR_MAP: Record<string, string> = {
  green: 'from-green-400 to-emerald-500',
  yellow: 'from-yellow-400 to-amber-500',
  blue: 'from-blue-400 to-blue-600',
  cyan: 'from-cyan-400 to-teal-500',
  purple: 'from-purple-400 to-violet-600',
  emerald: 'from-emerald-400 to-green-600',
};

const BG_MAP: Record<string, string> = {
  green: 'bg-green-50 border-green-200',
  yellow: 'bg-yellow-50 border-yellow-200',
  blue: 'bg-blue-50 border-blue-200',
  cyan: 'bg-cyan-50 border-cyan-200',
  purple: 'bg-purple-50 border-purple-200',
  emerald: 'bg-emerald-50 border-emerald-200',
};

const SustainabilityPanel: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-4 space-y-5">
      {/* Score Header */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-4 text-white">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-black">🌍 Sustainability Score</h3>
            <p className="text-xs text-green-200">FIFA 2026 Net-Zero Initiative</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black">87</div>
            <div className="text-xs text-green-200">/ 100</div>
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-3 bg-green-800 rounded-full overflow-hidden">
          <div className="h-full w-[87%] bg-gradient-to-r from-green-300 to-white rounded-full" />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-green-300">Target: 80</span>
          <span className="text-[10px] text-green-200 font-bold">✅ On Track</span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          📊 Live Metrics
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {SUSTAINABILITY_METRICS.map((metric) => (
            <div key={metric.label} className={`border rounded-xl p-3 ${BG_MAP[metric.color]}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">{metric.icon}</span>
                <span className={`text-[10px] font-bold ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-blue-600' : 'text-gray-500'}`}>
                  {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'} Trend
                </span>
              </div>
              <div className={`text-xl font-black bg-gradient-to-r ${COLOR_MAP[metric.color]} bg-clip-text text-transparent`}>
                {metric.value}
                <span className="text-xs ml-0.5">{metric.unit}</span>
              </div>
              <div className="text-[10px] text-gray-600 mt-0.5">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          💡 Green Tips for Today
        </h3>
        <div className="space-y-2">
          {[
            { icon: '🚇', tip: 'Use Metro Line 7 – saves 2.3 kg CO₂ vs. driving' },
            { icon: '♻️', tip: 'Use green bins – 76% of waste is recycled today' },
            { icon: '💧', tip: 'Refill water bottles at 8 free stations near concourses' },
            { icon: '🌱', tip: 'Your attendance contributes to 1 tree planted via FIFA program' },
          ].map((item) => (
            <div key={item.tip} className="flex items-start gap-2 bg-white border border-gray-100 rounded-xl p-2.5 shadow-sm">
              <span className="text-base flex-shrink-0 mt-0.5">{item.icon}</span>
              <p className="text-xs text-gray-700">{item.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Badge */}
      <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 rounded-xl p-3 text-center">
        <div className="text-2xl mb-1">🏆</div>
        <p className="text-xs font-bold text-amber-800">FIFA 2026 Green Champion Event</p>
        <p className="text-[10px] text-amber-700 mt-0.5">Certified Net-Zero Carbon Football Tournament</p>
      </div>
    </div>
  );
};

export default SustainabilityPanel;
