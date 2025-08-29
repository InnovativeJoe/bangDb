export interface DashboardWidget {
  id: string;
  type: 'chart' | 'table' | 'metric' | 'text';
  title: string;
  config: any;
  data?: any;
}

export interface LayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
}

export interface DashboardTab {
  id: string;
  name: string;
  layouts: LayoutItem[];
  widgets: DashboardWidget[];
}

export interface DashboardTemplate {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  tabs: DashboardTab[];
  cols: number;
  rowHeight: number;
}

export interface Dashboard {
  id: string;
  name: string;
  description?: string;
  tabs: DashboardTab[];
  settings: {
    cols: number;
    rowHeight: number;
    margin: [number, number];
  };
  createdAt: string;
  updatedAt: string;
}