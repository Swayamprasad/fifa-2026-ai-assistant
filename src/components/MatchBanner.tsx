import React from 'react'; // needed for JSX
import type { Match } from '../types';
import { MATCHES } from '../data/mockData';

const MatchCard: React.FC<{ match: Match }> = ({ match }) => {
  return (
    <div
      className={`relative flex-shrink-0 rounded-2xl overflow-hidden border ${
        match.status === 'live'
          ? 'border-red-200 bg-gradient-to-br from-red-50 to-orange-50'
          : 'border-gray-200 bg-white'
      } p-4 w-64 shadow-sm`}
    >
      {match.status === 'live' && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
          LIVE
        </div>
      )}
      {match.status === 'upcoming' && (
        <div className="absolute top-3 right-3 text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
          UPCOMING
        </div>
      )}

      {/* Teams */}
      <div className="flex items-center justify-between mb-3">
        <div className="text-center">
          <div className="text-2xl mb-1">{match.flag1}</div>
          <div className="text-xs font-bold text-gray-900">{match.team1}</div>
        </div>
        <div className="text-center px-2">
          {match.status === 'live' && match.score ? (
            <div className="text-lg font-black text-gray-900">{match.score}</div>
          ) : (
            <div className="text-gray-400 font-bold">VS</div>
          )}
        </div>
        <div className="text-center">
          <div className="text-2xl mb-1">{match.flag2}</div>
          <div className="text-xs font-bold text-gray-900">{match.team2}</div>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
          <span>🏟️</span>
          <span className="truncate">{match.stadium}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
          <span>📅</span>
          <span>{match.date}</span>
          <span>•</span>
          <span>{match.time}</span>
        </div>
      </div>
    </div>
  );
};

const MatchBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460] p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-white font-bold text-sm">🏆 FIFA World Cup 2026</span>
          <span className="text-gray-400 text-xs">– Today's Matches</span>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/20">
          {MATCHES.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MatchBanner;
