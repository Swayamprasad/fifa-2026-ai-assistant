import React from 'react';
import { TRANSPORT_OPTIONS } from '../data/mockData';

const TYPE_ICONS: Record<string, string> = {
  metro: '🚇',
  bus: '🚌',
  shuttle: '🚐',
  bike: '🚲',
  walk: '🚶',
};

const CROWD_CONFIG = {
  low: { label: 'Low crowd', color: 'text-green-600 bg-green-50 border-green-200' },
  medium: { label: 'Moderate', color: 'text-yellow-700 bg-yellow-50 border-yellow-200' },
  high: { label: 'Crowded', color: 'text-red-600 bg-red-50 border-red-200' },
};

const TransportPanel: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-teal-50 to-green-50 border border-teal-100 rounded-xl p-3">
        <h3 className="text-sm font-bold text-teal-800 mb-1">🌍 Green Transport Hub</h3>
        <p className="text-xs text-teal-700">
          All listed options are eco-friendly. Using public transport saves ~2.3 kg CO₂ per journey.
        </p>
        <div className="mt-2 flex gap-2">
          <div className="flex-1 bg-white/70 rounded-lg p-2 text-center">
            <div className="text-sm font-black text-teal-700">63%</div>
            <div className="text-[10px] text-teal-600">Green arrivals</div>
          </div>
          <div className="flex-1 bg-white/70 rounded-lg p-2 text-center">
            <div className="text-sm font-black text-teal-700">218</div>
            <div className="text-[10px] text-teal-600">EVs deployed</div>
          </div>
          <div className="flex-1 bg-white/70 rounded-lg p-2 text-center">
            <div className="text-sm font-black text-teal-700">12.4T</div>
            <div className="text-[10px] text-teal-600">CO₂ offset</div>
          </div>
        </div>
      </div>

      {/* Options */}
      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
        🚀 Available Routes
      </h3>
      <div className="space-y-3">
        {TRANSPORT_OPTIONS.map((opt, idx) => {
          const crowd = CROWD_CONFIG[opt.crowdLevel];
          return (
            <div
              key={opt.id}
              className={`bg-white border rounded-xl p-3 shadow-sm transition-all hover:shadow-md cursor-pointer ${
                idx === 0 ? 'border-blue-200 ring-1 ring-blue-100' : 'border-gray-100'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-xl">
                    {TYPE_ICONS[opt.type]}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-gray-900">{opt.name}</p>
                      {idx === 0 && (
                        <span className="text-[9px] font-bold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded-full">
                          BEST
                        </span>
                      )}
                    </div>
                    {opt.eco && (
                      <span className="text-[10px] text-green-600 font-medium">🌱 Eco-friendly</span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base font-black text-gray-900">{opt.eta} min</div>
                  <div className="text-[10px] text-gray-500">ETA</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 mb-2">{opt.description}</p>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-semibold border px-2 py-0.5 rounded-full ${crowd.color}`}>
                  {crowd.label}
                </span>
                <button className="text-[10px] font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-0.5">
                  Get directions →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Warning */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-3">
        <p className="text-xs font-bold text-red-700 mb-1">⚠️ Post-Match Warning</p>
        <p className="text-xs text-red-600">
          Private cars and taxis may experience 45–90 min delays after full-time whistle. Plan ahead!
        </p>
      </div>
    </div>
  );
};

export default TransportPanel;
