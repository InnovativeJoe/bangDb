import { DashboardTemplate } from '../types/dashboard';

export const DASHBOARD_TEMPLATES: DashboardTemplate[] = [
  {
    id: 'single-column',
    name: '1-Column Layout',
    description: 'Simple single column layout for focused content',
    thumbnail: '📊',
    cols: 12,
    rowHeight: 60,
    tabs: [
      {
        id: 'tab1',
        name: 'Overview',
        layouts: [
          { i: 'widget-1', x: 0, y: 0, w: 12, h: 4, minW: 6, minH: 3 },
          { i: 'widget-2', x: 0, y: 4, w: 12, h: 6, minW: 6, minH: 4 },
          { i: 'widget-3', x: 0, y: 10, w: 12, h: 4, minW: 6, minH: 3 },
        ],
        widgets: [
          { id: 'widget-1', type: 'metric', title: 'Total Revenue', config: {} },
          { id: 'widget-2', type: 'chart', title: 'Sales Chart', config: { chartType: 'line' } },
          { id: 'widget-3', type: 'table', title: 'Recent Orders', config: {} },
        ]
      }
    ]
  },
  {
    id: 'two-column',
    name: '2-Column Layout',
    description: 'Balanced two-column layout for comparative analysis',
    thumbnail: '📈',
    cols: 12,
    rowHeight: 60,
    tabs: [
      {
        id: 'tab1',
        name: 'Analytics',
        layouts: [
          { i: 'widget-1', x: 0, y: 0, w: 6, h: 3, minW: 3, minH: 2 },
          { i: 'widget-2', x: 6, y: 0, w: 6, h: 3, minW: 3, minH: 2 },
          { i: 'widget-3', x: 0, y: 3, w: 6, h: 5, minW: 4, minH: 4 },
          { i: 'widget-4', x: 6, y: 3, w: 6, h: 5, minW: 4, minH: 4 },
        ],
        widgets: [
          { id: 'widget-1', type: 'metric', title: 'Active Users', config: {} },
          { id: 'widget-2', type: 'metric', title: 'Conversion Rate', config: {} },
          { id: 'widget-3', type: 'chart', title: 'User Growth', config: { chartType: 'area' } },
          { id: 'widget-4', type: 'chart', title: 'Revenue Trend', config: { chartType: 'bar' } },
        ]
      }
    ]
  },
  {
    id: 'three-column',
    name: '3-Column Layout',
    description: 'Multi-column layout for comprehensive dashboards',
    thumbnail: '📋',
    cols: 12,
    rowHeight: 60,
    tabs: [
      {
        id: 'tab1',
        name: 'Overview',
        layouts: [
          { i: 'widget-1', x: 0, y: 0, w: 4, h: 3, minW: 3, minH: 2 },
          { i: 'widget-2', x: 4, y: 0, w: 4, h: 3, minW: 3, minH: 2 },
          { i: 'widget-3', x: 8, y: 0, w: 4, h: 3, minW: 3, minH: 2 },
          { i: 'widget-4', x: 0, y: 3, w: 8, h: 5, minW: 6, minH: 4 },
          { i: 'widget-5', x: 8, y: 3, w: 4, h: 5, minW: 3, minH: 4 },
        ],
        widgets: [
          { id: 'widget-1', type: 'metric', title: 'Total Sales', config: {} },
          { id: 'widget-2', type: 'metric', title: 'New Customers', config: {} },
          { id: 'widget-3', type: 'metric', title: 'Pending Orders', config: {} },
          { id: 'widget-4', type: 'chart', title: 'Sales Performance', config: { chartType: 'line' } },
          { id: 'widget-5', type: 'table', title: 'Top Products', config: {} },
        ]
      }
    ]
  },
  {
    id: 'mixed-layout',
    name: 'Mixed Layout',
    description: 'Flexible mixed layout with various widget sizes',
    thumbnail: '🎯',
    cols: 12,
    rowHeight: 60,
    tabs: [
      {
        id: 'tab1',
        name: 'Main',
        layouts: [
          { i: 'widget-1', x: 0, y: 0, w: 3, h: 4, minW: 2, minH: 3 },
          { i: 'widget-2', x: 3, y: 0, w: 6, h: 4, minW: 4, minH: 3 },
          { i: 'widget-3', x: 9, y: 0, w: 3, h: 4, minW: 2, minH: 3 },
          { i: 'widget-4', x: 0, y: 4, w: 4, h: 3, minW: 3, minH: 2 },
          { i: 'widget-5', x: 4, y: 4, w: 8, h: 3, minW: 4, minH: 2 },
        ],
        widgets: [
          { id: 'widget-1', type: 'metric', title: 'Revenue', config: {} },
          { id: 'widget-2', type: 'chart', title: 'Monthly Trends', config: { chartType: 'area' } },
          { id: 'widget-3', type: 'metric', title: 'Growth', config: {} },
          { id: 'widget-4', type: 'chart', title: 'Categories', config: { chartType: 'pie' } },
          { id: 'widget-5', type: 'table', title: 'Recent Activity', config: {} },
        ]
      },
      {
        id: 'tab2',
        name: 'Details',
        layouts: [
          { i: 'widget-6', x: 0, y: 0, w: 12, h: 6, minW: 8, minH: 4 },
          { i: 'widget-7', x: 0, y: 6, w: 6, h: 4, minW: 4, minH: 3 },
          { i: 'widget-8', x: 6, y: 6, w: 6, h: 4, minW: 4, minH: 3 },
        ],
        widgets: [
          { id: 'widget-6', type: 'table', title: 'Detailed Analytics', config: {} },
          { id: 'widget-7', type: 'chart', title: 'Performance', config: { chartType: 'bar' } },
          { id: 'widget-8', type: 'chart', title: 'Distribution', config: { chartType: 'doughnut' } },
        ]
      }
    ]
  }
];