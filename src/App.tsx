import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TabNavigation from './components/TabNavigation';
import DashboardCanvas from './components/DashboardCanvas';
import ComponentPalette from './components/ComponentPalette';
import TemplateSelector from './components/TemplateSelector';
import useDashboard from './hooks/useDashboard';

function App() {
  const [isEditMode, setIsEditMode] = useState(true);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);

  const {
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
  } = useDashboard();

  const handleCreateDashboard = () => {
    setShowTemplateSelector(true);
  };

  const handleSelectTemplate = (template: any) => {
    createFromTemplate(template);
    setShowTemplateSelector(false);
    setIsEditMode(true);
  };

  const handleSave = () => {
    saveDashboard();
    setIsEditMode(false);
  };

  if (!selectedDashboard || !activeTab) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">No Dashboard Selected</h2>
          <button
            onClick={handleCreateDashboard}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Create New Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        onCreateDashboard={handleCreateDashboard}
        selectedDashboard={selectedDashboardId}
        onSelectDashboard={setSelectedDashboardId}
        dashboards={dashboards.map(d => ({ id: d.id, name: d.name }))}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          isEditMode={isEditMode}
          onToggleEditMode={() => setIsEditMode(!isEditMode)}
          onSave={handleSave}
          dashboardName={selectedDashboard.name}
        />
        
        <TabNavigation
          tabs={selectedDashboard.tabs}
          activeTabId={activeTabId}
          onTabChange={setActiveTabId}
          onAddTab={addTab}
          onDeleteTab={deleteTab}
          isEditMode={isEditMode}
        />
        
        <div className="flex-1 flex overflow-hidden">
          <DashboardCanvas
            tab={activeTab}
            onLayoutChange={updateLayout}
            onAddWidget={addWidget}
            isEditMode={isEditMode}
          />
          
          {isEditMode && <ComponentPalette />}
        </div>
      </div>

      <TemplateSelector
        isOpen={showTemplateSelector}
        onClose={() => setShowTemplateSelector(false)}
        onSelectTemplate={handleSelectTemplate}
      />
    </div>
  );
}

export default App;