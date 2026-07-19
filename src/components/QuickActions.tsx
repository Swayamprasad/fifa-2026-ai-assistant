import React from 'react';
import type { QuickAction } from '../types';

interface QuickActionsProps {
  actions: QuickAction[];
  onSelect: (prompt: string) => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ actions, onSelect }) => {
  return (
    <div className="px-4 py-2 border-t border-gray-100 bg-gray-50">
      <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-2">
        Quick Actions
      </p>
      <div className="flex gap-2 flex-wrap">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => onSelect(action.prompt)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all duration-150 shadow-sm"
          >
            <span>{action.icon}</span>
            <span>{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
