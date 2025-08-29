import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Database, 
  Zap, 
  Brain, 
  Share2, 
  Server, 
  Bell, 
  Tag, 
  Briefcase, 
  Bot,
  BarChart3,
  FileText,
  ChevronDown,
  ChevronRight,
  Plus
} from 'lucide-react';

interface SidebarProps {
  onCreateDashboard: () => void;
  selectedDashboard: string;
  onSelectDashboard: (dashboardId: string) => void;
  dashboards: Array<{ id: string; name: string }>;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  onCreateDashboard, 
  selectedDashboard, 
  onSelectDashboard,
  dashboards 
}) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['dashboards'])
  );

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const menuItems = [
    {
      id: 'dashboards',
      label: 'Dashboards',
      icon: LayoutDashboard,
      expandable: true,
      children: dashboards
    },
    { id: 'database', label: 'Database', icon: Database, expandable: false },
    { id: 'stream', label: 'Stream Processing', icon: Zap, expandable: false },
    { id: 'ml', label: 'Machine Learning', icon: Brain, expandable: false },
    { id: 'graph', label: 'Graph Processing', icon: Share2, expandable: false },
    { id: 'resource', label: 'Resource Server', icon: Server, expandable: false },
    { id: 'notification', label: 'Notification', icon: Bell, expandable: false },
    { id: 'tag', label: 'Tag Manager', icon: Tag, expandable: false },
    { id: 'work', label: 'Work', icon: Briefcase, expandable: false },
    { id: 'apps', label: 'Apps', icon: BarChart3, expandable: false },
    { id: 'agent', label: 'Agent', icon: Bot, expandable: false },
    { id: 'analysis', label: 'Analysis', icon: BarChart3, expandable: false },
    { id: 'udf', label: 'UDF', icon: FileText, expandable: false },
  ];

  return (
    <div className="w-64 bg-slate-800 text-white h-screen overflow-y-auto">
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm transform rotate-45"></div>
          </div>
          <span className="text-xl font-bold">BangDB</span>
        </div>
      </div>

      <nav className="mt-4">
        {menuItems.map((item) => (
          <div key={item.id} className="mb-1">
            <div
              className="flex items-center justify-between px-4 py-2 hover:bg-slate-700 cursor-pointer transition-colors"
              onClick={() => item.expandable && toggleSection(item.id)}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </div>
              {item.expandable && (
                expandedSections.has(item.id) ? 
                  <ChevronDown className="w-4 h-4" /> : 
                  <ChevronRight className="w-4 h-4" />
              )}
            </div>
            
            {item.expandable && expandedSections.has(item.id) && (
              <div className="ml-4 mt-2">
                {item.id === 'dashboards' && (
                  <>
                    <button
                      onClick={onCreateDashboard}
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-blue-400 hover:text-blue-300 transition-colors w-full text-left"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create Dashboard</span>
                    </button>
                    {item.children?.map((dashboard) => (
                      <div
                        key={dashboard.id}
                        onClick={() => onSelectDashboard(dashboard.id)}
                        className={`px-4 py-2 text-sm cursor-pointer transition-colors ${
                          selectedDashboard === dashboard.id
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-300 hover:text-white hover:bg-slate-700'
                        }`}
                      >
                        {dashboard.name}
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;