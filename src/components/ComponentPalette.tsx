import React from 'react';
import {
  BarChart3,
  Briefcase,
  LineChart,
  PieChart,
  Table,
  TrendingUp,
  FileText,
  Image,
  CreditCard,
  Users,
  DollarSign
} from 'lucide-react';

const ComponentPalette: React.FC = () => {
  const components = [
    {
      category: 'Cards',
      items: [
        { id: 'card-metric', name: 'Card Metric', icon: TrendingUp, color: 'bg-purple-500' },
        { id: 'card-illustration', name: 'Card Illustration', icon: Image, color: 'bg-pink-500' },
        { id: 'card-statement', name: 'Card Statement', icon: FileText, color: 'bg-indigo-500' },
        { id: 'card-project', name: 'Card Project', icon: Briefcase, color: 'bg-gray-600' },
        { id: 'card-payment', name: 'Card Payment', icon: CreditCard, color: 'bg-blue-600' }
      ]
    },
    {
      category: 'Charts',
      items: [
        { id: 'chart-bar', name: 'Chart Bar', icon: BarChart3, color: 'bg-blue-500' },
        { id: 'chart-line', name: 'Chart Line', icon: LineChart, color: 'bg-purple-500' },
        { id: 'chart-pie', name: 'Chart Pie', icon: PieChart, color: 'bg-green-500' }
      ]
    },
    {
      category: 'Components',
      items: [
        { id: 'table', name: 'Table', icon: Table, color: 'bg-gray-600' },
        { id: 'user-list', name: 'User List', icon: Users, color: 'bg-teal-500' },
        { id: 'revenue', name: 'Revenue', icon: DollarSign, color: 'bg-emerald-500' }
      ]
    }
  ];

  const colorPalette = [
    '#1f2937', '#374151', '#6b7280', '#9ca3af',
    '#8b5cf6', '#a855f7', '#c084fc', '#d8b4fe',
    '#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe',
    '#ef4444', '#f87171', '#fca5a5', '#fecaca',
    '#f59e0b', '#fbbf24', '#fcd34d', '#fde68a',
    '#10b981', '#34d399', '#6ee7b7', '#a7f3d0'
  ];

  const handleDragStart = (e: React.DragEvent, componentType: string) => {
    e.dataTransfer.setData('application/json', JSON.stringify({
      type: 'component',
      componentType
    }));
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Components</h3>
          <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            Drag to add
          </div>
        </div>

        {components.map((category) => (
          <div key={category.category} className="mb-6">
            <h4 className="text-sm font-medium text-gray-600 mb-3 uppercase tracking-wide">
              {category.category}
            </h4>
            <div className="space-y-2">
              {category.items.map((item) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item.id)}
                  className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm cursor-move transition-all group"
                >
                  <div className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-800">{item.name}</div>
                    <div className="text-xs text-gray-500">Drag to dashboard</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-8">
          <h4 className="text-sm font-medium text-gray-600 mb-3 uppercase tracking-wide">
            Colors
          </h4>
          <div className="grid grid-cols-6 gap-2">
            {colorPalette.map((color, index) => (
              <div
                key={index}
                className="w-8 h-8 rounded-md border border-gray-300 cursor-pointer hover:scale-110 transition-transform"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComponentPalette;