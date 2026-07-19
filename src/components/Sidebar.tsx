import React, { useState } from 'react';
import CrowdPanel from './CrowdPanel';
import TransportPanel from './TransportPanel';
import SustainabilityPanel from './SustainabilityPanel';

type TabId = 'crowd' | 'transport' | 'sustainability';

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'crowd', label: 'Crowd', icon: '👥' },
  { id: 'transport', label: 'Transport', icon: '🚇' },
  { id: 'sustainability', label: 'Green', icon: '🌍' },
];

const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('crowd');

  return (
    <div className="flex flex-col h-full bg-gray-50 border-l border-gray-200">
      {/* Tab Header */}
      <div className="flex bg-white border-b border-gray-200 p-1 gap-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span>{tab.icon}</span>
            <span className="hidden md:block">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'crowd' && <CrowdPanel />}
        {activeTab === 'transport' && <TransportPanel />}
        {activeTab === 'sustainability' && <SustainabilityPanel />}
      </div>
    </div>
  );
};

export default Sidebar;
