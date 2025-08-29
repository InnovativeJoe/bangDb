import React from 'react';
import { DashboardWidget as Widget } from '../types/dashboard';
import { MoreVertical, TrendingUp, TrendingDown } from 'lucide-react';

interface DashboardWidgetProps {
  widget: Widget;
  onEdit?: (widget: Widget) => void;
  onDelete?: (widgetId: string) => void;
}

const DashboardWidget: React.FC<DashboardWidgetProps> = ({ 
  widget, 
  onEdit, 
  onDelete 
}) => {
  const renderContent = () => {
    switch (widget.type) {
      case 'metric':
        return (
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-600">{widget.title}</h3>
              <MoreVertical className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex-1 flex items-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {widget.config?.value || '$53,000'}
                </div>
                <div className="flex items-center text-sm text-green-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +12% from last month
                </div>
              </div>
            </div>
          </div>
        );

      case 'chart':
        return (
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">{widget.title}</h3>
              <MoreVertical className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex-1 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-gray-500 text-sm">
                {widget.config?.chartType || 'Chart'} visualization
              </div>
            </div>
          </div>
        );

      case 'table':
        return (
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">{widget.title}</h3>
              <MoreVertical className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="text-xs text-gray-500 mb-2">
                Looks like there is no data to show here
              </div>
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-4 text-xs text-gray-600 font-medium border-b pb-2">
                  <span>product_name</span>
                  <span>product_type</span>
                  <span>status</span>
                </div>
                <div className="text-xs text-gray-500">No data available</div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="h-full flex items-center justify-center">
            <div className="text-gray-500 text-sm">{widget.title}</div>
          </div>
        );
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 h-full shadow-sm hover:shadow-md transition-shadow">
      {renderContent()}
    </div>
  );
};

export default DashboardWidget;