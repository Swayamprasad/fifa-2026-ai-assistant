import React, { useState, useEffect } from 'react';

interface Stat {
  label: string;
  value: string;
  icon: string;
  color: string;
}

const BASE_STATS: Stat[] = [
  { label: 'Attendance', value: '68,432', icon: '🏟️', color: 'text-blue-600' },
  { label: 'AI Queries Today', value: '12,847', icon: '🤖', color: 'text-indigo-600' },
  { label: 'Active Staff', value: '1,247', icon: '👥', color: 'text-green-600' },
  { label: 'Match Minute', value: "74'", icon: '⏱️', color: 'text-red-600' },
  { label: 'Eco Score', value: '87/100', icon: '🌱', color: 'text-emerald-600' },
  { label: 'Gate B Wait', value: '< 2 min', icon: '⚡', color: 'text-yellow-600' },
];

const StatsBar: React.FC = () => {
  const [stats, setStats] = useState(BASE_STATS);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) =>
        prev.map((s) => {
          if (s.label === 'AI Queries Today') {
            const current = parseInt(s.value.replace(',', ''));
            return { ...s, value: (current + Math.floor(Math.random() * 5)).toLocaleString() };
          }
          if (s.label === "Match Minute") {
            const min = parseInt(s.value);
            if (min < 90) return { ...s, value: `${min + 1}'` };
          }
          return s;
        })
      );
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white border-b border-gray-100 px-4 py-2">
      <div className="max-w-7xl mx-auto flex items-center gap-6 overflow-x-auto scrollbar-none">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-2 flex-shrink-0">
            <span className="text-base">{stat.icon}</span>
            <div>
              <div className={`text-sm font-black ${stat.color} leading-tight`}>{stat.value}</div>
              <div className="text-[9px] text-gray-400 leading-tight">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsBar;
