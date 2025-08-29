import React from 'react';
import { DashboardTemplate } from '../types/dashboard';
import { DASHBOARD_TEMPLATES } from '../data/templates';

interface TemplateSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (template: DashboardTemplate) => void;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  isOpen,
  onClose,
  onSelectTemplate
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Choose a Template</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DASHBOARD_TEMPLATES.map((template) => (
            <div
              key={template.id}
              onClick={() => onSelectTemplate(template)}
              className="border border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-4xl">{template.thumbnail}</div>
                <div className="text-sm text-gray-500">
                  {template.tabs.length} tab{template.tabs.length !== 1 ? 's' : ''}
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-blue-600">
                {template.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">{template.description}</p>
              
              <div className="bg-gray-50 rounded p-4 min-h-[120px] flex items-center justify-center">
                <div className="text-xs text-gray-500">
                  {template.tabs[0]?.widgets.length || 0} widgets
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelector;