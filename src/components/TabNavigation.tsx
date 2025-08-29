import React from 'react';
import { DashboardTab } from '../types/dashboard';
import { Plus, X } from 'lucide-react';

interface TabNavigationProps {
  tabs: DashboardTab[];
  activeTabId: string;
  onTabChange: (tabId: string) => void;
  onAddTab: () => void;
  onDeleteTab: (tabId: string) => void;
  isEditMode: boolean;
}

const TabNavigation: React.FC<TabNavigationProps> = ({
  tabs,
  activeTabId,
  onTabChange,
  onAddTab,
  onDeleteTab,
  isEditMode
}) => {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="flex items-center px-6">
        <div className="flex items-center space-x-1">
          {tabs.map((tab) => (
            <div key={tab.id} className="relative group">
              <button
                onClick={() => onTabChange(tab.id)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTabId === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
                }`}
              >
                {tab.name}
              </button>
              {isEditMode && tabs.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTab(tab.id);
                  }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
          
          {isEditMode && (
            <button
              onClick={onAddTab}
              className="px-3 py-3 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TabNavigation;