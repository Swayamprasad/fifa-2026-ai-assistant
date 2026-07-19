import React from 'react';
import type { Persona } from '../types';

interface WelcomeModalProps {
  onSelect: (persona: Persona) => void;
}

const PERSONAS: {
  id: Persona;
  label: string;
  icon: string;
  description: string;
  color: string;
  features: string[];
}[] = [
  {
    id: 'fan',
    label: 'Fan',
    icon: '🎽',
    description: 'Navigate the stadium, find food, transport & more',
    color: 'from-red-500 to-orange-500',
    features: ['Seat Navigation', 'Food & Facilities', 'Transport Options', 'Lost & Found'],
  },
  {
    id: 'organizer',
    label: 'Organizer',
    icon: '📋',
    description: 'Crowd management, operations & event control',
    color: 'from-blue-600 to-indigo-600',
    features: ['Crowd Analytics', 'Staff Deployment', 'Sustainability Reports', 'AI Alerts'],
  },
  {
    id: 'volunteer',
    label: 'Volunteer',
    icon: '🤝',
    description: 'Fan assistance, translation & incident response',
    color: 'from-green-500 to-teal-600',
    features: ['Multilingual Help', 'Emergency Protocols', 'Fan Assistance', 'Assignments'],
  },
  {
    id: 'staff',
    label: 'Venue Staff',
    icon: '🏟️',
    description: 'Operations dashboard, transport & vendor management',
    color: 'from-purple-600 to-violet-600',
    features: ['Operations Dashboard', 'Transport Status', 'Vendor Management', 'Security Briefing'],
  },
];

const WelcomeModal: React.FC<WelcomeModalProps> = ({ onSelect }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460] px-6 py-6 text-white text-center">
          <div className="text-4xl mb-2">⚽</div>
          <h2 className="text-2xl font-black tracking-tight">FIFA World Cup 2026</h2>
          <p className="text-blue-200 text-sm mt-1">AI-Powered Stadium Assistant</p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-full px-3 py-1 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
              Generative AI Online
            </span>
            <span className="bg-white/10 border border-white/20 rounded-full px-3 py-1 text-xs">
              🌐 8 Languages
            </span>
            <span className="bg-white/10 border border-white/20 rounded-full px-3 py-1 text-xs">
              🏟️ 16 Venues
            </span>
          </div>
        </div>

        {/* Persona Selection */}
        <div className="p-6">
          <p className="text-center text-sm text-gray-600 mb-4 font-medium">
            👋 Welcome! Who are you today?
          </p>
          <div className="grid grid-cols-2 gap-3">
            {PERSONAS.map((p) => (
              <button
                key={p.id}
                onClick={() => onSelect(p.id)}
                className="group relative text-left rounded-2xl border-2 border-gray-100 hover:border-transparent overflow-hidden transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                <div className="p-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-xl mb-3 shadow-sm group-hover:scale-110 transition-transform`}>
                    {p.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-0.5">{p.label}</h3>
                  <p className="text-[11px] text-gray-500 mb-2">{p.description}</p>
                  <div className="space-y-0.5">
                    {p.features.map((f) => (
                      <div key={f} className="flex items-center gap-1 text-[10px] text-gray-500">
                        <span className={`w-1 h-1 rounded-full bg-gradient-to-r ${p.color}`} />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`h-1 w-full bg-gradient-to-r ${p.color}`} />
              </button>
            ))}
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-4">
            🔒 No login required • 🤖 Powered by GenAI • ♿ Fully Accessible
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
