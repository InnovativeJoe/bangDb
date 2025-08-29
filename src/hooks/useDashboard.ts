import { useState, useCallback } from 'react';
import { Dashboard, DashboardTab, DashboardWidget, LayoutItem, DashboardTemplate } from '../types/dashboard';

const useDashboard = () => {
  const [dashboards, setDashboards] = useState<Dashboard[]>([
    {
      id: 'dashboard-1',
      name: 'MyDashboard',
      tabs: [
        {
          id: 'tab-1',
          name: 'Overview',
          layouts: [
            { i: 'widget-1', x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3 },
            { i: 'widget-2', x: 6, y: 0, w: 6, h: 4, minW: 3, minH: 3 },
            { i: 'widget-3', x: 0, y: 4, w: 12, h: 6, minW: 6, minH: 4 },
          ],
          widgets: [
            { id: 'widget-1', type: 'chart', title: 'MyChart', config: { chartType: 'line' } },
            { id: 'widget-2', type: 'table', title: 'test1', config: {} },
            { id: 'widget-3', type: 'table', title: 'c3', config: {} },
          ]
        }
      ],
      settings: {
        cols: 12,
        rowHeight: 60,
        margin: [16, 16]
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]);

  const [selectedDashboardId, setSelectedDashboardId] = useState<string>('dashboard-1');
  const [activeTabId, setActiveTabId] = useState<string>('tab-1');

  const selectedDashboard = dashboards.find(d => d.id === selectedDashboardId);
  const activeTab = selectedDashboard?.tabs.find(t => t.id === activeTabId);

  const updateDashboard = useCallback((dashboardId: string, updates: Partial<Dashboard>) => {
    setDashboards(prev => prev.map(dashboard => 
      dashboard.id === dashboardId 
        ? { ...dashboard, ...updates, updatedAt: new Date().toISOString() }
        : dashboard
    ));
  }, []);

  const updateTab = useCallback((tabId: string, updates: Partial<DashboardTab>) => {
    if (!selectedDashboard) return;

    const updatedTabs = selectedDashboard.tabs.map(tab =>
      tab.id === tabId ? { ...tab, ...updates } : tab
    );

    updateDashboard(selectedDashboard.id, { tabs: updatedTabs });
  }, [selectedDashboard, updateDashboard]);

  const updateLayout = useCallback((layouts: LayoutItem[]) => {
    if (!activeTab) return;
    updateTab(activeTab.id, { layouts });
  }, [activeTab, updateTab]);

  const addWidget = useCallback((widget: DashboardWidget) => {
    if (!activeTab) return;

    const newLayout: LayoutItem = {
      i: widget.id,
      x: 0,
      y: 0,
      w: 6,
      h: 4,
      minW: 3,
      minH: 3
    };

    updateTab(activeTab.id, {
      widgets: [...activeTab.widgets, widget],
      layouts: [...activeTab.layouts, newLayout]
    });
  }, [activeTab, updateTab]);

  const addTab = useCallback(() => {
    if (!selectedDashboard) return;

    const newTab: DashboardTab = {
      id: `tab-${Date.now()}`,
      name: `Tab ${selectedDashboard.tabs.length + 1}`,
      layouts: [],
      widgets: []
    };

    updateDashboard(selectedDashboard.id, {
      tabs: [...selectedDashboard.tabs, newTab]
    });

    setActiveTabId(newTab.id);
  }, [selectedDashboard, updateDashboard]);

  const deleteTab = useCallback((tabId: string) => {
    if (!selectedDashboard || selectedDashboard.tabs.length <= 1) return;

    const updatedTabs = selectedDashboard.tabs.filter(tab => tab.id !== tabId);
    updateDashboard(selectedDashboard.id, { tabs: updatedTabs });

    if (activeTabId === tabId) {
      setActiveTabId(updatedTabs[0].id);
    }
  }, [selectedDashboard, activeTabId, updateDashboard]);

  const createFromTemplate = useCallback((template: DashboardTemplate) => {
    const newDashboard: Dashboard = {
      id: `dashboard-${Date.now()}`,
      name: `${template.name} Dashboard`,
      description: template.description,
      tabs: template.tabs.map(tab => ({
        ...tab,
        id: `tab-${Date.now()}-${tab.id}`
      })),
      settings: {
        cols: template.cols,
        rowHeight: template.rowHeight,
        margin: [16, 16]
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setDashboards(prev => [...prev, newDashboard]);
    setSelectedDashboardId(newDashboard.id);
    setActiveTabId(newDashboard.tabs[0]?.id || '');
  }, []);

  const saveDashboard = useCallback(() => {
    if (!selectedDashboard) return;
    
    // Here you would typically save to a backend
    const config = JSON.stringify(selectedDashboard, null, 2);
    console.log('Saving dashboard configuration:', config);
    
    // For demo purposes, we'll save to localStorage
    localStorage.setItem(`dashboard-${selectedDashboard.id}`, config);
  }, [selectedDashboard]);

  return {
    dashboards,
    selectedDashboard,
    selectedDashboardId,
    activeTab,
    activeTabId,
    setSelectedDashboardId,
    setActiveTabId,
    updateLayout,
    addWidget,
    addTab,
    deleteTab,
    createFromTemplate,
    saveDashboard
  };
};

export default useDashboard;