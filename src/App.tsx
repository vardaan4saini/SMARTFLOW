import { useState, type ReactNode } from 'react';
import { 
  Activity, 
  BarChart3, 
  Map as MapIcon, 
  Settings, 
  Bell, 
  Search,
  Menu,
  Cpu,
  Ambulance,
  ShieldAlert
} from 'lucide-react';
import Overview from './components/Overview';
import TrafficMap from './components/TrafficMap';
import Analytics from './components/Analytics';
import EmergencyManager from './components/EmergencyManager';
import Enforcement from './components/Enforcement';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-900 text-slate-300 transition-all duration-300 flex flex-col`}
      >
        <div className="h-16 flex items-center justify-center border-b border-slate-800">
          <Cpu className="w-8 h-8 text-blue-500" />
          {isSidebarOpen && <span className="ml-3 text-xl font-bold text-white tracking-tight">SmartFlow</span>}
        </div>
        
        <nav className="flex-1 py-6 flex flex-col gap-2 px-3">
          <NavItem 
            icon={<Activity />} 
            label="Overview" 
            isActive={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')}
            isOpen={isSidebarOpen}
          />
          <NavItem 
            icon={<MapIcon />} 
            label="Live Map" 
            isActive={activeTab === 'map'} 
            onClick={() => setActiveTab('map')}
            isOpen={isSidebarOpen}
          />
          <NavItem 
            icon={<Ambulance />} 
            label="Emergency" 
            isActive={activeTab === 'emergency'} 
            onClick={() => setActiveTab('emergency')}
            isOpen={isSidebarOpen}
          />
          <NavItem 
            icon={<ShieldAlert />} 
            label="Enforcement" 
            isActive={activeTab === 'enforcement'} 
            onClick={() => setActiveTab('enforcement')}
            isOpen={isSidebarOpen}
          />
          <NavItem 
            icon={<BarChart3 />} 
            label="Analytics" 
            isActive={activeTab === 'analytics'} 
            onClick={() => setActiveTab('analytics')}
            isOpen={isSidebarOpen}
          />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <NavItem 
            icon={<Settings />} 
            label="Settings" 
            isActive={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
            isOpen={isSidebarOpen}
          />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search intersections, sensors..." 
                className="pl-9 pr-4 py-2 bg-slate-100 border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-200">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              ML Model Active
            </div>
            <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500 relative transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm shadow-sm">
              CP
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6">
          {activeTab === 'overview' && <Overview />}
          {activeTab === 'map' && <TrafficMap />}
          {activeTab === 'emergency' && <EmergencyManager />}
          {activeTab === 'enforcement' && <Enforcement />}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'settings' && (
            <div className="flex items-center justify-center h-full text-slate-500">
              Settings Panel (Coming Soon)
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick, isOpen }: { icon: ReactNode, label: string, isActive: boolean, onClick: () => void, isOpen: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
        isActive 
          ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' 
          : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
      } ${!isOpen && 'justify-center'}`}
      title={!isOpen ? label : undefined}
    >
      <div className={`${isActive ? 'text-white' : ''}`}>
        {icon}
      </div>
      {isOpen && <span className="font-medium text-sm">{label}</span>}
    </button>
  );
}
