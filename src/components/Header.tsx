import React from 'react';
import { 
  Search, 
  Bell, 
  User, 
  Settings, 
  RefreshCw, 
  Edit3, 
  Save,
  Eye
} from 'lucide-react';

interface HeaderProps {
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onSave: () => void;
  dashboardName: string;
}

const Header: React.FC<HeaderProps> = ({ 
  isEditMode, 
  onToggleEditMode, 
  onSave,
  dashboardName 
}) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-semibold text-gray-800">{dashboardName}</h1>
          <div className="flex items-center space-x-2">
            <button
              onClick={onToggleEditMode}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
                isEditMode 
                  ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                  : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
              }`}
            >
              {isEditMode ? <Eye className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
              <span>{isEditMode ? 'Preview' : 'Edit'}</span>
            </button>
            {isEditMode && (
              <button
                onClick={onSave}
                className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Type here..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors">
            <RefreshCw className="w-5 h-5" />
          </button>
          
          <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          
          <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-2 ml-4">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-600" />
            </div>
            <span className="text-sm text-gray-700">testuser b</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;