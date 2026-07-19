import React from 'react';
import type { Persona, Language } from '../types';
import { LANGUAGES } from '../data/mockData';

interface HeaderProps {
  persona: Persona;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onPersonaChange: (p: Persona) => void;
}

const PERSONA_CONFIG: Record<Persona, { label: string; icon: string; color: string }> = {
  fan: { label: 'Fan', icon: '🎽', color: 'from-red-500 to-orange-500' },
  organizer: { label: 'Organizer', icon: '📋', color: 'from-blue-600 to-indigo-600' },
  volunteer: { label: 'Volunteer', icon: '🤝', color: 'from-green-500 to-teal-600' },
  staff: { label: 'Venue Staff', icon: '🏟️', color: 'from-purple-600 to-violet-600' },
};

const Header: React.FC<HeaderProps> = ({ persona, language, onLanguageChange, onPersonaChange }) => {
  const cfg = PERSONA_CONFIG[persona];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white px-4 py-1.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="font-medium">LIVE</span>
              <span className="text-gray-300">USA 🇺🇸 2 – 1 🇲🇽 Mexico</span>
            </span>
            <span className="text-gray-400 hidden sm:block">|</span>
            <span className="text-gray-300 hidden sm:block">MetLife Stadium • 74' </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-gray-300 hidden md:block">⚡ AI Status: Online</span>
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-xs text-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-white/50"
            >
              {Object.entries(LANGUAGES).map(([code, label]) => (
                <option key={code} value={code} className="text-black bg-white">
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cfg.color} flex items-center justify-center text-xl shadow-md flex-shrink-0`}>
              ⚽
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-gray-900 leading-tight">
                FIFA WC 2026
              </h1>
              <p className="text-xs text-gray-500 leading-tight">AI Stadium Assistant</p>
            </div>
          </div>

          {/* Persona Switcher */}
          <div className="flex items-center gap-1.5 bg-gray-100 rounded-xl p-1">
            {(Object.keys(PERSONA_CONFIG) as Persona[]).map((p) => {
              const c = PERSONA_CONFIG[p];
              return (
                <button
                  key={p}
                  onClick={() => onPersonaChange(p)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    persona === p
                      ? `bg-gradient-to-r ${c.color} text-white shadow-sm`
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white'
                  }`}
                >
                  <span>{c.icon}</span>
                  <span className="hidden sm:block">{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
