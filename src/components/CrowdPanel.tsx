import React from 'react';
import { CROWD_ALERTS, STADIUM_ZONES } from '../data/mockData';

const LEVEL_CONFIG = {
  low: { color: 'bg-green-100 text-green-700 border-green-200', dot: 'bg-green-500', label: 'Low' },
  medium: { color: 'bg-yellow-100 text-yellow-700 border-yellow-200', dot: 'bg-yellow-500', label: 'Medium' },
  high: { color: 'bg-orange-100 text-orange-700 border-orange-200', dot: 'bg-orange-500', label: 'High' },
  critical: { color: 'bg-red-100 text-red-700 border-red-200', dot: 'bg-red-500', label: 'Critical' },
};

const STATUS_CONFIG = {
  open: { color: 'text-green-600', bg: 'bg-green-50', label: 'Open' },
  crowded: { color: 'text-orange-600', bg: 'bg-orange-50', label: 'Crowded' },
  restricted: { color: 'text-purple-600', bg: 'bg-purple-50', label: 'Restricted' },
  closed: { color: 'text-red-600', bg: 'bg-red-50', label: 'Closed' },
};

function timeAgo(date: Date): string {
  const diff = Math.floor((Date.now() - date.getTime()) / 60000);
  if (diff < 1) return 'just now';
  if (diff === 1) return '1 min ago';
  return `${diff} min ago`;
}

function getBarColor(pct: number): string {
  if (pct >= 90) return 'bg-red-500';
  if (pct >= 70) return 'bg-orange-400';
  if (pct >= 50) return 'bg-yellow-400';
  return 'bg-green-500';
}

const CrowdPanel: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-4 space-y-6">
      {/* Live Alerts */}
      <section>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          🚨 Live Alerts
        </h3>
        <div className="space-y-2">
          {CROWD_ALERTS.map((alert) => {
            const cfg = LEVEL_CONFIG[alert.level];
            return (
              <div key={alert.id} className={`border rounded-xl p-3 ${cfg.color}`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot} ${alert.level === 'critical' ? 'animate-pulse' : ''}`} />
                    <span className="text-[10px] font-bold uppercase">{cfg.label}</span>
                  </div>
                  <span className="text-[10px] opacity-70">{timeAgo(alert.timestamp)}</span>
                </div>
                <p className="text-xs font-semibold">{alert.zone}</p>
                <p className="text-xs opacity-80 mt-0.5">{alert.message}</p>
                <p className="text-[10px] mt-1 font-medium opacity-70">
                  💡 {alert.action}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Zone Capacity */}
      <section>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          📊 Zone Capacity
        </h3>
        <div className="space-y-3">
          {STADIUM_ZONES.map((zone) => {
            const pct = Math.round((zone.current / zone.capacity) * 100);
            const st = STATUS_CONFIG[zone.status];
            return (
              <div key={zone.id} className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-xs font-semibold text-gray-900">{zone.name}</p>
                    <p className="text-[10px] text-gray-500">{zone.current.toLocaleString()} / {zone.capacity.toLocaleString()}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${st.bg} ${st.color}`}>
                    {st.label}
                  </span>
                </div>
                {/* Bar */}
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getBarColor(pct)}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-[10px] text-gray-400">0%</span>
                  <span className={`text-[10px] font-bold ${pct >= 90 ? 'text-red-600' : 'text-gray-600'}`}>{pct}%</span>
                  <span className="text-[10px] text-gray-400">100%</span>
                </div>
                {/* Facilities */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {zone.facilities.map((f) => (
                    <span key={f} className="text-[9px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default CrowdPanel;
