import React, { useState, useCallback } from 'react';
import { Responsive, WidthProvider, Layout } from 'react-grid-layout';
import { DashboardTab, DashboardWidget, LayoutItem } from '../types/dashboard';
import DashboardWidgetComponent from './DashboardWidget';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

interface DashboardCanvasProps {
  tab: DashboardTab;
  onLayoutChange: (layouts: LayoutItem[]) => void;
  onAddWidget: (widget: DashboardWidget) => void;
  isEditMode: boolean;
}

const DashboardCanvas: React.FC<DashboardCanvasProps> = ({
  tab,
  onLayoutChange,
  onAddWidget,
  isEditMode
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleLayoutChange = useCallback((layout: Layout[]) => {
    const newLayouts = layout.map(item => ({
      i: item.i,
      x: item.x,
      y: item.y,
      w: item.w,
      h: item.h,
      minW: item.minW,
      minH: item.minH,
      maxW: item.maxW,
      maxH: item.maxH,
    }));
    onLayoutChange(newLayouts);
  }, [onLayoutChange]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    try {
      const dragData = JSON.parse(e.dataTransfer.getData('application/json'));
      if (dragData.type === 'component') {
        const newWidget: DashboardWidget = {
          id: `widget-${Date.now()}`,
          type: dragData.componentType.includes('chart') ? 'chart' : 
                dragData.componentType.includes('table') ? 'table' : 'metric',
          title: `New ${dragData.componentType}`,
          config: {}
        };
        onAddWidget(newWidget);
      }
    } catch (error) {
      console.error('Failed to parse drop data:', error);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  return (
    <div 
      className={`flex-1 p-6 transition-all ${isDragOver ? 'bg-blue-50' : 'bg-gray-50'}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      {tab.layouts.length === 0 ? (
        <div className="h-full flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
          <div className="text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">
              No widgets in this tab
            </h3>
            <p className="text-gray-500 text-sm">
              Drag components from the right panel to get started
            </p>
          </div>
        </div>
      ) : (
        <ResponsiveGridLayout
          className="layout"
          layouts={{ lg: tab.layouts }}
          breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
          cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
          rowHeight={60}
          onLayoutChange={handleLayoutChange}
          isDraggable={isEditMode}
          isResizable={isEditMode}
          margin={[16, 16]}
          containerPadding={[0, 0]}
          useCSSTransforms={true}
        >
          {tab.widgets.map((widget) => (
            <div key={widget.id} className="grid-item">
              <DashboardWidgetComponent widget={widget} />
            </div>
          ))}
        </ResponsiveGridLayout>
      )}

      {isDragOver && (
        <div className="fixed inset-0 pointer-events-none z-40">
          <div className="absolute inset-4 border-2 border-dashed border-blue-400 bg-blue-50 bg-opacity-50 rounded-lg flex items-center justify-center">
            <div className="text-blue-600 font-medium">Drop component here</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardCanvas;